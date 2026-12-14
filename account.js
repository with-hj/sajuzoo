/* =====================================================================
   사주동물원 v67 — 계정 · 🥕 당근 지갑 · 🐾 발도장 추천제도 · 포트원 결제 계층
   ---------------------------------------------------------------------
   · window.SZCONF 의 키가 비어 있으면 = 데모 모드 (localStorage)
     → 4종 로그인 · 당근 충전 · 발도장 교환 · 유료 메뉴 해금 전체 흐름을 즉시 시연
   · 키를 채우면 = 실제 운영 모드 (Supabase 회원 DB + PortOne v2 결제 + Edge Function 검증)
   ===================================================================== */
(function(){
'use strict';

var CF = window.SZCONF || {};
var $  = function(s,r){ return (r||document).querySelector(s); };
var PK = CF.PACKAGES || [];
var CARROT_WON = CF.CARROT_WON || 600;
var PAW_PER_REF = CF.PAW_PER_REFERRAL || 1;
var PAW_PER_CARROT = CF.PAW_PER_CARROT || 3;
var REF_BONUS = CF.REFERRAL_FIRST_CHARGE_BONUS || 1;

/* ---------- 모드 ---------- */
function isDemo(){ return !CF.SUPABASE_URL || !CF.SUPABASE_ANON_KEY; }

/* =====================================================================
   🛠 관리자 모드 (대표 전용 체험 모드) — v70
   · 진입: 푸터 맨 아래 '관리자' → 비밀번호 0000 / URL ?admin=0000·?preview=1
   · 켜면: 헤더 옆 🛠 관리자 버튼 · 당근 999개 · 유료 9종 전체 열림(대표 계정은 로그인 시 자동)
   · 관리자 패널에서 무료 패스 ON/OFF · 가입자 DB 확인
   ===================================================================== */
var ADMIN_PW   = String(CF.ADMIN_PW||'0000');
var ADMIN_CARROT= Number(CF.ADMIN_CARROT||999);
var ADMIN_KEY  = 'sz.admin.v70';
var ADMINPASS_KEY = 'sz.adminpass.v70';
function lsRead(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsWrite(k,v){ try{ v==null?localStorage.removeItem(k):localStorage.setItem(k,v); }catch(e){} }
var ADMIN = lsRead(ADMIN_KEY)==='1';                 /* 관리자 모드 자체 */
var ADMINPASS = lsRead(ADMINPASS_KEY)!=='0';         /* 무료 패스(당근 999·9종 해금) */
var VIP_KEY  = 'sz.vip.v78';
var VIP_EXPIRY = Date.parse('2026-12-17T23:59:59+09:00'); /* 3일간 무료 (~12/17 23:59) */
var VIP = lsRead(VIP_KEY)==='1' && (Date.now() <= VIP_EXPIRY); /* 친구 공유용 무료 체험 (?vip=zoo, 관리자 버튼 없음) */
/* 주소 파라미터로도 진입 (?admin=0000 은 기기에 저장 · ?preview=1 은 이번 화면에서만 · ?vip=zoo 는 3일 무료) */
(function(){
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('admin')===ADMIN_PW){
      ADMIN=true; ADMINPASS=true;
      lsWrite(ADMIN_KEY,'1'); lsWrite(ADMINPASS_KEY,'1');
    }else if(q.get('preview')==='1'){
      ADMIN=true; ADMINPASS=true;
    }else if(q.get('vip')==='zoo' || q.get('vip')==='friend'){
      if(Date.now() <= VIP_EXPIRY){
        VIP=true;
        lsWrite(VIP_KEY,'1');
      }
    }
  }catch(e){}
})();
function isAdmin(){ return !!ADMIN; }
function isAdminPass(){ return !!(ADMIN && ADMINPASS); }
function adminCarrot(){ return isAdminPass() ? ADMIN_CARROT : 0; }

/* ---------- 대표 계정 자동 관리자 (v71) ----------
   CF.OWNER_EMAILS 에 적힌 메일로 로그인하면 0000 입력 없이 관리자 모드 + 무료 패스가 자동으로 켜짐.
   그 계정에서 로그아웃하면 일반 손님 모드로 돌아감. */
var OWNER_KEY='sz.owner.v71';
var OWNER_EMAILS=(CF.OWNER_EMAILS||[]).map(function(e){ return String(e).toLowerCase().trim(); });
var OWNER = lsRead(OWNER_KEY)==='1';
var OWNER_OFF=false;   /* 이번 화면에서 대표가 직접 관리자 모드를 끈 경우 */
var OWNER_SEEN='';
function isOwnerEmail(e){ e=String(e||'').toLowerCase().trim(); return !!e && OWNER_EMAILS.indexOf(e)>=0; }
function autoOwner(){
  if(!U) return isAdmin();          /* 세션 복구 전엔 건드리지 않음 */
  if(isOwnerEmail(U.email)){
    if(OWNER_SEEN!==U.email){ OWNER_SEEN=U.email; OWNER_OFF=false; }
    if(OWNER_OFF) return true;
    if(!ADMIN||!ADMINPASS){ ADMIN=true; ADMINPASS=true; lsWrite(ADMIN_KEY,'1'); lsWrite(ADMINPASS_KEY,'1'); }
    if(!OWNER){ OWNER=true; lsWrite(OWNER_KEY,'1'); }
    return true;
  }
  if(OWNER){ OWNER=false; OWNER_SEEN=''; OWNER_OFF=false; ADMIN=false; ADMINPASS=true;
    lsWrite(OWNER_KEY,null); lsWrite(ADMIN_KEY,null); lsWrite(ADMINPASS_KEY,null); }
  return false;
}

/* ---------- 유틸 ---------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function won(n){ return Number(n||0).toLocaleString('ko-KR'); }
function hash(s){ var h=5381; s=String(s||''); for(var i=0;i<s.length;i++){ h=((h<<5)+h+s.charCodeAt(i))|0; } return 'h'+(h>>>0).toString(36); }
function randCode(n){
  var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o='';
  for(var i=0;i<(n||6);i++) o+=A.charAt(Math.floor(Math.random()*A.length));
  return o;
}
function toast(msg){
  var t=document.createElement('div'); t.className='toast'; t.textContent=msg;
  document.body.appendChild(t);
  setTimeout(function(){ t.classList.add('out'); },1700);
  setTimeout(function(){ t.remove(); },2400);
}
function copyText(t){
  if(navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
  return new Promise(function(res,rej){
    try{
      var ta=document.createElement('textarea'); ta.value=t;
      ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.top='0'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0,t.length);
      var ok=document.execCommand('copy'); ta.remove();
      ok?res():rej(new Error('copy failed'));
    }catch(e){ rej(e); }
  });
}
/* 모달·시트가 하나라도 떠 있으면 본문 스크롤 잠금 (app.js 시트와 충돌 방지) */
function syncScroll(){
  var any=document.querySelector('.sheet-overlay.on,.auth-modal,.wallet-modal,.unlock-modal,.share-modal,.card-modal,.sz-drawer.on,.adm-modal');
  document.body.style.overflow = any ? 'hidden' : '';
}

/* =====================================================================
   데모 저장소 (localStorage) — 이 기기에만 남는 가짜 회원 DB
   ===================================================================== */
var LSK='sz.db.v66', LSR='sz.ref.v66';
var DB = loadDB();
var U = (DB.cur && DB.accounts[DB.cur]) ? DB.accounts[DB.cur] : null;

function loadDB(){
  try{
    var d=JSON.parse(localStorage.getItem(LSK)||'null');
    if(d && d.accounts) return d;
  }catch(e){}
  return {cur:null, accounts:{}};
}
function saveDB(){
  try{ localStorage.setItem(LSK, JSON.stringify(DB)); }catch(e){}
  if(DB.cur && DB.accounts[DB.cur]) U=DB.accounts[DB.cur]; else U=null;
  renderHeader(); emit();
}
function findAccountByEmail(email){
  email=String(email||'').toLowerCase().trim();
  for(var k in DB.accounts){ if((DB.accounts[k].email||'')===email) return DB.accounts[k]; }
  return null;
}
function findAccountByCode(code){
  code=String(code||'').toUpperCase().trim();
  if(!code) return null;
  for(var k in DB.accounts){ if(DB.accounts[k].refCode===code) return DB.accounts[k]; }
  return null;
}
function makeAccount(o){
  var id='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  var code, guard=0;
  do{ code=randCode(6); }while(findAccountByCode(code) && guard++<20);
  var acc={
    id:id, provider:o.provider||'email', nick:o.nick||'익명의 사육사', email:o.email||'',
    pw:o.pw?hash(o.pw):'', refCode:code, referredBy:null,
    carrot:0, paw:0, unlocked:[], charged:false, createdAt:Date.now()
  };
  DB.accounts[id]=acc; DB.cur=id;
  U=acc;
  /* ?ref= 초대 코드로 들어왔으면 추천인 발도장 +1 */
  var ref=(o.ref||savedRef()||'').toUpperCase().trim();
  if(ref && ref!==code){
    var inviter=findAccountByCode(ref);
    acc.referredBy=ref;
    if(inviter){ inviter.paw+=PAW_PER_REF; }
  }
  clearSavedRef(); saveDB();
  return acc;
}

function savedRef(){ try{ return localStorage.getItem(LSR)||''; }catch(e){ return ''; } }
function clearSavedRef(){ try{ localStorage.removeItem(LSR); }catch(e){} }

/* =====================================================================
   Supabase 연동 (운영 모드) — SDK 없이 REST로 직접 호출
   ===================================================================== */
var SBS='sz.sb.session.v66';
var SB={
  url:function(){ return String(CF.SUPABASE_URL||'').replace(/\/+$/,''); },
  key:function(){ return CF.SUPABASE_ANON_KEY||''; },
  fn:function(){ return String(CF.SUPABASE_FUNCTIONS_URL||'').replace(/\/+$/,'') || (SB.url()+'/functions/v1'); },
  session:function(){ try{ return JSON.parse(localStorage.getItem(SBS)||'null'); }catch(e){ return null; } },
  setSession:function(s){ try{ s?localStorage.setItem(SBS,JSON.stringify(s)):localStorage.removeItem(SBS); }catch(e){} },
  call:function(path,opt){
    opt=opt||{};
    var h={'Content-Type':'application/json',apikey:SB.key()};
    var tk=opt.token||(SB.session()&&SB.session().access_token);
    if(tk) h.Authorization='Bearer '+tk;
    if(opt.prefer) h.Prefer=opt.prefer;
    return fetch(SB.url()+path,{method:opt.method||'GET',headers:h,body:opt.body?JSON.stringify(opt.body):undefined})
      .then(function(r){
        return r.text().then(function(t){
          var d=null; try{ d=t?JSON.parse(t):null; }catch(e){ d=t; }
          if(!r.ok){
            var m=(d&&(d.msg||d.message||d.error_description||d.error))||('HTTP '+r.status);
            var er=new Error(typeof m==='string'?m:'요청 실패'); er.status=r.status; er.data=d; throw er;
          }
          return d;
        });
      });
  },
  /* 로그인 세션 저장 + 프로필 로드 */
  adopt:function(res){
    if(!res || !res.access_token) return Promise.reject(new Error('세션이 없음. 메일함의 인증 링크를 확인해줘.'));
    SB.setSession({access_token:res.access_token, refresh_token:res.refresh_token, uid:(res.user&&res.user.id)||''});
    return SB.profile();
  },
  profile:function(){
    var s=SB.session(); if(!s||!s.uid) return Promise.reject(new Error('로그인 필요'));
    var uid=encodeURIComponent(s.uid);
    return Promise.all([
      SB.call('/rest/v1/profiles?id=eq.'+uid+'&select=*'),
      SB.call('/rest/v1/unlocked_menus?user_id=eq.'+uid+'&select=menu_id')
    ]).then(function(res){
        var p=(res[0]&&res[0][0])||null;
        if(!p) throw new Error('프로필 없음');
        var acc={
          id:p.id, provider:p.provider||'email', nick:p.nickname||'익명의 사육사', email:p.email||'',
          refCode:p.referral_code||'', referredBy:p.referred_by||null,
          carrot:p.carrots||0, paw:p.paw_stamps||0,
          unlocked:(res[1]||[]).map(function(x){ return x.menu_id; }),
          charged:!!p.ever_charged,
          createdAt:Date.parse(p.created_at||'')||Date.now()
        };
        U=acc; return acc;
      });
  }
};
if(!isDemo()){
  /* 새로고침 후 세션 복구 */
  (function(){
    var s=SB.session();
    if(s && s.access_token){ SB.profile().then(function(){ renderHeader(); emit(); }).catch(function(){}); }
    /* OAuth(카카오·구글) 리다이렉트로 돌아온 경우 #access_token=... */
    if(location.hash && location.hash.indexOf('access_token=')>=0){
      var h={}; location.hash.replace(/^#/,'').split('&').forEach(function(kv){ var p=kv.split('='); h[p[0]]=decodeURIComponent(p[1]||''); });
      if(h.access_token){
        SB.setSession({access_token:h.access_token,refresh_token:h.refresh_token||'',uid:''});
        SB.call('/auth/v1/user').then(function(u){
          var s2=SB.session(); s2.uid=u&&u.id; SB.setSession(s2);
          return SB.profile();
        }).then(function(){
          try{ history.replaceState({},'',location.pathname+location.search); }catch(e){}
          toast('입소 완료! 어서 와, '+(U?U.nick:'사육사')+' 🦁'); renderHeader(); emit();
        }).catch(function(e){ toast(e.message||'로그인 실패'); SB.setSession(null); });
      }
    }
  })();
}

/* =====================================================================
   로그인 · 회원가입 (4종)
   ===================================================================== */
/* ---------- SNS 로그인 안전 처리 ----------
   Supabase에 아직 안 붙은 provider는 에러 페이지로 튕기지 않고 안내 + 이메일 가입으로 유도 */
var _provCache=null;
function providerSettings(){
  if(_provCache) return _provCache;
  _provCache = SB.call('/auth/v1/settings').then(function(s){ return (s&&s.external)||{}; })
    .catch(function(){ return null; });
  return _provCache;
}
function showEmailFallback(msg){
  toast(msg);
  var m=$('#authModal'); if(!m) return;
  var mail=m.querySelector('#amMail'), prov=m.querySelector('.am-prov');
  if(mail) mail.hidden=false;
  if(prov) prov.classList.add('collapse');
  setTimeout(function(){ var em=m.querySelector('#amEmail'); if(em) em.focus(); },140);
}
function oauth(provider){
  if(isDemo()){ demoLogin(provider); return; }
  var redirect = location.origin + location.pathname;
  location.href = SB.url()+'/auth/v1/authorize?provider='+provider+'&redirect_to='+encodeURIComponent(redirect);
}
function oauthSafe(provider){
  if(isDemo()){ demoLogin(provider); return; }
  var label={kakao:'카카오',google:'구글',naver:'네이버'}[provider]||'SNS';
  providerSettings().then(function(e){
    if(e && e[provider]===false){
      showEmailFallback(label+' 로그인은 아직 연결 전이야. 이메일로 가입해줘!');
      return;
    }
    oauth(provider);
  });
}

function naverOAuth(){
  /* 네이버는 Supabase 기본 provider가 아니라 naver-auth Edge Function이 토큰을 검증해 세션을 발급함 */
  if(isDemo()){ demoLogin('naver'); return; }
  if(!CF.NAVER_CLIENT_ID){
    showEmailFallback('네이버 로그인은 아직 연결 전이야. 이메일로 가입해줘!');
    return;
  }
  var st=randCode(10);
  try{ sessionStorage.setItem('sz.naver.state',st); }catch(e){}
  var uri=CF.NAVER_REDIRECT_URI || (location.origin+location.pathname);
  location.href='https://nid.naver.com/oauth2.0/authorize?response_type=code'
    +'&client_id='+encodeURIComponent(CF.NAVER_CLIENT_ID)
    +'&redirect_uri='+encodeURIComponent(uri)
    +'&state='+encodeURIComponent(st);
}

/* 네이버 로그인 콜백(?code=…&state=…) 처리 — v71 */
function naverCallback(){
  var q; try{ q=new URLSearchParams(location.search); }catch(e){ return false; }
  var code=q.get('code'), state=q.get('state')||'';
  if(!code) return false;
  var saved=''; try{ saved=sessionStorage.getItem('sz.naver.state')||''; }catch(e){}
  var same = !saved || !state || saved===state;
  /* 주소에서 code·state만 지우고 ?ref= ?k= ?preview= ?admin= 같은 나머지는 남긴다 */
  try{
    var keep=new URLSearchParams(location.search);
    keep.delete('code'); keep.delete('state');
    var qs=keep.toString();
    history.replaceState({},'',location.pathname+(qs?('?'+qs):'')+(location.hash||''));
  }catch(e){}
  try{ sessionStorage.removeItem('sz.naver.state'); }catch(e){}
  if(!same){ toast('네이버 로그인 확인값이 달라. 다시 시도해줘'); return true; }
  if(isDemo()){ demoLogin('naver'); return true; }
  toast('네이버 로그인 확인 중…');
  fetch(SB.fn()+'/naver-auth',{method:'POST',
    headers:{'Content-Type':'application/json',apikey:SB.key()},
    body:JSON.stringify({code:code, state:state, ref:savedRef()||''})})
    .then(function(r){
      return r.text().then(function(t){
        var d=null; try{ d=t?JSON.parse(t):null; }catch(e){ d=t; }
        if(!r.ok){
          var m=(d&&(d.error||d.message||d.msg))||('HTTP '+r.status);
          throw new Error(typeof m==='string'?m:'네이버 로그인 실패');
        }
        return d;
      });
    })
    .then(function(res){
      if(!res||!res.access_token) throw new Error('네이버 세션이 없음');
      SB.setSession({access_token:res.access_token, refresh_token:res.refresh_token||'', uid:res.user_id||(res.user&&res.user.id)||''});
      return SB.profile();
    })
    .then(function(){
      clearSavedRef(); renderHeader(); emit();
      toast('입소 완료! 어서 와, '+(U?U.nick:'사육사')+' 🦁');
    })
    .catch(function(e){
      toast(e&&e.message?e.message:'네이버 로그인 실패');
      try{ SB.setSession(null); }catch(_){}
    });
  return true;
}

function demoLogin(provider){
  var label={kakao:'카카오',naver:'네이버',google:'구글',email:'이메일'}[provider]||'간편';
  if(provider!=='email'){
    var acc=makeAccount({provider:provider, nick:label+' 사육사', email:'demo-'+provider+'@sajuzoo.kr'});
    toast('데모 로그인 완료! (실제 SNS 연동 전 테스트 계정)');
    afterAuth();
    return acc;
  }
}

function afterAuth(){
  closeAuth();
  renderHeader(); emit();
  var fn=pendingAuth; pendingAuth=null;
  if(fn) setTimeout(fn,60);
}

var pendingAuth=null;

/* ---------- 인증 모달 ---------- */
function openAuth(mode, after){
  pendingAuth = after || null;
  var old=$('#authModal'); if(old) old.remove();
  var ref=savedRef();
  var d=document.createElement('div');
  d.id='authModal'; d.className='auth-modal';
  d.innerHTML=''+
  '<div class="am-back" id="amBack"></div>'+
  '<div class="am-box" role="dialog" aria-modal="true" aria-label="사주동물원 회원가입·로그인">'+
    '<div class="am-head">'+
      '<button type="button" class="am-x" id="amX" aria-label="닫기">✕</button>'+
      '<span class="am-tag">ZOO MEMBER</span>'+
      '<h2>3초 가입하고<br><em>내 동물 기록</em> 남기기</h2>'+
    '</div>'+
      '<p class="am-sub">본캐 기록이 저장되고, 친구 초대하면 <b>🐾 발도장</b>이 쌓여.</p>'+
      (ref?'<p class="am-ref">🎟️ 초대 코드 <b>'+esc(ref)+'</b> 로 입소 중</p>':'')+
    '<div class="am-prov">'+
      '<button type="button" class="prov kakao" data-p="kakao"><i class="pv-ico pv-kakao" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path fill="#191919" d="M12 3.5C6.477 3.5 2 6.99 2 11.29c0 2.77 1.83 5.2 4.58 6.56-.2.74-.72 2.69-.83 3.11-.13.52.19.51.4.37.16-.11 2.64-1.79 3.63-2.46.72.1 1.46.16 2.22.16 5.52 0 10-3.49 10-7.79C22 6.99 17.52 3.5 12 3.5z"/></svg></i>카카오로 3초 가입</button>'+
      '<button type="button" class="prov naver" data-p="naver"><i class="pv-ico pv-naver" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" focusable="false"><g transform="translate(12 12) scale(.88) translate(-12 -12)"><path fill="#FFFFFF" d="M16.273 12.845 7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"/></g></svg></i>네이버로 3초 가입</button>'+
      '<button type="button" class="prov google" data-p="google"><i class="pv-ico pv-google" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><g transform="scale(.5)"><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/></g></svg></i>구글로 3초 가입</button>'+
      '<button type="button" class="prov email" data-p="email"><i class="pv-ico pv-mail" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false"><rect x="2.6" y="4.6" width="18.8" height="14.8" rx="3.2"/><path d="m3.9 7.4 8.1 5.6 8.1-5.6"/></svg></i>이메일로 가입 / 로그인</button>'+
    '</div>'+
    '<div class="am-mail" id="amMail" hidden>'+
      '<div class="am-tabs" id="amTabs">'+
        '<button type="button" class="on" data-m="login">로그인</button>'+
        '<button type="button" data-m="signup">회원가입</button>'+
      '</div>'+
      '<div class="am-field"><label for="amEmail">이메일</label>'+
        '<input id="amEmail" type="email" inputmode="email" autocomplete="email" placeholder="zoo@example.com"></div>'+
      '<div class="am-pwrow" id="amPwRow">'+
        '<div class="am-field"><label for="amPw">비밀번호</label>'+
          '<input id="amPw" type="password" autocomplete="current-password" placeholder="6자 이상"></div>'+
        '<div class="am-field" id="amPw2Wrap" hidden><label for="amPw2">비밀번호 확인</label>'+
          '<input id="amPw2" type="password" autocomplete="new-password" placeholder="한 번 더"></div>'+
      '</div>'+
      '<div class="am-field" id="amNickWrap" hidden><label for="amNick">닉네임</label>'+
        '<input id="amNick" type="text" maxlength="12" placeholder="동물원에서 부를 이름"></div>'+
      '<p class="am-err" id="amErr"></p>'+
      '<button type="button" class="am-submit" id="amSubmit">로그인</button>'+
    '</div>'+
    '<p class="am-foot">'+(isDemo()
      ? '🧪 <b>데모 모드</b> · 실제 계정은 안 만들고 이 기기에만 저장해. 키만 넣으면 진짜 회원 DB로 바뀜.'
      : '가입하면 <a href="#" id="amTerms">이용약관</a>에 동의한 걸로 침. 기록은 내 지갑에 계속 남음.')+'</p>'+
  '</div>';
  document.body.appendChild(d);
  syncScroll();

  function close(){ closeAuth(); }
  d.querySelector('#amX').addEventListener('click',close);
  d.querySelector('#amBack').addEventListener('click',close);

  var mailBox=d.querySelector('#amMail'), tabs=d.querySelector('#amTabs'), err=d.querySelector('#amErr');
  var submit=d.querySelector('#amSubmit'), mode2='login';

  d.querySelectorAll('.prov').forEach(function(b){
    b.addEventListener('click',function(){
      var p=b.getAttribute('data-p');
      if(p==='email'){
        mailBox.hidden=false;
        d.querySelector('.am-prov').classList.add('collapse');
        setTimeout(function(){ d.querySelector('#amEmail').focus(); },120);
        mailBox.scrollIntoView({behavior:'smooth',block:'nearest'});
        return;
      }
      if(p==='naver'){ naverOAuth(); return; }
      oauthSafe(p);
    });
  });

  function setMode(m){
    mode2=m;
    tabs.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-m')===m); });
    d.querySelector('#amPw2Wrap').hidden = m!=='signup';
    d.querySelector('#amPwRow').classList.toggle('two', m==='signup');
    d.querySelector('#amNickWrap').hidden = m!=='signup';
    submit.textContent = m==='signup' ? '가입하고 입소하기' : '로그인';
    err.textContent='';
  }
  tabs.querySelectorAll('button').forEach(function(x){
    x.addEventListener('click',function(){ setMode(x.getAttribute('data-m')); });
  });

  submit.addEventListener('click',function(){
    var email=d.querySelector('#amEmail').value.trim();
    var pw=d.querySelector('#amPw').value;
    var pw2=d.querySelector('#amPw2').value;
    var nick=d.querySelector('#amNick').value.trim();
    err.textContent='';
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ err.textContent='이메일 모양이 좀 이상함. 다시 봐.'; return; }
    if(mode2==='signup'){
      if(pw.length<6){ err.textContent='비밀번호는 6자 이상으로 해줘.'; return; }
      if(pw!==pw2){ err.textContent='비밀번호 확인이 안 맞음.'; return; }
      if(!nick){ err.textContent='닉네임 넣어줘. 동물원에서 그렇게 부를게.'; return; }
    }else if(!pw){ err.textContent='비밀번호 넣어줘.'; return; }
    submit.disabled=true;

    if(isDemo()){
      try{
        var acc=findAccountByEmail(email);
        if(mode2==='signup'){
          if(acc && acc.pw){ throw {msg:'이 이메일은 이미 입소함. 로그인으로 가봐.'}; }
          makeAccount({provider:'email',email:email,nick:nick,pw:pw});
        }else{
          if(!acc){ throw {msg:'이 이메일로 가입한 기록이 없어. 회원가입으로 가봐.'}; }
          if(acc.pw!==hash(pw)){ throw {msg:'비밀번호가 달라. 다시 봐.'}; }
          DB.cur=acc.id; U=acc; saveDB();
        }
        afterAuth();
        toast('입소 완료! 어서 와, '+(U?U.nick:'사육사')+' 🦁');
      }catch(e){
        err.textContent=e.msg||e.message||'가입 실패';
      }finally{ submit.disabled=false; }
      return;
    }

    /* 운영 모드 */
    var req = mode2==='signup'
      ? SB.call('/auth/v1/signup',{method:'POST',body:{email:email,password:pw,data:{nickname:nick,ref:savedRef()||''}}})
      : SB.call('/auth/v1/token?grant_type=password',{method:'POST',body:{email:email,password:pw}});
    req.then(function(res){
      if(mode2==='signup' && !(res&&res.access_token)){
        closeAuth();
        toast('인증 메일 보냈어. 메일함 확인하고 링크 눌러줘');
        return;
      }
      return SB.adopt(res).then(function(){
        clearSavedRef(); afterAuth();
        toast('입소 완료! 어서 와, '+(U?U.nick:'사육사')+' 🦁');
      });
    }).catch(function(e){
      var msg=String(e.message||'실패').replace(/^.*?:\s*/,'');
      if(/프로필 없음/.test(msg) || e.status===404){
        msg='가입은 됐는데 회원 DB 표(schema.sql)가 아직 없어. 관리자에게 알려줘.';
      }
      err.textContent=msg;
    }).then(function(){ submit.disabled=false; });
  });

  setMode('login');
  if(mode==='signup') setMode('signup');
  if(mode==='email'){ mailBox.hidden=false; d.querySelector('.am-prov').classList.add('collapse'); }
}
function closeAuth(){ var m=$('#authModal'); if(m) m.remove(); syncScroll(); }
function closeWallet(){ var m=$('#walletModal'); if(m) m.remove(); syncScroll(); }
function closeUnlock(){ var m=$('#unlockModal'); if(m) m.remove(); syncScroll(); }

/* =====================================================================
   지갑 상태
   ===================================================================== */
function carrot(){ if(isAdminPass() || VIP) return adminCarrot(); return U ? (U.carrot||0) : 0; }
function paw(){ return U ? (U.paw||0) : 0; }
function unlocked(id){ if(isAdminPass() || VIP) return true; return !!(U && (U.unlocked||[]).indexOf(id)>=0); }

/* =====================================================================
   🥕 당근 충전소
   ===================================================================== */
function charge(pkgId){
  var pkg=null;
  PK.forEach(function(p){ if(p.id===pkgId) pkg=p; });
  if(!pkg) return;
  if(isAdminPass() || VIP){ toast(VIP?'🎁 3일 무료 체험 중 · 결제 없이 전부 열려 있음':'🛠 관리자 모드 · 결제 없이 유료 9종 전부 열려 있음'); return; }
  if(!U){ openAuth('login', function(){ openWallet(); }); return; }
  if(isDemo()){
    U.carrot += pkg.carrots;
    if(!U.charged){
      U.charged=true;
      /* 데모: 추천인이 이 기기에 있으면 첫 충전 보너스 지급 */
      var inv=findAccountByCode(U.referredBy||'');
      if(inv) inv.carrot += REF_BONUS;
    }
    saveDB(); toast('🧪 데모 충전 · 당근 '+pkg.carrots+'개 들어옴 (실제 결제 없음)');
    openWallet();
    return;
  }
  if(!CF.PORTONE_STORE_ID || !CF.PORTONE_CHANNEL_KEY){
    toast('포트원 키가 아직 안 붙었어. 결제창은 키 넣으면 바로 뜸.');
    return;
  }
  var who=walletPayInfo();
  if(who.err){ toast(who.err); if(who.focus){ try{ who.focus(); }catch(e){} } return; }
  savePay(who.email, who.phone);
  buyPackage(pkg, who);
}

var _po=null;
function loadPortOne(){
  if(window.PortOne) return Promise.resolve(window.PortOne);
  if(_po) return _po;
  _po=new Promise(function(res,rej){
    var s=document.createElement('script');
    s.src='https://cdn.portone.io/v2/browser-sdk.js';
    s.onload=function(){ window.PortOne ? res(window.PortOne) : rej(new Error('포트원 SDK를 못 불러옴')); };
    s.onerror=function(){ rej(new Error('포트원 SDK를 못 불러옴')); };
    document.head.appendChild(s);
  });
  return _po;
}

/* =====================================================================
   v84 · 실결제 구매자 정보 — KG이니시스 V2는 이메일·휴대폰이 필수
   ===================================================================== */
var PA_EMAIL='sz_pay_email_v1', PA_PHONE='sz_pay_phone_v1';
var PAY_PEND='sz_pay_pending_v1';
function payEmailOk(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||'').trim()); }
function payPhoneFmt(v){
  var d=String(v||'').replace(/[^0-9]/g,'');
  if(d.length===11) return d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7);
  if(d.length===10) return d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6);
  return '';
}
function savedPay(kind){
  try{ return localStorage.getItem(kind==='email'?PA_EMAIL:PA_PHONE)||''; }catch(e){ return ''; }
}
function savePay(email,phone){
  try{ localStorage.setItem(PA_EMAIL,email); localStorage.setItem(PA_PHONE,phone); }catch(e){}
}
function walletPayInfo(){
  var e=document.getElementById('wmPayEmail'), p=document.getElementById('wmPayPhone');
  var email=String((e?e.value:savedPay('email'))||'').trim();
  var phone=payPhoneFmt(p?p.value:savedPay('phone'));
  if(!payEmailOk(email)) return {err:'결제 확인서 받을 이메일을 확인해 주세요', focus:e};
  if(!phone) return {err:'휴대폰 번호를 확인해 주세요 (KG이니시스 필수)', focus:p};
  return {email:email, phone:phone};
}

function buyPackage(pkg, who){
  who=who||{email:savedPay('email'), phone:payPhoneFmt(savedPay('phone'))};
  var paymentId='sz-'+Date.now()+'-'+randCode(5).toLowerCase();
  /* 휴대폰은 결제창이 페이지를 떠났다가 돌아온다 → 돌아올 주소와 대기 정보를 남긴다 */
  try{ sessionStorage.setItem(PAY_PEND, JSON.stringify({paymentId:paymentId, packageId:pkg.id, carrots:pkg.carrots, at:Date.now()})); }catch(e){}
  loadPortOne().then(function(P){
    return P.requestPayment({
      storeId: CF.PORTONE_STORE_ID,
      channelKey: CF.PORTONE_CHANNEL_KEY,
      paymentId: paymentId,
      orderName: '사주동물원 당근 '+pkg.carrots+'개 ('+pkg.name+')',
      totalAmount: pkg.won,
      currency: 'CURRENCY_KRW',
      payMethod: CF.PORTONE_PAY_METHOD || 'CARD',
      customer: { fullName: (U&&U.nick)?U.nick:'사주동물원 이용자', email: who.email||undefined, phoneNumber: who.phone||undefined },
      redirectUrl: payReturnUrl()
    });
  }).then(function(r){
    /* 휴대폰 리디렉션 결제는 응답이 없다 → 돌아온 페이지에서 이어받는다 */
    if(!r) return null;
    if(r.code) throw new Error(r.message||'결제가 취소됐어');
    try{ sessionStorage.removeItem(PAY_PEND); }catch(e){}
    return grantCarrots(paymentId, pkg.id, pkg.carrots);
  }).then(function(res){
    if(!res) return;   /* 리디렉션 대기 */
    var got=(res && res.carrots)||pkg.carrots;
    return SB.profile().then(function(){
      toast('🥕 당근 '+got+'개 충전 완료!'); openWallet();
    });
  }).catch(function(e){
    toast(e && e.message ? e.message : '결제 실패');
  });
}
/* 결제창이 돌아올 주소 — 대문은 그대로 두고 결과만 이어받는다 */
function payReturnUrl(){
  try{ return location.origin+location.pathname+'?v=84&pay=1'; }catch(e){ return location.href; }
}
/* 서버(Edge Function)에서 포트원 결제내역 검증 → 당근 지급 */
function grantCarrots(paymentId, packageId, carrots){
  var s=SB.session();
  return fetch(SB.fn()+'/verify-payment',{
    method:'POST',
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+(s&&s.access_token||'')},
    body: JSON.stringify({paymentId:paymentId, packageId:packageId})
  }).then(function(r2){ return r2.json().then(function(d){ if(!r2.ok) throw new Error((d&&d.error)||'결제 검증 실패'); return d; }); })
    .then(function(d){ if(!d.carrots && carrots) d.carrots=carrots; return d; });
}
/* 휴대폰에서 결제하고 돌아온 경우 — 주소의 paymentId로 검증하고 당근을 넣는다 */
function payReturn(){
  var q=''; try{ q=location.search||''; }catch(e){ return; }
  if(!/[?&]paymentId=/.test(q)) return;
  var p={};
  q.replace(/^[?]/,'').split('&').forEach(function(kv){
    if(!kv) return;
    var i=kv.indexOf('='); if(i<0) return;
    try{ p[decodeURIComponent(kv.slice(0,i))]=decodeURIComponent(kv.slice(i+1).replace(/\+/g,' ')); }catch(e){}
  });
  var pid=String(p.paymentId||'');
  if(!pid) return;
  var pend=null; try{ pend=JSON.parse(sessionStorage.getItem(PAY_PEND)||'null'); }catch(e){}
  var pkgId=(pend&&pend.packageId)||'';
  var carrots=(pend&&pend.carrots)||0;
  try{ history.replaceState(null,'',location.pathname+'?v=84'); }catch(e){}
  try{ sessionStorage.removeItem(PAY_PEND); }catch(e){}
  if(p.code){ setTimeout(function(){ toast('결제를 취소했어'); },600); return; }
  if(!pkgId){ setTimeout(function(){ toast('결제는 됐어 · 당근은 문의 후 넣어줄게'); },600); return; }
  grantCarrots(pid,pkgId,carrots).then(function(d){
    var got=(d&&d.carrots)||carrots;
    return SB.profile().then(function(){
      toast('🥕 당근 '+got+'개 충전 완료!');
      if(typeof openWallet==='function') setTimeout(openWallet,500);
    });
  }).catch(function(e){
    toast((e&&e.message?e.message:'결제 확인 실패')+' · 잠시 뒤 새로고침해 봐');
  });
}

/* =====================================================================
   🐾 발도장 추천제도
   ===================================================================== */
function inviteCode(){ return U ? U.refCode : ''; }
function inviteLink(){
  if(!U) return location.origin+location.pathname;
  return location.origin+location.pathname+'?ref='+encodeURIComponent(U.refCode);
}
function exchangePaw(){
  if(!U) { openAuth(); return; }
  if(paw()<PAW_PER_CARROT){ toast('발도장 '+PAW_PER_CARROT+'개 모여야 당근 1개야. 지금 '+paw()+'개'); return; }
  if(isDemo()){
    U.paw -= PAW_PER_CARROT; U.carrot += 1; saveDB();
    toast('🐾→🥕 발도장 '+PAW_PER_CARROT+'개를 당근 1개로 바꿈');
    openWallet(); return;
  }
  SB.call('/rest/v1/rpc/exchange_paw_stamps',{method:'POST',body:{}})
    .then(function(res){
      var t=Array.isArray(res)?res[0]:res;
      toast('🐾→🥕 발도장 '+PAW_PER_CARROT+'개를 당근 1개로 바꿈');
      return SB.profile();
    }).then(function(){ openWallet(); })
    .catch(function(e){ toast(e.message||'교환 실패'); });
}

/* =====================================================================
   🔓 유료 메뉴 해금
   ===================================================================== */
function requireUnlock(menu, onOk){
  if(!menu || !menu.carrot || unlocked(menu.id)){ onOk(); return; }
  if(!U){ openAuth('login', function(){ requireUnlock(menu, onOk); }); return; }
  if(carrot() >= menu.carrot) showUnlockConfirm(menu, onOk);
  else showInsufficient(menu);
}

function showUnlockConfirm(menu, onOk){
  closeUnlock();
  var d=document.createElement('div');
  d.id='unlockModal'; d.className='unlock-modal';
  d.innerHTML=''+
  '<div class="um-back"></div>'+
  '<div class="um-box" role="dialog" aria-modal="true">'+
    '<span class="um-ico">🥕</span>'+
    '<h3>당근 '+menu.carrot+'개 써서 열까?</h3>'+
    '<p class="um-sub">'+esc(menu.title)+'</p>'+
    '<div class="um-bal"><span>지금 <b>🥕 '+carrot()+'개</b></span><span class="um-arrow">→</span>'+
      '<span>쓰고 나면 <b>🥕 '+(carrot()-menu.carrot)+'개</b></span></div>'+
    '<p class="um-note">한 번 열면 계속 볼 수 있음. 다시 사지 않아도 됨.</p>'+
    '<div class="um-btns"><button type="button" class="um-ok" id="umOk">당근 '+menu.carrot+'개 쓰고 열기</button>'+
      '<button type="button" class="um-no" id="umNo">닫기</button></div>'+
  '</div>';
  document.body.appendChild(d);
  syncScroll();
  d.querySelector('.um-back').addEventListener('click',closeUnlock);
  d.querySelector('#umNo').addEventListener('click',closeUnlock);
  d.querySelector('#umOk').addEventListener('click',function(){
    var btn=this; btn.disabled=true;
    if(isDemo()){
      if(carrot()<menu.carrot){ closeUnlock(); showInsufficient(menu); return; }
      U.carrot-=menu.carrot; if((U.unlocked||[]).indexOf(menu.id)<0) U.unlocked.push(menu.id);
      saveDB(); closeUnlock();
      toast('🥕 당근 '+menu.carrot+'개 썼어. 이제 계속 볼 수 있음');
      onOk();
      return;
    }
    SB.call('/rest/v1/rpc/unlock_menu_with_carrots',{method:'POST',body:{p_menu_id:menu.id,p_price:menu.carrot}})
      .then(function(res){
        var t=Array.isArray(res)?res[0]:res;
        if(t===false) throw new Error('당근이 부족해');
        return SB.profile();
      }).then(function(){
        closeUnlock(); toast('🥕 당근 '+menu.carrot+'개 썼어. 이제 계속 볼 수 있음'); onOk();
      }).catch(function(e){ btn.disabled=false; toast(e.message||'해금 실패'); });
  });
}

function showInsufficient(menu){
  closeUnlock();
  var need=menu.carrot-carrot();
  var d=document.createElement('div');
  d.id='unlockModal'; d.className='unlock-modal';
  d.innerHTML=''+
  '<div class="um-back"></div>'+
  '<div class="um-box" role="dialog" aria-modal="true">'+
    '<span class="um-ico">🥕</span>'+
    '<h3>당근이 '+need+'개 모자라</h3>'+
    '<p class="um-sub">'+esc(menu.title)+' · 당근 '+menu.carrot+'개 필요</p>'+
    '<div class="um-bal"><span>지금 <b>🥕 '+carrot()+'개</b></span><span class="um-arrow">→</span>'+
      '<span>필요 <b>🥕 '+menu.carrot+'개</b></span></div>'+
    '<p class="um-note">충전소에서 사거나, 친구 초대해서 🐾 발도장으로 바꿔도 됨.</p>'+
    '<div class="um-btns"><button type="button" class="um-ok" id="umGo">🥕 당근 충전소 가기</button>'+
      '<button type="button" class="um-no" id="umNo">닫기</button></div>'+
  '</div>';
  document.body.appendChild(d);
  syncScroll();
  d.querySelector('.um-back').addEventListener('click',closeUnlock);
  d.querySelector('#umNo').addEventListener('click',closeUnlock);
  d.querySelector('#umGo').addEventListener('click',function(){ closeUnlock(); openWallet(); });
}

/* =====================================================================
   지갑 / 충전소 모달
   ===================================================================== */
function pkgHTML(p,i){
  var clear=p.tag && p.tag.indexOf('올클리어')>=0;
  return '<button type="button" class="pkg'+(p.best?' best':'')+(clear?' major':'')+'" data-pkg="'+p.id+'">'+
    '<span class="pkg-name">'+esc(p.name)+(p.badge?'<b class="pkg-badge">'+esc(p.badge)+'</b>':'')+'</span>'+
    '<span class="pkg-carrot"><img class="sz-ico" src="assets/icon-carrot.png?v=84" alt="" width="16" height="16"> '+p.carrots+'<i>개</i></span>'+
    '<span class="pkg-deal">'+(p.bonus? p.add+'+'+p.bonus+' 덤 · ' : '')+'개당 '+won(p.unit)+'원</span>'+
    '<span class="pkg-won">'+won(p.won)+'원</span>'+
    (clear?'<span class="pkg-tag">'+esc(p.tag)+'</span>':'')+
  '</button>';
}

function openWallet(opt){
  closeWallet();
  var logged=!!U;
  var myPaw=logged?paw():0;
  var canEx=myPaw>=PAW_PER_CARROT;
  var d=document.createElement('div');
  d.id='walletModal'; d.className='wallet-modal';
  d.innerHTML=''+
  '<div class="wm-back"></div>'+
  '<div class="wm-box" role="dialog" aria-modal="true" aria-label="내 지갑 · 당근 충전소">'+
    '<div class="wm-head">'+
      '<button type="button" class="am-x" id="wmX" aria-label="닫기">✕</button>'+
      '<span class="wm-tag">MY ZOO WALLET</span>'+(isAdmin()?'<span class="ad-tag">ADMIN</span>':'')+
      (logged
        ? '<div class="wm-bal"><span class="wm-chip c"><img class="sz-ico" src="assets/icon-carrot.png?v=84" alt="" width="18" height="18"><b>'+carrot()+'</b></span><span class="wm-chip p"><img class="sz-ico" src="assets/icon-paw.png?v=84" alt="" width="18" height="18"><b>'+myPaw+'</b></span></div>'+
          '<p class="wm-who">'+esc(U.nick)+'님 · 당근 1개 = '+won(CARROT_WON)+'원</p>'
        : '<div class="wm-bal"><span class="wm-chip c"><img class="sz-ico" src="assets/icon-carrot.png?v=84" alt="" width="18" height="18"><b>'+carrot()+'</b></span><span class="wm-chip p"><img class="sz-ico" src="assets/icon-paw.png?v=84" alt="" width="18" height="18"><b>'+myPaw+'</b></span></div>'+
          '<p class="wm-who">'+(isAdminPass()?'관리자 모드 · 유료 9종 전체 열려 있음':VIP?'🎁 지인 전용 3일 무료 체험 (~12/17)':'로그인하면 당근이랑 발도장이 여기 쌓임')+'</p>')+
    '</div>'+
    '<div class="wm-body">'+
      (logged?'':'<button type="button" class="wm-login" id="wmLogin">로그인 / 3초 가입하고 시작하기</button>')+
      '<div class="wm-sec"><span class="wm-lb"><img class="sz-ico" src="assets/icon-carrot.png?v=84" alt="" width="18" height="18">당근 충전소</span><span class="wm-lbnote">당근 1개 = '+won(CARROT_WON)+'원</span></div>'+
      (isDemo()?'':'<div class="wm-paywho">'+
        '<p class="wm-paywho-cap">결제 확인서 받을 이메일 · 휴대폰 <i>(KG이니시스 필수)</i></p>'+
        '<div class="wm-paywho-row">'+
          '<input id="wmPayEmail" class="wm-paywho-in" type="email" inputmode="email" autocomplete="email" placeholder="이메일" value="'+esc(savedPay('email')||((U&&U.email)||''))+'">'+
          '<input id="wmPayPhone" class="wm-paywho-in" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" value="'+esc(savedPay('phone'))+'">'+
        '</div>'+
      '</div>')+
      '<div class="pkg-grid">'+PK.map(pkgHTML).join('')+'</div>'+

      '<div class="ref-card">'+
        '<div class="ref-h"><span class="ref-t"><img class="sz-ico" src="assets/icon-paw.png?v=84" alt="" width="18" height="18">발도장 추천제도</span>'+
          '<span class="ref-paw"><img class="sz-ico" src="assets/icon-paw.png?v=84" alt="" width="18" height="18"> '+(logged?myPaw:0)+'</span></div>'+
        '<p class="ref-rule">친구 하나 데려오면 <b>발도장 1개</b>. <b>3개</b> 모으면 <b>🥕 당근 1개</b>로 바꿔줌.</p>'+
        '<div class="ref-linkrow">'+
          '<input id="refLink" type="text" readonly value="'+esc(logged?inviteLink():'로그인하면 내 초대 링크 나옴')+'">'+
          '<button type="button" class="ref-copy" id="refCopy">복사</button>'+
        '</div>'+
        '<button type="button" class="ref-kakao" id="refKakao">💬 카톡으로 친구 초대</button>'+
        '<div class="ref-ex">'+
          '<div class="ref-prog">'+
            '<span class="ref-dots">'+(logged?pawDots(canEx?PAW_PER_CARROT:myPaw):'○○○')+'</span>'+
            '<span class="ref-cnt"><b>'+(logged?(canEx?PAW_PER_CARROT:myPaw):0)+'</b>/'+PAW_PER_CARROT+'</span>'+
          '</div>'+
          '<button type="button" class="ref-btn" id="refEx"'+(canEx&&logged?'':' disabled')+'>🥕 당근 1개로 교환</button>'+
        '</div>'+
        '<ul class="ref-tips">'+
          '<li>친구 가입 1명 = 🐾 1개 <b>(한도 없음)</b></li>'+
          '<li>초대한 친구가 <b>처음 충전</b>하면 🥕 당근 1개 보너스</li>'+
        '</ul>'+
      '</div>'+

      (isDemo()
        ? '<div class="demo-box">'+
            '<b>🧪 데모 모드</b>'+
            '<p>지금은 키 연결 전이라 결제·가입이 이 기기에만 저장됨. 아래로 흐름만 미리 눌러봐.</p>'+
            '<div class="demo-btns">'+
              '<button type="button" data-demo="paw">친구 가입 +1🐾</button>'+
              '<button type="button" data-demo="bonus">친구 첫충전 +1🥕</button>'+
            '</div>'+
          '</div>'
        : '')+
    '</div>'+
    (logged?'<div class="wm-foot"><button type="button" class="wm-out" id="wmOut">로그아웃</button></div>':'')+
  '</div>';
  document.body.appendChild(d);
  syncScroll();

  /* 드로어 '발도장 친구초대' → 지갑을 열고 추천 섹션으로 바로 스크롤 */
  if(opt && opt.focus==='ref'){
    var rc=d.querySelector('.ref-card');
    if(rc) setTimeout(function(){
      try{ rc.scrollIntoView({block:'center',behavior:'smooth'}); }catch(e){ rc.scrollIntoView(); }
      rc.classList.add('flash');
      setTimeout(function(){ rc.classList.remove('flash'); },1800);
    },90);
  }

  d.querySelector('#wmX').addEventListener('click',closeWallet);
  d.querySelector('.wm-back').addEventListener('click',closeWallet);

  d.querySelectorAll('[data-pkg]').forEach(function(b){
    b.addEventListener('click',function(){ charge(b.getAttribute('data-pkg')); });
  });

  var lk=d.querySelector('#wmLogin');
  if(lk) lk.addEventListener('click',function(){ closeWallet(); openAuth('login', function(){ openWallet(); }); });

  var cp=d.querySelector('#refCopy');
  if(cp) cp.addEventListener('click',function(){
    if(!U){ openAuth(); return; }
    copyText(inviteLink()).then(function(){ toast('내 초대 링크 복사됨 · 친구한테 붙여넣어 줘'); })
      .catch(function(){ window.prompt('내 초대 링크', inviteLink()); });
  });

  /* 카톡으로 초대 — 결과 공유와 같은 카드(Kakao.Share)를 쓴다. 안 되면 OS 공유 → 복사 */
  var rk=d.querySelector('#refKakao');
  if(rk) rk.addEventListener('click',function(){
    if(!U){ openAuth(); return; }
    var link=inviteLink();
    var msg='친구 초대하고 발도장 받자 🐾 내 사주 본캐는 동물원에서 나옴ㅋㅋ';
    var K=window.SZKAKAO;
    if(K && K.share({
      title:'사주동물원 · 친구 초대',
      desc:'생년월일만 넣으면 3초 만에 본캐 나옴ㅋㅋ 너도 해봐!',
      imgUrl:K.assetBase+'t-kong-clean.jpg',
      url:link,
      btnText:'나도 본캐 찾기'
    })) return;
    if(navigator.share){
      navigator.share({ title:'사주동물원 · 친구 초대', text:msg, url:link })
        .catch(function(){});
      return;
    }
    copyText(msg+' '+link).then(function(){ toast('초대 멘트+링크 복사됨 · 카톡에 붙여넣어 줘'); })
      .catch(function(){ window.prompt('초대 링크', link); });
  });

  var ex=d.querySelector('#refEx');
  if(ex) ex.addEventListener('click',exchangePaw);

  d.querySelectorAll('[data-demo]').forEach(function(b){
    b.addEventListener('click',function(){
      if(!U){ openAuth(); return; }
      var k=b.getAttribute('data-demo');
      if(k==='paw'){ U.paw+=PAW_PER_REF; saveDB(); toast('🧪 데모 · 친구 가입 1명 → 🐾 발도장 +1'); }
      else { U.carrot+=REF_BONUS; saveDB(); toast('🧪 데모 · 친구 첫 충전 보너스 → 🥕 +1'); }
      openWallet();
    });
  });

  var out=d.querySelector('#wmOut');
  if(out) out.addEventListener('click',function(){
    logout(); closeWallet(); toast('로그아웃했어. 또 봐 🦁');
  });
}

/* 로그아웃 (드로어·지갑 공용) */
function logout(){
  DB.cur=null; U=null;
  if(!isDemo()){ try{ SB.setSession(null); }catch(e){} }
  if(OWNER){   /* 대표 계정 로그아웃 → 관리자 모드도 같이 내려서 손님 화면으로 */
    OWNER=false; OWNER_SEEN=''; OWNER_OFF=false; ADMIN=false; ADMINPASS=true;
    lsWrite(OWNER_KEY,null); lsWrite(ADMIN_KEY,null); lsWrite(ADMINPASS_KEY,null);
  }
  saveDB(); renderHeader(); emit();
}

function pawDots(filled){
  var m=Math.max(0,Math.min(PAW_PER_CARROT, filled|0)), o='';
  for(var i=0;i<PAW_PER_CARROT;i++) o+=(i<m?'●':'○');
  return o;
}

/* =====================================================================
   상단 헤더 (내 당근 / 로그인)
   ===================================================================== */
function renderHeader(){
  autoOwner();
  var b=$('#szWalletChip'); if(!b) return;
  b.className='wallet-btn'+(U?' on':'')+(isAdmin()?' admin':'');
  b.setAttribute('aria-label', isAdmin()
    ? '관리자 모드 · 당근 '+carrot()+'개, 발도장 '+paw()+'개 · 누르면 지갑'
    : (U ? '내 지갑 열기. 당근 '+carrot()+'개, 발도장 '+paw()+'개' : '로그인하고 내 당근·발도장 보기'));
  b.innerHTML='<span class="wb-chip c"><img class="sz-ico" src="assets/icon-carrot.png?v=84" alt="" width="18" height="18"><b>'+carrot()+'</b></span>'+
    '<span class="wb-sep" aria-hidden="true"></span>'+
    '<span class="wb-chip p"><img class="sz-ico" src="assets/icon-paw.png?v=84" alt="" width="18" height="18"><b>'+paw()+'</b></span>';
  renderAdminBtn();
  renderAdminQuick();
}

/* 헤더 지갑 칩 옆 · 드로어 상단의 🛠 관리자 바로가기 버튼 */
function renderAdminQuick(){
  var q=$('#szAdminQuick');
  if(q){ q.hidden=!isAdmin(); q.style.display=isAdmin()?'':'none'; }
  var dd=$('#szDrAdmin');
  if(dd){ dd.hidden=!isAdmin(); dd.style.display=isAdmin()?'':'none'; }
}

/* 푸터 맨 아래 작은 '관리자' 링크 상태 */
function renderAdminBtn(){
  var a=$('#szAdminBtn'); if(!a) return;
  a.textContent = isAdmin() ? '관리자 ON' : '관리자';
  a.classList.toggle('on', isAdmin());
  a.setAttribute('aria-label', isAdmin() ? '관리자 패널 열기' : '관리자 모드 비밀번호 입력');
}

/* =====================================================================
   🛠 관리자 모드 · 관리자 패널 — v70
   ===================================================================== */
function setAdmin(on,silent){
  ADMIN=!!on;
  OWNER_OFF = !ADMIN;
  lsWrite(ADMIN_KEY, ADMIN?'1':null);
  if(!ADMIN) lsWrite(ADMINPASS_KEY,null);
  renderHeader(); emit();
  if(!silent) toast(ADMIN?'🛠 대표 관리자 모드 ON':'손님 시점으로 전환했어 · 결제창·잠금 화면 그대로 보임');
}
function setAdminPass(on,silent){
  ADMINPASS=!!on; OWNER_OFF = !ADMINPASS; lsWrite(ADMINPASS_KEY, ADMINPASS?'1':'0');
  renderHeader(); emit();
  if(!silent) toast(ADMINPASS?'유료 9종 무료 패스 ON':'무료 패스 OFF · 잠금 화면으로 보임');
}

/* 비밀번호 입력창 */
function openAdminGate(){
  var old=$('#adminGate'); if(old) old.remove();
  var d=document.createElement('div');
  d.id='adminGate'; d.className='adm-modal';
  d.innerHTML=''+
  '<div class="adm-back" id="agBack"></div>'+
  '<div class="adm-box sm" role="dialog" aria-modal="true" aria-label="관리자 모드 비밀번호">'+
    '<div class="adm-head"><span class="adm-tag">ADMIN ONLY</span><button type="button" class="am-x" id="agX" aria-label="닫기">✕</button></div>'+
    '<span class="adm-lock" aria-hidden="true">🔐</span>'+
    '<h3>관리자 모드</h3>'+
    '<p class="adm-sub">대표 전용 운영 화면이야.<br>회원 명단과 DB 상태를 여기서 봐.</p>'+
    '<input id="agPw" class="adm-input" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="비밀번호">'+
    '<p class="adm-err" id="agErr"></p>'+
    '<button type="button" class="adm-go" id="agGo">들어가기</button>'+
  '</div>';
  document.body.appendChild(d); syncScroll();
  var pw=d.querySelector('#agPw'), err=d.querySelector('#agErr');
  function close(){ d.remove(); syncScroll(); }
  d.querySelector('#agX').addEventListener('click',close);
  d.querySelector('#agBack').addEventListener('click',close);
  function submit(){
    if(String(pw.value||'').trim()===ADMIN_PW){
      close(); setAdmin(true,true); setAdminPass(true,true);
      toast('🛠 대표 관리자 모드 ON');
      openAdminPanel();
    }else{
      err.textContent='비밀번호가 달라. 다시 넣어봐.';
      pw.value=''; pw.focus();
    }
  }
  d.querySelector('#agGo').addEventListener('click',submit);
  pw.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); submit(); } });
  setTimeout(function(){ try{ pw.focus({preventScroll:true}); }catch(e){} },150);
}

function demoUsersHTML(){
  var ks=Object.keys((DB&&DB.accounts)||{});
  if(!ks.length) return '<p class="adm-empty">이 브라우저 데모 DB엔 아직 가입자가 없어. (데모 가입은 이 기기에만 쌓임)</p>';
  ks.sort(function(a,b){ return (DB.accounts[b].createdAt||0)-(DB.accounts[a].createdAt||0); });
  return '<ul class="adm-users">'+ks.map(function(k){
    var a=DB.accounts[k]||{};
    var when=a.createdAt? new Date(a.createdAt).toLocaleDateString('ko-KR') : '';
    return '<li>'+
      '<b>'+esc(a.nick||'익명의 사육사')+'</b>'+
      '<span>'+esc(a.email||a.provider||'')+'</span>'+
      '<em>🥕 '+(a.carrot||0)+' · 🐾 '+(a.paw||0)+' · 해금 '+((a.unlocked||[]).length)+'종'+(when?' · '+when:'')+'</em>'+
    '</li>';
  }).join('')+'</ul>';
}

/* 관리자 패널 — v71 (대표 운영 화면) */
function openAdminPanel(){
  var old=$('#adminPanel'); if(old) old.remove();
  var dash=String(CF.SUPABASE_DASHBOARD||('https://supabase.com/dashboard/project/'+(CF.SUPABASE_PROJECT_REF||''))).replace(/\/+$/,'')+'/editor';
  var d=document.createElement('div');
  d.id='adminPanel'; d.className='adm-modal';
  d.innerHTML=''+
  '<div class="adm-back" id="apBack"></div>'+
  '<div class="adm-box wide" role="dialog" aria-modal="true" aria-label="대표 관리자 패널">'+
    '<div class="adm-head"><span class="adm-tag">ADMIN</span><button type="button" class="am-x" id="apX" aria-label="닫기">✕</button></div>'+
    '<h3>👑 대표 관리자 (스앤빅)</h3>'+
    '<p class="adm-sub">회원 및 서비스 운영 현황</p>'+

    '<p class="adm-sect">회원 DB</p>'+
    '<div class="adm-mode">'+(isDemo()
      ? '지금 <b>데모 모드</b> · Supabase 키를 넣으면 실제 회원 DB로 바뀜'
      : '지금 <b>운영 모드</b> · Supabase llmheszmnqzvyteufafy 연결됨')+'</div>'+
    '<div class="adm-dbstate" id="admDbState">회원 DB 상태 확인 중…</div>'+
    '<div class="adm-dbrow">'+
      '<button type="button" class="adm-db" id="admUsers">회원 명단 조회</button>'+
      '<a class="adm-dash" href="'+esc(dash)+'" target="_blank" rel="noopener">Supabase DB 열기 ↗</a>'+
    '</div>'+
    '<div class="adm-dbout" id="admDbOut">'+(isDemo()?demoUsersHTML():'<p class="adm-note">버튼을 누르면 가입한 사육사 명단이 여기 뜬다. (대표 계정으로 로그인한 상태에서만 열림)</p>')+'</div>'+

    '<div class="adm-foot"><button type="button" class="adm-off" id="admOff">손님 시점으로 전환</button></div>'+
  '</div>';
  document.body.appendChild(d); syncScroll();
  var close=function(){ d.remove(); syncScroll(); };
  d.querySelector('#apX').addEventListener('click',close);
  d.querySelector('#apBack').addEventListener('click',close);
  var ub=d.querySelector('#admUsers');
  if(ub) ub.addEventListener('click',loadAdminUsers);
  d.querySelector('#admOff').addEventListener('click',function(){ setAdmin(false); close(); });
  checkDbState(dash);
}

/* 회원 DB(profiles 테이불) 준비 상태 점검 */
function checkDbState(dash){
  var el=$('#admDbState'); if(!el) return;
  if(isDemo()){ el.innerHTML='<b>데모 모드</b> · 이 브라우저에만 쌓이는 가짜 회원 DB'; return; }
  fetch(SB.url()+'/rest/v1/profiles?select=id&limit=1',{
    headers:{apikey:SB.key(),Authorization:'Bearer '+SB.key()}
  }).then(function(r){
    return r.text().then(function(t){ var j=null; try{ j=JSON.parse(t); }catch(e){ j=t; } return {ok:r.ok,status:r.status,j:j}; });
  }).then(function(o){
    if(o.ok){ el.innerHTML='<b class="ok">✓ 회원 DB 연결됨</b> · profiles 테이블 정상'; return; }
    var code=(o.j&&o.j.code)||'';
    if(o.status===401 || o.status===403 || code==='42501' || code==='PGRST301'){
      el.innerHTML='<b class="ok">✓ 회원 DB 연결됨</b> · profiles 테이블 있음 (회원 권한으론 로그인해야 읽힘)';
      return;
    }
    if(o.status===404 || code==='PGRST205'){
      el.innerHTML='<b class="warn">⚠ profiles 테이블 없음</b> · supabase/schema.sql을 SQL Editor에서 한 번 실행해야 이메일 가입이 끝까지 돼.<br>'+
        '<a class="adm-dash sm" href="'+esc(dash.replace(/\/editor$/,''))+'/sql/new" target="_blank" rel="noopener">SQL Editor 열기 ↗</a>';
      return;
    }
    el.innerHTML='<b class="warn">⚠ 확인 실패</b> · HTTP '+o.status;
  }).catch(function(){ el.innerHTML='<b class="warn">⚠ 회원 DB에 못 붙음</b> · 키·네트워크 확인'; });
}

/* 회원 명단 조회 — naver-auth 옆에 둔 admin-users 함수(대표 계정 전용) — v71 */
function loadAdminUsers(){
  var out=$('#admDbOut'); if(!out) return;
  if(isDemo()){ out.innerHTML=demoUsersHTML(); return; }
  var s=SB.session();
  if(!s || !s.access_token){
    out.innerHTML='<p class="adm-warn">대표 계정으로 로그인하면 명단이 열려.</p>'+
      '<p class="adm-note">로그인 버튼으로 haj00011000@gmail.com 같은 대표 메일로 들어오면, 이 화면이 바로 관리자 모드로 바뀌고 명단도 보임.</p>';
    return;
  }
  out.innerHTML='<p class="adm-note">회원 명단 불러오는 중…</p>';
  fetch(SB.fn()+'/admin-users',{
    method:'POST',
    headers:{'Content-Type':'application/json',apikey:SB.key(),Authorization:'Bearer '+s.access_token},
    body:JSON.stringify({limit:200})
  }).then(function(r){
    return r.text().then(function(t){
      var j=null; try{ j=t?JSON.parse(t):null; }catch(e){ j=t; }
      if(!r.ok){
        var m=(j&&(j.error||j.message||j.msg))||('HTTP '+r.status);
        var er=new Error(typeof m==='string'?m:'명단을 못 불렀어'); er.status=r.status; throw er;
      }
      return j;
    });
  }).then(function(j){
    var list=(j&&(j.users||j.profiles||j.data))||[];
    if(!list.length){
      out.innerHTML='<p class="adm-empty">아직 가입한 사육사가 0명이야. 첫 회원을 기다리는 중 🦁</p>';
      return;
    }
    var total=(j&&j.total)||list.length;
    out.innerHTML='<p class="adm-note"><b>총 '+total+'명</b>'+(j&&j.viewer?' · '+esc(j.viewer):'')+'</p>'+
      '<ul class="adm-users">'+list.map(function(u){
        var when=u.created_at?String(u.created_at).slice(0,10):'';
        return '<li><b>'+esc(u.nickname||'익명의 사육사')+'</b>'+
          '<span>'+esc(u.email||'')+(u.provider?' · '+esc(u.provider):'')+'</span>'+
          '<em>🥕 '+(u.carrots||0)+' · 🐾 '+(u.paw_stamps||0)+(when?' · '+when:'')+'</em></li>';
      }).join('')+'</ul>';
  }).catch(function(e){
    var em=String((e&&e.message)||e);
    if(e&&e.status===403){
      out.innerHTML='<p class="adm-warn">대표 계정으로 로그인해야 볼 수 있어.</p>'+
        '<p class="adm-note">지금 로그인한 계정은 대표 계정이 아니거나 로그인 전이야.</p>';
      return;
    }
    if(/Failed to fetch|NetworkError|Load failed/i.test(em)) em='함수 응답이 없어';
    out.innerHTML='<p class="adm-warn">명단을 못 불러와.</p>'+
      '<p class="adm-note">잠시 뒤 다시 누르거나 위 <b>Supabase DB 열기</b>로 직접 보셈.</p>'+
      '<p class="adm-note dim">'+esc(em)+'</p>';
  });
}

/* =====================================================================
   이벤트 리스너 (app.js가 메뉴 배지 갱신에 사용)
   ===================================================================== */
var listeners=[];
function emit(){ listeners.forEach(function(f){ try{ f(); }catch(e){ console.warn(e); } }); }

/* =====================================================================
   부트
   ===================================================================== */
function boot(){
  /* ?ref= 초대 코드 기억 → 가입 시 발도장 +1 */
  var m=location.search.match(/[?&]ref=([A-Za-z0-9]+)/);
  if(m && !U){
    try{ localStorage.setItem(LSR, m[1].toUpperCase()); }catch(e){}
    setTimeout(function(){ toast('🎟️ 친구 초대 코드로 접속함 · 가입하면 친구한테 🐾 발도장 +1'); },900);
  }
  /* 네이버 로그인 콜백이면 ?code=&state= 를 교환해서 로그인 처리 */
  naverCallback();
  /* 휴대폰 결제 후 돌아온 경우 — 검증하고 당근 지급 */
  try{ payReturn(); }catch(e){}
  var b=$('#szWalletChip');
  if(b) b.addEventListener('click',function(){ (U||isAdmin())?openWallet():openAuth('login',function(){ openWallet(); }); });
  /* 푸터 맨 아래 '관리자' · ?admin=0000 · ?preview=1 */
  var ab=$('#szAdminBtn');
  if(ab) ab.addEventListener('click',function(){ isAdmin()?openAdminPanel():openAdminGate(); });
  /* 헤더 지갑 칩 옆 🛠 관리자 버튼 */
  var qb=$('#szAdminQuick');
  if(qb) qb.addEventListener('click',function(){ isAdmin()?openAdminPanel():openAdminGate(); });
  renderHeader();
  /* 다른 탭에서 로그인/충전하면 맞춰 갱신 */
  window.addEventListener('storage',function(e){
    if(e.key===LSK){ DB=loadDB(); U=DB.cur?DB.accounts[DB.cur]:null; renderHeader(); emit(); }
  });
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
else boot();

/* =====================================================================
   공개 API
   ===================================================================== */
window.SZACC={
  isDemo:isDemo,
  user:function(){ return U?{nick:U.nick,email:U.email,provider:U.provider,code:U.refCode}:null; },
  carrot:carrot,
  paw:paw,
  unlocked:unlocked,
  isAdmin:isAdmin,
  isAdminPass:isAdminPass,
  isOwnerEmail:isOwnerEmail,
  setAdmin:setAdmin,
  setAdminPass:setAdminPass,
  panel:openAdminPanel,
  gate:openAdminGate,
  packages:PK,
  carrotWon:CARROT_WON,
  openAuth:openAuth,
  openWallet:openWallet,
  closeWallet:closeWallet,
  logout:logout,
  requireUnlock:requireUnlock,
  exchangePaw:exchangePaw,
  inviteLink:inviteLink,
  on:function(fn){ listeners.push(fn); },
  refresh:function(){ renderHeader(); emit(); }
};
})();
