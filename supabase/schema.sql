-- =====================================================================
--  사주동물원 v66 — 회원 · 🥕 당근 지갑 · 🐾 발도장 추천제도 스키마
--  Supabase SQL Editor 에 그대로 붙여넣고 실행하면 됨 (재실행해도 안전)
-- ---------------------------------------------------------------------
--  · 회원가입은 Supabase Auth(카카오·구글 = OAuth, 이메일 = password,
--    네이버 = functions/naver-auth 가 세션 발급)가 담당한다.
--  · 당근·발도장·해금은 클라이언트가 직접 못 건드린다.
--    (테이블 RLS + 컬럼 권한 회수, 지급·차감은 SECURITY DEFINER RPC / Edge Function 만)
-- =====================================================================
create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1) 프로필 (auth.users 1:1)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  nickname      text not null default '익명의 사육사',
  email         text,
  provider      text not null default 'email',      -- kakao | naver | google | email
  referral_code text not null unique,                -- 내 초대 코드 (?ref=CODE)
  referred_by   text,                                -- 나를 데려온 사람의 초대 코드
  carrots       int  not null default 0 check (carrots >= 0),
  paw_stamps    int  not null default 0 check (paw_stamps >= 0),
  ever_charged  boolean not null default false,      -- 첫 충전 여부(추천인 보너스 1회 판정)
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2) 당근 거래 원장 (모든 증감은 여기에 한 줄씩 남는다)
-- ---------------------------------------------------------------------
create table if not exists public.carrot_transactions (
  id          bigserial primary key,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  amount      int  not null,                         -- +지급 / -사용
  kind        text not null check (kind in ('charge','referral','referral_bonus','paw_exchange','spend','admin')),
  package_id  text,                                  -- taste | sip | regular | major
  payment_id  text unique,                           -- 포트원 paymentId (중복 지급 방지)
  menu_id     text,                                  -- 해금한 메뉴 id
  memo        text,
  created_at  timestamptz not null default now()
);
create index if not exists ct_user_idx on public.carrot_transactions(user_id, created_at desc);

-- ---------------------------------------------------------------------
-- 3) 추천(발도장) 관계
-- ---------------------------------------------------------------------
create table if not exists public.referrals (
  id         uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles(id) on delete cascade,
  referee_id  uuid not null unique references public.profiles(id) on delete cascade,
  first_charge_bonus_paid boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists rf_referrer_idx on public.referrals(referrer_id);

-- ---------------------------------------------------------------------
-- 4) 해금한 유료 메뉴 (한 번 사면 계속 봄)
-- ---------------------------------------------------------------------
create table if not exists public.unlocked_menus (
  user_id      uuid not null references public.profiles(id) on delete cascade,
  menu_id      text not null,
  price_carrots int not null default 0,
  created_at   timestamptz not null default now(),
  primary key (user_id, menu_id)
);

-- ---------------------------------------------------------------------
-- 5) 초대 코드 생성기
-- ---------------------------------------------------------------------
create or replace function public.sz_gen_ref_code()
returns text language plpgsql as $$
declare c text;
begin
  loop
    c := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from public.profiles where referral_code = c);
  end loop;
  return c;
end $$;

-- ---------------------------------------------------------------------
-- 6) 회원가입 트리거 — 프로필 자동 생성 + ?ref= 발도장 +1
-- ---------------------------------------------------------------------
create or replace function public.sz_handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_ref      text;
  v_inviter  uuid;
  v_code     text;
  v_nick     text;
  v_provider text;
begin
  v_nick     := coalesce(
                  nullif(new.raw_user_meta_data->>'name',''),
                  nullif(new.raw_user_meta_data->>'full_name',''),
                  nullif(new.raw_user_meta_data->>'nickname',''),
                  nullif(new.raw_user_meta_data->>'user_name',''),
                  nullif(new.raw_user_meta_data->>'preferred_username',''),
                  '익명의 사육사'
                );
  v_ref      := upper(coalesce(nullif(new.raw_user_meta_data->>'ref',''), ''));
  v_provider := coalesce(new.raw_app_meta_data->>'provider', 'email');
  v_code     := public.sz_gen_ref_code();

  insert into public.profiles (id, nickname, email, provider, referral_code)
  values (new.id, v_nick, new.email, v_provider, v_code)
  on conflict (id) do nothing;

  if v_ref <> '' and v_ref <> v_code then
    select id into v_inviter from public.profiles where referral_code = v_ref;
    if v_inviter is not null then
      update public.profiles set referred_by = v_ref where id = new.id;
      insert into public.referrals (referrer_id, referee_id)
      values (v_inviter, new.id)
      on conflict (referee_id) do nothing;
      -- 친구 가입 1명당 발도장 +1 (한도 없음)
      update public.profiles set paw_stamps = paw_stamps + 1 where id = v_inviter;
      insert into public.carrot_transactions (user_id, amount, kind, memo)
      values (v_inviter, 0, 'referral', '친구 가입: ' || v_nick);
    end if;
  end if;

  return new;
end $$;

drop trigger if exists sz_on_auth_user on auth.users;
create trigger sz_on_auth_user
  after insert on auth.users
  for each row execute function public.sz_handle_new_user();

-- ---------------------------------------------------------------------
-- 7) RPC · 발도장 3개 → 🥕 1당근 교환
-- ---------------------------------------------------------------------
create or replace function public.exchange_paw_stamps()
returns table (carrots int, paw_stamps int)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_paw int;
  v_need int := 3;
begin
  if v_uid is null then raise exception '로그인이 필요해'; end if;
  select p.paw_stamps into v_paw from public.profiles p where p.id = v_uid for update;
  if v_paw is null then raise exception '프로필이 없어'; end if;
  if v_paw < v_need then raise exception '발도장 %개가 모여야 1당근이야', v_need; end if;

  update public.profiles
     set paw_stamps = paw_stamps - v_need,
         carrots    = carrots + 1
   where id = v_uid;

  insert into public.carrot_transactions (user_id, amount, kind, memo)
  values (v_uid, 1, 'paw_exchange', '발도장 ' || v_need || '개 → 당근 1개');

  return query select p.carrots, p.paw_stamps from public.profiles p where p.id = v_uid;
end $$;

-- ---------------------------------------------------------------------
-- 8) RPC · 당근으로 유료 메뉴 해금 (이미 산 메뉴는 다시 차감 안 함)
-- ---------------------------------------------------------------------
create or replace function public.unlock_menu_with_carrots(p_menu_id text, p_price int)
returns table (carrots int, already boolean)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_bal int;
begin
  if v_uid is null then raise exception '로그인이 필요해'; end if;
  if p_price is null or p_price < 0 then raise exception '가격이 이상해'; end if;

  if exists (select 1 from public.unlocked_menus u where u.user_id = v_uid and u.menu_id = p_menu_id) then
    select p.carrots into v_bal from public.profiles p where p.id = v_uid;
    return query select v_bal, true;
    return;
  end if;

  select p.carrots into v_bal from public.profiles p where p.id = v_uid for update;
  if v_bal is null then raise exception '프로필이 없어'; end if;
  if v_bal < p_price then raise exception '당근이 %개 모자라', p_price - v_bal; end if;

  update public.profiles set carrots = carrots - p_price where id = v_uid;
  insert into public.unlocked_menus (user_id, menu_id, price_carrots)
  values (v_uid, p_menu_id, p_price)
  on conflict (user_id, menu_id) do nothing;
  insert into public.carrot_transactions (user_id, amount, kind, menu_id, memo)
  values (v_uid, -p_price, 'spend', p_menu_id, '메뉴 해금: ' || p_menu_id);

  return query select v_bal - p_price, false;
end $$;

grant execute on function public.exchange_paw_stamps() to authenticated;
grant execute on function public.unlock_menu_with_carrots(text, int) to authenticated;

-- ---------------------------------------------------------------------
-- 9) RLS — 내 것만 읽고, 지갑 숫자는 클라이언트가 못 만진다
-- ---------------------------------------------------------------------
alter table public.profiles            enable row level security;
alter table public.carrot_transactions enable row level security;
alter table public.referrals           enable row level security;
alter table public.unlocked_menus      enable row level security;

drop policy if exists sz_profiles_read  on public.profiles;
drop policy if exists sz_profiles_update on public.profiles;
create policy sz_profiles_read on public.profiles for select using (auth.uid() = id);

-- 닉네임만 직접 수정 가능 (carrots·paw_stamps 는 RPC/Edge Function 만)
revoke update on public.profiles from authenticated, anon;
grant update (nickname) on public.profiles to authenticated;
create policy sz_profiles_update on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- 읽기 권한은 테이블에 직접 준다 (행은 위 RLS 정책이 내 것만 걸러줌).
-- Supabase 프로젝트에 따라 기본 권한이 없어 "permission denied for table profiles" 가 나므로 명시한다.
-- 주의: sz_referral_status 뷰는 service_role 전용이라 authenticated 에게 주지 않는다.
grant select on table public.profiles            to authenticated;
grant select on table public.carrot_transactions to authenticated;
grant select on table public.referrals           to authenticated;
grant select on table public.unlocked_menus      to authenticated;

drop policy if exists sz_ct_read on public.carrot_transactions;
create policy sz_ct_read on public.carrot_transactions for select using (auth.uid() = user_id);

drop policy if exists sz_rf_read on public.referrals;
create policy sz_rf_read on public.referrals for select
  using (auth.uid() = referrer_id or auth.uid() = referee_id);

drop policy if exists sz_um_read on public.unlocked_menus;
create policy sz_um_read on public.unlocked_menus for select using (auth.uid() = user_id);

-- ---------------------------------------------------------------------
-- 10) 친구 첫 충전 보너스 확인용 뷰 (Edge Function이 service role 로 사용)
-- ---------------------------------------------------------------------
create or replace view public.sz_referral_status as
select r.id, r.referrer_id, r.referee_id, r.first_charge_bonus_paid,
       rp.referral_code as referrer_code, rp.nickname as referrer_nick,
       ep.referral_code as referee_code, ep.nickname as referee_nick
  from public.referrals r
  join public.profiles rp on rp.id = r.referrer_id
  join public.profiles ep on ep.id = r.referee_id;
