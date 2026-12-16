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
/* 당근 표기: 가격칩은 개수만큼 이모지 반복, 문장은 '당근 N개' */
function carrotRun(n){
  var e=''; for(var i=0;i<n;i++) e+='🥕';
  return '<span class="cr" aria-hidden="true">'+e+'</span><span class="sr-only">당근 '+n+'개</span>';
}

/* 오행 컬러 (0목 1화 2토 3금 4수) */
var ELS = [
  {c:'#0FA34A', f:'#22E55D', t:'#E8FBF0', bd:'#BFF0D2'},
  {c:'#FF2E93', f:'#FF2E93', t:'#FFE8F3', bd:'#FFC6DE'},
  {c:'#5E7A00', f:'#B8FF2E', t:'#F1FFD9', bd:'#DDFFA8'},
  {c:'#2E7BFF', f:'#2E7BFF', t:'#E6F4FF', bd:'#C2E2FF'},
  {c:'#0F172A', f:'#0F172A', t:'#EEF1F8', bd:'#D6DCE9'}
];
var BR_MAIN = [9,5,0,1,4,2,3,5,6,7,4,8];
var STEM_EMO = ['🌳','🌿','☀️','🕯️','⛰️','🌾','⚔️','💎','🌊','💧'];
var STEM_WORD= ['큰나무','넝쿨풀','햇살','촛불','큰산','밭','칼','보석','큰물','이슬'];
var EL_EMO   = ['🌳','🔥','⛰️','⚔️','💧'];

/* 대시(—) 금지: 앞 문장은 마침표로 끊고, 뒤 구절은 다음 줄 + 밑줄·기울기 강조 */
function dashBrk(t){
  var s=String(t==null?'':t);
  if(!/[—–]/.test(s)) return s;
  var parts=s.split(/\s*[—–]\s*/), out=parts[0].replace(/\s+$/,'');
  var started=!!out.replace(/<[^>]+>/g,'').trim();
  for(var i=1;i<parts.length;i++){
    var p=parts[i].replace(/^\s+/,'');
    if(!p) continue;
    if(started){
      out=out.replace(/\s+$/,'');
      if(!/[.!?…,:]$/.test(out.replace(/<\/[a-zA-Z]+>$/,''))) out+='.';
      out+='<br>';
    }
    var m=p.match(/^[\s\S]*?[.!?…](?=\s|$)/);
    var key=m?m[0]:p, tail=m?p.slice(key.length):'';
    var kt=key.trim();
    /* 완결된 짧은 문장만 밑줄·기울기 강조 (잘린 조각·긴 설명문은 일반 줄로) */
    if(/[.!?…]$/.test(kt) && kt.length<=30) out+='<em class="key">'+kt+'</em>'+tail;
    else out+=kt+tail;
    started=true;
  }
  return out;
}

/* 본문 꾸밈: **핑크 볼드** / ==형광 하이라이트== (전부 이스케이프 후 적용) */
function fmt(s){
  var t=esc(s);
  /* 강조 꼬리에 붙은 조사·마침표는 강조 안으로 끌어들인다 — 꼬리만 다음 줄로 떨어지는 고아 줄 방지 */
  t=t.replace(/\*\*([^*]+)\*\*((?:[가-힣]{1,3}[.!?…]?|[.!?…]))(?=$|[\s,])/g,function(m,a,b){ return '**'+a+b+'**'; });
  t=t.replace(/==([^=]+)==((?:[가-힣]{1,3}[.!?…]?|[.!?…]))(?=$|[\s,])/g,function(m,a,b){ return '=='+a+b+'=='; });
  t=t.replace(/\*\*([^*]+)\*\*/g,'<b class="em">$1</b>');
  t=t.replace(/==([^=]+)==/g,'<mark class="hlt">$1</mark>');
  /* 문단이 쪼개지며 짝이 깨진 표식은 글자로 남기지 않는다 */
  t=t.replace(/\*\*/g,'').replace(/==/g,'');
  /* 짧은 따옴표 구절은 줄바꿈으로 쪼개지지 않게 묶는다 */
  t=t.replace(/(&quot;)([^&<>]{1,14})(&quot;)/g,function(m,a,p,b){ return '<span class="nw">'+a+p+b+'</span>'; });
  t=t.replace(/([“])([^“”<>]{1,14})([”])/g,function(m,a,p,b){ return '<span class="nw">'+a+p+b+'</span>'; });
  return t;
}
function rich(s){ return dashBrk(fmt(s)); }
/* 제목·칩·표칸처럼 줄을 바꿔야 문자열이 어색한 곳은 가운데점으로 */
function richDot(s){ return fmt(s).replace(/\s*[—–]\s*/g,' · ').replace(/^ · | · $/g,''); }

/* ---------------- v5 가독성: 문장 단위 문단 쪼개기 ---------------- */
var MAX_P=44;                 /* 390px에서 한 문단 2줄 상한(글자수) */
var SOFT_P=64;                /* 절 경계가 없을 때 한 문단으로 허용하는 길이(3줄) */
var SUBHEAD_RE=/^([^.!?…\n]{1,12})\s*[—–]\s*([\s\S]+)$/;
var LABEL_BAD=/(임|함|음|다|요|냐|까|죠|네|지|면)$/;
function isLabel(x){ x=String(x||'').trim(); return !!x && x.indexOf('.')<0 && !LABEL_BAD.test(x); }
function sentences(t){
  var s=String(t||''), out=[], buf='';
  for(var i=0;i<s.length;i++){
    var ch=s[i]; buf+=ch;
    if(ch!=='.'&&ch!=='!'&&ch!=='?') continue;
    if(ch==='.'&&/\d/.test(s[i-1]||'')&&/\d/.test(s[i+1]||'')) continue;
    var nx=s[i+1];
    if(nx===undefined){ out.push(buf.trim()); buf=''; break; }
    if(nx===' '){ out.push(buf.trim()); buf=''; i++; }
  }
  if(buf.trim()) out.push(buf.trim());
  out=out.filter(function(x){ return !!x; });
  /* 따옴표가 문장 경계에서 열린 채 끝나면 다음 문장과 붙인다 */
  var merged=[], pending='';
  for(var qi=0;qi<out.length;qi++){
    pending = pending ? pending+' '+out[qi] : out[qi];
    var qn=(pending.match(/["\u201C\u201D]/g)||[]).length;
    if(qn%2===0){ merged.push(pending); pending=''; }
  }
  if(pending) merged.push(pending);
  return merged;
}
function cutLong(s){
  var out=[], guard=0;
  while(s.length>MAX_P && guard++<14){
    var cut=-1, k;
    var hi=Math.min(s.length-1, MAX_P+16);   /* 쉼표·절 경계 탐색 상한 */
    var lo=14;                                /* 너무 짧게 자르지 않는다 */
    /* 1) 쉼표·절 경계: 목표 길이(44자)에 가장 가까운 쉼표 뒤에서 줄을 바꾼다 */
    var cands=[];
    ['고, ','는데, ','지만, ','니까, ','면서, ','라서, ','면, ',', '].forEach(function(d){
      var i=s.lastIndexOf(d, hi);
      if(i>=lo) cands.push(i+d.length);
    });
    if(cands.length){
      cands.sort(function(a,b){ return Math.abs(a-MAX_P)-Math.abs(b-MAX_P); });
      cut=cands[0];
      /* 남는 꼬리가 너무 짧으면 다음 후보로 */
      for(var ci=0;ci<cands.length;ci++){ if(s.length-cands[ci]>=12){ cut=cands[ci]; break; } }
    }
    if(cut<0){
      /* 2) 가운데점 나열은 점에서 끊되, 꼬리가 너무 짧으면 그냥 둔다 */
      k=s.lastIndexOf(' · ', hi);
      /* 괄호 안 나열은 끊지 않는다(괄호 안에서 끊기면 '10월)에는' 같은 줄이 생김) */
      if(k>=lo && s.length-(k+3)>=12 && !parenSpan(s,k)){ out.push(s.slice(0,k).trim()+' ·'); s=s.slice(k+3).trim(); continue; }
      /* 3) 쉼표도 없고 문장이 3줄 안쪽이면 그냥 한 문단으로 둔다(억지로 안 자름) */
      if(s.length<=SOFT_P) break;
      /* 4) 어절에서 자르되, 조사(을/를/이/가/은/는/에/의/와/과/도/만/로/서) 뒤는 피한다 */
      var win=s.slice(0,MAX_P+10);
      k=win.lastIndexOf(' ');
      while(k>14){
        var head=win.slice(0,k).trim();
        var w=head.slice(head.lastIndexOf(' ')+1);
        if(!/[을를이가은는에의와과도만로서]$/.test(w)) break;
        k=win.lastIndexOf(' ', k-1);
      }
      /* 꼬리에 한두 단어만 떨어지는 고아 줄 방지 */
      if(k>14 && (s.length-k)<12){
        var nx=s.indexOf(' ', k+1);
        if(nx>0 && nx<s.length-1) k=nx;
      }
      if(k>14) cut=k;
    }
    if(cut<0) break;
    /* 따옴표 안은 절대 쪼개지 않는다 */
    var qre=/(&quot;|"|“)([^"“”]{1,14})(&quot;|"|”)/g, qm, qs=[];
    while((qm=qre.exec(s))) qs.push([qm.index, qm.index+qm[0].length]);
    for(var qi=0;qi<qs.length;qi++){
      if(cut>qs[qi][0] && cut<qs[qi][1]){
        cut = (qs[qi][1]-qs[qi][0] <= 18) ? qs[qi][1] : qs[qi][0];
        break;
      }
    }
    /* 괄호 안은 절대 쪼개지 않는다: 자를 자리가 괄호 안이면 괄호 앞이나 뒤로 민다 */
    var pc=parenSpan(s, cut);
    if(pc) cut = (pc[1]-pc[0]<=26) ? pc[1] : pc[0];
    /* 문장 중간에서 잘려 꼬리에 짧은 조각만 붙으면 앞 문장 끝에서 끊는다 */
    var head2=s.slice(0,cut), stop=head2.lastIndexOf('. ');
    if(stop>12 && !/[.!?…]$/.test(head2.trim())){
      var frag=head2.slice(stop+2).trim();
      if(frag.length<14) cut=stop+1;
    }
    if(cut>=s.length) break;
    out.push(s.slice(0,cut).trim());
    s=s.slice(cut).trim();
  }
  if(s) out.push(s);
  return out;
}
/* cut 지점이 괄호 안이면 그 괄호의 [시작,끝] 위치를 돌려준다 */
function parenSpan(s,cut){
  var open=-1, depth=0;
  for(var i=0;i<s.length;i++){
    var ch=s[i];
    if(ch==='('||ch==='（'){ if(depth===0) open=i; depth++; }
    else if(ch===')'||ch==='）'){ depth--; if(depth<=0 && open>=0 && cut>open && cut<i+1) return [open,i+1]; depth=0; }
  }
  return null;
}
function tieWords(s){
  /* 마지막 한 단어만 다음 줄로 떨어지는 고아 줄 방지: 끝 두 어절을 묶는다 */
  s=String(s);
  var m=s.match(/^([\s\S]*\S)[ ](\S{1,7})$/);
  if(!m) return s;
  return m[1]+'\u00A0'+m[2];
}
function paras(text){
  var out=[];
  /* 대시는 문단을 나누는 경계로 먼저 처리한다(잘린 조각이 강조되는 것 방지).
     뒤 문장은 대시를 달아 두어 rich()가 줄내림·밑줄 강조를 붙이게 한다. */
  var segs=String(text==null?'':text).split(/\s*[—–]\s*/);
  segs.forEach(function(seg, si){
    var t=seg.trim();
    if(!t) return;
    if(si<segs.length-1 && !/[.!?…,:]$/.test(t)) t+='.';
    sentences(si>0?'— '+t:t).forEach(function(sn){ out=out.concat(cutLong(sn)); });
  });
  return out.map(tieWords);
}
function paraHTML(lines){
  var h='';
  (lines||[]).forEach(function(raw){
    var text=String(raw==null?'':raw).trim();
    if(!text) return;
    var body=text, m=text.match(SUBHEAD_RE);
    if(m && isLabel(m[1])){
      h+='<p class="sub-head">'+rich(m[1].trim())+'</p>';
      body=m[2].trim();
    }
    paras(body).forEach(function(sn){ h+='<p>'+rich(sn)+'</p>'; });
  });
  return h;
}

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

/* ---------------- 태어난 지역 휠바 (v86) ---------------- */
var REGION_KEY='sz.region.v1';
function regionList(){
  var l=(S&&S.REGIONS)?S.REGIONS:null;
  return (l&&l.length)?l:[{code:'seoul',short:'서울',name:'서울·경기·인천',off:-32}];
}
function regionOf(code){
  if(S&&S.regionOf) return S.regionOf(code);
  var list=regionList();
  for(var i=0;i<list.length;i++){ if(list[i].code===code) return list[i]; }
  return list[0];
}
function loadRegion(){
  try{ var c=localStorage.getItem(REGION_KEY); if(c) return regionOf(c).code; }catch(e){}
  return 'seoul';
}
function regionNoteText(r){
  return r.name+' · 태양시 '+(r.off<0?'−':'+')+Math.abs(r.off)+'분 보정';
}
/* 휠바: 좌우로 넘겨서 고르는 지역 셀렉트. 휠 안쪽을 스크롤해도 가운데 것고 고른다 */
function wheelInit(wrap, opts){
  if(!wrap) return null;
  opts=opts||{};
  var track=wrap.querySelector('.wheel-track');
  if(!track) return null;
  var list=regionList();
  var cur=opts.code||list[0].code;
  track.innerHTML=list.map(function(r){
    return '<button type="button" class="wheel-i" role="option" data-r="'+r.code+'" aria-selected="false">'+esc(r.short)+'</button>';
  }).join('');
  var items=$$('.wheel-i', track);
  function centerTo(code, smooth){
    var b=null;
    for(var i=0;i<items.length;i++){ if(items[i].getAttribute('data-r')===code) b=items[i]; }
    if(!b) return;
    var left=b.offsetLeft-(track.clientWidth-b.offsetWidth)/2;
    if(left<0) left=0;
    try{ track.scrollTo({left:left,behavior:smooth?'smooth':'auto'}); }catch(e){ track.scrollLeft=left; }
  }
  function paint(code, scroll){
    cur=regionOf(code).code;
    items.forEach(function(b){
      var on=b.getAttribute('data-r')===cur;
      b.classList.toggle('on',on);
      b.setAttribute('aria-selected',on?'true':'false');
    });
    if(scroll) centerTo(cur,true);
    if(opts.onChange) opts.onChange(regionOf(cur));
  }
  function nearest(){
    var mid=track.scrollLeft+track.clientWidth/2, best=null, bd=1e9;
    items.forEach(function(b){
      var c=b.offsetLeft+b.offsetWidth/2, d=Math.abs(c-mid);
      if(d<bd){ bd=d; best=b; }
    });
    return best?best.getAttribute('data-r'):cur;
  }
  var tid=null;
  track.addEventListener('scroll',function(){
    clearTimeout(tid);
    tid=setTimeout(function(){
      var c=nearest();
      if(c && c!==cur) paint(c,false);
    },90);
  },{passive:true});
  items.forEach(function(b){
    b.addEventListener('click',function(){ paint(b.getAttribute('data-r'),true); });
  });
  track.addEventListener('keydown',function(e){
    var codes=list.map(function(r){ return r.code; });
    var i=codes.indexOf(cur);
    if(e.key==='ArrowRight'){ e.preventDefault(); paint(codes[(i+1)%codes.length],true); }
    else if(e.key==='ArrowLeft'){ e.preventDefault(); paint(codes[(i-1+codes.length)%codes.length],true); }
  });
  paint(cur,false);
  setTimeout(function(){ centerTo(cur,false); },0);
  return { value:function(){ return cur; }, set:function(c){ paint(c,false); centerTo(cur,false); } };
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
  var rg=(state.regionWheel?state.regionWheel.value():loadRegion());
  var ro=regionOf(rg);
  return {
    name:name, y:sy, m:sm, d:sd, solarY:y, solarM:m, solarD:d,
    cal:cal, leap:leap, lunarAdj:lunarAdj,
    hasTime:hasTime, hourIndex:hasTime?+hv:0, gender:g,
    regionCode:ro.code, regionName:ro.name, tsoff:hasTime?ro.off:0
  };
}

function computeFrom(inp){
  var R=S.computeSaju({y:inp.y,m:inp.m,d:inp.d,hasTime:inp.hasTime,hourIndex:inp.hourIndex,gender:inp.gender,
                       tsoff:inp.tsoff,regionName:inp.regionName});
  return buildCtx(inp,R);
}

/* ---------------- 최근 본 사주 목록 (v72) ---------------- */
var BIRTH_KEY='sz.birth.recent.v1';
var BIRTH_OLD='sz.birth.saved.v1';
var RECENT_MAX=5;

function birthKey(d){ return String(d.name||'').trim()+'|'+d.solarY+'-'+d.solarM+'-'+d.solarD; }
function readRecent(){
  try{
    var list=JSON.parse(localStorage.getItem(BIRTH_KEY)||'null');
    if(list && list.length!==undefined) return list.filter(function(d){ return d && d.solarY && d.solarM && d.solarD; });
  }catch(e){}
  /* 예전 단일 저장값에 있던 한 명은 목록으로 옮겨둔다 */
  try{
    var old=JSON.parse(localStorage.getItem(BIRTH_OLD)||'null');
    if(old && old.solarY) return [old];
  }catch(e){}
  return [];
}
function writeRecent(list){ try{ localStorage.setItem(BIRTH_KEY, JSON.stringify(list.slice(0,RECENT_MAX))); }catch(e){} }

function saveBirth(inp){
  var d={name:(inp.name||'').trim(), solarY:inp.solarY, solarM:inp.solarM, solarD:inp.solarD,
         cal:inp.cal||'solar', leap:!!inp.leap, hh:inp.hasTime?String(inp.hourIndex):'', gender:inp.gender||'f',
         rg:inp.regionCode||loadRegion(), at:Date.now()};
  var list=readRecent().filter(function(x){ return birthKey(x)!==birthKey(d); });
  list.unshift(d);
  writeRecent(list);
  state.pickedKey=birthKey(d);
  renderRecent();
}
function removeBirth(key){
  writeRecent(readRecent().filter(function(x){ return birthKey(x)!==key; }));
  if(state.pickedKey===key) state.pickedKey='';
  renderRecent();
}

/* 사람 한 명을 폼에 채운다 */
function fillBirth(d){
  var set=function(id,v){ var e=document.getElementById(id); if(e) e.value=v; };
  if(d.name) set('f-name', d.name);
  set('f-year', d.solarY); set('f-month', d.solarM); set('f-day', d.solarD);
  try{ setCal(d.cal==='lunar'?'lunar':'solar'); }catch(e){}
  var lp=$('#f-leap'); if(lp) lp.classList.toggle('on', !!d.leap);
  set('f-hour', (d.hh!=='' && d.hh!==undefined) ? d.hh : '');
  if(d.rg && state.regionWheel) state.regionWheel.set(d.rg);
  var gd=d.gender||'f';
  var gb=$('#f-gender'); if(gb) gb.setAttribute('data-g', gd);
  $$('#f-gender button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-g')===gd); });
  var note=$('#f-saved'); if(note) note.hidden=false;
  state.pickedKey=birthKey(d);
  renderRecent();
}

/* 최근 본 사주 칩 */
function renderRecent(){
  var box=$('#f-recent'), chips=$('#f-recentChips');
  if(!box||!chips) return;
  var list=readRecent();
  if(!list.length){ box.hidden=true; chips.innerHTML=''; return; }
  box.hidden=false;
  chips.innerHTML=list.map(function(d){
    var k=birthKey(d), on=(state.pickedKey===k);
    var mm=('0'+d.solarM).slice(-2), dd=('0'+d.solarD).slice(-2);
    var nm=(d.name||'이름없음');
    var mark=(d.cal==='lunar')?'음 ':'';
    return '<span class="rchip'+(on?' on':'')+'" data-k="'+esc(k)+'">'+
      '<button type="button" class="rchip-go" data-key="'+esc(k)+'">'+esc(nm)+' · '+mark+d.solarY+'.'+mm+'.'+dd+'</button>'+
      '<button type="button" class="rchip-x" data-del="'+esc(k)+'" aria-label="'+esc(nm)+' 삭제">✕</button>'+
    '</span>';
  }).join('');
  chips.querySelectorAll('.rchip-go').forEach(function(b){
    b.addEventListener('click',function(){
      var key=b.getAttribute('data-key');
      var d=readRecent().filter(function(x){ return birthKey(x)===key; })[0];
      if(d) fillBirth(d);
    });
  });
  chips.querySelectorAll('.rchip-x').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      removeBirth(b.getAttribute('data-del'));
    });
  });
}

/* 접속 시 가장 최근 사람을 기본으로 채운다 */
function restoreBirth(){
  var list=readRecent(); if(!list.length) return false;
  fillBirth(list[0]);
  renderRecent();
  return true;
}

/* ---------------- 렌더 ---------------- */
var HOUR_LABEL=['자시 (23:30~01:29)','축시 (01:30~03:29)','인시 (03:30~05:29)','묘시 (05:30~07:29)',
  '진시 (07:30~09:29)','사시 (09:30~11:29)','오시 (11:30~13:29)','미시 (13:30~15:29)',
  '신시 (15:30~17:29)','유시 (17:30~19:29)','술시 (19:30~21:29)','해시 (21:30~23:29)'];

function pillarHTML(ctx){
  var R=ctx.R, cols=[
    {lb:'해', idx:R.yIdx},
    {lb:'달', idx:R.mIdx},
    {lb:'나', idx:R.dIdx},
    {lb:'시간', idx:R.hIdxP}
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
    var god=isDay?'나':Z.godKo(S.tenGod(R.dStem,st));
    h+='<div class="pz'+(isDay?' me':'')+'" style="background:'+es.t+';border-color:'+es.bd+'">'+
        '<span class="pz-lb">'+c.lb+'</span>'+
        '<span class="pz-god">'+god+'</span>'+
        '<span class="pz-han" style="color:'+es.c+'">'+S.STEM_KO[st]+S.BR_KO[br]+'</span>'+
        '<span class="pz-ko"><span class="pz-el">'+STEM_EMO[st]+' '+STEM_WORD[st]+'</span>'+
        '<span class="pz-an">'+S.BR_ANIMAL[br]+'</span></span>'+
      '</div>';
  });
  return h;
}

function pairCards(list,kind){
  if(!list||!list.length) return '<p class="pa-scene">이 기운은 사주에 없어서 딱히 정해진 상대가 없음.</p>';
  return list.map(function(x,i){
    return (i?'<div class="pair-sep"></div>':'')+
      '<div class="pair-an"><b>'+esc(x.name)+'</b><span class="pa-tag">'+esc(x.tag||'')+'</span></div>'+
      '<p class="pa-temper"><span class="pa-k">이 동물 원래 성질</span><b>'+rich(x.one||'')+'</b> '+rich(x.temper||'')+'</p>'+
      '<p class="pa-scene"><span class="pa-k">'+(kind==='mate'?'왜 나랑 찰떡?':'왜 나랑 상극?')+'</span>'+rich(x.why||'')+'</p>';
  }).join('');
}

/* 네 타고난 네 글자 / 기운은 — 한 줄씩 줄내림 블록 (v86) */
function signHTML(sg){
  if(!sg||!sg.groups) return '';
  var h='<div class="blk-sign">';
  sg.groups.forEach(function(g){
    h+='<p class="sgn-h">'+richDot(g.h)+'</p><ul class="sgn-list">';
    (g.rows||[]).forEach(function(r){
      if(g.bar){
        var pct=Math.min(100,Math.round((r.v/(g.max||3))*100));
        h+='<li><span class="sgn-k">'+richDot(r.k)+'</span>'+
           '<span class="sgn-bar"><i style="width:'+(pct||0)+'%"></i></span>'+
           '<span class="sgn-n">'+richDot(r.v)+'</span></li>';
      }else{
        h+='<li><span class="sgn-k">'+richDot(r.k)+'</span><b class="sgn-v">'+richDot(r.v)+'</b></li>';
      }
    });
    h+='</ul>';
  });
  if(sg.tip) h+='<span class="sgn-tip">'+richDot(sg.tip)+'</span>';
  return h+'</div>';
}

function barsHTML(ctx){
  var pct=ctx.pct, h='';
  for(var i=0;i<5;i++){
    var es=ELS[i];
    h+='<div class="bar-row">'+
        '<span class="bar-dot" style="background:'+es.t+';color:'+es.c+'">'+EL_EMO[i]+'</span>'+
        '<span class="bar-lb">'+S.EL_KO[i]+'</span>'+
        '<span class="bar-track"><span class="bar-fill" style="width:'+Math.max(2,pct[i])+'%;background:'+es.f+'"></span></span>'+
        '<span class="bar-v">'+pct[i]+'%</span>'+
      '</div>';
  }
  return h;
}

function strengthInfo(R){
  if(R.strength==='강') return {ch:'강', txt:'기운 짱짱 · 안 부러짐'};
  if(R.strength==='약') return {ch:'약', txt:'기운 예민 · 잘 흔들림'};
  return {ch:'중', txt:'기운 반반 · 무난'};
}

function renderResult(ctx, fromHistory){
  var a=ctx.animal, R=ctx.R, J=Z.buildJournal(ctx);
  var st=strengthInfo(R);
  var media = a.video
    ? '<video id="heroMedia" src="assets/'+a.video+'" poster="assets/'+a.file+'" autoplay muted loop playsinline webkit-playsinline></video>'
    : '<img id="heroMedia" src="assets/'+a.file+'" alt="'+esc(a.name)+'">';

  var html=''+
  '<div class="result-head">'+
    '<button type="button" class="back-home" id="btnHome">← 처음으로</button>'+
    '<span class="rh-tag">개체 분류표</span>'+
  '</div>'+
  '<div class="ticket" id="ticket">'+
    '<div class="ticket-top">'+
      '<span class="tk-no">개체번호 SZ-'+String(1000+(R.dIdx*7+R.yIdx)%9000)+'</span>'+
      '<span class="tk-stamp">입소 완료</span>'+
    '</div>'+
    '<div class="media-wrap">'+media+
      '<span class="media-tag">'+esc(a.zoo)+'</span>'+
    '</div>'+
    '<div class="tk-body">'+
      '<div class="tk-code" style="color:'+ELS[a.el].c+'">'+STEM_EMO[R.dStem]+' '+a.ko+' · '+STEM_WORD[R.dStem]+'</div>'+
      '<h2 class="tk-name">'+esc(a.name)+'</h2>'+
      '<div class="tk-kw">'+a.kw.map(function(k){return '<span>#'+k+'</span>';}).join('')+'</div>'+
      '<p class="tk-meta tk-watch">'+esc(ctx.name)+'님의 본캐 · '+esc(a.watch)+'</p>'+
    '</div>'+
    '<div class="quote"><span class="q-mark">“</span>'+rich(J.bomb)+'</div>'+
    '<div class="share-row">'+
      '<button class="btn-sm" id="btnSave">결과 카드 저장</button>'+
      '<button class="btn-sm" id="btnShare">결과 공유하기</button>'+
    '</div>'+
  '</div>'+

  '<section class="log" id="journal">'+
    '<div class="sec-head">'+
      '<span class="sec-tag c-navy"><i class="st-ico">🆓</i>FREE</span>'+
      '<h3>나란 동물 팩폭 일지</h3>'+
      '<p class="sec-sub">동물 설명이 아니라, 그 동물에 빗댄 네 사주임. 같은 동물도 계절 따라 다르게 굴어서.</p>'+
    '</div>'+
    hookHTML({tone:'pink', text:Z.punchLine(ctx)})+

    '<div class="card">'+
      '<div class="card-h"><span>🐾 이 동물은 원래 이런 애임</span><span class="badge ghost">'+esc(a.zoo)+'</span></div>'+
      '<ul class="temper-q">'+J.temper.map(function(t){ return '<li>'+rich(t)+'</li>'; }).join('')+'</ul>'+
      '<p class="card-note">여기까지는 '+esc(a.zoo)+' 공통 성질. 근데 같은 '+esc(a.kind)+'도 태어난 계절과 기운에 따라 다른 애가 됨. 아래가 진짜 너 얘기임.</p>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>🪞 같은 '+esc(a.kind)+'라도, 너는 이런 '+esc(a.kind)+'임</span></div>'+
      J.graft.map(function(p){ return '<p class="body-p">'+rich(p)+'</p>'; }).join('')+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>🎴 네 타고난 여덟 글자</span>'+
        '<span class="badge'+(ctx.input.hasTime?'':' ghost')+'">'+(ctx.input.hasTime?'네 칸 다 참':'시간 칸 비어 있음')+'</span></div>'+
      '<div class="pz-grid">'+pillarHTML(ctx)+'</div>'+
      '<p class="pz-note">'+ (ctx.input.hasTime?'세 번째 칸이 나. 나머지 세 칸이 나를 둘러싼 판임.':
        '시간을 몰라서 시간 칸이 빔. 큰 방향은 맞는데 뒷문 하나는 열어둔 셈임.') +'</p>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>🔥 갓생력</span><span class="str"><i class="str-c">'+st.ch+'</i>'+st.txt+'</span></div>'+
      barsHTML(ctx)+
      '<p class="card-note">가장 센 기운 <b style="color:'+ELS[ctx.maxEl].c+'">'+S.EL_KO[ctx.maxEl]+'</b> · 가장 비어 있는 기운 <b style="color:'+ELS[ctx.minEl].c+'">'+S.EL_KO[ctx.minEl]+'</b>. '+
      '이 두 개만 알아도 이 개체가 왜 그러는지 절반은 설명됨.</p>'+
    '</div>'+

    '<div class="two">'+
      '<div class="card mini"><div class="card-h"><span>💚 갓생 포인트</span></div><ul class="ul good">'+
        J.good.map(function(x){return '<li>'+rich(x)+'</li>';}).join('')+'</ul></div>'+
      '<div class="card mini"><div class="card-h"><span>💣 킹받는 포인트</span></div><ul class="ul bad">'+
        J.bad.map(function(x){return '<li>'+rich(x)+'</li>';}).join('')+'</ul></div>'+
    '</div>'+

    '<div class="card">'+
      '<div class="card-h"><span>💞 찰떡 vs 상극</span></div>'+
      '<div class="pair">'+
        '<div class="pair-i"><span class="pair-lb">찰떡</span>'+pairCards(J.mate,'mate')+'</div>'+
        '<div class="pair-i"><span class="pair-lb">상극</span>'+pairCards(J.rival,'rival')+'</div>'+
      '</div>'+
      '<p class="card-note">'+rich(J.pairNote)+'</p>'+
    '</div>'+

    '<div class="card keeper"><span class="kp-lb">🧢 사육사 한마디</span>'+
      paras(J.keeper).map(function(sn){return '<p>'+rich(sn)+'</p>';}).join('')+'</div>'+
  '</section>'+

  '<section class="menus" id="menus">'+
    '<div class="sec-head">'+
      '<span class="sec-tag c-sky"><i class="st-ico">🍖</i>더 뜯어보기</span>'+
      '<h3>우리 하나 더 파볼까</h3>'+
      '<p class="sec-sub">한 끼 값으로 네 사주 한 층 더 뜯어봄</p>'+
    '</div>'+
    Z.MENUS.map(function(m,i){ return menuCardHTML(m,i); }).join('')+
    (state.preview?'<p class="pv-note">지금은 미리보기 모드 · 모든 메뉴가 전체 공개 상태임.</p>':'')+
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
  var bh=$('#btnHome');
  if(bh) bh.addEventListener('click',function(){ goHome(false); });
  var ag=$('#btnAgain');
  if(ag) ag.addEventListener('click',function(){ goHome(false); });
  Z.MENUS.forEach(function(m){
    var el=document.getElementById('menu-'+m.id);
    if(el) el.addEventListener('click',function(){ openMenu(m,ctx); });
  });

  /* 배우자 몽타주는 결과 뜰 때 미리 받아둠 (메뉴 열면 0.1초에 바로 뜨게) */
  try{
    if(Z.spouseFile){ var spi=new Image(); spi.decoding='async'; spi.src='assets/'+Z.spouseFile(ctx.R.dBranch); }
  }catch(e){}

  var v=$('#heroMedia');
  if(v&&v.tagName==='VIDEO'){ v.play().catch(function(){}); }

  /* 테마로 골라둔 유료 메뉴는 결과 바로 이어서 열어줌 */
  var pend=fromHistory?null:state.pending;
  if(pend && pend.id!=='free'){
    var mc=document.getElementById('menu-'+pend.id);
    if(mc) mc.classList.add('picked');
    var target=null;
    for(var mi=0; mi<Z.MENUS.length; mi++){ if(Z.MENUS[mi].id===pend.id) target=Z.MENUS[mi]; }
    if(target){ setTimeout(function(){ openMenu(target,ctx); }, 420); }
  }
}

/* 입소 신청서 · 합사 상대 폼이 같이 쓰는 태어난 시간 옵션 */
function hourOptions(first){
  var h='<option value="">'+first+'</option>';
  for(var i=0;i<12;i++) h+='<option value="'+i+'">'+HOUR_LABEL[i].replace(' (',' ').replace(')','')+'</option>';
  return h;
}
var TONES=[{c:'#FF2E93',b:'#FFE8F3'},{c:'#1B62D6',b:'#E6F4FF'},{c:'#5E7A00',b:'#F1FFD9'},
            {c:'#0F172A',b:'#EEF1F8'},{c:'#0C8F41',b:'#E8FBF0'}];
function menuCardHTML(m,i){
  var t=TONES[(i||0)%TONES.length];
  var adminPass=!!(window.SZACC && SZACC.isAdminPass && SZACC.isAdminPass());
  var own=(!adminPass && window.SZACC && m.carrot && SZACC.unlocked(m.id)) ? '<span class="mc-own">해금됨</span>' : '';
  var price=(m.carrot>0) ? '<span class="mc-price">'+carrotRun(m.carrot)+'</span>' : '';
  return '<button class="menu-card" id="menu-'+m.id+'" data-id="'+m.id+'">'+
    '<span class="mc-top">'+
      '<span class="mc-no">'+m.no+'</span>'+
      '<span class="mc-emoji">'+m.emoji+'</span>'+
      '<span class="mc-tag" style="color:'+t.c+';background:'+t.b+'">'+esc(m.tag)+'</span>'+
      own + price +
    '</span>'+
    '<span class="mc-title">'+esc(m.title)+'</span>'+
    '<span class="mc-sub">'+esc(m.sub)+'</span>'+
  '</button>';
}

/* 해금 상태가 바뀌면 결과 화면 메뉴 카드에 '해금됨' 배지를 맞춰준다 */
function refreshMenuBadges(){
  if(!window.SZACC) return;
  var adminPass=!!(SZACC.isAdminPass && SZACC.isAdminPass());
  Z.MENUS.forEach(function(m){
    var el=document.getElementById('menu-'+m.id); if(!el) return;
    var top=el.querySelector('.mc-top'); if(!top) return;
    var own=top.querySelector('.mc-own'), pr=top.querySelector('.mc-price');
    if(adminPass){
      if(own) own.remove();
      el.classList.remove('owned');
      return;
    }
    if(m.carrot && SZACC.unlocked(m.id)){
      if(!own){ own=document.createElement('span'); own.className='mc-own'; own.textContent='해금됨'; top.insertBefore(own,pr); }
      el.classList.add('owned');
    }else if(own){ own.remove(); el.classList.remove('owned'); }
  });
}

/* ---------------- 테마 선택 ---------------- */
function pickTheme(id, btn){
  $$('.theme').forEach(function(x){ x.classList.toggle('on', x===btn); });
  var label = btn ? btn.querySelector('.th-t').textContent.trim() : '';
  state.pending = {id:id, label:label};
  $('#formcard').scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(function(){ try{ $('#f-name').focus({preventScroll:true}); }catch(e){ $('#f-name').focus(); } }, 420);
}
function resetThemes(){
  state.pending=null;
  $$('.theme').forEach(function(x){ x.classList.remove('on'); });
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

/* 유료 메뉴는 열기 전에 해금 확인: 로그인 → 당근 확인 → 차감 → 열람 */
function openMenu(m,ctx,partner){
  if(m.id!=='free' && m.carrot && !state.preview && !(window.SZACC && SZACC.unlocked(m.id))){
    if(!window.SZACC){ toast('지갑을 못 불러옴. 새로고침 해줘.'); return; }
    SZACC.requireUnlock(m, function(){
      refreshMenuBadges();
      openMenuBody(m,ctx,partner);
    });
    return;
  }
  openMenuBody(m,ctx,partner);
}

function openMenuBody(m,ctx,partner){
  var r;
  try{ r=m.build(ctx, partner); }catch(e){ console.error(e); r={lead:['풀이를 못 뽑음. 다시 시도해줘.'],blocks:[]}; }
  var chipPrice=(m.carrot>0) ? carrotRun(m.carrot) : (m.price?m.price.toLocaleString()+'원':'FREE 🐾');
  var price=(m.carrot>0) ? '당근 '+m.carrot+'개' : chipPrice;
  var open = state.preview || (m.id==='free') || (window.SZACC && SZACC.unlocked(m.id));
  var body;

  var banner = r.banner ? '<div class="culprit"><span class="cl-lb">'+esc(r.banner.sub)+'</span>'+
     '<b class="cl-big">'+esc(r.banner.big)+'</b></div>' : '';
  var hook = hookHTML(r.hook);

  if(r.needsPartner){
    body = hook + banner + leadHTML(r.lead) +
      '<div class="pform" id="pform">'+
        '<p class="pform-t">상대 생년월일만 넣으면 됨. 이름은 닉네임도 OK. 시간은 몰라도 됨.</p>'+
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
        '<div class="pform-row hr-row">'+
          '<div class="hr-col"><span class="hr-lb">걔 태어난 시간</span>'+
            '<select id="p-hour" aria-label="상대가 태어난 시간">'+hourOptions('시간 모름')+'</select></div>'+
          '<div class="hr-col"><span class="hr-lb">걔 태어난 지역</span>'+
            '<div class="wheel" id="p-region"><div class="wheel-track" tabindex="0" role="listbox" aria-label="상대가 태어난 지역"></div></div></div>'+
        '</div>'+
        '<p class="pform-err" id="p-err"></p>'+
        '<button class="btn-main sm" id="p-go">합사 판정하기</button>'+
      '</div>';
    openSheet(sheetHead(m,chipPrice)+'<div class="sheet-body">'+body+'</div>'+sheetFoot(m,open));
    var pRegion=wheelInit($('#p-region'),{code:state.regionWheel?state.regionWheel.value():loadRegion()});
    $('#p-go').addEventListener('click',function(){
      var pn=$('#p-name').value.trim()||'상대';
      var py=+$('#p-year').value, pm=+$('#p-month').value, pd=+$('#p-day').value;
      var pc=$('#p-cal').value, pg=$('#p-gender').value;
      var pt=$('#p-hour').value, pHas=pt!=='';
      var pErr=$('#p-err');
      if(!py||!pm||!pd){ pErr.textContent='년·월·일 다 넣어줘.'; return; }
      var sy=py,sm=pm,sd=pd;
      if(pc==='lunar'){ try{ var so=S.lunarToSolar(py,pm,pd,false); sy=so.y;sm=so.m;sd=so.d; }catch(e){ pErr.textContent='음력 변환 실패. 양력으로 다시.'; return; } }
      var pro=regionOf(pRegion?pRegion.value():loadRegion());
      try{
        var R2=S.computeSaju({y:sy,m:sm,d:sd,hasTime:pHas,hourIndex:pHas?+pt:0,gender:pg,
                              tsoff:pHas?pro.off:0, regionName:pro.name});
        var pinp={name:pn,y:sy,m:sm,d:sd,hasTime:pHas,hourIndex:pHas?+pt:0,gender:pg,
                  tsoff:pHas?pro.off:0, regionCode:pro.code, regionName:pro.name,
                  cal:pc,leap:false,solarY:py,solarM:pm,solarD:pd};
        var pctx=buildCtx(pinp,R2);
        openMenu(m,ctx,pctx);
      }catch(e2){ pErr.textContent='계산이 안 됨. 날짜 다시 확인해줘.'; }
    });
    return;
  }

  var lead = leadHTML(r.lead);
  var content = blocksHTML(r.blocks, r.sum);
  if(open){
    body = hook + banner + lead + '<div class="full" data-full="1">'+content+'</div>'+
      (state.preview?'<p class="pv-note">미리보기 모드 · 실제 결제 화면에선 이 부분이 잠김.</p>':'');
  } else {
    body = hook + banner + lead +
      '<div class="lockshell">'+
        '<div class="blurred" aria-hidden="true">'+content+'</div>'+
        '<div class="lock">'+
          '<span class="lock-ico">🔒</span>'+
          '<b>여기부터는 당근 내야 보임</b>'+
          '<span class="lock-sub">'+price+' · 한 번 열면 계속 봄</span>'+
          '<span class="lock-note">지금 🥕 '+(window.SZACC?SZACC.carrot():0)+'개 있음</span>'+
        '</div>'+
      '</div>';
  }
  openSheet(sheetHead(m,chipPrice)+'<div class="sheet-body">'+body+'</div>'+sheetFoot(m,open,price));
  if(!open){
    var bb=$('#btnBuy');
    if(bb) bb.addEventListener('click',function(){
      closeSheet();
      if(!window.SZACC) return;
      SZACC.requireUnlock(m, function(){ refreshMenuBadges(); openMenuBody(m,ctx,partner); });
    });
  }
}

function hookHTML(h){
  if(!h || !h.text) return '';
  /* 쉼표·문장 단위로 줄을 고정해서 어정쩡한 단어 앞에서 잘리지 않게 한다 */
  var arr=[];
  sentences(h.text).forEach(function(sn){
    commaSegs(sn).forEach(function(seg){ arr.push(seg); });
  });
  var body=arr.map(function(sn,i){
    return '<span class="hook-l">'+(i===0?'“':'')+rich(sn)+(i===arr.length-1?'”':'')+'</span>';
  }).join('');
  return '<div class="hook hook-'+(h.tone||'pink')+'">'+
    '<span class="hook-lb">⚡ 사주 뜯어보니 너는…</span>'+
    '<div class="hook-t">'+body+'</div></div>';
}
/* 문장을 쉼표 뒤에서 한 줄씩 끊는다 (따옴표 안 쉼표는 그대로) */
function commaSegs(s){
  var t=String(s||'').trim(), out=[], buf='', inQ=false;
  for(var i=0;i<t.length;i++){
    var ch=t[i]; buf+=ch;
    if(ch==='"'||ch==='“'||ch==='”'){ inQ=!inQ; continue; }
    if(ch===','&&!inQ){ out.push(buf.trim()); buf=''; }
  }
  if(buf.trim()) out.push(buf.trim());
  return out.filter(function(x){ return !!x; });
}
function leadHTML(lines){
  if(!lines||!lines.length) return '';
  var h='', first=true;
  lines.forEach(function(l){
    paras(l).forEach(function(sn){
      h+='<p'+(first?' class="lead-first"':'')+'>'+rich(sn)+'</p>';
      first=false;
    });
  });
  return '<div class="lead">'+h+'</div>';
}
function cardsHTML(items){
  return '<div class="blk-cards">'+items.map(function(c){
    return '<div class="blk-card"><span class="bc-lb">'+richDot(c.lb)+'</span>'+
      '<b class="bc-v">'+richDot(c.v)+'</b><span class="bc-s">'+richDot(c.s||'')+'</span></div>';
  }).join('')+'</div>';
}
function tableHTML(t){
  /* 월별 표: '그 달'(간지) + '기운'(성향)을 한 칸으로 합쳐 4칸으로 (모바일 가독성) */
  if(t.head && t.head.length===5 && t.head[1]==='그 달'){
    t={head:['월','그 달 기운','판정','한 줄'], rows:(t.rows||[]).map(function(r){
      return [r[0], r[1]+'\n'+r[2], r[3], r[4]];
    })};
  }
  var hd=t.head||[];
  var tcls='cols-'+hd.length;
  if(hd.length===4) tcls += (hd[3]==='한 줄')?' t-list':' t-cmp';
  if(hd.length===3) tcls += ' t-3';
  var h='<div class="blk-tablewrap"><table class="blk-table '+tcls+'"><thead><tr>';
  (t.head||[]).forEach(function(x){ h+='<th>'+richDot(x)+'</th>'; });
  h+='</tr></thead><tbody>';
  (t.rows||[]).forEach(function(r){
    h+='<tr>'+r.map(function(c,i){ return '<td'+(i===0?' class="rowh"':'')+'>'+richDot(c)+'</td>'; }).join('')+'</tr>';
  });
  return h+'</tbody></table></div>';
}
function stepsHTML(items){
  return '<ol class="blk-steps">'+items.map(function(s){
    return '<li><span class="st-when">'+richDot(s.when)+'</span>'+
      '<b class="st-t">'+richDot(s.t)+'</b><div class="st-d">'+
        paras(s.d||'').map(function(sn){return '<p>'+rich(sn)+'</p>';}).join('')+
      '</div></li>';
  }).join('')+'</ol>';
}
function liHTML(x){
  var text=String(x||''), m=text.match(SUBHEAD_RE), lb='', body=text;
  if(m && isLabel(m[1])){ lb=m[1].trim(); body=m[2].trim(); }
  var inner=(lb?'<b class="li-lb">'+richDot(lb)+'</b>':'')+
    paras(body).map(function(sn){ return '<span class="li-s">'+rich(sn)+'</span>'; }).join('');
  return inner;
}
function listHTML(items){
  return '<ul class="blk-list">'+items.map(function(x){ return '<li>'+liHTML(x)+'</li>'; }).join('')+'</ul>';
}
function warnHTML(w){
  if(!w) return '';
  return '<div class="blk-warn"><b class="bw-t">'+richDot(w.t||'주의')+'</b>'+
    '<ul>'+(w.ps||[]).map(function(x){ return '<li>'+liHTML(x)+'</li>'; }).join('')+'</ul></div>';
}
/* 첫 문단은 리드로 키우고, 마지막 한 문장은 형광펜으로 긋는다 */
function clinch(s){
  if(!s || /[*=]/.test(s)) return s;
  /* 대시가 있으면 dashBrk가 뒤 문장을 이미 강조하므로 여기서 또 감싸지 않는다 */
  if(/[—–]/.test(s)) return s;
  var m=s.match(/^([\s\S]*?)([.!?])$/);
  if(!m) return s;
  var words=m[1].split(' ');
  if(words.length<4) return s;
  var take=[], len=0, i;
  for(i=words.length-1;i>=0;i--){
    take.unshift(words[i]); len+=words[i].length+1;
    if(len>=9) break;
  }
  var phrase=take.join(' '), head=words.slice(0,i).join(' ');
  if(!head || phrase.length<6 || phrase.length>26) return s;
  return head+' =='+phrase+m[2]+'==';
}
/* 블록 제목을 짧은 칩으로 줄인다 */
function chipText(t){
  t=String(t||'').replace(/\s*[\u2014-]\s*/g,' · ');
  if(t.length>16) t=t.slice(0,15)+'…';
  return t;
}
function summaryHTML(blocks,sumLine){
  var titles=[];
  blocks.forEach(function(b){ if(b.h) titles.push(b.h); });
  titles=titles.slice(0,3);
  var chips='';
  titles.forEach(function(t,i){
    chips+='<span class="sum-step">'+(i?'<span class="sum-arrow">→</span>':'')+
           '<span class="sum-chip">'+richDot(chipText(t))+'</span></span>';
  });
  var last=blocks[blocks.length-1]||{};
  var line=sumLine||'';
  if(!line) line=last.quote||'';
  if(!line && last.ps && last.ps.length) line=last.ps[last.ps.length-1];
  if(!line){ for(var i=blocks.length-1;i>=0 && !line;i--){ if(blocks[i].quote) line=blocks[i].quote; } }
  var h='<div class="sum-card">'+
    '<span class="sum-tag">📌 요약</span>'+
    '<div class="sum-chips">'+chips+'</div>'+
  '</div>';
  if(line) h+='<div class="sum-card rx">'+
    '<span class="sum-tag rx">💡 사육사 처방</span>'+
    '<p class="sum-line">'+paras(line).map(function(sn){ return '<span class="sl">'+rich(sn)+'</span>'; }).join('')+'</p>'+
  '</div>';
  return h;
}
function blockParasHTML(ps){
  var h='', leadDone=false, hlDone=false;
  ps.forEach(function(raw){
    var text=String(raw==null?'':raw).trim();
    if(!text) return;
    var body=text, m=text.match(SUBHEAD_RE);
    if(m && isLabel(m[1])){
      h+='<p class="sub-head">'+rich(m[1].trim())+'</p>';
      body=m[2].trim(); leadDone=true;
    }
    paras(body).forEach(function(sn){
      var cls='';
      if(!leadDone){
        cls=' class="lead-p"'; leadDone=true;
        if(!hlDone){ sn=clinch(sn); hlDone=true; }
      }
      h+='<p'+cls+'>'+rich(sn)+'</p>';
    });
  });
  return h;
}
function blocksHTML(blocks,sumLine){
  return blocks.map(function(b){
    var h='<div class="blk">';
    if(b.kicker) h+='<span class="blk-kick">'+richDot(b.kicker)+'</span>';
    if(b.h) h+='<h4>'+richDot(b.h)+'</h4>';
    if(b.img) h+='<figure class="blk-figure"><img src="'+esc(b.img)+'" alt="'+esc(b.imgAlt||'')+'" loading="eager" decoding="async" fetchpriority="high">'+
      (b.imgCap?'<figcaption>'+richDot(b.imgCap)+'</figcaption>':'')+'</figure>';
    if(b.quote) h+='<blockquote class="blk-quote">'+rich(b.quote)+'</blockquote>';
    if(b.sign) h+=signHTML(b.sign);
    if(b.cards) h+=cardsHTML(b.cards);
    if(b.table) h+=tableHTML(b.table);
    if(b.steps) h+=stepsHTML(b.steps);
    if(b.list) h+=listHTML(b.list);
    if(b.ps && b.ps.length) h+=blockParasHTML(b.ps);
    if(b.warn) h+=warnHTML(b.warn);
    return h+'</div>';
  }).join('')+summaryHTML(blocks,sumLine);
}
function sheetHead(m,price){
  return '<div class="sheet-head">'+
    '<span class="sheet-tag">'+m.emoji+' '+esc(m.tag)+'</span>'+
    '<span class="sheet-price">'+price+'</span>'+
    '<h3>'+esc(m.title)+'</h3>'+
  '</div>';
}
function sheetFoot(m,open,price){
  return '<div class="sheet-foot">'+
      (open?'<span class="sf-note">전체 공개 상태</span>':
            '<button class="btn-buy" id="btnBuy">'+price+'으로 열기</button>')+
      '<button class="btn-ghost" id="sheetClose">닫기</button>'+
    '</div>';
}

/* ---------------- 결과 카드 이미지 ---------------- */
function wrapLines(c, text, maxW){
  /* 단어 단위로 줄을 바꾼다 — 카드 안에서 조사 한 글자만 다음 줄로 떨어지는 걸 막는다 */
  var words=String(text).split(' '), lines=[], line='';
  words.forEach(function(w){
    var t=line?line+' '+w:w;
    if(c.measureText(t).width<=maxW){ line=t; return; }
    if(line){ lines.push(line); line=''; }
    if(c.measureText(w).width<=maxW){ line=w; return; }
    for(var i=0;i<w.length;i++){
      var tt=line+w[i];
      if(c.measureText(tt).width>maxW && line.length){ lines.push(line); line=w[i]; }
      else line=tt;
    }
  });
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

function plainFmt(s){
  return String(s==null?'':s).replace(/\*\*([^*]+)\*\*/g,'$1').replace(/==([^=]+)==/g,'$1').replace(/\*\*|==/g,'');
}
function saveCard(ctx){
  var cv=document.createElement('canvas'); cv.width=900; cv.height=1350;
  var c=cv.getContext('2d');
  var a=ctx.animal;
  var es=ELS[a.el];
  var FP='"Pretendard",-apple-system,sans-serif';

  c.fillStyle='#FFFFFF'; c.fillRect(0,0,900,1350);
  c.fillStyle='#FF2E93'; c.fillRect(0,0,900,12);

  c.textBaseline='alphabetic'; c.textAlign='left';
  c.fillStyle='#111111'; c.font='900 30px '+FP;
  c.fillText('사주동물원', 50, 68);
  c.fillStyle='#8B95A1'; c.font='600 20px '+FP; c.textAlign='right';
  c.fillText('개체 분류표', 850, 68); c.textAlign='left';

  function drawText(){
    c.textAlign='left'; c.textBaseline='alphabetic';
    c.fillStyle=es.c; c.font='900 24px '+FP;
    c.fillText(a.zoo+' · '+STEM_WORD[ctx.R.dStem]+' '+a.ko, 50, 956);

    /* 동물 이름 — 카드 폭에 맞춰 한 줄로 줄여서 꽂는다 */
    var nf=52;
    c.font='900 '+nf+'px '+FP;
    while(nf>30 && c.measureText(a.name).width>800){ nf-=3; c.font='900 '+nf+'px '+FP; }
    c.fillStyle='#111111';
    c.fillText(a.name, 50, 1008);

    /* OO님의 본캐 · 관람객 주의사항 */
    var meta=(ctx.name||'')+'님의 본캐 · '+(a.watch||'');
    c.font='700 22px '+FP; c.fillStyle='#5B6470';
    var ml=wrapLines(c, meta, 800);
    if(ml.length>1){ ml=[ml[0].replace(/.$/,'…')]; }
    ml.forEach(function(l,i){ c.fillText(l, 50, 1048+i*30); });

    /* 한 방 — 동물 기질 + 내 사주 핵심을 합친 공유용 팩폭 */
    var bTop=1080, bH=196;
    c.fillStyle='#FFE8F3';
    roundRect(c, 44, bTop, 812, bH, 22); c.fill();
    c.fillStyle='#B8FF2E';
    roundRect(c, 70, bTop+18, 122, 34, 12); c.fill();
    c.fillStyle='#2A3300'; c.font='900 19px '+FP;
    c.fillText('⚡ 한 방', 84, bTop+42);

    var bomb=plainFmt(Z.bombLine(ctx));
    var bf=29;
    c.font='900 '+bf+'px '+FP;
    var lines=wrapLines(c, bomb, 760);
    while(lines.length>3 && bf>21){
      bf-=2; c.font='900 '+bf+'px '+FP;
      lines=wrapLines(c, bomb, 760);
    }
    if(lines.length>3){ lines=lines.slice(0,3); lines[2]=lines[2].replace(/.$/,'…'); }
    c.fillStyle='#111111';
    var lh=Math.round(bf*1.36);
    var ty=bTop+104-Math.round((lines.length-1)*lh/2);
    lines.forEach(function(l,i){ c.fillText(l, 70, ty+i*lh); });

    c.fillStyle='#AEB8C2'; c.font='600 20px '+FP;
    c.fillText('with-hj.github.io/sajuzoo', 50, 1318);
    c.fillStyle='#FF2E93'; c.textAlign='right';
    c.fillText('SAJU ZOO', 850, 1318); c.textAlign='left';
  }

  var el=document.getElementById('heroMedia');
  var fname='sajuzoo-'+String(ctx.name||'me').replace(/[\\/:*?"<>|]/g,'').slice(0,20)+'.jpg';
  function done(){
    /* 캔버스 → 이미지 파일. iOS Safari/인앱 브라우저는 <a download>가 안 먹어서 공유 시트/모달로 넘김 */
    if(cv.toBlob){
      try{ cv.toBlob(function(blob){ deliverCard(blob || dataUrlToBlob(cv.toDataURL('image/jpeg',0.92)), fname, ctx); }, 'image/jpeg', 0.92); return; }
      catch(e){ console.warn(e); }
    }
    var durl;
    try{ durl=cv.toDataURL('image/jpeg',0.92); }
    catch(e2){
      var el2=document.getElementById('heroMedia');
      if(el2&&el2.tagName==='IMG'){ window.open(el2.src,'_blank'); toast('이미지를 꾹 눌러 사진에 저장해줘'); }
      else alert('이미지를 만들지 못했어. 화면을 캡처해서 저장해줘.');
      return;
    }
    deliverCard(dataUrlToBlob(durl), fname, ctx, durl);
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
  if(el.complete&&el.naturalWidth){ try{ drawImg(el); }catch(e){ drawStill(); } }
  else { el.onload=function(){ try{ drawImg(el); }catch(e){ drawStill(); } }; el.onerror=drawStill; }
}

function dataUrlToBlob(url){
  var parts=url.split(','), mime=(parts[0].match(/:(.*?);/)||[,'image/jpeg'])[1];
  var bin=atob(parts[1]), n=bin.length, u8=new Uint8Array(n);
  for(var i=0;i<n;i++) u8[i]=bin.charCodeAt(i);
  return new Blob([u8],{type:mime});
}

/* 캔버스 결과물 전달: ① 모바일 공유 시트(파일) → ② 이미지 모달(+다운로드) */
function deliverCard(blob, fname, ctx){
  var file=null;
  try{ file=new File([blob], fname, {type:'image/jpeg'}); }catch(e){ file=null; }
  /* 모바일(iOS/안드로이드·인앱)에서만 공유 시트. 데스크톱 크롬도 canShare가 true지만 OS 공유창이 떠서 저장이 더 번거로움 → 모달 */
  var isTouch=(window.matchMedia && matchMedia('(pointer: coarse)').matches) ||
              /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  var canShareFiles=false;
  if(file && isTouch && navigator.share && navigator.canShare){
    try{ canShareFiles=navigator.canShare({files:[file]}); }catch(e){ canShareFiles=false; }
  }
  if(canShareFiles){
    navigator.share({ files:[file], title:'사주동물원 · '+ctx.animal.name, text:ctx.name+'의 개체 분류표' })
      .then(function(){ toast('공유 시트에서 저장/전송을 골라줘'); })
      .catch(function(err){
        if(err && err.name==='AbortError') return;   /* 사용자가 직접 닫은 경우 */
        showCardModal(blob, fname);
      });
    return;
  }
  showCardModal(blob, fname);
}

function showCardModal(blob, fname){
  var old=document.getElementById('cardModal'); if(old) old.remove();
  var url=URL.createObjectURL(blob);
  var d=document.createElement('div');
  d.id='cardModal'; d.className='card-modal';
  d.innerHTML='<div class="cm-back" id="cmBack"></div>'+
    '<div class="cm-box" role="dialog" aria-modal="true" aria-label="결과 카드 저장">'+
      '<div class="cm-head"><b>결과 카드</b><button type="button" class="cm-x" id="cmX" aria-label="닫기">✕</button></div>'+
      '<div class="cm-imgwrap"><img id="cmImg" src="'+url+'" alt="사주동물원 결과 카드"></div>'+
      '<p class="cm-tip">이미지를 꾹 눌러 <b>‘사진에 저장’</b>을 눌러주세요!</p>'+
      '<div class="cm-btns">'+
        '<a class="cm-dl" id="cmDl" href="'+url+'" download="'+esc(fname)+'">다운로드</a>'+
        '<button type="button" class="cm-close" id="cmClose">닫기</button>'+
      '</div>'+
    '</div>';
  document.body.appendChild(d);
  document.body.style.overflow='hidden';
  var closed=false;
  function close(){
    if(closed) return; closed=true;
    d.remove(); document.body.style.overflow='';
    setTimeout(function(){ try{ URL.revokeObjectURL(url); }catch(e){} },400);
  }
  d.querySelector('#cmX').addEventListener('click',close);
  d.querySelector('#cmClose').addEventListener('click',close);
  d.querySelector('#cmBack').addEventListener('click',close);
}

/* ---------------- 화면 전환 / 히스토리 ---------------- */
function utf8ToB64(s){
  var bytes=new TextEncoder().encode(s), bin='';
  for(var i=0;i<bytes.length;i++) bin+=String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function b64ToUtf8(b){
  var s=String(b).replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4) s+='=';
  var bin=atob(s), bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/* 주소창·공유 링크에 이름/생년월일을 날것으로 남기지 않도록 한 덩어리로 묶어 인코딩 */
function queryString(i){
  var raw=[String(i.solarY),String(i.solarM),String(i.solarD), i.cal==='lunar'?'l':'s',
    i.leap?'1':'0', i.hasTime?String(i.hourIndex):'-', i.gender||'f', i.name||'',
    i.regionCode||'seoul'].join('|');
  return '?k='+encodeURIComponent(utf8ToB64(raw));
}

/* 결과 화면 → 홈 (입력값은 그대로 두고 첫 화면으로 복귀) */
function goHome(fromHistory){
  closeSheet();
  closeShareSheet();
  var cmm=document.getElementById('cardModal'); if(cmm) cmm.remove();
  var res=$('#result'), gate=$('#gate');
  if(res){ res.hidden=true; res.innerHTML=''; }
  if(gate){ gate.hidden=false; gate.classList.remove('dim'); }
  resetThemes();
  if(!fromHistory && history.replaceState) history.replaceState({sz:'home'},'',location.pathname);
  window.scrollTo({top:0,behavior:fromHistory?'auto':'smooth'});
}

/* ---------------- 공유 시트 ---------------- */
function shareURL(ctx){
  return location.origin+location.pathname+queryString(ctx.input);
}
function copyText(t){
  if(navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
  return new Promise(function(res,rej){
    try{
      var ta=document.createElement('textarea'); ta.value=t;
      ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.top='0'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0,t.length);
      var ok=document.execCommand('copy'); ta.remove();
      ok?res():rej(new Error('execCommand copy failed'));
    }catch(e){ rej(e); }
  });
}
function isMobileShare(){
  return (window.matchMedia && matchMedia('(pointer: coarse)').matches) ||
         /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}
function closeShareSheet(){
  var d=document.getElementById('shareModal');
  if(d){ d.remove(); if(!document.getElementById('cardModal')) document.body.style.overflow=''; }
}
function share(ctx){ openShareSheet(ctx); }

/* ---------------- 카카오톡 공유 (JavaScript SDK · v83) ----------------
   · SDK는 화면이 뜬 뒤 비동기로 붙임 — 카톡 CDN이 느리거나 막혀도 사이트는 그대로 뜸
   · 실패하면 예전처럼 OS 공유(navigator.share) → 링크 복사 순서로 내려감
   · 카톡 카드 모양은 shareKakao() 한 곳에서 만들어, 결과 공유와 친구 초대가 같이 씀 */
var KAKAO_SRC='https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
var KAKAO_SRI='sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj';
var KAKAO_KEY=(window.SZCONF&&window.SZCONF.KAKAO_JS_KEY)||'';
var KASSET=(window.SZCONF&&window.SZCONF.KAKAO_ASSET_BASE)||'https://with-hj.github.io/sajuzoo/assets/';
var KAKAO_STATE='idle';   /* idle | loading | ready | off */
var kakaoWait=[];

function kakaoReady(){
  try{ return !!(window.Kakao && Kakao.Share && Kakao.isInitialized && Kakao.isInitialized()); }
  catch(e){ return false; }
}
function kakaoFlush(){
  var q=kakaoWait; kakaoWait=[];
  for(var i=0;i<q.length;i++){ try{ q[i](kakaoReady()); }catch(e){} }
}
function kakaoLoad(cb){
  if(typeof cb==='function') kakaoWait.push(cb);
  if(KAKAO_STATE==='ready'||KAKAO_STATE==='off'){ kakaoFlush(); return; }
  if(KAKAO_STATE==='loading') return;
  if(!KAKAO_KEY){ KAKAO_STATE='off'; kakaoFlush(); return; }
  KAKAO_STATE='loading';
  var s=document.createElement('script');
  s.async=true; s.crossOrigin='anonymous'; s.integrity=KAKAO_SRI; s.src=KAKAO_SRC;
  s.onload=function(){
    try{ if(window.Kakao && !Kakao.isInitialized()) Kakao.init(KAKAO_KEY); }catch(e){}
    KAKAO_STATE=kakaoReady()?'ready':'off';
    kakaoFlush();
  };
  s.onerror=function(){ KAKAO_STATE='off'; kakaoFlush(); };
  document.head.appendChild(s);
}
/* 카톡 피드 카드 한 장 — 성공하면 true */
function shareKakao(o){
  if(!kakaoReady()) return false;
  var link={ mobileWebUrl:o.url, webUrl:o.url };
  try{
    Kakao.Share.sendDefault({
      objectType:'feed',
      content:{ title:o.title, description:o.desc, imageUrl:o.imgUrl, link:link },
      buttons:[{ title:o.btnText||'나도 본캐 찾기', link:link }]
    });
    return true;
  }catch(e){ return false; }
}
window.SZKAKAO={ load:kakaoLoad, ready:kakaoReady, share:shareKakao, assetBase:KASSET, state:function(){ return KAKAO_STATE; } };

function openShareSheet(ctx){
  var a=ctx.animal;
  var url=shareURL(ctx);
  var kakaoText='내 사주 본캐 '+a.name+' 나옴ㅋㅋ 너도 해봐! '+url;
  var threadText='내 사주 본캐 '+a.name+' 나옴ㅋㅋ\n'+Z.buildJournal(ctx).oneLine+' 👇\n'+url;
  var old=document.getElementById('shareModal'); if(old) old.remove();
  var cm=document.getElementById('cardModal'); if(cm) cm.remove();

  var d=document.createElement('div');
  d.id='shareModal'; d.className='share-modal';
  d.innerHTML='<div class="sm-back" id="smBack"></div>'+
    '<div class="sm-box" role="dialog" aria-modal="true" aria-label="결과 공유하기">'+
      '<div class="sm-head"><b>공유하기</b><button type="button" class="cm-x" id="smX" aria-label="닫기">✕</button></div>'+
      '<p class="sm-sub">'+esc(a.name)+' 결과, 어디로 보낼까?</p>'+
      '<div class="sm-grid">'+
        '<button type="button" class="sm-btn" id="smCopy"><span class="sm-ico">🔗</span><span class="sm-lb">링크 복사</span><span class="sm-note">카톡·DM에 붙여넣기</span></button>'+
        '<button type="button" class="sm-btn" id="smKakao"><span class="sm-ico">💬</span><span class="sm-lb">카카오톡</span><span class="sm-note">바로 보내기</span></button>'+
        '<button type="button" class="sm-btn" id="smInsta"><span class="sm-ico">📸</span><span class="sm-lb">인스타 스토리</span><span class="sm-note">카드 이미지로</span></button>'+
        '<button type="button" class="sm-btn" id="smThreads"><span class="sm-ico">🧵</span><span class="sm-lb">스레드</span><span class="sm-note">한 줄 팩폭까지</span></button>'+
      '</div>'+
      '<button type="button" class="sm-close" id="smClose">닫기</button>'+
    '</div>';
  document.body.appendChild(d);
  document.body.style.overflow='hidden';

  function close(){ closeShareSheet(); }
  d.querySelector('#smX').addEventListener('click',close);
  d.querySelector('#smClose').addEventListener('click',close);
  d.querySelector('#smBack').addEventListener('click',close);

  /* 1) 링크 복사 */
  d.querySelector('#smCopy').addEventListener('click',function(){
    copyText(url).then(function(){ toast('링크 복사됨'); })
      .catch(function(){ window.prompt('링크 복사', url); });
  });

  /* 2) 카카오톡 — 진짜 카톡 카드(Kakao.Share.sendDefault) 먼저, 안 되면 OS 공유 → 링크 복사 */
  d.querySelector('#smKakao').addEventListener('click',function(){
    if(shareKakao({
      title:'사주동물원 · '+a.name,
      desc:'내 사주 본캐 '+a.name+' 나옴ㅋㅋ 너도 해봐!',
      imgUrl:KASSET+(a.file||'t-kong-clean.jpg'),
      url:url,
      btnText:'나도 본캐 찾기'
    })){
      setTimeout(close,320);
      return;
    }
    if(isMobileShare() && navigator.share){
      navigator.share({title:'사주동물원 · '+a.name, text:'내 사주 본캐 '+a.name+' 나옴ㅋㅋ 너도 해봐!', url:url})
        .then(close)
        .catch(function(err){
          if(err && err.name==='AbortError') return;
          copyText(kakaoText).then(function(){ toast('멘트+링크 복사됨. 카톡에 붙여넣어줘'); })
            .catch(function(){ window.prompt('카톡에 붙여넣기', kakaoText); });
        });
    } else {
      copyText(kakaoText).then(function(){ toast('멘트+링크 복사됨. 카톡에 붙여넣어줘'); })
        .catch(function(){ window.prompt('카톡에 붙여넣기', kakaoText); });
    }
  });

  /* 3) 인스타 스토리 — 카드 이미지 공유/저장으로 연결 */
  d.querySelector('#smInsta').addEventListener('click',function(){
    close();
    toast('카드 이미지를 준비할게');
    saveCard(ctx);
  });

  /* 4) 스레드 */
  d.querySelector('#smThreads').addEventListener('click',function(){
    var intent='https://www.threads.net/intent/post?text='+encodeURIComponent(threadText);
    var w=null;
    try{ w=window.open(intent,'_blank'); if(w) w.opener=null; }catch(e){ w=null; }
    close();
    if(!w){
      copyText(threadText).then(function(){ toast('스레드 글 복사됨. 앱에 붙여넣어줘'); })
        .catch(function(){ window.prompt('스레드 글', threadText); });
    }
  });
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
    catch(e){ console.error(e); alert('사주 계산 실패. 생년월일 다시 확인해줘.'); resetBtn(); $('#loading').hidden=true; $('#gate').classList.remove('dim'); return; }
    state.ctx=ctx; state.input=inp;
    saveBirth(inp);
    renderResult(ctx);
    resetBtn();
    $('#loading').hidden=true;
    $('#gate').classList.remove('dim');
    var r=$('#result'); r.scrollIntoView({behavior:'smooth',block:'start'});
    if(history.pushState) history.pushState({sz:'result'},'',queryString(inp));
  },1000);
  function resetBtn(){ btn.disabled=false; btn.textContent='내 본캐 뽑기 →'; }
}

function applyURL(){
  var q=new URLSearchParams(location.search);
  var d=null;
  if(q.get('k')){
    try{
      var p=b64ToUtf8(decodeURIComponent(q.get('k'))).split('|');
      if(p.length>=7){
        d={ by:+p[0], bm:+p[1], bd:+p[2], cal:p[3]==='l'?'lunar':'solar', leap:p[4]==='1',
            hh:p[5]==='-'?'':p[5], gd:p[6]||'f', n:p[7]||'', rg:p[8]||'' };
      }
    }catch(e){ d=null; }
  }
  if(!d && q.get('by')){
    d={ by:q.get('by'), bm:q.get('bm'), bd:q.get('bd'), cal:q.get('cal')==='lunar'?'lunar':'solar',
        leap:q.get('leap')==='1', hh:q.get('hh')||'', gd:q.get('gd')||'f', n:q.get('n')||q.get('d')||'' };
  }
  if(!d || !d.by) return false;
  var set=function(id,v){ var e=document.getElementById(id); if(e) e.value=v; };
  if(d.n) set('f-name', d.n);
  set('f-year',d.by); set('f-month',d.bm); set('f-day',d.bd);
  if(d.cal==='lunar') setCal('lunar');
  if(d.hh!=='') set('f-hour', d.hh);
  if(d.rg && state.regionWheel) state.regionWheel.set(d.rg);
  if(d.gd){ $('#f-gender').setAttribute('data-g', d.gd);
    $$('#f-gender button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-g')===d.gd); }); }
  if(d.leap){ $('#f-leap').classList.add('on'); }
  /* 공유 링크로 바로 들어와도 뒤로가기 = 홈이 되도록 홈 상태를 먼저 깔아둔다 */
  if(history.replaceState) history.replaceState({sz:'home'},'',location.pathname);
  setTimeout(function(){ run(); },60);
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

function nudgeVideos(){
  /* iOS Safari에서 poster만 남고 멈춰 있는 경우 한 번 더 재생 */
  $$('.tk-v').forEach(function(v){
    if(!v.tagName || v.tagName!=='VIDEO') return;
    v.muted=true;
    var go=function(){ if(v.paused){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); } };
    v.addEventListener('canplay',go,{once:true});
    v.addEventListener('loadeddata',go,{once:true});
    go();
  });
}
function init(){
  fillSelects();
  setCal('solar');

  /* 태어난 지역 휠바 */
  state.regionWheel=wheelInit($('#f-region'),{
    code:loadRegion(),
    onChange:function(r){
      var n=$('#f-regionNote');
      if(n) n.textContent=regionNoteText(r);
      try{ localStorage.setItem(REGION_KEY,r.code); }catch(e){}
    }
  });

  /* 카톡 공유 SDK는 화면을 막지 않게 뒤에서 붙여둔다 (첫 공유 때 바로 뜨게) */
  kakaoLoad();

  /* 지갑·해금 상태가 바뀌면 메뉴 카드 배지·드로어 프로필 갱신 */
  if(window.SZACC){ SZACC.on(function(){ refreshMenuBadges(); drProfileRender(); }); }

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
  $('#btnGo').addEventListener('click',function(){ run(); });
  $('#f-name').addEventListener('keydown',function(e){ if(e.key==='Enter') run(); });

  /* 상단 로고 = 홈 버튼 */
  var brand=$('#brandHome');
  if(brand) brand.addEventListener('click',function(){
    var res=$('#result');
    if(res && !res.hidden){ goHome(false); }
    else window.scrollTo({top:0,behavior:'smooth'});
  });

  /* ---------------- v68 우측 사이드 메뉴 (☰) ---------------- */
  var dr=$('#szDrawer'), drBtn=$('#szMenuBtn'), drTimer=null;

  function drScrollLock(){
    var any=document.querySelector('.sheet-overlay.on,.auth-modal,.wallet-modal,.unlock-modal,.share-modal,.card-modal');
    document.body.style.overflow=any?'hidden':'';
  }

  function drProfileRender(){
    var box=$('#szDrProfile'); if(!box) return;
    var u=(window.SZACC&&SZACC.user)?SZACC.user():null;
    if(u){
      box.innerHTML=
        '<div class="dr-card">'+
          '<span class="dr-av" aria-hidden="true">🦁</span>'+
          '<span class="dr-who"><b>'+esc(u.nick)+'</b><span>사육사 등록 완료</span></span>'+
          '<button type="button" class="dr-out" data-dr="logout">로그아웃</button>'+
        '</div>'+
        '<div class="dr-bal">'+
          '<span class="drb c"><img class="sz-ico" src="assets/icon-carrot.png?v=85" alt="" width="16" height="16"><b>'+SZACC.carrot()+'</b></span>'+
          '<span class="drb p"><img class="sz-ico" src="assets/icon-paw.png?v=85" alt="" width="16" height="16"><b>'+SZACC.paw()+'</b></span>'+
        '</div>';
    }else{
      box.innerHTML=
        '<div class="dr-card guest">'+
          '<span class="dr-av" aria-hidden="true">🦁</span>'+
          '<span class="dr-who"><b>아직 입소 전</b><span>로그인하면 본캐 기록이 남아</span></span>'+
        '</div>'+
        '<button type="button" class="dr-login" data-dr="login">로그인하고 내 기록 저장하기</button>';
    }
  }

  function drOpen(){
    if(!dr) return;
    clearTimeout(drTimer);
    drProfileRender();
    dr.classList.add('on');
    dr.setAttribute('aria-hidden','false');
    if(drBtn) drBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';
  }

  function drClose(after){
    if(!dr){ if(after) after(); return; }
    var wasOn=dr.classList.contains('on');
    dr.classList.remove('on');
    dr.setAttribute('aria-hidden','true');
    if(drBtn) drBtn.setAttribute('aria-expanded','false');
    drScrollLock();
    clearTimeout(drTimer);
    if(after) drTimer=setTimeout(after, wasOn?260:0);
  }

  function drGo(k){
    if(k==='wallet'||k==='paw'){
      drClose(function(){
        if(!window.SZACC) return;
        SZACC.openWallet((k==='paw')?{focus:'ref'}:null);
      });
      return;
    }
    if(k==='themes'||k==='form'){
      drClose(function(){
        var res=$('#result');
        if(res && !res.hidden){ var bh=$('#brandHome'); if(bh) bh.click(); }
        setTimeout(function(){
          var t=k==='themes'?$('#themes'):$('#formcard');
          if(!t) return;
          t.scrollIntoView({behavior:'smooth',block:k==='form'?'center':'start'});
        },res && !res.hidden?180:40);
      });
      return;
    }
    if(k==='login'){ drClose(function(){ if(window.SZACC) SZACC.openAuth('login'); }); return; }
    if(k==='admin'){ drClose(function(){ if(window.SZACC) SZACC.panel(); }); return; }
    if(k==='logout'){ drClose(function(){ if(window.SZACC) SZACC.logout(); toast('로그아웃했어. 또 봐 🦁'); }); return; }
    if(k==='talk'){ drClose(function(){ toast('문의는 sajutome@gmail.com 으로 보내줘 🦁'); }); return; }
    drClose();
  }

  if(dr && drBtn){
    drBtn.addEventListener('click',function(){ dr.classList.contains('on')?drClose():drOpen(); });
    dr.querySelector('#szDrawerBack').addEventListener('click',function(){ drClose(); });
    dr.querySelector('#szDrawerX').addEventListener('click',function(){ drClose(); });
    dr.addEventListener('click',function(e){
      var b=e.target.closest('[data-dr]');
      if(b) drGo(b.getAttribute('data-dr'));
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape' && dr.classList.contains('on')) drClose();
    });
  }

  /* 브라우저 뒤로가기 / 앞으로가기 연동 */
  window.addEventListener('popstate',function(){
    var hasResult=/[?&](k|by)=/.test(location.search);
    if(hasResult && state.ctx){
      state.input=state.input||state.ctx.input;
      renderResult(state.ctx, true);
      window.scrollTo(0,0);
    } else {
      goHome(true);
    }
  });

  $$('.theme').forEach(function(b){
    b.addEventListener('click',function(){ pickTheme(b.getAttribute('data-menu'), b); });
  });

  /* 대문 ID카드 = 내 동물 뽑기 진입 */
  var idc=$('#idcardBtn');
  if(idc) idc.addEventListener('click',function(){
    var res=$('#result');
    if(res && !res.hidden){ res.scrollIntoView({behavior:'smooth',block:'start'}); return; }
    var nm=$('#f-name'), fy=$('#f-year'), fm=$('#f-month'), fd=$('#f-day');
    var fc=$('#formcard');
    if(fc) fc.scrollIntoView({behavior:'smooth',block:'start'});
    setTimeout(function(){ if(nm){ try{ nm.focus({preventScroll:true}); }catch(e){ nm.focus(); } } },420);
    if(nm && nm.value.trim() && fy.value && fm.value && fd.value){ setTimeout(function(){ run(); },760); }
  });
  nudgeVideos();

  if(!applyURL()) restoreBirth();
}
document.addEventListener('DOMContentLoaded',init);
})();
