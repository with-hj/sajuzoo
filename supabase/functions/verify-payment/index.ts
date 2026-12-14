/* =====================================================================
   사주동물원 v66 — PortOne v2 결제 검증 → 🥕 당근 지급 Edge Function
   ---------------------------------------------------------------------
   호출: POST /functions/v1/verify-payment
        Authorization: Bearer <Supabase access_token>
        { "paymentId": "sz-...", "packageId": "regular" }

   1) 포트원 API 로 결제 단건 조회 → status === 'PAID' 인지 확인
   2) 결제 금액이 패키지 금액과 같은지 확인 (금액 조작 방지)
   3) paymentId 중복 지급 방지 (carrot_transactions.payment_id unique)
   4) 당근 지급 → 처음 충전이면 추천인에게 🥕 1당근 보너스
   5) { ok, carrots, bonusGiven } 반환

   환경변수 (supabase secrets set ...)
     PORTONE_API_SECRET      = 포트원 V2 API Secret
     SUPABASE_URL            = 자동 주입
     SUPABASE_SERVICE_ROLE_KEY = 자동 주입
   ===================================================================== */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const PACKAGES: Record<string, { carrots: number; won: number }> = {
  taste:   { carrots: 2,  won: 1200 },
  sip:     { carrots: 6,  won: 3000 },
  regular: { carrots: 13, won: 6000 },
  major:   { carrots: 24, won: 9600 },
};

const FIRST_CHARGE_BONUS = 1; // 초대한 친구가 처음 충전하면 추천인에게 🥕 1당근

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
  const PORTONE_SECRET = Deno.env.get('PORTONE_API_SECRET') ?? '';

  if (!PORTONE_SECRET) return json({ error: 'PORTONE_API_SECRET 미설정' }, 500);

  const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  /* ---------- 1. 로그인 사용자 확인 ---------- */
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return json({ error: '로그인이 필요해' }, 401);
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  if (userErr || !userData?.user) return json({ error: '로그인이 필요해' }, 401);
  const uid = userData.user.id;

  /* ---------- 2. 요청 파싱 ---------- */
  let body: { paymentId?: string; packageId?: string };
  try { body = await req.json(); } catch { return json({ error: '요청 형식 오류' }, 400); }
  const paymentId = String(body.paymentId ?? '').trim();
  const pkg = PACKAGES[String(body.packageId ?? '')];
  if (!paymentId || !pkg) return json({ error: 'paymentId / packageId 확인 필요' }, 400);

  /* ---------- 3. 포트원 결제 단건 조회 ---------- */
  const pr = await fetch(`https://api.portone.io/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `PortOne ${PORTONE_SECRET}`, 'Content-Type': 'application/json' },
  });
  if (!pr.ok) {
    const t = await pr.text();
    console.error('portone lookup failed', pr.status, t);
    return json({ error: '포트원 결제 조회 실패' }, 400);
  }
  const pay = await pr.json();

  if (pay?.status !== 'PAID') return json({ error: `결제 상태가 PAID가 아님 (${pay?.status})` }, 400);
  if (Number(pay?.amount?.total) !== pkg.won) {
    return json({ error: '결제 금액이 패키지 금액과 다름' }, 400);
  }

  /* ---------- 4. 중복 지급 방지 ---------- */
  const { data: dup } = await admin
    .from('carrot_transactions')
    .select('id, amount')
    .eq('payment_id', paymentId)
    .maybeSingle();
  if (dup) return json({ ok: true, carrots: pkg.carrots, bonusGiven: 0, duplicated: true });

  /* ---------- 5. 당근 지급 ---------- */
  const { data: prof, error: pErr } = await admin
    .from('profiles')
    .select('id, carrots, ever_charged, referred_by, nickname')
    .eq('id', uid)
    .single();
  if (pErr || !prof) return json({ error: '프로필을 못 찾음' }, 400);

  const isFirst = !prof.ever_charged;

  const { error: insErr } = await admin.from('carrot_transactions').insert({
    user_id: uid,
    amount: pkg.carrots,
    kind: 'charge',
    package_id: body.packageId,
    payment_id: paymentId,
    memo: `포트원 결제 ${pay?.orderName ?? ''}`.trim(),
  });
  if (insErr) return json({ error: '거래 기록 실패: ' + insErr.message }, 500);

  await admin
    .from('profiles')
    .update({ carrots: (prof.carrots ?? 0) + pkg.carrots, ever_charged: true })
    .eq('id', uid);

  /* ---------- 6. 첫 충전 → 추천인 보너스 ---------- */
  let bonusGiven = 0;
  if (isFirst && prof.referred_by) {
    const { data: inviter } = await admin
      .from('profiles')
      .select('id, carrots, nickname')
      .eq('referral_code', prof.referred_by)
      .maybeSingle();

    if (inviter) {
      const { data: rel } = await admin
        .from('referrals')
        .select('id, first_charge_bonus_paid')
        .eq('referee_id', uid)
        .maybeSingle();

      if (rel && !rel.first_charge_bonus_paid) {
        await admin
          .from('profiles')
          .update({ carrots: (inviter.carrots ?? 0) + FIRST_CHARGE_BONUS })
          .eq('id', inviter.id);

        await admin.from('carrot_transactions').insert({
          user_id: inviter.id,
          amount: FIRST_CHARGE_BONUS,
          kind: 'referral_bonus',
          memo: `초대한 친구(${prof.nickname}) 첫 충전 보너스`,
        });

        await admin
          .from('referrals')
          .update({ first_charge_bonus_paid: true })
          .eq('id', rel.id);

        bonusGiven = FIRST_CHARGE_BONUS;
      }
    }
  }

  return json({ ok: true, carrots: pkg.carrots, bonusGiven, firstCharge: isFirst });
});
