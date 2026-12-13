/* =====================================================================
   사주동물원 v2 — 앱 로직
   ===================================================================== */
(function(){
'use strict';
var S = window.SZ, Z = window.SZOO;
var $ = function(s,r){ return (r||document).querySelector(s); };
var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

var state = { ctx:null, input:null, preview:/[?&]preview=1/.test(location.search), pending:null };

/* ---------------- 유틸 ---------------- */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function pad2(n){ return (n<10?'0':'')+n; }

/* 오행 컬러 (0목 1화 2토 3금 4수) */
var ELS = [
  {c:'#0FA34A', f:'#22E55D', t:'#E8FBF0', bd:'#BFF0D2'},
  {c:'#FF2E93', f:'#FF2E93', t:'#FFE8F3', bd:'#FFC6DE'},
  {c:'#5E7A00', f:'#B8FF2E', t:'#F1FFD9', bd:'#DDFFA8'},
  {c:'#2E7BFF', f:'#2E7BFF', t:'#E6F4FF', bd:'#C2E2FF'},
  {c:'#0F172A', f:'#0F172A', t:'#EEF1F8', bd:'#D6DCE9'}
];
var BR_MAIN = [9,5,0,1,4,2,3,5,6,7,4,8];

/* ---------------- 원국 컨텍스트 ---------------- */
function buildCtx(input, R){
  var stems=[R.yIdx%10, R.mIdx%10, R.dStem], brs=[R.yIdx%12, R.mIdx%12, R.dBranch];
  if(R.hIdxP!==null&&R.hIdxP!==undefined){ stems.push(R.hIdxP%10); brs.push(R.hIdxP%12); }

  var gc={'비겁':0,'식상':0,'재성':0,'관성':0,'인성':0};
  var gmap={'비견':'비겁','겁재':'비겁','식신':'식상','상관':'식상','편재':'재성','정재':'재성',
            '편관':'관성','정관':'관성','편인':'인성','정인':'인성'};
  for(var i=0;i<stems.length;i++){ if(i===2) continue; gc[gmap[S.tenGod(R.dStem,stems[i])]]++; }
  for(var j=0;j<brs.length;j++){ gc[gmap[S.tenGod(R.dStem,BR_MAIN[brs[j]])]]++; }

  var topGod='비겁', tv=-1;
  for(var k in gc){ if(gc[k]>tv){ tv=gc[k]; topGod=k; } }

  var pct=R.pct, maxEl=0, minEl=0;
  for(var e=1;e<5;e++){ if(pct[e]>pct[maxEl]) maxEl=e; if(pct[e]<pct[minEl]) minEl=e; }

  var animal=Z.animalFor(R.dStem);
  var ctx={ input:input, R:R, name:input.name, animal:animal, gc:gc, topGod:topGod,
            maxEl:maxEl, minEl:minEl, pct:pct, preview:state.preview };

  ctx.mate=Z.animalsOfEl((animal.el+4)%5);
  ctx.rival=Z.animalsOfEl((animal.el+3)%5);
  return ctx;
}

/* ---------------- 폼 ---------------- */
function fillSelects(){
  var y=$('#f-year'), m=$('#f-month'), d=$('#f-day');
  var now=new Date().getFullYear();
  var ys='<option value="">년</option>';
  for(var i=now;i>=1930;i--) ys+='<option value="'+i+'">'+i+'</option>';
  y.innerHTML=ys;
  var ms='<option value="">월</option>';
  for(var j=1;j<=12;j++) ms+='<option value="'+j+'">'+j+'</option>';
  m.innerHTML=ms;
  var ds='<option value="">일</option>';
  for(var k=1;k<=31;k++) ds+='<option value="'+k+'">'+k+'</option>';
  d.innerHTML=ds;
}

function isLeapY(y){ return (y%4===0&&y%100!==0)||y%400===0; }
function daysIn(y,m){ return [31,(isLeapY(y)?29:28),31,30,31,30,31,31,30,31,30,31][m-1]; }

function readForm(){
  var name=$('#f-name').value.trim();
  var y=+$('#f-year').value, m=+$('#f-month').value, d=+$('#f-day').value;
  var cal=$('#f-cal').getAttribute('data-cal')||'solar';
  var leap=$('#f-leap').classList.contains('on');
  var hv=$('#f-hour').value;
  var g=$('#f-gender').getAttribute('data-g')||'f';
  var err=$('#f-err');
  err.textContent='';
  if(!name){ err.textContent='이름은 넣어야 분류표 나옴. (닉네임도 됨)'; $('#f-name').focus(); return null; }
  if(!y||!m||!d){ err.textContent='생년월일 다 골라줘. 그거 없이는 사육사도 못 봄.'; return null; }
  if(y<1900||y>2100){ err.textContent='1900~2100년 사이만 됨.'; return null; }
  if(cal==='solar'&&d>daysIn(y,m)){ err.textContent='그 달에 '+d+'일은 없음. 다시 봐.'; return null; }
  if(cal==='lunar'&&d>30){ err.textContent='음력은 29일이나 30일까지임.'; return null; }

  var sy=y, sm=m, sd=d, lunarAdj=null;
  if(cal==='lunar'){
    try{
      var so=S.lunarToSolar(y,m,d,leap);
      if(!so||!so.y||so.y<1900) throw 0;
      sy=so.y; sm=so.m; sd=so.d; lunarAdj=so;
    }catch(e){ err.textContent='음력 날짜를 못 바꿈. 양력/윤달 다시 확인해줘.'; return null; }
  }
  var hasTime = hv!=='';
  return {
    name:name, y:sy, m:sm, d:sd, solarY:y, solarM:m, solarD:d,
    cal:cal, leap:leap, lunarAdj:lunarAdj,
    hasTime:hasTime, hourIndex:hasTime?+hv:0, gender:g, tsoff:hasTime?-30:0
  };
}

function computeFrom(inp){
  var R=S.computeSaju({y:inp.y,m:inp.m,d:inp.d,hasTime:inp.hasTime,hourIndex:inp.hourIndex,gender:inp.gender,tsoff:inp.tsoff});
  return buildCtx(inp,R);
}

/* ---------------- 렌더 ---------------- */
var HOUR_LABEL=['자시 (23:00~00:59)','축시 (01:00~02:59)','인시 (03:00~04:59)','묘시 (05:00~06:59)',
  '진시 (07:00~08:59)','사시 (09:00~10:59)','오시 (11:00~12:59)','미시 (13:00~14:59)',
  '신시 (15:00~16:59)','유시 (17:00~18:59)','술시 (19:00~20:59)','해시 (21:00~22:59)'];

function pillarHTML(ctx){
  var R=ctx.R, cols=[
    {lb:'년주', idx:R.yIdx},
    {lb:'월주', idx:R.mIdx},
    {lb:'일주', idx:R.dIdx},
    {lb:'시주', idx:R.hIdxP}
  ];
  var h='';
  cols.forEach(function(c,i){
    var isDay=(i===2);
    if(c.idx===null||c.idx===undefined){
      h+='<div class="pz unknown"><span class="pz-lb">'+c.lb+'</span><span class="pz-na">시간 모름</span></div>';
      return;
    }
    var st=c.idx%10, br=c.idx%12;
    var es=ELS[S.STEM_EL[st]];
    var god=isDay?'나':S.tenGod(R.dStem,st);
    h+='<div class="pz'+(isDay?' me':'')+'" style="background:'+es.t+';border-color:'+(isDay?'#111111':es.bd)+'">'+
        '<span class="pz-lb">'+c.lb+'</span>'+
        '<span class="pz-god">'+god+'</span>'+
        '<span class="pz-han" style="color:'+es.c+'">'+S.STEM_HAN[st]+S.BR_HAN[br]+'</span>'+
        '<span class="pz-ko">'+S.STEM_KO[st]+S.BR_KO[br]+' · '+S.BR_ANIMAL[br]+'</span>'+
      '</div>';
  });
  return h;
}

function barsHTML(ctx){
  var pct=ctx.pct, h='';
  for(var i=0;i<5;i++){
    var es=ELS[i];
    h+='<div class="bar-row">'+
        '<span class="bar-dot" style="background:'+es.t+';color:'+es.c+'">'+S.EL_HAN[i]+'</span>'+
        '<span class="bar-lb">'+S.EL_KO[i]+'</span>'+
        '<span class="bar-track"><span class="bar-fill" style="width:'+Math.max(2,pct[i])+'%;background:'+es.f+'"></span></span>'+
        '<span class="bar-v">'+pct[i]+'%</span>'+
      '</div>';
  }
  return h;
}

function strengthInfo(R){
  if(R.strength==='강') return {ch:'강', txt:'신강 · 기운 셈'};
  if(R.strength==='약') return {ch:'약', txt:'신약 · 기운 약함'};
  return {ch:'중', txt:'중화 · 반반'};
}

function renderResult(ctx){
  var a=ctx.animal, R=ctx.R, J=Z.buildJournal(ctx);
  var st=strengthInfo(R);
  var media = a.video
    ? '<video id="heroMedia" src="assets/'+a.video+'" poster="assets/'+a.file+'" autoplay muted loop playsinline webkit-playsinline></video>'
    : '<img id="heroMedia" src="assets/'+a.file+'" alt="'+esc(a.name)+'">';

  var birthLine = ctx.input.cal==='lunar'
    ? '음력 '+ctx.input.solarY+'.'+pad2(ctx.input.solarM)+'.'+pad2(ctx.input.solarD)+(ctx.input.leap?' (윤달)':'')+
      ' → 양력 '+R.y+'.'+pad2(R.m)+'.'+pad2(R.d)
    : '양력 '+R.y+'.'+pad2(R.m)+'.'+pad2(R.d);

  var html=''+
  '<div class="ticket" id="ticket">'+
    '<div class="ticket-top">'+
      '<span class="tk-no">개체번호 SZ-'+String(1000+(R.dIdx*7+R.yIdx)%9000)+'</span>'+
      '<span class="tk-stamp">입소 완료</span>'+
    '</div>'+
    '<div class="media-wrap">'+media+
      '<span class="media-tag">'+esc(a.zoo)+'</span>'+
    '</div>'+
    '<div class="tk-body">'+
      '<div class="tk-code" style="color:'+ELS[a.el].c+'">'+S.STEM_HAN[R.dStem]+' '+S.EL_HAN[R.dayEl]+' · '+a.ko+'</div>'+
      '<h2 class="tk-name">'+esc(a.name)+'</h2>'+
      '<div class="tk-kw">'+a.kw.map(function(k){return '<span>#'+k+'</span>';}).join('')+'</div>'+
      '<p class="tk-meta">'+esc(ctx.name)+' · '+birthLine+' · '+(ctx.input.hasTime?HOUR_LABEL[ctx.input.hourIndex]:'시간 모름')+' · '+(ctx.input.gender==='f'?'여성':'남성')+'</p>'+
    '</div>'+
    '<div class="quote"><span class="q-mark">“</span>'+esc(J.oneLine)+'</div>'+
    '<div class="share-row">'+
      '<button class="btn-sm" id="btnSave">결과 카드 저장</button>'+
      '<button class="btn-sm" id="btnShare">결과 링크 공유</button>'+
    '</div>'+
  '</div>'+

  '<section class="log" id="journal">'+
    '<div class="sec-head">'+
      '<span class="sec-tag c-navy"><i class="st-ico">🆓</i>FREE</span>'+
      '<h3>나란 동물 팩폭 일지</h3>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>🀄 사주 4글자</span>'+
        '<span class="badge'+(ctx.input.hasTime?'':' ghost')+'">'+(ctx.input.hasTime?'원국 완성':'시주 비어 있음')+'</span></div>'+
      '<div class="pz-grid">'+pillarHTML(ctx)+'</div>'+
      '<p class="pz-note">'+ (ctx.input.hasTime?'일간(나)은 세 번째 칸. 나머지 세 글자가 나를 둘러싼 판임.':
        '시간을 몰라서 시주 칸이 빔. 큰 방향은 맞는데 뒷문 하나는 열어둔 셈임.') +'</p>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>🔥 갓생력</span><span class="str"><i class="str-c">'+st.ch+'</i>'+st.txt+'</span></div>'+
      barsHTML(ctx)+
      '<p class="card-note">가장 센 기운 <b style="color:'+ELS[ctx.maxEl].c+'">'+S.EL_KO[ctx.maxEl]+'</b> · 가장 비어 있는 기운 <b style="color:'+ELS[ctx.minEl].c+'">'+S.EL_KO[ctx.minEl]+'</b>. '+
      '이 두 개만 알아도 이 개체가 왜 그러는지 절반은 설명됨.</p>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>✨ 본캐 바이브</span><span class="badge ghost">'+esc(a.zoo)+'</span></div>'+
      J.paras.slice(0,2).map(function(p){return '<p class="body-p">'+esc(p)+'</p>';}).join('')+
    '</div>'+

    '<div class="two">'+
      '<div class="card mini"><div class="card-h"><span>💚 갓생 포인트</span></div><ul class="ul good">'+
        J.good.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>'+
      '<div class="card mini"><div class="card-h"><span>💣 킹받는 포인트</span></div><ul class="ul bad">'+
        J.bad.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>💞 찰떡 vs 상극</span></div>'+
      '<div class="pair">'+
        '<div class="pair-i"><span class="pair-lb">찰떡</span><b>'+J.mate.map(function(x){return x.name;}).join(' · ')+'</b><p>'+esc(J.mateLine)+'</p></div>'+
        '<div class="pair-i"><span class="pair-lb">상극</span><b>'+J.rival.map(function(x){return x.name;}).join(' · ')+'</b><p>'+esc(J.rivalLine)+'</p></div>'+
      '</div>'+
    '</div>'+

    '<div class="card keeper"><span class="kp-lb">🧢 사육사 한마디</span><p>'+esc(J.paras[2].replace('사육사 총평: ',''))+'</p></div>'+
  '</section>'+

  '<section class="menus" id="menus">'+
    '<div class="sec-head">'+
      '<span class="sec-tag c-sky"><i class="st-ico">🍖</i>더 뜯어보기</span>'+
      '<h3>우리 하나 더 파볼까</h3>'+
      '<p class="sec-sub">한 끼 값으로 네 사주 한 층 더 뜯어봄</p>'+
    '</div>'+
    Z.MENUS.map(function(m,i){ return menuCardHTML(m,i); }).join('')+
    (state.preview?'<p class="pv-note">지금은 미리보기 모드 — 모든 메뉴가 전체 공개 상태임.</p>':'')+
  '</section>'+

  '<section class="bom">'+
    '<p class="bom-lb">더 진지한 정통 사주가 궁금하다면?</p>'+
    '<a class="bom-link" href="https://with-hj.github.io/sajubom/" target="_blank" rel="noopener">사주봄 →</a>'+
    '<p class="bom-sub">같은 사람이 만들었습니다. 이쪽은 동물이 아니라 사람으로 봅니다.</p>'+
  '</section>'+

  '<div class="again"><button class="btn-ghost wide" id="btnAgain">다른 동물 뽑으러 가기</button></div>';

  $('#result').innerHTML=html;
  $('#result').hidden=false;
  $('#gate').hidden=true;

  $('#btnSave').addEventListener('click',function(){ saveCard(ctx); });
  $('#btnShare').addEventListener('click',function(){ share(ctx); });
  var ag=$('#btnAgain');
  if(ag) ag.addEventListener('click',function(){
    $('#result').hidden=true; $('#result').innerHTML='';
    $('#gate').hidden=false; $('#gate').classList.remove('dim');
    resetThemes();
    window.scrollTo({top:0,behavior:'smooth'});
    history.replaceState(null,'',location.pathname);
  });
  Z.MENUS.forEach(function(m){
    var el=document.getElementById('menu-'+m.id);
    if(el) el.addEventListener('click',function(){ openMenu(m,ctx); });
  });

  var v=$('#heroMedia');
  if(v&&v.tagName==='VIDEO'){ v.play().catch(function(){}); }

  /* 테마로 골라둔 유료 메뉴는 결과 바로 이어서 열어줌 */
  var pend=state.pending;
  if(pend && pend.id!=='free'){
    var mc=document.getElementById('menu-'+pend.id);
    if(mc) mc.classList.add('picked');
    var target=null;
    for(var mi=0; mi<Z.MENUS.length; mi++){ if(Z.MENUS[mi].id===pend.id) target=Z.MENUS[mi]; }
    if(target){ setTimeout(function(){ openMenu(target,ctx); }, 420); }
  }
}

var TONES=[{c:'#FF2E93',b:'#FFE8F3'},{c:'#1B62D6',b:'#E6F4FF'},{c:'#5E7A00',b:'#F1FFD9'},
            {c:'#0F172A',b:'#EEF1F8'},{c:'#0C8F41',b:'#E8FBF0'}];
function menuCardHTML(m,i){
  var t=TONES[(i||0)%TONES.length];
  return '<button class="menu-card" id="menu-'+m.id+'" data-id="'+m.id+'">'+
    '<span class="mc-top">'+
      '<span class="mc-no">'+m.no+'</span>'+
      '<span class="mc-emoji">'+m.emoji+'</span>'+
      '<span class="mc-tag" style="color:'+t.c+';background:'+t.b+'">'+esc(m.tag)+'</span>'+
      '<span class="mc-price">'+m.price.toLocaleString()+'원</span>'+
    '</span>'+
    '<span class="mc-title">'+esc(m.title)+'</span>'+
    '<span class="mc-sub">'+esc(m.sub)+'</span>'+
  '</button>';
}

/* ---------------- 테마 선택 ---------------- */
function pickTheme(id, btn){
  $$('.theme').forEach(function(x){ x.classList.toggle('on', x===btn); });
  var label = btn ? btn.querySelector('.th-t').textContent.trim() : '';
  state.pending = {id:id, label:label};
  var pk=$('#picked');
  if(id!=='free' && label){ pk.hidden=false; $('#pickedT').textContent=label; }
  else { pk.hidden=true; }
  $('#formcard').scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(function(){ try{ $('#f-name').focus({preventScroll:true}); }catch(e){ $('#f-name').focus(); } }, 420);
}
function resetThemes(){
  state.pending=null;
  $$('.theme').forEach(function(x){ x.classList.remove('on'); });
  var pk=$('#picked'); if(pk) pk.hidden=true;
}

/* ---------------- 유료 메뉴 시트 ---------------- */
function openSheet(html){
  var ov=$('#sheetOverlay'), sh=$('#sheet');
  sh.innerHTML=html;
  ov.classList.add('on');
  document.body.style.overflow='hidden';
  var cb=$('#sheetClose'); if(cb) cb.addEventListener('click',closeSheet);
  ov.onclick=function(e){ if(e.target===ov) closeSheet(); };
}
function closeSheet(){
  $('#sheetOverlay').classList.remove('on');
  document.body.style.overflow='';
}

function openMenu(m,ctx,partner){
  var r;
  try{ r=m.build(ctx, partner); }catch(e){ console.error(e); r={lead:['풀이를 못 뽑음. 다시 시도해줘.'],blocks:[]}; }
  var price=m.price.toLocaleString()+'원';
  var open = state.preview;
  var body;

  var banner = r.banner ? '<div class="culprit"><span class="cl-lb">'+esc(r.banner.sub)+'</span>'+
     '<b class="cl-big">'+esc(r.banner.big)+'</b></div>' : '';

  if(r.needsPartner){
    body = banner + leadHTML(r.lead) +
      '<div class="pform" id="pform">'+
        '<p class="pform-t">상대 생년월일만 넣으면 됨. 이름은 닉네임도 OK.</p>'+
        '<div class="pform-row"><input id="p-name" type="text" maxlength="12" placeholder="상대 이름(닉네임)"></div>'+
        '<div class="pform-row three">'+
          '<input id="p-year" type="number" inputmode="numeric" placeholder="년" min="1900" max="2100">'+
          '<input id="p-month" type="number" inputmode="numeric" placeholder="월" min="1" max="12">'+
          '<input id="p-day" type="number" inputmode="numeric" placeholder="일" min="1" max="31">'+
        '</div>'+
        '<div class="pform-row two">'+
          '<select id="p-cal"><option value="solar">양력</option><option value="lunar">음력</option></select>'+
          '<select id="p-gender"><option value="f">여성</option><option value="m">남성</option></select>'+
        '</div>'+
        '<p class="pform-err" id="p-err"></p>'+
        '<button class="btn-main sm" id="p-go">합사 판정하기</button>'+
      '</div>';
    openSheet(sheetHead(m,price)+'<div class="sheet-body">'+body+'</div>'+sheetFoot(m,open));
    $('#p-go').addEventListener('click',function(){
      var pn=$('#p-name').value.trim()||'상대';
      var py=+$('#p-year').value, pm=+$('#p-month').value, pd=+$('#p-day').value;
      var pc=$('#p-cal').value, pg=$('#p-gender').value;
      var err=$('#p-err');
      if(!py||!pm||!pd){ err.textContent='년·월·일 다 넣어줘.'; return; }
      var sy=py,sm=pm,sd=pd;
      if(pc==='lunar'){ try{ var so=S.lunarToSolar(py,pm,pd,false); sy=so.y;sm=so.m;sd=so.d; }catch(e){ err.textContent='음력 변환 실패. 양력으로 다시.'; return; } }
      try{
        var R2=S.computeSaju({y:sy,m:sm,d:sd,hasTime:false,hourIndex:0,gender:pg,tsoff:0});
        var pinp={name:pn,y:sy,m:sm,d:sd,hasTime:false,hourIndex:0,gender:pg,tsoff:0,cal:pc,leap:false,solarY:py,solarM:pm,solarD:pd};
        var pctx=buildCtx(pinp,R2);
        openMenu(m,ctx,pctx);
      }catch(e2){ err.textContent='계산이 안 됨. 날짜 다시 확인해줘.'; }
    });
    return;
  }

  var lead = leadHTML(r.lead);
  var content = blocksHTML(r.blocks);
  if(open){
    body = banner + lead + '<div class="full" data-full="1">'+content+'</div>'+
      (state.preview?'<p class="pv-note">미리보기 모드 — 실제 결제 화면에선 이 부분이 잠김.</p>':'');
  } else {
    body = banner + lead +
      '<div class="lockshell">'+
        '<div class="blurred" aria-hidden="true">'+content+'</div>'+
        '<div class="lock">'+
          '<span class="lock-ico">🔒</span>'+
          '<b>여기부터는 사료값 내야 보임</b>'+
          '<span class="lock-sub">'+price+' · 결제 연동 준비 중</span>'+
          '<span class="lock-note">아래 [전체 미리보기]로 톤 확인 가능</span>'+
        '</div>'+
      '</div>';
  }
  openSheet(sheetHead(m,price)+'<div class="sheet-body">'+body+'</div>'+sheetFoot(m,open));
  if(!open){
    $('#btnPreview').addEventListener('click',function(){
      var sh=$('#sheet');
      var ls=sh.querySelector('.lockshell'); if(ls) ls.remove();
      var f=document.createElement('div');
      f.className='full'; f.innerHTML=content+'<p class="pv-note">테스트 미리보기 — 결제 전 전체 공개 상태</p>';
      var sb=sh.querySelector('.sheet-body'); if(sb) sb.appendChild(f);
      var sp=sh.querySelector('.sheet-price'); if(sp) sp.textContent=price+' · 미리보기 공개';
      var n=document.createElement('div'); n.className='sf-note'; n.textContent='전체 공개 상태';
      this.replaceWith(n);
      sh.querySelector('.sheet-body').scrollTop=0;
    });
  }
}

function leadHTML(lines){
  if(!lines||!lines.length) return '';
  return '<div class="lead">'+lines.map(function(l){return '<p>'+esc(l)+'</p>';}).join('')+'</div>';
}
function blocksHTML(blocks){
  return blocks.map(function(b){
    return '<div class="blk"><h4>'+esc(b.h)+'</h4>'+
      b.ps.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div>';
  }).join('');
}
function sheetHead(m,price){
  return '<div class="sheet-head">'+
    '<span class="sheet-tag">'+m.emoji+' '+esc(m.tag)+'</span>'+
    '<span class="sheet-price">'+price+'</span>'+
    '<h3>'+esc(m.title)+'</h3>'+
  '</div>';
}
function sheetFoot(m,open){
  return '<div class="sheet-foot">'+
      (open?'<span class="sf-note">전체 공개 상태</span>':
            '<button class="btn-buy" id="btnPreview">전체 미리보기 열기</button>')+
      '<button class="btn-ghost" id="sheetClose">닫기</button>'+
    '</div>';
}

/* ---------------- 결과 카드 이미지 ---------------- */
function wrapLines(c, text, maxW){
  var line='', lines=[];
  for(var i=0;i<text.length;i++){
    var t=line+text[i];
    if(c.measureText(t).width>maxW && line.length){ lines.push(line); line=text[i]; }
    else line=t;
  }
  if(line) lines.push(line);
  return lines;
}
function wrapText(c, text, x, y, maxW, lh){
  var lines=wrapLines(c,text,maxW);
  lines.forEach(function(l,i){ c.fillText(l,x,y+i*lh); });
  return y+lines.length*lh;
}
function roundRect(c,x,y,w,h,r){
  if(c.roundRect){ c.beginPath(); c.roundRect(x,y,w,h,r); return; }
  c.beginPath();
  c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
  c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
  c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
}

function saveCard(ctx){
  var cv=document.createElement('canvas'); cv.width=900; cv.height=1350;
  var c=cv.getContext('2d');
  var a=ctx.animal;
  var es=ELS[a.el];

  c.fillStyle='#FFFFFF'; c.fillRect(0,0,900,1350);
  c.fillStyle='#FF2E93'; c.fillRect(0,0,900,12);

  c.textBaseline='middle'; c.textAlign='left';
  c.fillStyle='#111111'; c.font='900 30px "Pretendard",-apple-system,sans-serif';
  c.fillText('사주동물원', 50, 62);
  c.fillStyle='#8B95A1'; c.font='600 20px "Pretendard",-apple-system,sans-serif'; c.textAlign='right';
  c.fillText('개체 분류표', 850, 62); c.textAlign='left';

  function drawText(){
    c.textAlign='left'; c.textBaseline='alphabetic';
    c.fillStyle=es.c; c.font='900 24px "Pretendard",-apple-system,sans-serif';
    c.fillText(a.zoo+' · '+a.han+' '+S.EL_HAN[ctx.R.dayEl]+' '+a.ko, 50, 968);
    c.fillStyle='#111111'; c.font='900 54px "Pretendard",-apple-system,sans-serif';
    var yEnd=wrapText(c, a.name, 50, 1028, 800, 60);
    c.font='600 23px "Pretendard",-apple-system,sans-serif'; c.fillStyle='#8B95A1';
    c.fillText(ctx.name+' · '+ctx.input.y+'.'+pad2(ctx.input.m)+'.'+pad2(ctx.input.d), 50, Math.min(yEnd+12, 1108));

    c.fillStyle='#FFE8F3';
    roundRect(c, 44, 1128, 812, 116, 20); c.fill();
    c.fillStyle='#111111'; c.font='800 26px "Pretendard",-apple-system,sans-serif';
    var q='“'+Z.buildJournal(ctx).oneLine+'”';
    var lines=wrapLines(c,q,740);
    if(lines.length>2){ lines=lines.slice(0,2); lines[1]=lines[1].replace(/.$/,'…'); }
    lines.forEach(function(l,i){ c.fillText(l,70,1182+i*38); });

    c.fillStyle='#AEB8C2'; c.font='600 20px "Pretendard",-apple-system,sans-serif';
    c.fillText('with-hj.github.io/sajuzoo', 50, 1310);
    c.fillStyle='#FF2E93'; c.textAlign='right';
    c.fillText('SAJU ZOO', 850, 1310); c.textAlign='left';
  }

  var el=document.getElementById('heroMedia');
  function done(){
    var url;
    try{ url=cv.toDataURL('image/jpeg',0.92); }
    catch(e){
      var el2=document.getElementById('heroMedia');
      if(el2&&el2.tagName==='IMG'){ window.open(el2.src,'_blank'); toast('이미지를 길게 눌러 저장해줘'); }
      else alert('이미지를 만들지 못함. 브라우저 저장 기능 이용해줘.');
      return;
    }
    var link=document.createElement('a');
    link.href=url; link.download='sajuzoo-'+ctx.name+'.jpg';
    document.body.appendChild(link); link.click(); link.remove();
    toast('결과 카드 저장 완료');
  }
  function drawImg(img){
    var iw=img.naturalWidth||img.videoWidth||img.width;
    var ih=img.naturalHeight||img.videoHeight||img.height;
    var s=Math.min(iw,ih);
    c.save();
    roundRect(c,50,100,800,800,34); c.clip();
    c.drawImage(img,(iw-s)/2,(ih-s)/2,s,s,50,100,800,800);
    c.restore();
    drawText(); done();
  }
  function drawStill(){
    var im=new Image();
    im.onload=function(){ drawImg(im); };
    im.onerror=function(){ drawText(); done(); };
    im.src='assets/'+a.file;
  }
  if(!el || el.tagName==='VIDEO'){ drawStill(); return; }
  if(el.complete&&el.naturalWidth){ drawImg(el); }
  else { el.onload=function(){drawImg(el);}; el.onerror=drawStill; }
}

/* ---------------- 공유 ---------------- */
function shareURL(ctx){
  var i=ctx.input;
  var q=[ 'n='+encodeURIComponent(i.name), 'by='+i.solarY, 'bm='+i.solarM, 'bd='+i.solarD,
    'cal='+i.cal, 'leap='+(i.leap?1:0), 'hh='+(i.hasTime?i.hourIndex:''), 'gd='+i.gender ].join('&');
  return location.origin+location.pathname+'?'+q;
}
function share(ctx){
  var url=shareURL(ctx);
  if(navigator.share){
    navigator.share({title:'사주동물원 — '+ctx.animal.name, text:ctx.name+'의 개체 분류 결과', url:url}).catch(function(){});
  } else if(navigator.clipboard){
    navigator.clipboard.writeText(url).then(function(){ toast('링크 복사됨'); });
  } else { window.prompt('링크 복사', url); }
}
function toast(msg){
  var t=document.createElement('div'); t.className='toast'; t.textContent=msg;
  document.body.appendChild(t);
  setTimeout(function(){ t.classList.add('out'); },1600);
  setTimeout(function(){ t.remove(); },2200);
}

/* ---------------- 흐름 ---------------- */
function run(){
  var inp=readForm();
  if(!inp) return;
  var btn=$('#btnGo'); btn.disabled=true; btn.textContent='사육사 이동 중…';
  $('#loading').hidden=false;
  $('#gate').classList.add('dim');
  var lines=['만세력 책 펼치는 중…','입춘·절기 확인 중…','오행 저울 재는 중…','우리 배정 중…'];
  var li=0;
  var iv=setInterval(function(){ var e=$('#loadTxt'); if(e){ e.textContent=lines[li%lines.length]; li++; } },420);
  setTimeout(function(){
    clearInterval(iv);
    var ctx;
    try{ ctx=computeFrom(inp); }
    catch(e){ console.error(e); alert('원국 계산 실패. 생년월일 다시 확인해줘.'); resetBtn(); $('#loading').hidden=true; $('#gate').classList.remove('dim'); return; }
    state.ctx=ctx; state.input=inp;
    renderResult(ctx);
    resetBtn();
    $('#loading').hidden=true;
    $('#gate').classList.remove('dim');
    var r=$('#result'); r.scrollIntoView({behavior:'smooth',block:'start'});
    history.replaceState(null,'',location.pathname+'?n='+encodeURIComponent(inp.name)+'&by='+inp.solarY+'&bm='+inp.solarM+'&bd='+inp.solarD+'&cal='+inp.cal+'&leap='+(inp.leap?1:0)+'&hh='+(inp.hasTime?inp.hourIndex:'')+'&gd='+inp.gender);
  },1000);
  function resetBtn(){ btn.disabled=false; btn.textContent='내 본캐 뽑기 →'; }
}

function applyURL(){
  var q=new URLSearchParams(location.search);
  if(!q.get('by')) return false;
  var set=function(id,v){ var e=document.getElementById(id); if(e) e.value=v; };
  if(q.get('n')||q.get('d')) set('f-name', q.get('n')||q.get('d'));
  set('f-year',q.get('by')); set('f-month',q.get('bm')); set('f-day',q.get('bd'));
  if(q.get('cal')==='lunar') setCal('lunar');
  if(q.get('hh')!=='') set('f-hour', q.get('hh'));
  if(q.get('gd')){ $('#f-gender').setAttribute('data-g', q.get('gd'));
    $$('#f-gender button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-g')===q.get('gd')); }); }
  if(q.get('leap')==='1'){ $('#f-leap').classList.add('on'); }
  setTimeout(run,60);
  return true;
}

/* ---------------- 초기화 ---------------- */
function setCal(cal){
  $('#f-cal').setAttribute('data-cal', cal);
  $$('.cal-tog button').forEach(function(x){ x.classList.toggle('on', x.getAttribute('data-cal')===cal); });
  var wrap=$('#leapWrap');
  wrap.style.display = cal==='lunar' ? 'flex':'none';
  wrap.parentNode.classList.toggle('full', cal!=='lunar');
  if(cal!=='lunar') $('#f-leap').classList.remove('on');
}

function init(){
  fillSelects();
  setCal('solar');

  $$('.cal-tog button').forEach(function(b){
    b.addEventListener('click',function(){ setCal(b.getAttribute('data-cal')); });
  });
  $('#f-leap').addEventListener('click',function(){ this.classList.toggle('on'); });
  $$('#f-gender button').forEach(function(b){
    b.addEventListener('click',function(){
      $$('#f-gender button').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on'); $('#f-gender').setAttribute('data-g', b.getAttribute('data-g'));
    });
  });
  $('#btnGo').addEventListener('click',run);
  $('#f-name').addEventListener('keydown',function(e){ if(e.key==='Enter') run(); });

  $$('.theme').forEach(function(b){
    b.addEventListener('click',function(){ pickTheme(b.getAttribute('data-menu'), b); });
  });
  $('#pickedX').addEventListener('click',function(){
    resetThemes();
    var f=$('#formcard');
    if(f) f.scrollIntoView({behavior:'smooth',block:'start'});
  });

  applyURL();
}
document.addEventListener('DOMContentLoaded',init);
})();
