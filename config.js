/* =====================================================================
   사주동물원 v67 — 환경 설정 (키 연결 전에는 전부 빈 문자열 = 데모 모드)
   ---------------------------------------------------------------------
   · SUPABASE_URL / SUPABASE_ANON_KEY 를 채우면 자동으로 실제 회원 DB 모드로 전환됨
     (비어 있으면 브라우저 localStorage 데모 모드: 4종 로그인·충전·발도장·해금 전부 시연 가능)
   · PORTONE_STORE_ID / PORTONE_CHANNEL_KEY 를 채우면 실제 카드 결제창이 뜸
   · NAVER_CLIENT_ID 는 네이버 로그인(네이버 개발자센터 애플리케이션) ID
   ===================================================================== */
window.SZCONF = {
  /* ---- Supabase (비우면 데모 모드) ---- */
  SUPABASE_URL: 'https://llmheszmnqzvyteufafy.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsbWhlc3ptbnF6dnl0ZXVmYWZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMDUwNTUsImV4cCI6MjExMjc4MTA1NX0.waKuFJ4cFkR80NtR83BPhO0ytS_q41Z3be95HCmX4x8',
  SUPABASE_FUNCTIONS_URL: '',       // 비우면 SUPABASE_URL + '/functions/v1' 자동 사용
  SUPABASE_PROJECT_REF: 'llmheszmnqzvyteufafy',
  SUPABASE_DASHBOARD: 'https://supabase.com/dashboard/project/llmheszmnqzvyteufafy',

  /* ---- PortOne v2 (KG이니시스) ---- */
  PORTONE_STORE_ID: 'store-c8e476ea-fb1d-4f0e-8a47-ede1b790ffe2',   // 스앤빅 실연동 상점
  PORTONE_CHANNEL_KEY: 'channel-key-f8ad861f-28c7-4bc8-94bb-afa435d1c784', // KG이니시스 실연동(MID MOI2931281)
  PORTONE_PAY_METHOD: 'CARD',       // CARD | EASY_PAY(카카오·네이버페이 간편결제)

  /* ---- 카카오톡 공유 (JavaScript SDK · v83) ----
     카카오 디벨로퍼스 앱 1693697 의 JavaScript 키.
     [앱] > [플랫폼 키] > [JavaScript 키] > [JavaScript SDK 도메인]에
     with-hj.github.io 가 등록돼 있어야 카톡 카드가 뜬다.
     비우면 카톡 카드 없이 OS 공유 → 링크 복사 순서로 내려감 */
  KAKAO_JS_KEY: '2545dd03eb7d28fc986c886135435922',
  KAKAO_ASSET_BASE: 'https://with-hj.github.io/sajuzoo/assets/',

  /* ---- 네이버 로그인 (v71 켜짐) ---- */
  NAVER_CLIENT_ID: 'l6owZeHN72mEFHcZrsHo',
  NAVER_REDIRECT_URI: 'https://with-hj.github.io/sajuzoo/',   // 네이버 개발자센터 등록값과 동일하게

  /* ---- 관리자 모드 (대표 전용 체험 · 푸터 '관리자'에서 진입) ----
     ?admin=0000 또는 ?preview=1 로 들어와도 켜짐 */
  ADMIN_PW: '0000',
  ADMIN_CARROT: 999,

  /* ---- 대표 계정 자동 관리자 (v71) ----
     여기 적힌 메일로 로그인하면 0000 입력 없이 자동으로 관리자 모드 + 무료 패스가 켜짐.
     로그아웃하면 일반 손님 모드로 돌아감. */
  OWNER_EMAILS: [
    'haj110@hanmail.net',
    'haj00011000@gmail.com',
    'gojinhouse25@naver.com'
  ],

  /* ---- 당근 단가 ----
     당근 1개 = 600원. 유료 메뉴 9종 합계 당근 24개 = 14,400원어치 */
  CARROT_WON: 600,

  /* ---- 당근 충전 패키지 4종 ----
     add = 기본 당근, bonus = 덤, carrots = 실제 지급 합계 */
  PACKAGES: [
    {id:'taste',   name:'맛보기',   add:2,  bonus:0, carrots:2,  won:1200, tag:'',          unit:600, best:false, badge:''},
    {id:'sip',     name:'찍먹',     add:5,  bonus:1, carrots:6,  won:3000, tag:'+1 덤',      unit:500, best:false, badge:'+1'},
    {id:'regular', name:'단골 사육사', add:10, bonus:3, carrots:13, won:6000, tag:'가장 많이 삼', unit:462, best:true,  badge:'BEST'},
    {id:'major',   name:'동물원 대주주',   add:16, bonus:8, carrots:24, won:9600, tag:'유료 9종 전체 올클리어 · 14,400원어치', unit:400, best:false, badge:'👑'}
  ],

  /* ---- 발도장 추천제도 ---- */
  PAW_PER_REFERRAL: 1,              // 친구 가입 1명당 발도장 +1 (무제한)
  PAW_PER_CARROT: 3,                // 발도장 3개 → 당근 1개 교환
  REFERRAL_FIRST_CHARGE_BONUS: 1    // 초대한 친구가 처음 충전하면 당근 +1 보너스
};
