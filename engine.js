/* =====================================================================
   사주동물원 — 만세력 · 원국 계산 엔진
   (사주봄 engine.js v9의 계산부를 그대로 발췌, 계산 로직 무수정)
   · 년주(입춘) / 월주(절기) / 일주 / 시주(오자둔), 진태양시 보정
   · 음력 변환 1900~2100
   ===================================================================== */
(function(){
'use strict';
/* ---------- 기본 상수 ---------- */
var STEM_HAN=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
var STEM_KO =['갑','을','병','정','무','기','경','신','임','계'];
var BR_HAN=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
var BR_KO =['자','축','인','묘','진','사','오','미','신','유','술','해'];
var BR_ANIMAL=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
var STEM_EL=[0,0,1,1,2,2,3,3,4,4];      /* 0목 1화 2토 3금 4수 */
var BR_EL  =[4,2,0,0,2,1,1,2,3,3,2,4];
var EL_HAN=['木','火','土','金','水'];
var EL_KO =['나무','불','흙','쇠','물'];
var EL_VAR=['--mok','--hwa','--to','--geum','--su'];
var EL_COLOR=['#5F9673','#BE5B4A','#BE9245','#8E98A6','#537FBA'];
var GODS=['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];

function mod(n,m){return ((n%m)+m)%m;}

/* ---------- 율리우스일 ---------- */
function jdn(y,m,d){
  if(m<=2){y-=1;m+=12;}
  var A=Math.floor(y/100), B=2-A+Math.floor(A/4);
  return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524;
}
function fromJdn(j){
  var a=j+32044, b=Math.floor((4*a+3)/146097), c=a-Math.floor(146097*b/4);
  var dd=Math.floor((4*c+3)/1461), e=c-Math.floor(1461*dd/4), mm=Math.floor((5*e+2)/153);
  var day=e-Math.floor((153*mm+2)/5)+1;
  var month=mm+3-12*Math.floor(mm/10);
  var year=100*b+dd-4800+Math.floor(mm/10);
  return {y:year,m:month,d:day};
}

/* ---------- 태양 황경 (Meeus 저정밀) ---------- */
var RAD=Math.PI/180;
function sunLon(jd){
  var T=(jd-2451545.0)/36525;
  var L0=280.46646+36000.76983*T+0.0003032*T*T;
  var M=357.52911+35999.05029*T-0.0001537*T*T;
  var C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M*RAD)
       +(0.019993-0.000101*T)*Math.sin(2*M*RAD)
       +0.000289*Math.sin(3*M*RAD);
  var om=125.04-1934.136*T;
  var lam=L0+C-0.00569-0.00478*Math.sin(om*RAD);
  return mod(lam,360);
}
function jdKST(y,m,d,h){ return jdn(y,m,d)-0.5+(h-9)/24; }

/* 절기 12개 (월주를 가르는 절) */
var TERMS=[
  {lon:285,name:'소한',m:1,d:6, br:1},
  {lon:315,name:'입춘',m:2,d:4, br:2},
  {lon:345,name:'경칩',m:3,d:6, br:3},
  {lon:15, name:'청명',m:4,d:5, br:4},
  {lon:45, name:'입하',m:5,d:6, br:5},
  {lon:75, name:'망종',m:6,d:6, br:6},
  {lon:105,name:'소서',m:7,d:7, br:7},
  {lon:135,name:'입추',m:8,d:8, br:8},
  {lon:165,name:'백로',m:9,d:8, br:9},
  {lon:195,name:'한로',m:10,d:8,br:10},
  {lon:225,name:'입동',m:11,d:7,br:11},
  {lon:255,name:'대설',m:12,d:7,br:0}
];
function termJd(year,lon,m0,d0){
  var jd=jdKST(year,m0,d0,3);
  for(var i=0;i<8;i++){
    var diff=mod(sunLon(jd)-lon+180,360)-180;
    if(Math.abs(diff)<1e-7) break;
    jd-=diff/0.9856473;
  }
  return jd;
}
function termEvents(year){
  var out=[];
  for(var i=0;i<TERMS.length;i++){
    var t=TERMS[i];
    out.push({jd:termJd(year,t.lon,t.m,t.d),name:t.name,lon:t.lon,br:t.br,year:year});
  }
  return out;
}

/* ---------- 음력 테이블 ----------
   1900~2049: 한국천문연구원 음양력 자료 기반 (한국 표준시 기준)
   2050~2100: 천문 계산 기반 근사치 ---------- */
var LUNAR_INFO=[
/*1900*/ 0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,
/*1910*/ 0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x0da95,0x0b550,0x056a0,0x0ada2,0x095d0,0x04bb7,
/*1920*/ 0x049b0,0x0a4b0,0x0b4b5,0x06a90,0x0ad40,0x0bb54,0x02b60,0x095b0,0x05372,0x04970,
/*1930*/ 0x06566,0x0e4a0,0x0ea50,0x16a95,0x05b50,0x02b60,0x18ae3,0x092e0,0x1c8d7,0x0c950,
/*1940*/ 0x0d4a0,0x1d8a6,0x0b690,0x056d0,0x125b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0d557,
/*1950*/ 0x0b4a0,0x0b550,0x15555,0x04db0,0x025b0,0x18573,0x052b0,0x0a9b8,0x06950,0x06aa0,
/*1960*/ 0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05270,0x07263,0x0d950,0x06b57,0x056a0,
/*1970*/ 0x09ad0,0x04dd5,0x04ae0,0x0a4e0,0x0d4d4,0x0d250,0x0d598,0x0b540,0x0d6a0,0x195a6,
/*1980*/ 0x095b0,0x049b0,0x0a9b4,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0b756,0x02b60,0x095b0,
/*1990*/ 0x04b75,0x04970,0x064b0,0x074a3,0x0ea50,0x06d98,0x05ad0,0x02b60,0x096e5,0x092e0,
/*2000*/ 0x0c960,0x0e954,0x0d4a0,0x0da50,0x07552,0x056c0,0x0abb7,0x025d0,0x092d0,0x0cab5,
/*2010*/ 0x0a950,0x0b4a0,0x1b4a3,0x0b550,0x055d9,0x04ba0,0x0a5b0,0x05575,0x052b0,0x0a950,
/*2020*/ 0x0b954,0x06aa0,0x0ad50,0x06b52,0x04b60,0x0a6e6,0x0a570,0x05270,0x06a65,0x0d930,
/*2030*/ 0x05aa0,0x0b6a3,0x096d0,0x04afb,0x04ae0,0x0a4d0,0x1d0d6,0x0d250,0x0d520,0x0dd45,
/*2040*/ 0x0b6a0,0x096d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0b250,0x1b255,0x06d40,0x0ada0,
/*2050*/ 0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50,0x06aa0,0x1a6c4,0x0aae0,
/*2060*/ 0x092e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,
/*2070*/ 0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,
/*2080*/ 0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,
/*2090*/ 0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a2d0,0x0d150,0x0f252,
/*2100*/ 0x0d520,
];
var LUNAR_BASE=jdn(1900,1,31); /* 음력 1900-01-01 = 양력 1900-01-31 */

function lLeapMonth(y){ return LUNAR_INFO[y-1900]&0xf; }
function lLeapDays(y){
  if(!lLeapMonth(y)) return 0;
  return (LUNAR_INFO[y-1900]&0x10000)?30:29;
}
function lMonthDays(y,m){ return (LUNAR_INFO[y-1900]&(0x10000>>m))?30:29; }
function lYearDays(y){
  var sum=348;
  for(var i=0x8000;i>0x8;i>>=1){ sum+=(LUNAR_INFO[y-1900]&i)?1:0; }
  return sum+lLeapDays(y);
}
/* 음력 → 양력 */
function lunarToSolar(ly,lm,ld,isLeap){
  if(ly<1900||ly>2099) return null;
  var offset=0,i;
  for(i=1900;i<ly;i++) offset+=lYearDays(i);
  var leap=lLeapMonth(ly), leapUsed=false;
  for(i=1;i<lm;i++){
    offset+=lMonthDays(ly,i);
    if(leap===i) offset+=lLeapDays(ly);
  }
  if(isLeap&&leap===lm) offset+=lMonthDays(ly,lm);
  if(ld<1||ld>(isLeap&&leap===lm?lLeapDays(ly):lMonthDays(ly,lm))) return null;
  offset+=ld-1;
  return fromJdn(LUNAR_BASE+offset);
}
/* 양력 → 음력 (검증용) */
function solarToLunar(y,m,d){
  var offset=jdn(y,m,d)-LUNAR_BASE;
  if(offset<0) return null;
  var ly=1900,temp=0;
  while(ly<=2100){
    temp=lYearDays(ly);
    if(offset<temp) break;
    offset-=temp; ly++;
  }
  if(ly>2100) return null;
  var leap=lLeapMonth(ly), isLeap=false, lm=1;
  while(lm<=12){
    temp=isLeap?lLeapDays(ly):lMonthDays(ly,lm);
    if(offset<temp) break;
    offset-=temp;
    if(leap===lm&&!isLeap){ isLeap=true; }
    else { if(isLeap) isLeap=false; lm++; }
  }
  return {y:ly,m:lm,d:offset+1,isLeap:isLeap};
}

/* ---------- 오행 · 십성 ---------- */
function elOfStem(s){return STEM_EL[s];}
function elOfBranch(b){return BR_EL[b];}
function generates(a,b){return (a+1)%5===b;}
function controls(a,b){return (a+2)%5===b;}
function tenGod(dayStem,otherStem){
  var de=STEM_EL[dayStem], oe=STEM_EL[otherStem];
  var same=(dayStem%2)===(otherStem%2);
  if(de===oe) return same?'비견':'겁재';
  if(generates(de,oe)) return same?'식신':'상관';
  if(controls(de,oe))  return same?'편재':'정재';
  if(controls(oe,de))  return same?'편관':'정관';
  if(generates(oe,de)) return same?'편인':'정인';
  return '비견';
}

/* ---------- 사주 계산 ---------- */
function computeSaju(input){
  var y=input.y, m=input.m, d=input.d;
  /* 진태양시(지방 평균태양시) 보정 — 출생 지역 경도 차이를 분 단위로 반영 */
  var tsoff=(input.tsoff||0);
  var bY=y, bM=m, bD=d, dayShift=0;
  var hClock=input.hasTime?(input.hourIndex*2+0.5):12;
  var hTrue=hClock;
  if(input.hasTime&&tsoff){
    var tMin=Math.round((hClock*60+tsoff)*10)/10;
    if(tMin<0){ tMin+=1440; dayShift=-1; }
    else if(tMin>=1440){ tMin-=1440; dayShift=1; }
    hTrue=tMin/60;
    if(dayShift){ var adjD=fromJdn(jdn(y,m,d)+dayShift); bY=adjD.y; bM=adjD.m; bD=adjD.d; }
  }
  var birthJd=jdKST(bY,bM,bD, hTrue);
  var evs=termEvents(y-1).concat(termEvents(y),termEvents(y+1));
  evs.sort(function(a,b){return a.jd-b.jd;});

  var prev=null,next=null;
  for(var i=0;i<evs.length;i++){
    if(evs[i].jd<=birthJd) prev=evs[i];
    else { next=evs[i]; break; }
  }
  if(!prev){ prev=evs[0]; }
  if(!next){ next=evs[evs.length-1]; }

  /* 년주: 입춘 기준 */
  var sajuYear=(prev.lon===285)?prev.year-1:prev.year;
  var yIdx=mod(sajuYear-4,60);
  /* 월주: 절기 기준 */
  var mBranch=prev.br;
  var mNum=(mBranch===0)?11:(mBranch===1?12:mBranch-1);
  var yStem=yIdx%10;
  var mStem=mod(yStem*2+2+(mNum-1),10);
  var mIdx=pillarIndex(mStem,mBranch);
  /* 일주: 1900-01-01 갑술일 기준 */
  var dIdx=mod(10+(jdn(bY,bM,bD)-jdn(1900,1,1)),60);
  var dStem=dIdx%10, dBranch=dIdx%12;
  /* 시주: 오자둔 (진태양시 보정 후의 시각으로 계산) */
  var hIdx=null,hIdxP=null;
  if(input.hasTime){
    hIdx=mod(Math.floor((hTrue+1)/2),12);
    var hStem=mod(dStem*2+hIdx,10);
    hIdxP=pillarIndex(hStem,hIdx);
  }
  /* 오행 세기 */
  var count=[0,0,0,0,0], total=0;
  function add(stem,branch){
    count[STEM_EL[stem]]++; count[BR_EL[branch]]++; total+=2;
  }
  add(yIdx%10,yIdx%12); add(mStem,mBranch); add(dStem,dBranch);
  if(hIdxP!==null) add(hIdxP%10,hIdxP%12);
  var pct=count.map(function(c){return Math.round(c/total*1000)/10;});
  /* 보정: 합이 100이 되도록 나머지를 가장 많은 쪽에 */
  var sum=pct.reduce(function(a,b){return a+b;},0);
  var maxI=pct.indexOf(Math.max.apply(null,pct));
  pct[maxI]=Math.round((pct[maxI]+(100-sum))*10)/10;

  var dayEl=STEM_EL[dStem];
  var resourceEl=mod(dayEl+4,5); /* 나를 생하는 오행 */
  var support=count[dayEl]+count[resourceEl];
  var strength = support>=5?'강':(support<=2?'약':'중');

  /* 대운 */
  var yangYear=(yStem%2===0);
  var forward = (yangYear&&input.gender==='m')||(!yangYear&&input.gender==='f');
  var gap = forward ? (next.jd-birthJd) : (birthJd-prev.jd);
  var daeunSu=Math.max(1,Math.round(gap/3));
  var dir = forward?1:-1;
  var daeun=[];
  for(var k=0;k<9;k++){
    daeun.push({idx:mod(mIdx+dir*(k+1),60),from:daeunSu+k*10,to:daeunSu+k*10+9});
  }
  var nowD=new Date();
  var today=jdn(nowD.getFullYear(),nowD.getMonth()+1,nowD.getDate());
  var ageYears=Math.floor((today-jdn(bY,bM,bD))/365.2425);
  var curIdx=0;
  for(var q=0;q<daeun.length;q++){ if(ageYears>=daeun[q].from&&ageYears<=daeun[q].to){curIdx=q;break;} }
  var seun=[];
  var sy0=(new Date()).getFullYear();
  for(var sy=sy0;sy<sy0+5;sy++) seun.push({year:sy,idx:mod(sy-4,60)});

  return {
    y:y,m:m,d:d, hasTime:input.hasTime,
    bY:bY,bM:bM,bD:bD, solarAdj:(input.hasTime&&tsoff)?{off:tsoff,from:hClock,to:hTrue,dayShift:dayShift,region:input.regionName||''}:null,
    sajuYear:sajuYear, yIdx:yIdx, mIdx:mIdx, dIdx:dIdx, hIdxP:hIdxP,
    dStem:dStem, dBranch:dBranch,
    count:count, pct:pct, total:total, strength:strength,
    dayEl:dayEl, resourceEl:resourceEl, support:support,
    forward:forward, daeunSu:daeunSu, daeun:daeun, curDaeun:curIdx, age:ageYears,
    seun:seun, prevTerm:prev, nextTerm:next
  };
}
function pillarIndex(stem,branch){
  for(var i=0;i<60;i++){ if(i%10===stem&&i%12===branch) return i; }
  return 0;
}

/* ---------- 태어난 지역 (동경 135도 대비 진태양시 보정 분) ---------- */
var REGIONS=[
  {code:'seoul',   short:'서울', name:'서울·경기·인천', off:-32},
  {code:'gangwon', short:'강원', name:'강원',          off:-28},
  {code:'daejeon', short:'대전', name:'대전·충남·세종', off:-30},
  {code:'chungbuk',short:'충북', name:'충북',          off:-29},
  {code:'daegu',   short:'대구', name:'대구·경북',      off:-26},
  {code:'busan',   short:'부산', name:'부산·울산·경남', off:-24},
  {code:'gwangju', short:'광주', name:'광주·전남',      off:-32},
  {code:'jeonbuk', short:'전북', name:'전북',          off:-31},
  {code:'jeju',    short:'제주', name:'제주',          off:-34},
  {code:'abroad',  short:'해외', name:'해외·잘 모름',   off:-30}
];
function regionOf(code){
  for(var i=0;i<REGIONS.length;i++) if(REGIONS[i].code===code) return REGIONS[i];
  return REGIONS[0];
}

window.SZ={
  REGIONS:REGIONS,
  regionOf:regionOf,
  computeSaju:computeSaju,
  solarToLunar:solarToLunar,
  lunarToSolar:lunarToSolar,
  tenGod:tenGod,
  elOfStem:elOfStem,
  elOfBranch:elOfBranch,
  generates:generates,
  controls:controls,
  pillarIndex:pillarIndex,
  fromJdn:fromJdn,
  jdn:jdn,
  STEM_HAN:STEM_HAN, STEM_KO:STEM_KO,
  BR_HAN:BR_HAN, BR_KO:BR_KO, BR_ANIMAL:BR_ANIMAL,
  STEM_EL:STEM_EL, BR_EL:BR_EL,
  EL_HAN:EL_HAN, EL_KO:EL_KO, GODS:GODS
};
})();
