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
  SUPABASE_URL: '',                 // 예: 'https://xxxxxxxx.supabase.co'
  SUPABASE_ANON_KEY: '',            // 예: 'eyJhbGciOi...'
  SUPABASE_FUNCTIONS_URL: '',       // 비우면 SUPABASE_URL + '/functions/v1' 자동 사용

  /* ---- PortOne v2 (KG이니시스) ---- */
  PORTONE_STORE_ID: '',             // 예: 'store-xxxxxxxx-xxxx-xxxx'
  PORTONE_CHANNEL_KEY: '',          // 예: 'channel-key-xxxxxxxx'
  PORTONE_PAY_METHOD: 'CARD',       // CARD | EASY_PAY(카카오·네이버페이 간편결제)

  /* ---- 네이버 로그인 ---- */
  NAVER_CLIENT_ID: '',
  NAVER_REDIRECT_URI: '',           // 비우면 현재 페이지 URL 자동 사용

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
