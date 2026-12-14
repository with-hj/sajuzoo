/* =====================================================================
   사주동물원 — 관리자 회원 명단 조회 Edge Function (v71)
   ---------------------------------------------------------------------
   호출: POST /functions/v1/admin-users  { limit?: number }
   응답: { ok:true, total, users:[{nickname,email,provider,carrots,paw_stamps,created_at}] }

   보안: 아무나 부를 수 없게, 호출자 JWT의 이메일이 대표 계정 목록에 있을 때만 응답한다.
   환경변수(자동 주입): SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY
   ===================================================================== */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

/* 대표 계정 — 여기 없는 이메일로 부르면 403 */
const OWNERS = [
  'haj110@hanmail.net',
  'haj00011000@gmail.com',
  'gojinhouse25@naver.com',
];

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

  /* 1. 호출자 확인 — 로그인 세션의 이메일이 대표 계정인가 */
  const auth = req.headers.get('Authorization') || '';
  const token = auth.replace(/^Bearer\s+/i, '').trim();
  if (!token) return json({ error: '로그인이 필요합니다' }, 401);

  let email = '';
  try {
    const ur = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${token}` },
    });
    const uj = await ur.json();
    email = String(uj?.email ?? '').toLowerCase().trim();
  } catch {
    return json({ error: '세션 확인 실패' }, 401);
  }
  if (!email || !OWNERS.includes(email)) {
    return json({ error: '대표 계정으로 로그인해야 볼 수 있습니다' }, 403);
  }

  /* 2. 요청 본문 */
  let body: { limit?: number } = {};
  try { body = await req.json(); } catch { /* 빈 본문 허용 */ }
  const limit = Math.min(Math.max(Number(body.limit) || 200, 1), 1000);

  /* 3. service role 로 회원 명단 */
  const admin = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
  const { data, error, count } = await admin
    .from('profiles')
    .select('nickname,email,provider,carrots,paw_stamps,created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) return json({ error: error.message }, 500);

  return json({
    ok: true,
    total: count ?? (data?.length ?? 0),
    users: data ?? [],
    viewer: email,
  });
});
