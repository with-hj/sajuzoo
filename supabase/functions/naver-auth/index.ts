/* =====================================================================
   사주동물원 v66 — 네이버 로그인 세션 발급 Edge Function
   ---------------------------------------------------------------------
   네이버는 Supabase 기본 OAuth provider 가 아니라서, 네이버 액세스 토큰을
   서버에서 검증한 뒤 Supabase 유저를 만들고/찾아 세션(access·refresh)을 돌려준다.

   호출: POST /functions/v1/naver-auth
        { "accessToken": "<네이버 로그인 access_token>", "ref": "ABCDEF" }
   응답: { access_token, refresh_token, user_id, isNew }

   환경변수
     SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (자동 주입)
     SUPABASE_ANON_KEY (자동 주입)
   ===================================================================== */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);

  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const SERVICE_KEY  = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const ANON_KEY     = Deno.env.get('SUPABASE_ANON_KEY')!;

  let body: { accessToken?: string; code?: string; state?: string; ref?: string };
  try { body = await req.json(); } catch { return json({ error: '요청 형식 오류' }, 400); }
  let accessToken = String(body.accessToken ?? '').trim();
  const code = String(body.code ?? '').trim();
  const state = String(body.state ?? '').trim();
  const ref = String(body.ref ?? '').trim().toUpperCase();

  if (!accessToken && code) {
    const clientId = Deno.env.get('NAVER_CLIENT_ID') ?? '';
    const clientSecret = Deno.env.get('NAVER_CLIENT_SECRET') ?? '';
    if (!clientId || !clientSecret) return json({ error: '서버에 네이버 키가 설정되지 않음' }, 500);
    const tkUrl = new URL('https://nid.naver.com/oauth2.0/token');
    tkUrl.searchParams.set('grant_type', 'authorization_code');
    tkUrl.searchParams.set('client_id', clientId);
    tkUrl.searchParams.set('client_secret', clientSecret);
    tkUrl.searchParams.set('code', code);
    if (state) tkUrl.searchParams.set('state', state);
    const tr = await fetch(tkUrl.toString());
    const tj = await tr.json();
    if (!tr.ok || !tj?.access_token) {
      return json({ error: tj?.error_description || tj?.error || '네이버 코드 교환 실패' }, 401);
    }
    accessToken = String(tj.access_token).trim();
  }
  if (!accessToken) return json({ error: '네이버 인증 정보(code/accessToken)가 없음' }, 400);

  /* ---------- 1. 네이버 토큰으로 프로필 조회 ---------- */
  const nr = await fetch('https://openapi.naver.com/v1/nid/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!nr.ok) return json({ error: '네이버 토큰 검증 실패' }, 401);
  const nj = await nr.json();
  if (nj?.resultcode !== '00' || !nj?.response?.id) {
    return json({ error: '네이버 응답이 이상함' }, 401);
  }
  const naverId = String(nj.response.id);
  const email    = String(nj.response.email || `naver-${naverId}@users.sajuzoo.kr`);
  const nickname = String(nj.response.nickname || nj.response.name || '네이버 사육사').slice(0, 12);

  const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  /* ---------- 2. 유저 찾기 / 만들기 ---------- */
  let userId = '';
  let isNew = false;

  const { data: created, error: cErr } = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: { nickname, provider: 'naver', naver_id: naverId, ref },
    app_metadata: { provider: 'naver' },
  });

  if (!cErr && created?.user) {
    userId = created.user.id;
    isNew = true;
  } else {
    /* 이미 있는 회원 → 이메일로 찾기 */
    const { data: prof } = await admin
      .from('profiles')
      .select('id')
      .eq('email', email)
      .maybeSingle();
    if (prof?.id) {
      userId = prof.id;
    } else {
      /* 프로필이 아직 없으면 페이지를 훑어 유저를 찾는다 */
      let page = 1;
      while (!userId && page <= 10) {
        const { data: list } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        const hit = list?.users?.find((u) => (u.email ?? '').toLowerCase() === email.toLowerCase());
        if (hit) userId = hit.id;
        if (!list?.users?.length || list.users.length < 200) break;
        page++;
      }
    }
    if (!userId) return json({ error: '회원 연결 실패', detail: cErr?.message }, 500);
  }

  /* ---------- 3. 세션 발급 (매직링크 토큰 → verifyOtp) ---------- */
  const { data: link, error: lErr } = await admin.auth.admin.generateLink({
    type: 'magiclink',
    email,
  });
  if (lErr || !link?.properties?.hashed_token) {
    return json({ error: '세션 발급 실패', detail: lErr?.message }, 500);
  }

  const anon = createClient(SUPABASE_URL, ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: ver, error: vErr } = await anon.auth.verifyOtp({
    type: 'magiclink',
    token_hash: link.properties.hashed_token,
  });
  if (vErr || !ver?.session) {
    return json({ error: '세션 확인 실패', detail: vErr?.message }, 500);
  }

  /* ---------- 4. 프로필 보정 (닉네임·provider) ---------- */
  await admin.from('profiles').update({ provider: 'naver' }).eq('id', userId);

  return json({
    access_token: ver.session.access_token,
    refresh_token: ver.session.refresh_token,
    user_id: userId,
    isNew,
  });
});
