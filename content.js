/* =====================================================================
   사주동물원 v2 — 카피 · 동물 데이터 · 유료 메뉴 콘텐츠
   톤: MZ 반말 구어체 (~함 / ~임 / ~셈 / ㅋㅋ). 문어체 "~이다/~한다" 금지.
   새 메뉴를 추가할 때는 window.SZOO.MENUS 배열에 항목만 넣으면 된다.
   ===================================================================== */
(function(){
'use strict';
var S = window.SZ;
var D = window.SZDEEP;

/* ------------------------------------------------------------------
   1. 열 마리 개체 (일간 10천간 1:1)
   ------------------------------------------------------------------ */
var ANIMALS = [
  { /* 甲 목 */
    zoo:'나무늘보과', name:'눈 안 마주치는 나무늘보', file:'gapmok-sloth.jpg',
    han:'甲', ko:'갑', el:0, kw:['고집','느림','속깊음'],
    watch:'답장 속도 평균 3일 · 재촉 금지',
    fact:'"생각해볼게" 해놓고 3년째 그 자세임. 마음은 이미 정했는데 말을 안 함 ㅋㅋ',
    intro:'뿌리 박으면 끝. 근데 언제 꽃필지는 본인도 모름. "내 속도" 이 한마디로 세상 다 설명하는 타입임. '+
          '남이 뭐라 하든 안 바뀌는 게 이 개체의 자존심.',
    good:['한번 정한 방향은 안 흔들림. 그래서 결국 다 이룸 (느리게)',
          '겉은 무심한데 속은 생각 많음. 그래서 사람 함부로 안 다룸'],
    bad:['고집을 "소신"이라고 부르는 재주가 있음',
         '결정 미루다 판 끝나고, 그때서야 "원래 그럴 생각이었음" 함']
  },
  { /* 乙 목 */
    zoo:'길냥이과', name:'아스팔트에 눌어붙은 길냥이', file:'eulmok-cat.jpg',
    han:'乙', ko:'을', el:0, kw:['유연','생존력','눈치'],
    watch:'츄르 없으면 눈도 안 마주침',
    fact:'어디든 눕고 어디든 적응함. 근데 진짜 좋은 자리만 골라서 눕는다는 게 함정임.',
    intro:'몸 납작하게 만들어서 살아남는 타입. 유연함이 무기인데, 그 유연함이 "내가 뭘 원하는지"까지 '+
          '납작하게 만들어버림.',
    good:['분위기 읽는 속도가 반박자 빠름. 눈치가 아니라 센서임',
          '사람 손 안 타고 혼자서도 잘 살아남음'],
    bad:['싫은 소리 웃으면서 넘겨서 나중에 한꺼번에 터짐',
         '"네가 원하는 게 뭐야?" 이 질문에 자꾸 말문 막힘']
  },
  { /* 丙 화 */
    zoo:'불여우과', name:'키보드 부수는 불여우', file:'fox.jpg',
    han:'丙', ko:'병', el:1, kw:['열정','직진','화끈'],
    watch:'급발진 0.1초 · 키보드 압수 요망',
    fact:'열정 3분 아니라 30초. 근데 그 30초에 다 해버림 ㅋㅋ',
    intro:'들어가면 방이 밝아지는 타입. 근데 불이 짧아서 시작은 화려한데 마무리는 남이 함. '+
          '본인은 그게 제일 억울함.',
    good:['첫인상이 깡패임. 어디서든 사람 웃김',
          '결정 빠르고 뒤끝 없음. 미련 남발 안 하는 게 이 개체의 미덕'],
    bad:['말이 먼저 나가서 뒤에서 손으로 자기 입 막음',
         '온도차 심해서 옆 사람 감기 걸림. 오늘 뜨겁고 내일 차가움']
  },
  { /* 丁 화 */
    zoo:'너구리과', name:'새벽 3시 천장 보는 너구리', file:'raccoon.jpg',
    han:'丁', ko:'정', el:1, kw:['섬세','온도','복기'],
    watch:'새벽 3시 감성 과다 · 톡 금지',
    fact:'낮엔 쿨한 척, 밤엔 8년 전 대화를 한 줄씩 복기함. 그게 취미임.',
    intro:'작고 오래 타는 불. 한 사람에게는 끝까지 따뜻한데, 그 온도를 말로 안 해서 '+
          '상대는 모른 채 지나감.',
    good:['디테일과 온도 조절이 남다름. 분위기 어디로 흐르는지 먼저 앎',
          '한 번 정한 사람은 오래 기억함. 사람을 소모품으로 안 씀'],
    bad:['혼자 상상하고 혼자 상처받음. 상대는 그 전투에 참전한 적 없음',
         '표현 아껴서 정작 고마운 사람에게 제일 무뚝뚝함']
  },
  { /* 戊 토 */
    zoo:'영장류과', name:'코파는 킹콩', file:'t-kong-clean.jpg', video:'t-main.mp4',
    han:'戊', ko:'무', el:2, kw:['묵직','중심','버팀'],
    watch:'사육 난이도 ★★★★★ · 알아서 누움',
    fact:'"묵직함"이 신뢰일 때도 있고, 그냥 안 움직이는 걸 포장한 말일 때도 있음.',
    intro:'산 같은 사람. 쉽게 안 움직이는데 한번 자리 잡으면 다들 거기 기대서 삶. '+
          '그 무게가 누군가의 벽이 되기도 함.',
    good:['위기에서 안 흔들림. 다 흔들릴 때 이 사람만 남아 있음',
          '말보다 결과. 약속 가볍게 안 함'],
    bad:['묵직함이 "안 움직임"으로 보여서 기회를 자주 흘림',
         '속에 쌓아두다 화산처럼 터짐. 그 전까지 아무도 모름']
  },
  { /* 己 토 */
    zoo:'카피바라과', name:'배 깔고 누운 카피바라', file:'gitou-capybara.jpg',
    han:'己', ko:'기', el:2, kw:['포용','현실','무던'],
    watch:'머리 위 귤 떨어뜨리지 마셈',
    fact:'다 받아주다가 어느 날 조용히 사라짐. 이게 이 개체의 가장 조용한 폭력임.',
    intro:'사람 편하게 만드는 흙. 기대도 화 안 내는 대신, 그 기대가 임계치 넘으면 '+
          '소리 없이 우리를 떠남.',
    good:['옆자리가 늘 비어 있지 않음. 사람 편하게 만드는 재주 있음',
          '현실 감각 좋음. 챙길 건 조용히 다 챙김'],
    bad:['거절 못 해서 남의 일까지 떠안고, 그걸 자기가 선택했다고 믿음',
         '서운함은 말 안 하고 기록만 함. 나중에 그 장부 들고 나옴']
  },
  { /* 庚 금 */
    zoo:'딱따구리과', name:'헬멧 쓰고 출근하는 딱따구리', file:'gyeonggeum-woodpecker.jpg',
    han:'庚', ko:'경', el:3, kw:['실행','정면','직설'],
    watch:'팩폭 주의 · 유리멘탈 출입금지',
    fact:'일단 쪼이고 봄. 부딪혀서 고치면 된다는 신념이 있어서 진짜 뚫고 나옴.',
    intro:'칼 같은 사람. 옳고 그름 분명하고 결정 빠름. 그 결단이 사람 살리기도 하고, '+
          '사람 베고 나서야 알기도 함.',
    good:['실행력이 말보다 빠름. 회의 끝나기 전에 이미 시작함',
          '문제 정면 돌파. 뒤에 불똥 안 남김'],
    bad:['쪼는 대상이 가끔 사람이 됨. 본인은 "지적"이라고 부름',
         '말이 칼이라 상처 준 걸 한참 뒤에 앎. 그땐 이미 늦음']
  },
  { /* 辛 금 */
    zoo:'페르시안과', name:'영수증 째려보는 페르시안', file:'singeum-cat.jpg',
    han:'辛', ko:'신', el:3, kw:['정확','까탈','품위'],
    watch:'1원이라도 틀리면 째려봄',
    fact:'10원도 못 믿어서 영수증 째려봄. 근데 그 10원 아껴서 3만원짜리 지름.',
    intro:'작고 날카로운 칼. 눈이 정확해서 남이 못 보는 걸 먼저 봄. '+
          '그 정확함이 사람한테는 차갑게 닿을 때가 있음.',
    good:['눈이 정확함. 디테일 하나로 판 읽음',
          '품위 지키면서 선 긋는 법 앎. 싫은 걸 무례하지 않게 말함'],
    bad:['까탈이 옆 사람 지치게 함',
         '싫은 걸 바로 말해서 오해 삼. 본인은 정직이라고 부름']
  },
  { /* 壬 수 */
    zoo:'수달과', name:'선글라스 낀 수달', file:'imsou-otter.jpg',
    han:'壬', ko:'임', el:4, kw:['자유','큰물','응용'],
    watch:'오늘도 혼자 어딘가 떠내려감',
    fact:'"물 흐르듯 산다"고 했지, 흘러가다 남의 돈도 같이 갔다.',
    intro:'큰 물. 시야 넓고 흐름 읽음. 가만히 두면 알아서 바다로 가는데, '+
          '그 과정에서 약속 하나쯤은 물에 흘림.',
    good:['큰 그림 보고 흐름 타는 능력 있음. 작은 것에 안 걸림',
          '어디서든 살아남음. 판 바뀌면 누구보다 빨리 적응'],
    bad:['약속 시간을 "흐름"이라고 부름. 기다리는 사람은 흐름이 아님',
         '진짜 하고 싶은 일 앞에선 물살 세져서 주변 밀어냄']
  },
  { /* 癸 수 */
    zoo:'청개구리과', name:'비 오는 날 창문 보는 개구리', file:'gyesu-frog.jpg',
    han:'癸', ko:'계', el:4, kw:['감성','관찰','여림'],
    watch:'비 오면 갑자기 철학자 됨',
    fact:'감성은 넘치는데 연락은 안 함. 상대는 왜 답장 없는지 평생 모름.',
    intro:'이슬 같은 사람. 말 적고 관찰 깊음. 머릿속엔 남들보다 훨씬 많은 문장이 '+
          '쌓여 있는데, 꺼내는 데 한 계절 걸림.',
    good:['말 안 한 것까지 읽음. 감수성과 관찰력 남다름',
          '조용히 오래 곁에 있음. 소란 없이 신뢰 쌓음'],
    bad:['생각 많아서 시작을 못 함. 머릿속에서 이미 세 번 끝냄',
         '혼자 결론 내고 혼자 서운해함. 통보받는 쪽은 늘 당황함']
  }
];

var EL_EASY = {
  0:'생각이 계속 자라는 나무. 문제는 가지치기를 안 해서 머릿속이 정글이라는 거임.',
  1:'열정 온도 높은 불. 불꽃 세서 주변까지 따뜻한데, 연료 관리가 숙제임.',
  2:'중심 무거운 흙. 잘 버티는데, 버티는 걸 "해결"로 착각할 때가 있음.',
  3:'칼같이 서 있는 쇠. 판단 빠르고 선 분명한데, 그 선이 사람 베기도 함.',
  4:'깊고 흐르는 물. 다만 흐르다 보면 결정 하나를 물에 흘려보냄.'
};
var EL_LACK = {
  0:'나무가 거의 없는 사주임. 새로 시작하는 힘이 약해서 계획만 세우고 첫 삽을 못 뜸.',
  1:'불이 비어서 표현이 늦음. 속은 뜨거운데 겉으로 안 나와서 손해 봄.',
  2:'흙이 비어서 중간에 버티는 힘이 약함. 끝까지 가는 데 연료가 부족함.',
  3:'쇠가 거의 비어 있음. 싫은데도 "아 괜찮아요~"가 먼저 튀어나오는 게 약점임.',
  4:'물이 비어서 머릿속에 물길이 없음. 감정 마르면 판단도 마름.'
};
var GOD_LINE = {
  '비겁':'고집·자존심 {n}개. 사람이랑 "우리"로 묶이는 걸 좋아함. 그만큼 내 것도 나눠주다 손해 보는 타입임.',
  '식상':'말빨·끼 {n}개 실화냐? 입으로 풀어야 직성 풀리는 타입이라 가만히 있으면 입에 가시 돋음 ㅋㅋ',
  '재성':'돈 냄새 {n}개. 현실 감각 살아 있음. 근데 "얼마 남지?"부터 계산해서 좋은 사람 놓치는 게 함정임.',
  '관성':'체면·참을성 {n}개. 규칙·책임·체면에 민감함. 남이 정한 우리엔 잘 적응하는데 내 우리는 잃어버림.',
  '인성':'생각·멘탈 {n}개. 생각·공부·받아들이는 힘 좋음. 근데 생각이 길어져서 시작이 늘 늦음.'
};
var GOD_GOOD = {
  '비겁':'사람을 내 편으로 만드는 힘',
  '식상':'표현 빠르고 손끝 좋음',
  '재성':'돈 계산·현실 판단이 빠름',
  '관성':'맡은 일은 끝까지 해냄',
  '인성':'잘 받아들이고 오래 기억함'
};
var GOD_BAD = {
  '비겁':'내 것과 남의 것, 경계가 흐려질 때 있음',
  '식상':'말은 잘 하는데 정작 중요한 말은 미룸',
  '재성':'사람도 셈으로 재봐야 직성이 풀림',
  '관성':'남이 정한 기준에 내 하루를 맞출 때 있음',
  '인성':'생각이 길어져서 첫발이 늦음'
};

/* 오행 관계 동물 */
function animalsOfEl(el){
  return ANIMALS.filter(function(a){ return a.el===el; });
}

/* 2027년 월건·세운 (엔진으로 실제 계산, 매월 15일 기준) */
function year2027(dayStem){
  var yIdx = (2027-4)%60;
  var ys = yIdx%10, yb = yIdx%12;
  var months = [];
  for(var mm=1; mm<=12; mm++){
    var R = S.computeSaju({y:2027, m:mm, d:15, hasTime:true, hourIndex:6, gender:'f', tsoff:0});
    var mIdx = R.mIdx;
    months.push({label:mm+'월', mIdx:mIdx, stem:mIdx%10, branch:mIdx%12,
                 god:S.tenGod(dayStem, mIdx%10)});
  }
  return {idx:yIdx, stem:ys, branch:yb, god:S.tenGod(dayStem, ys), months:months};
}

/* ------------------------------------------------------------------
   2. 무료 관찰 일지
   ------------------------------------------------------------------ */
function buildJournal(ctx){
  var R=ctx.R, a=ctx.animal, nm=ctx.name;
  var elMax=ctx.maxEl, elMin=ctx.minEl;
  var tg=ctx.topGod;

  var L = dLayer(ctx);
  var p1 = a.intro;
  p1 += ' 근데 일간만 보면 반쪽임. 네 일주는 ' + L.tag + ', ' + L.ilju.t + '. ' + L.ilju.s;

  var p2 = '태어난 계절이 ' + L.season.t + '. ' + L.season.s + ' ' + GOD_LINE[tg].replace('{n}', ctx.gc[tg]);
  p2 += ' 다만 이 계절 태생의 숙제가 따로 있음. ' + L.season.w + '.';

  var p3 = EL_EASY[elMax] + ' ' + EL_LACK[elMin];
  p3 += ' 기운은 ' + L.str.ko + ' 쪽이라, ' + L.str.adv;

  var good = [a.good[0], GOD_GOOD[tg]];
  var bad  = [a.bad[0], GOD_BAD[tg], L.ilju.w];

  var chor = animalsOfEl((a.el+4)%5);
  var sang = animalsOfEl((a.el+3)%5);

  var p4;
  if(R.strength==='강'){
    p4 = '사육사 총평: 혼자서도 잘 큼. 문제는 혼자 너무 잘 커서 누가 들어와도 '+
         '"내 방식대로"를 관철한다는 거임. 우리 문 열어두는 연습 좀 하셈.';
  } else if(R.strength==='약'){
    p4 = '사육사 총평: 기운 약한 게 아니라 기운을 나눠 쓰는 개체임. 옆에 누구 두느냐로 '+
         '한 해가 갈림. 사람 고르는 데만 진심 써.';
  } else {
    p4 = '사육사 총평: 균형형. 어디에나 맞는 대신 어디에도 완전히 안 맞음. '+
         '그래서 "이 정도면 됐다"에서 멈추는 습관만 떼면 판 커짐.';
  }
  p4 += ' 그리고 이 사주가 안 풀릴 때는 ' + L.yong.why + '라서, 채워야 하는 건 ' + L.yong.emo + ' ' + L.yong.ko + '임. ' + D.YONG[L.yong.el];

  return {
    name: nm,
    oneLine: a.fact,
    good: good, bad: bad,
    paras: [p1, p2, p3, p4],
    mate: chor.map(function(x){ return {name:x.name,file:x.file,el:x.el}; }),
    rival: sang.map(function(x){ return {name:x.name,file:x.file,el:x.el}; }),
    mateLine: chor.length ? ('지칠 때 기운 대주는 쪽. 같이 있으면 네가 덜 메마름.') : '',
    rivalLine: sang.length ? ('같은 우리에 넣으면 둘 다 피곤함. 나쁜 애들이 아니라 걍 우리가 너무 다름.') : ''
  };
}

/* ------------------------------------------------------------------
   3. 유료 메뉴 5종 (v3 — 분량 3~4배 · 원국 데이터 세밀 반영)
   ------------------------------------------------------------------ */
var EL_KO=S.EL_KO;
/* 한자 금지 — 읽기(한글) + 속성 단어 + 이모지로만 표기 */
var STEM_READ=['갑','을','병','정','무','기','경','신','임','계'];
var BR_READ=['자','축','인','묘','진','사','오','미','신','유','술','해'];
var STEM_WORD=['큰나무','넝쿨풀','햇살','촛불','큰산','밭','칼','보석','큰물','이슬'];
var STEM_EMO=['🌳','🌿','☀️','🕯️','⛰️','🌾','⚔️','💎','🌊','💧'];
var BR_WORD=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
var BR_EMO=['🐭','🐮','🐯','🐰','🐲','🐍','🐴','🐑','🐵','🐔','🐶','🐷'];
function pzKo(idx){ return STEM_READ[idx%10]+BR_READ[idx%12]; }
function stemTxt(s,read){ return STEM_WORD[s]+' '+STEM_EMO[s]+(read?(' ('+STEM_READ[s]+')'):''); }
function branchTxt(b,read){ return BR_WORD[b]+' '+BR_EMO[b]+(read?(' ('+BR_READ[b]+')'):''); }

/* 사주 뜯어보니 너는… — 상단 팩폭 한 줄 */
var ANIMAL_PUNCH=[
  '겉으론 무던한 척하는데, 한 번 정한 기준은 3년이 지나도 안 바꾸는 사람임',
  '겉으론 다 맞춰주는 것 같은데, 사실 제일 좋은 자리만 골라서 눕는 사람임',
  '겉으론 시원시원한데, 속은 30초마다 온도가 바뀌는 사람임',
  '겉으론 쿨한데, 밤에 혼자 8년 전 대화를 한 줄씩 복기하는 사람임',
  '겉으론 다 받아주는 산 같은데, 속에 쌓아두고 어느 날 통째로 닫는 사람임',
  '겉으론 무던하게 다 받아주는데, 서운함은 조용히 장부에 적어두는 사람임',
  '겉으론 정면돌파인데, 그 칼이 사람한테 먼저 가는 걸 본인만 모르는 사람임',
  '겉으론 정확하고 깔끔한데, 그 정확함으로 사람까지 재단하는 사람임',
  '겉으론 유연하고 쿨한데, 정작 중요한 약속 하나를 물에 흘려보낸 사람임',
  '겉으론 조용한데, 머릿속에선 이미 세 번 끝내고 혼자 서운해하는 사람임'
];
var GOD_PUNCH={
  '비겁':'사람한테 약해서 다 퍼주고, 정작 내 몫은 나중에 혼자 세는 쪽임',
  '식상':'말과 재능으로 판은 잘 띄우는데, 정작 중요한 말은 제일 늦게 꺼내는 쪽임',
  '재성':'돈은 아는데 사람 볼 때도 계산기가 먼저 켜지는 쪽임',
  '관성':'남이 정한 기준은 잘 지키는데, 내 기준은 자꾸 남에게 맞추는 쪽임',
  '인성':'생각은 깊은데, 그 생각이 시작을 계속 늦추는 쪽임'
};
var LACK_PUNCH={
  0:'새로 시작하는 힘이 비어 있어서 계획만 세우다 판이 끝나는 게 진짜 약점임',
  1:'표현이 비어 있어서 속은 뜨거운데 말이 안 나와서 손해 보는 게 약점임',
  2:'버티는 힘이 비어 있어서 끝까지 못 가고 중간에 접는 게 약점임',
  3:'끊는 힘이 비어 있어서 싫은데도 "괜찮아요"가 먼저 나오는 게 약점임',
  4:'흐르는 힘이 비어 있어서 감정이 마르면 판단도 같이 마르는 게 약점임'
};
function punchLine(ctx){
  var R=ctx.R, L=D.ILJU[R.dIdx];
  return D.iljuKo(R.dIdx)+' '+D.EL_EMO[R.dayEl]+' — '+L.w.split('. ')[0]+'. '+GOD_PUNCH[ctx.topGod]+'.';
}

/* ==================================================================
   v71 — 현재 시점 흐름 + 원국 심층 분석
   · 오늘 기준 세운(nowYear)과 앞으로 n개월 월운(nextMonths)
   · 월지 본기(그릇) · 계절 조후 · 신살 · 대운 상호작용
   ================================================================== */
var BR_MAIN_STEM=[9,5,0,1,4,2,3,5,6,7,4,8];
var SEASON_OF_BR=['겨울','겨울','봄','봄','봄','여름','여름','여름','가을','가을','가을','겨울'];
var BOWL_SAY={
  '비견':'내 힘으로 서는 그릇','겁재':'판을 키우는 그릇','식신':'만들어서 보여주는 그릇',
  '상관':'말로 뒤집는 그릇','편재':'크게 굴리는 그릇','정재':'차곡차곡 쌓는 그릇',
  '편관':'밀어붙여 뚫는 그릇','정관':'맡은 자리를 지키는 그릇','편인':'혼자 파고드는 그릇',
  '정인':'받아서 오래 쓰는 그릇'
};
var NEED_ACT={
  0:'한 번 더 먼저 시작해보는 쪽',1:'말로 먼저 표현하는 쪽',2:'중간에 포기하지 않고 버티는 쪽',
  3:'싫은 걸 싫다고 끊는 쪽',4:'감정을 식히고 나서 판단하는 쪽'
};
var CLIMATE_SAY={
  '한랭':'얼어 있는 쪽이라 확인을 받아야 데워지는 사람',
  '조열':'마른 쪽이라 표현이 먼저 나가고 금방 타버리는 사람',
  '건조':'톱날 위에 선 쪽이라 말이 정확한 대신 차가운 사람',
  '습함':'젖은 땅 쪽이라 다 받아주다 혼자 무거워지는 사람',
  '무난':'사계절 다 버티는 쪽이라 극단이 없는 사람'
};

/* 오늘 기준 세운 */
function nowYear(R){
  var yr=(new Date()).getFullYear();
  var idx=((yr-4)%60+60)%60;
  return {year:yr, idx:idx, stem:idx%10, branch:idx%12, god:S.tenGod(R.dStem, idx%10)};
}
/* 앞으로 n개월 월운 (그 달 15일 기준 절기 계산) */
function nextMonths(R,n){
  var d=new Date(), y=d.getFullYear(), m=d.getMonth()+1, out=[];
  for(var i=0;i<n;i++){
    var R2=S.computeSaju({y:y,m:m,d:15,hasTime:false,gender:'f',tsoff:0});
    var mi=R2.mIdx;
    out.push({y:y,m:m,label:m+'월', idx:mi, stem:mi%10, branch:mi%12, god:S.tenGod(R.dStem, mi%10)});
    m++; if(m>12){ m=1; y++; }
  }
  return out;
}
/* 월지 본기 — 이 사주가 타고난 그릇 */
function monthBowl(R){
  var st=BR_MAIN_STEM[R.mIdx%12];
  var god=S.tenGod(R.dStem, st);
  return {stem:st, god:god, g:godGroup(god), season:SEASON_OF_BR[R.mIdx%12],
          txt:(BOWL_SAY[god]||god)};
}
/* 계절 조후 — 월지 계절과 중심 기둥이 만나는 온도 */
function climate(R){
  var br=R.mIdx%12, el=R.dayEl, p=R.pct;
  var winter=[11,0,1].indexOf(br)>=0, summer=[5,6,7].indexOf(br)>=0, autumn=[8,9,10].indexOf(br)>=0, spring=[2,3,4].indexOf(br)>=0;
  function mk(key,need,eln,base,fullTxt){
    var full=(p[need]>=25);
    return {key:key, need:need, el:eln, full:full, have:p[need], txt: full?fullTxt:base};
  }
  if(winter&&(el===0||el===1)) return mk('한랭',1,'불',
    '겨울 판에 '+EL_KO[el]+'로 태어나서 몸이 얼어 있는 사주임. 불이 없으면 재능은 있는데 시작이 안 붙음.',
    '겨울 판에 '+EL_KO[el]+'로 태어났는데 불이 '+(p[1])+'%로 넉넉해서 얼었던 게 풀린 사주임. 대신 불이 과해져서 급해지는 게 흠임.');
  if(summer&&(el===3||el===4)) return mk('조열',4,'물',
    '여름 판에 '+EL_KO[el]+'로 태어나서 마르기 쉬운 사주임. 물이 없으면 버티다가 판단부터 갈라짐.',
    '여름 판에 '+EL_KO[el]+'로 태어났는데 물이 '+(p[4])+'%로 넉넉해서 마르지 않은 사주임. 대신 물이 과해져서 결정이 늦어지는 게 흠임.');
  if(autumn&&el===0) return mk('건조',4,'물',
    '가을 판에 '+EL_KO[el]+'로 태어나서 톱날 위에 선 사주임. 물이 없으면 끊는 말이 먼저 나감.',
    '가을 판에 '+EL_KO[el]+'로 태어났는데 물이 '+(p[4])+'%로 있어서 톱날이 무뎌진 사주임. 대신 결단이 늦어지는 게 흠임.');
  if(spring&&el===2) return mk('습함',1,'불',
    '봄 판에 '+EL_KO[el]+'로 태어나서 땅이 젖어 있는 사주임. 불이 없으면 마음이 굳기 전에 무거워짐.',
    '봄 판에 '+EL_KO[el]+'로 태어났는데 불이 '+(p[1])+'%로 있어서 땅이 마른 사주임. 대신 조급해지는 게 흠임.');
  return {key:'무난', need:null, el:null, full:false, have:0,
    txt:'계절과 중심 기둥이 크게 부딪히지 않는 사주임. 그래서 사계절 다 버팀.'};
}
/* 신살 — 이름과 뜻을 같이 돌려준다 */
function sinsalNamed(R){
  var brs=pillarsOf(R).map(function(p){ return p.idx%12; });
  var out=[];
  if(brs.some(function(b){ return [0,3,6,9].indexOf(b)>=0; })) out.push({n:'도화', why:'사람이 붙는 자리'});
  if(brs.some(function(b){ return [2,5,8,11].indexOf(b)>=0; })) out.push({n:'역마', why:'자리를 옮기는 자리'});
  if(brs.some(function(b){ return [1,4,7,10].indexOf(b)>=0; })) out.push({n:'화개', why:'혼자 파고드는 자리'});
  var noble={0:[1,7],4:[1,7],6:[1,7],1:[0,8],5:[0,8],2:[11,9],3:[11,9],7:[2,6],8:[5,3],9:[5,3]};
  if(brs.some(function(b){ return (noble[R.dStem]||[]).indexOf(b)>=0; })) out.push({n:'천을귀인', why:'막힐 때 누가 손을 잡아주는 자리'});
  return out;
}
/* 원국 심층 프로필 — 일간·월지·오행·신강약·합충·대운·신살 한 번에 */
function deepProfile(ctx){
  var R=ctx.R, pct=ctx.pct;
  var bowl=monthBowl(R), cl=climate(R), dn=daeunNow(R);
  var needEl, needWhy;
  if(R.strength==='강'){
    needEl=(pct[(R.dayEl+3)%5]<=15)?(R.dayEl+3)%5:(R.dayEl+1)%5;
    needWhy='기운이 센 사주라 더 채우면 독이 되고, 빼거나 눌러야 판이 열림';
  } else if(R.strength==='약'){
    needEl=(pct[(R.dayEl+4)%5]<=15)?(R.dayEl+4)%5:R.dayEl;
    needWhy='기운이 얇은 사주라 나를 살리는 쪽을 먼저 대줘야 버팀';
  } else {
    needEl=(pct[(R.dayEl+4)%5]>pct[R.dayEl])?(R.dayEl+4)%5:R.dayEl;
    needWhy='반반이라 어느 쪽도 넘치지 않게 유지하는 게 맞음';
  }
  if(cl.need!==null && pct[cl.need]<=15){ needEl=cl.need; needWhy='계절이 요구하는 게 '+cl.el+'인데 그게 비어서 사주가 먼저 아픔'; }
  return {
    bowl:bowl, climate:cl, dn:dn,
    rels:wonkukRel(R), srels:stemRelList(R), sins:sinsalNamed(R),
    needEl:needEl, needWhy:needWhy,
    dRel:brRel(dn.cur.idx%12, R.dBranch), dRelM:brRel(dn.cur.idx%12, R.mIdx%12),
    strength:R.strength
  };
}
/* ==================================================================
   정밀 알맹이 레이어 (v77)
   일주 60 · 계절 · 일간심층 · 일지속마음 · 신강약 · 용신을 한 번에 묶는다
   ================================================================== */
function dLayer(ctx){
  var R=ctx.R, pct=ctx.pct, d=deepProfile(ctx);
  var y=D.yongOf(R,pct,d.climate.need);
  var gt=D.godTally(R);
  var one=gt.top;
  return {
    d:d, yong:y, gt:gt, topOne:one, godDeep:D.GOD_DEEP[one]||'',
    ilju:D.ILJU[R.dIdx], season:D.SEASON[R.mIdx%12], dm:D.DM[R.dStem], bri:D.BRI[R.dBranch],
    str:D.STR[R.strength], loveLang:D.LOVE_LANG[R.dayEl], loveShadow:D.LOVE_SHADOW[R.dayEl],
    work:D.WORK[ctx.topGod]||'', workMis:D.WORK_MIS[ctx.topGod]||'',
    spouseKind:D.SPOUSE_KIND[R.dBranch], person:D.EL_PERSON[y.el], giPerson:D.EL_PERSON[y.gi],
    tag:D.iljuKo(R.dIdx)+' '+D.EL_EMO[R.dayEl],
    iljuW:D.ILJU[R.dIdx].w.split('. ')[0]
  };
}
/* 계절 리듬 — 가장 얇은 오행은 그 계절에 먼저 아프다 */
var SEASON_RHY=['봄(2~4월)','여름(5~7월)','환절기(8~9월)','가을(10~11월)','겨울(12~1월)'];
function seasonDip(el){ return SEASON_RHY[el]; }

/* 시주(시간 입력했을 때) — 말년·속마음 쪽 해석용 */
function hourPillar(R){
  if(R.hIdxP===null||R.hIdxP===undefined) return null;
  var hs=R.hIdxP%10, hb=R.hIdxP%12, god=S.tenGod(R.dStem, hs);
  return {hs:hs, hb:hb, god:god, g:godGroup(god),
          txt:STEM_READ[hs]+BR_READ[hb]+' '+BR_EMO[hb]+' '+godKo(god)};
}

/* ==================================================================
   테마별 상단 팩폭 — 어느 테마를 열어도 첫 박스가 겹치지 않게 따로 씀
   ================================================================== */
function punchLove(ctx){
  var L=dLayer(ctx);
  return '마음은 사흘에 정해지는데 말은 석 달 뒤에 나오는 사주임. '+
    '그 사이에 상대가 다른 데로 감. '+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}
function punchHabsa(ctx, partner){
  if(!partner) return '상대 생년월일만 넣으면 바로 나옴, 누가 먼저 물어뜯는지 3초 안에 판정함 ㅋㅋ';
  var d=deepProfile(ctx), pd=deepProfile(partner);
  var rel=D.rel2(ctx.R.dBranch, partner.R.dBranch);
  var relSay = !rel ? '일지가 특별히 붙지도 부딪히지도 않아서 말로만 통하는 사이임.'
    : rel==='충' ? '일지가 정면으로 부딪히니 긴장이 설렘으로 포장됨. 초반이 강렬한 이유임.'
    : (rel==='육합'||rel==='삼합'||rel==='방합') ? '일지가 잘 붙어서 편한데, 그 편함이 설렘을 대신해버리기 쉬움.'
    : rel==='원진' ? '일지가 원진이라 나쁜 사람이 아닌데 같이 있으면 신경이 곤두섬.'
    : rel==='해' ? '일지가 해라서 한쪽이 은근히 소모되는데, 말을 안 해서 오래 감.'
    : rel==='파' ? '일지가 파라서 결정적인 순간에 한 명이 빠지는 자리임.'
    : '일지가 서로 자극하는 자리라 같이 있으면 둘 다 예민해짐.';
  return '이 조합의 쟁점은 성격이 아니라 온도임. '+
    '너는 '+CLIMATE_SAY[d.climate.key]+'임. 걔는 '+CLIMATE_SAY[pd.climate.key]+'임. '+relSay;
}
function punchEscape(ctx){
  var g=ctx.gc, L=dLayer(ctx);
  return '회사에서 네 문제는 상사가 아니라 네가 참는 방식임. '+
    (g['관성']>g['식상']?'불만은 단톡방에서 다 하고 회의실에선 한 마디도 안 함.':'말은 하는데 결정을 안 내려서 판이 안 바뀜. ')+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}
function punchMoney(ctx){
  var L=dLayer(ctx);
  return '돈은 버는 쪽이 아니라 새는 쪽에서 갈리는 사주임. '+
    '네 지갑은 사람 앞에서 열리고 계산은 결제하고 나서 켜짐. '+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}
function punchNewyear(ctx){
  var R=ctx.R, L=dLayer(ctx), y=year2027(R.dStem);
  var rel=D.rel2(R.dBranch,y.branch), yel=S.elOfBranch(y.branch), ysel=S.elOfStem(y.stem);
  var supY=(yel===L.yong.el||ysel===L.yong.el);
  return '2027년은 잘해서 되는 해가 아니라, 아무 때나 움직이면 깨지는 해임. '+
    '네 일지가 2027년 '+BR_WORD[y.branch]+josaGwa(BR_WORD[y.branch])+' '+D.relKo(rel)+'. '+
    (rel==='충'?'몸과 판이 같이 흔들리니까 큰 결정은 반년 미루셈.'
      :rel==='육합'||rel==='삼합'||rel==='방합'?'사람을 통해 일이 풀리니까 혼자 밀지 마셈.'
      :'크게 부딪히진 않는데 조용히 오래 아프니까 몸부터 챙기셈.')+' '+
    (supY?'용신이 들어오는 해라, 그 방향으로만 움직이면 됨.':'용신이 안 들어와서, 이 해는 지키는 쪽이 맞음.');
}
function punchExlove(ctx){
  var L=dLayer(ctx);
  return '헤어진 뒤가 더 바쁜 사주임. 안 한 말을 지어내서 붙이고, 혼자 그 대화를 다시 함. '+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}
function punchSpouse(ctx){
  var R=ctx.R, L=dLayer(ctx);
  return '결혼에서 네 장점은 안 흔들리는 거고, 단점은 그게 서운함으로 읽힌다는 거임. '+
    '배우자 자리가 '+BR_WORD[R.dBranch]+' 자리라 '+L.spouseKind+josaI(L.spouseKind)+' 붙음. '+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}
function punchBattery(ctx){
  var L=dLayer(ctx);
  return '네 기력은 일이 아니라 순서에서 샘. 아침에 남의 메시지부터 보면 하루가 통째로 남의 리듬으로 감. '+
    '네 일주는 '+L.tag+'임. '+L.iljuW+'.';
}

var HAP_P=[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];
var CHUNG_P=[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
var HAE_P=[[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]];
var PA_P=[[0,9],[1,4],[2,11],[3,6],[5,8],[7,10]];

function inP(list,a,b){
  for(var i=0;i<list.length;i++){
    if((list[i][0]===a&&list[i][1]===b)||(list[i][0]===b&&list[i][1]===a)) return true;
  }
  return false;
}
function triHas(set,a,b){ return a!==b && set.indexOf(a)>=0 && set.indexOf(b)>=0; }
function brRel(a,b){
  if(a===b && [4,6,9,11].indexOf(a)>=0) return '자형';
  if(inP(HAP_P,a,b)) return '육합';
  if(inP(CHUNG_P,a,b)) return '충';
  if(triHas([2,5,8],a,b)) return '삼형';
  if(triHas([1,7,10],a,b)) return '삼형';
  if((a===0&&b===3)||(a===3&&b===0)) return '상형';
  if(inP(HAE_P,a,b)) return '해';
  if(inP(PA_P,a,b)) return '파';
  return '';
}
function stemRel(a,b){
  if((a+5)%10===b || (b+5)%10===a) return '천간합';
  if(Math.abs(a-b)===6) return '천간충';
  return '';
}
function pillarsOf(R){
  var out=[{lb:'해', idx:R.yIdx},{lb:'달', idx:R.mIdx},{lb:'나', idx:R.dIdx}];
  if(R.hIdxP!==null && R.hIdxP!==undefined) out.push({lb:'시간', idx:R.hIdxP});
  return out;
}
function wonkukTxt(R){
  return pillarsOf(R).map(function(p){ return p.lb+' '+pzKo(p.idx)+' '+BR_EMO[p.idx%12]; }).join(' · ');
}
function wonkukRel(R){
  var ps=pillarsOf(R), out=[];
  for(var i=0;i<ps.length;i++){
    for(var j=i+1;j<ps.length;j++){
      var r=brRel(ps[i].idx%12, ps[j].idx%12);
      if(r) out.push({what:ps[i].lb+' 자리랑 '+ps[j].lb+' 자리가', rel:REL_KO[r]||r,
                      han:BR_READ[ps[i].idx%12]+'-'+BR_READ[ps[j].idx%12]});
    }
  }
  return out;
}
function stemRelList(R){
  var ps=pillarsOf(R), out=[];
  for(var i=0;i<ps.length;i++){
    for(var j=i+1;j<ps.length;j++){
      var r=stemRel(ps[i].idx%10, ps[j].idx%10);
      if(r) out.push({what:ps[i].lb+'간-'+ps[j].lb+'간', rel:r,
                      han:STEM_READ[ps[i].idx%10]+'-'+STEM_READ[ps[j].idx%10]});
    }
  }
  return out;
}
function sinsal(R){
  var brs=pillarsOf(R).map(function(p){ return p.idx%12; });
  var out=[];
  if(brs.some(function(b){ return [0,3,6,9].indexOf(b)>=0; })) out.push('이성 끌림');
  if(brs.some(function(b){ return [2,5,8,11].indexOf(b)>=0; })) out.push('이동 기운');
  if(brs.some(function(b){ return [1,4,7,10].indexOf(b)>=0; })) out.push('혼자만의 세계');
  var noble={0:[1,7],4:[1,7],6:[1,7],1:[0,8],5:[0,8],2:[11,9],3:[11,9],7:[2,6],8:[5,3],9:[5,3]};
  var nb=noble[R.dStem]||[];
  if(brs.some(function(b){ return nb.indexOf(b)>=0; })) out.push('천을귀인');
  return out;
}
var LACK_MEAN={
  0:'새로 시작하는 힘이 약한 자리임. 계획은 세우는데 첫 삽이 늦음',
  1:'표현이 늦는 자리임. 속은 뜨거운데 겉으로 안 나와서 손해 봄',
  2:'중간에 버티는 힘이 약한 자리임. 끝까지 가는 연료가 부족함',
  3:'싫은데도 "괜찮아요"가 먼저 나오는 자리임. 선을 못 긋고 넘김',
  4:'감정이 마르면 판단도 마르는 자리임. 머릿속에 물길이 없음'
};
function godGroup(gd){
  if(gd==='비견'||gd==='겁재') return '비겁';
  if(gd==='식신'||gd==='상관') return '식상';
  if(gd==='편재'||gd==='정재') return '재성';
  if(gd==='편관'||gd==='정관') return '관성';
  return '인성';
}
function hasJong(s){
  if(!s) return false;
  var c=s.charCodeAt(s.length-1);
  if(c<0xAC00||c>0xD7A3) return false;
  return (c-0xAC00)%28!==0;
}
function josaEun(s){ return hasJong(s)?'은':'는'; }
function josaI(s){ return hasJong(s)?'이':'가'; }
function josaGwa(s){ return hasJong(s)?'과':'와'; }
function josaEul(s){ return hasJong(s)?'을':'를'; }
function josaRa(s){ return hasJong(s)?'이라':'라'; }
function pickVary(arr,i){ return arr[i%arr.length]; }
function daeunNow(R){
  var cur=R.daeun[R.curDaeun]||R.daeun[0];
  var nxt=R.daeun[R.curDaeun+1]||R.daeun[R.daeun.length-1];
  var cg=S.tenGod(R.dStem, cur.idx%10), ng=S.tenGod(R.dStem, nxt.idx%10);
  return {
    cur:cur, curHan:pzKo(cur.idx), curGod:cg, curG:godGroup(cg),
    nxt:nxt, nxtHan:pzKo(nxt.idx), nxtGod:ng, nxtG:godGroup(ng),
    su:R.daeunSu, forward:R.forward
  };
}
var GOD_KO={'비견':'마이웨이','겁재':'마이웨이','식신':'말빨·끼','상관':'말빨·끼',
  '편재':'돈 냄새','정재':'돈 냄새','편관':'체면·참을성','정관':'체면·참을성',
  '편인':'생각·멘탈','정인':'생각·멘탈','비겁':'고집·자존심','식상':'말빨·끼',
  '재성':'돈 냄새','관성':'체면·참을성','인성':'생각·멘탈'};
function godKo(x){ return GOD_KO[x]||x; }
var REL_KO={'육합':'서로 잘 붙음','충':'정면으로 부딪힘','삼형':'서로 자극함','해':'한쪽이 소모됨',
  '자형':'같은 실수 반복','상형':'예의 문제로 식음','파':'한 명이 빠짐'};
function relKo(x){ return x?(REL_KO[x]||x):'특별한 관계 없음'; }
function strengthTxt(R){ return R.strength==='강'?'기운 짱짱':(R.strength==='약'?'기운 예민':'기운 무난'); }
function monthsByGod(y, gods){
  return y.months.filter(function(m){ return gods.indexOf(m.god)>=0; });
}
function monthNames(ms){ return ms.map(function(m){ return m.label; }).join('·'); }
function stemForGod(dStem, god){
  for(var s=0;s<10;s++){ if(s===dStem) continue; if(S.tenGod(dStem,s)===god) return s; }
  return null;
}
function animalName(stem){ return ANIMALS[stem].name; }
function elLine(ctx){
  return '센 쪽은 '+EL_KO[ctx.maxEl]+' '+ctx.pct[ctx.maxEl]+'%, 빈 쪽은 '+EL_KO[ctx.minEl]+' '+ctx.pct[ctx.minEl]+'%';
}
function godSummary(g){
  return '고집·자존심 '+g['비겁']+' · 말빨·끼 '+g['식상']+' · 돈 냄새 '+g['재성']+' · 체면·참을성 '+g['관성']+' · 생각·멘탈 '+g['인성'];
}

/* 02. 발정기 주의보 --------------------------------------------------- */
function buildLove(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);
  var brs=pillarsOf(R).map(function(p){ return p.idx%12; });
  var dohwaN=brs.filter(function(b){ return [0,3,6,9].indexOf(b)>=0; }).length;
  var sins=sinsal(R);
  var female=(ctx.input && ctx.input.gender)==='f';
  var loveGod = female?'관성':'재성';
  var loveStem = stemForGod(R.dStem, female?'정관':'정재');
  var riskyStem= stemForGod(R.dStem, female?'편관':'편재');
  var friendStem=stemForGod(R.dStem,'겁재');

  var score=44 + dohwaN*8 + (g[loveGod])*4 + (g['식상']>=2?6:0) + (g['인성']>=2?-3:0);
  /* 지금 시점: 현재 10년 대운과 올해 세운이 연애 쪽 문을 열어주나 */
  if((dn.curG==='재성'&&!female)||(dn.curG==='관성'&&female)) score+=7;
  else if(dn.curG==='식상') score+=5;
  else if(dn.curG==='인성') score-=3;
  if(['정재','편재','정관','편관'].indexOf(now.god)>=0) score+=5;
  else if(now.god==='식신'||now.god==='상관') score+=3;
  if(d.dRel==='충') score-=4;
  if(d.climate.need!==null && ctx.pct[d.climate.need]<=15) score-=3;
  if(score>96) score=96; if(score<31) score=31;

  var pat = (g['식상']>=g['재성']&&g['식상']>=g['관성']) ? '설렘 과다형'
          : (g['재성']>=g['관성']) ? '조건 먼저 재는 형'
          : (g['관성']>=g['인성']) ? '책임감에 끌려가는 형'
          : (g['인성']>=g['비겁']) ? '혼자 완성하는 상상 연애형' : '친구랑 헷갈리는 형';

  var patWhy =
    pat==='설렘 과다형' ? '말빨·끼가 제일 센 사주라 설렘을 말로 잘 만듦. 문제는 설렘을 오래 못 들고 감. 시작이 화려해서 상대가 기대를 크게 잡고, 네가 식으면 그 낙차를 상대가 먼저 느낌.'
  : pat==='조건 먼저 재는 형' ? '돈 냄새가 앞에 서서 사람을 볼 때 "이 사람이랑 있으면 내 삶이 어떻게 바뀌나"를 먼저 계산함. 계산이 나쁜 게 아닌데, 계산기가 너무 빨라서 설렐 틈을 안 줌.'
  : pat==='책임감에 끌려가는 형' ? '체면·참을성이 강해서 관계를 일처럼 대함. 좋아서 시작하는데 어느 순간 "내가 이 관계를 책임져야 하나"로 바뀜. 그때부터 상대는 연인이 아니라 업무가 됨.'
  : pat==='혼자 완성하는 상상 연애형' ? '생각·멘탈이 강해서 상대를 만나기 전에 머릿속에서 관계를 다 만듦. 실제 상대는 그 시나리오를 못 따라오고, 너는 그걸 "역시 아무도 나를 모른다"로 정리함.'
  : '고집·자존심이 강해서 좋은 사람이 먼저 친구가 됨. 친구로 3개월 지나면 선을 못 넘고, 넘으려는 순간 관계가 어색해짐. 이 패턴이 제일 아까운 유형임';

  var loveAnimal = loveStem!==null ? animalName(loveStem) : '너를 편하게 해주는 쪽';
  var riskyAnimal= riskyStem!==null ? animalName(riskyStem) : '너를 자꾸 흔드는 쪽';
  var friendAnimal=friendStem!==null ? animalName(friendStem) : '네 또래';

  var LN={
    in:['소개·모임에서 사람이 붙음. 나가기만 하면 됨',
        '오래 눈여겨보던 쪽에서 먼저 연락 옴',
        '일이나 취미 자리에서 이성으로 이어짐',
        '지인 모임에서 우연히 엮임. 준비된 사람이 이김',
        '두 번 만난 사람이 세 번째에 다가옴. 이 달은 재회가 잘 붙음'],
    talk:['표현이 앞서는 달. 고백도 실수도 여기서 나옴',
          '말이 잘 풀리는 달. 다만 약속은 천천히 잡기',
          '먼저 다가가기 좋은 달. 상대 반응은 다음 달에 옴',
          '말문이 열리는 달. 다만 그 말이 관계보다 앞서감'],
    self:['마음은 큰데 말은 안 나감. 상대는 시작도 안 한 상태',
          '혼자 정리하는 달. 연락은 한 번만, 해석은 금지',
          '상상이 앞서는 달. 확인은 다음 달로 미루기',
          '혼자 결론 내는 달. 상대는 아직 아무것도 모름'],
    friend:['관계가 가벼워지는 달. 정의하지 않으면 친구로 굳음',
            '사람은 많은데 결정은 없는 달',
            '친구 구간. 이 달에 말을 꺼내야 다음이 있음',
            '가벼운 자리가 많은 달. 그중 하나가 오래 갈 수도 있음'],
    shake:['내 자리가 부딪히는 달 — 말실수로 관계가 접힘',
           '감정이 급해지는 달 — 연락 타이밍이 전부를 바꿈',
           '내 자리가 흔들리는 달 — 말보다 시간을 두고 보셈'],
    grow:['내 자리가 잘 붙는 달 — 같은 자리에 또 앉게 되는 달',
          '자연스럽게 가까워지는 달. 억지로 밀 필요 없음']
  };
  var cnt={in:0,talk:0,self:0,friend:0,shake:0,grow:0};
  function nxt(k){ var v=pickVary(LN[k],cnt[k]); cnt[k]++; return v; }
  var monthRows = mos.map(function(m){
    var r=brRel(m.branch, R.dBranch);
    var key, verdict;
    if(['정재','편재','정관','편관'].indexOf(m.god)>=0){ key='in'; verdict='인연 들어옴'; }
    else if(m.god==='식신'||m.god==='상관'){ key='talk'; verdict='내가 먼저 말함'; }
    else if(m.god==='정인'||m.god==='편인'){ key='self'; verdict='혼자 설렘'; }
    else { key='friend'; verdict='친구 구간'; }
    if(r==='충'){ key='shake'; verdict='흔들림 주의'; }
    else if(r==='육합'){ key='grow'; verdict='관계 진전'; }
    return [m.label, STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], godKo(m.god), verdict, nxt(key)];
  });

  var blocks=[];

  blocks.push({
    h:'지금 연애 에너지 점수',
    kicker:'💘 지금 총점',
    cards:[
      {lb:'총점', v:score+'점', s:'100점 만점'},
      {lb:'이성 끌림', v:dohwaN+'개', s:'타고난 자리 기준'},
      {lb:'이성 자리', v:g[loveGod]+'개', s:godKo(female?'관성':'재성')},
      {lb:'표현력', v:g['식상']+'개', s:'말빨·끼'},
      {lb:'지금 10년', v:godKo(dn.curGod), s:dn.cur.from+'~'+dn.cur.to+'세'},
      {lb:'최강 기운', v:EL_KO[ctx.maxEl], s:ctx.pct[ctx.maxEl]+'%'}
    ],
    ps:[
      '점수 기준은 이거임. 타고난 자리 중에 이성한테 끌리는 자리가 몇 개 있냐, 나를 다뤄주는 자리가 몇 개 있냐, 표현(말빨·끼)이 받쳐주냐, 그리고 지금 10년 대운이 연애 쪽으로 문을 열어줬냐.',
      '네 타고난 자리는 '+brs.map(function(b){ return BR_WORD[b]+BR_EMO[b]; }).join('·')+' — 그중 **이성 끌림 '+dohwaN+'개**. '+
        (dohwaN===0?'이성 끌림이 없으면 사람이 극적으로 꼬이진 않음. 대신 한 번 마음 가면 오래 감. 느린 게 흠이 아니라, 그 사이에 상대가 다른 데로 간다는 게 흠임.'
        :dohwaN===1?'이성 끌림 1개는 딱 좋은 양임. 분위기는 만들 수 있고, 사람이 몰려서 곤란해지지도 않음. 문제는 그 한 명을 고르는 데 걸리는 시간임.'
        :'이성 끌림이 '+dohwaN+'개면 사람이 붙는 게 네 분위기 때문임. 문제는 그중 누가 진짜인지 네가 제일 늦게 안다는 거. 판단이 늦는 게 아니라, 판단할 때가 없어서 늦는 거임.'),
      '지금 시점은 이렇게 봄. 10년 큰 흐름이 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세이고, 올해 들어온 기운은 '+pzKo(now.idx)+' '+BR_EMO[now.branch]+'('+godKo(now.god)+')임. '+
        (dn.curG==='관성'?'체면·참을성의 10년이라 연애가 "자리"로 평가되는 구간임. 설렘보다 조건이 먼저 보이고, 그 조건이 맞으면 마음이 뒤에 따라옴.'
        :dn.curG==='재성'?'돈 냄새의 10년이라 판이 넓어지고 선택지가 많아짐. 그래서 더 못 고름 ㅋㅋ 선택지가 많을 때는 지우는 기준부터 정하셈.'
        :dn.curG==='식상'?'말빨·끼의 10년이라 네가 먼저 말하고 먼저 다가가는 구간임. 잘하면 되고, 삐끗하면 썸이 아니라 사건이 됨. 말의 양보다 타이밍임.'
        :dn.curG==='인성'?'생각·멘탈의 10년이라 상상이 먼저 가는 구간임. 혼자 마음 다 키워놓고 상대는 시작도 안 한 상태가 되기 쉬움. 이 구간엔 상상보다 연락 한 번이 남음.'
        :'고집·자존심의 10년이라 사람이 몰리는 구간임. 연애보다 인간관계 정리에 시간이 더 들어가고, 그 정리에서 남는 사람이 진짜임.'),
      '그리고 이 사주는 '+CLIMATE_SAY[d.climate.key]+' 그래서 연애에서도 '+(d.climate.need!==null?(d.climate.full?'그 온도가 이미 채워져 있어서 극단으로 안 가는 대신, '+NEED_ACT[d.needEl]+'이 오히려 숙제로 남음. 그래서 데워지는 자리에서 편해지는 게 아니라, 텐션이 비슷한 사람 옆에서 편해짐.':d.climate.el+'이 채워지는 자리에서 사람이 편해짐. '+EL_KO[d.needEl]+'이 비어 있으니 '+NEED_ACT[d.needEl]+'을 연습하는 게 곧 연애 실력임.'):'온도가 극단으로 안 가서 상대가 어떤 쪽이든 크게 안 부딪힘. 대신 그 무던함이 "관심 없음"으로 읽히는 게 함정임.')
    ]
  });

  blocks.push({
    h:'일주·일지로 본 연애 본판',
    kicker:'🔬 60갑자 단위로',
    quote:'같은 동물이라도 일주가 다르면 연애 속도가 다름. 여기서 갈림.',
    cards:[
      {lb:'내 일주', v:D.iljuKo(R.dIdx)+' '+BR_EMO[R.dBranch], s:L.ilju.t},
      {lb:'일지(배우자궁)', v:BR_WORD[R.dBranch]+' '+BR_EMO[R.dBranch], s:'같이 사는 자리'},
      {lb:'사랑의 언어', v:EL_KO[R.dayEl], s:'일간 기준'},
      {lb:'기운', v:L.str.ko, s:'받침 '+R.support+'개'},
      {lb:'도화', v:dohwaN+'개', s:'사람 붙는 자리'},
      {lb:'지금 10년', v:godKo(dn.curGod), s:dn.cur.from+'~'+dn.cur.to+'세'}
    ],
    ps:[
      '네 일주는 '+D.iljuKo(R.dIdx)+' '+BR_EMO[R.dBranch]+'임. '+L.ilju.t+' — '+L.ilju.s+' 연애에서도 이 속도가 그대로 나와서, '+L.ilju.w+'.',
      '가까워지면 일지가 열림. '+L.bri+' 그래서 상대가 네 마음에 들어오는 순간은 고백이 아니라 네가 그 방 문을 여는 순간임.',
      '사랑의 언어는 일간이 정함. '+L.loveLang+' 반대로 네가 무너지는 지점은 이거임. '+L.loveShadow,
      '지금은 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세 대운에 올해 '+pzKo(now.idx)+' '+BR_EMO[now.branch]+'('+godKo(now.god)+') 세운임. '+D.DAEUN_DEEP[dn.curGod]+' '+
        (now.god==='정관'||now.god==='편관'?'올해는 책임·자리 기운이 들어와서 연애가 "이 사람과 되나" 심사로 바뀌기 쉬움.'
        :now.god==='정재'||now.god==='편재'?'올해는 돈·현실 기운이라 조건표가 먼저 켜짐. 설렘보다 계산이 빠름.'
        :now.god==='식신'||now.god==='상관'?'올해는 표현 기운이라 먼저 말하고 먼저 다가가기 좋음. 잘하면 썸, 삐끗하면 사건임.'
        :now.god==='정인'||now.god==='편인'?'올해는 생각 기운이라 혼자 상상이 커짐. 만나서 확인하기 전에 결론부터 냄.'
        :'올해는 사람 기운이라 연애보다 인간관계 정리가 먼저임. 그 정리에서 남는 사람이 진짜임.')+
        ' 네가 채워야 하는 건 '+L.yong.emo+' '+L.yong.ko+'인데 지금 '+L.yong.pct+'%라, '+D.YONG[L.yong.el]
    ]
  });

  blocks.push({
    h:'네 연애 모드 — 큰 결은 '+pat,
    kicker:'패턴 진단',
    ps:[
      patWhy,
      '이 모드가 어디서 나왔냐면 — 네 중심 기둥 '+stemTxt(R.dStem,true)+'에 '+godSummary(g)+'가 붙은 구조 때문임. 특히 '+
        (g['식상']>=2?'말빨·끼 '+g['식상']+'개가 말을 앞세우고':'말빨·끼가 약해서 말이 늦고')+', '+
        (g['인성']>=2?'생각·멘탈 '+g['인성']+'개가 생각을 길게 만듦. 그래서 좋아하는 마음과 표현 사이에 시차가 생김.'
        :'생각·멘탈이 얇아서 생각을 정리해줄 창고가 없음. 그래서 감정이 오면 바로 말로 나가고, 나가고 나서 후회함.'),
      '동물로 보면 '+a.name+'. '+(a.bad[0])+' — 이 성질이 연애에서 그대로 나옴. 이건 고칠 게 아니라 미리 알아두면 되는 거임. 알아두면 "또 이렇게 됐네"에서 멈출 수 있음.',
      '한 겹 더 들어가면 이럼. 월지가 '+godKo(d.bowl.god)+' 자리라서 '+d.bowl.txt+'이고, '+d.climate.txt+' 그래서 연애에서 네가 반복해서 하는 짓은 '+
        (d.bowl.g==='관성'?'상대를 기준으로 심사하고, 심사에 통과해야 내 사람이라고 느끼는 것임. 그런데 그 심사는 상대가 아니라 네 불안이 만든 시험임.'
        :d.bowl.g==='인성'?'만나기 전에 이미 머릿속으로 관계를 다 살아보는 것임. 그래서 실제 상대보다 상상 속 상대가 더 익숙해짐.'
        :d.bowl.g==='식상'?'말과 재치로 분위기를 만들고, 그 분위기가 식으면 관계도 식었다고 느끼는 것임. 조용한 구간을 못 견딤.'
        :d.bowl.g==='재성'?'상대의 생활력과 조건을 먼저 재는 것임. 그 계산이 틀린 건 아닌데, 계산이 끝나기 전에 마음이 닫힘.'
        :'상대를 내 편으로 만들려고 먼저 퍼주는 것임. 그래서 늘 네가 더 많이 준 관계가 되고, 그게 서운함으로 쌓임.')+
        (function(){ var hp=hourPillar(R); return hp?(' 그리고 시주가 '+hp.txt+' 자리라, 이 성향이 '+(hp.g==='관성'?'겉으로 드러나는 자리':hp.g==='인성'?'속으로만 돌아가는 자리':hp.g==='식상'?'말로 먼저 나가는 자리':hp.g==='재성'?'현실 판단으로 바뀌는 자리':'사람 관계에서 터지는 자리')+'에 한 번 더 붙음.'):''; })()
    ]
  });

  blocks.push({
    h:'끌리는 이성 vs 위험한 이성',
    kicker:'💣 팩폭',
    quote:'끌리는데 같이 있으면 계속 긴장된다면 — 그건 설렘이 아니라 경고임.',
    ps:[
      '네가 끌리는 쪽은 '+loveAnimal+'임. 네 중심 기둥 기준 '+godKo(female?'정관':'정재')+' 자리라 "나를 제대로 다뤄주는 사람" 느낌으로 옴. 첫 만남에 이 사람은 다르다고 느끼는 이유가 여기 있음. 근데 이 느낌은 상대가 특별해서가 아니라, 네 사주가 그 자리를 원해서 생김.',
      '위험한 쪽은 '+riskyAnimal+'임. '+godKo(female?'편관':'편재')+' 자리라 밀어붙이고 판을 키우는 타입. 처음엔 리드하는 모습이 매력인데, 3개월 지나면 그 리드가 네 생활 전체로 번짐. 네가 "좀 천천히" 말하는 순간 이 사람은 재미없어함.',
      '그리고 조심할 쪽은 '+friendAnimal+'임. '+godKo('겁재')+' 자리라 편한 사람. 편해서 좋은데, 편한 사람에게 연애 감정이 안 생기는 게 문제가 아니라, 생겼을 때 말을 못 해서 관계를 통째로 잃는 게 문제임.',
      '정리하면 이렇게 됨. 설렘은 '+loveAnimal+', 위험은 '+riskyAnimal+', 후회는 '+friendAnimal+'. 지금 이 셋이 동시에 오면 답은 하나임 — 위험한 쪽이 제일 먼저 연락함. 그 연락을 하루 미루면 판이 바뀜.'
    ]
  });

  blocks.push({
    h:'초반 흑역사 vs 중반 흑역사',
    kicker:'반복 패턴',
    ps:[
      '초반에는 상대가 조금만 다정하면 머릿속에서 6개월치를 만듦. 그리고 그 시나리오를 상대에게 기대함. 상대는 아직 1주차인데 너는 이미 12주차임. 이 온도차가 첫 흑역사임. '+
        (sins.indexOf('혼자만의 세계')>=0?'혼자만의 세계가 있는 사주라 혼자 상상하는 힘이 특히 셈. 이 상상이 안 나쁜 게 아니라, 검증 없이 확정되는 게 문제임.'
        :'이건 네 사주가 사람을 오래 기억하는 쪽이라 생기는 일임. 기억이 좋은 게 아니라, 이미 마음속에서 관계를 오래 살아본 거임.'),
      '중반에는 관계가 편해지면 네가 갑자기 심사하기 시작함. "이 사람이 나랑 10년 갈 수 있나", "이 사람이 나를 얼마나 아나". 그 심사는 상대에게 갑작스러운 냉각으로 보임. '+
        (g['관성']>=2?'체면·참을성 '+g['관성']+'개가 관계를 계약처럼 보게 만듦. 계약서 검토하듯 사람을 보면 상대는 그 눈빛을 바로 느낌.'
        :'네 사주는 관계의 형태를 말로 확인하고 싶어 함. 근데 그 확인을 "우리 뭐야?"가 아니라 혼자 속으로 함. 그래서 상대는 이유를 모른 채 식어가는 걸 봄.'),
      '후반에는 네가 정리함. 정리하는 방식이 조용해서 상대는 이별을 통보받음. 이 조용함이 네 사주에서 제일 무서운 부분임. 네 본캐 팩폭에도 같은 얘기가 있음 — '+a.bad[1]+'. 이게 관계 마지막에 그대로 나옴.',
      '올해는 이 흐름을 한 번 끊어보셈. 초반엔 상상을 3주만 미루고, 중반엔 심사를 말로 하고, 후반엔 정리를 통보가 아니라 대화로. 이 셋만 바뀌어도 결과는 완전히 달라짐.'
    ]
  });

  blocks.push({
    h:'앞으로 6개월 연애 타이밍',
    kicker:'📅 지금부터 호황 월 · 주의 월',
    table:{head:['월','그 달','기운','판정','한 줄'], rows:monthRows},
    ps:[
      '이 표는 오늘부터 여섯 달을 본 거임. 그 달 기운을 네 중심 기둥 기준 성향으로 바꾸고, 그 달 자리가 내 자리와 붙는지 부딪히는지까지 봤음. 같은 "인연 들어옴"이라도 내 자리와 부딪히는 달은 사람이 와도 오래 못 감.',
      '호황 월은 '+(monthNames(mos.filter(function(m){ return ['정재','편재','정관','편관'].indexOf(m.god)>=0; }).slice(0,3))||'다음 달 전후')+'. 이 달엔 밖에 나가 있으셈. 집에 있으면 인연이 문을 두드리는 게 아니라 그냥 지나감.',
      '주의 월은 '+(function(){ var z=monthRows.filter(function(r){ return r[3]==='흔들림 주의'; }).map(function(r){ return r[0]; }); return z.length?z.join('·'):'딱히 없음'; })()+'. 이 달엔 고백도 정리도 미루는 게 좋음. 감정이 아니라 네 자리가 흔들리는 달이라, 무슨 말을 해도 다르게 들림.'
    ]
  });

  blocks.push({
    h:'사육사의 연애 공략 루틴',
    kicker:'🏃 실행 순서',
    steps:[
      {when:'1주차', t:'해석하지 않기', d:'상대 연락 패턴을 읽지 말고 그냥 물어보셈. "바빠?" 대신 "이번 주 언제 시간 돼?". 해석은 네 상상이 개입하는 순간부터 틀어짐.'},
      {when:'3주차', t:'한 문장으로 정의하기', d:'"나는 이런 관계 원해"를 말로 꺼내는 시점. 3주가 지나면 상대 머릿속에도 형태가 굳어서 바꾸기 어려움. 이 문장을 못 하겠으면 그 관계는 아직 네 것이 아님.'},
      {when:'3개월', t:'온도 점검', d:'설렘과 편안함의 비율을 봄. 설렘만 있으면 곧 꺼지고, 편안함만 있으면 친구가 됨. 반반이면 오래 감.'},
      {when:'6월·12월', t:'두 번만 다시 보기', d:'같은 질문을 두 번 함 — "이 사람과 있으면 내가 나아지나". 두 번의 답이 같으면 그게 답임. 달라지면 그건 관계가 아니라 기분임.'}
    ],
    ps:[
      '이 루틴은 네 사주가 잘하는 걸로 짠 거임. '+(
        g['식상']>=2?'말빨·끼가 강해서 말로 푸는 힘이 좋음. 그래서 "정의하는 문장"을 제일 잘할 수 있는 사주임. 문제는 그걸 재미로만 쓰고 진심엔 안 쓴다는 거.'
        :g['인성']>=2?'생각·멘탈이 강해서 상대를 깊이 이해하는 쪽임. 그래서 "해석하지 않기"가 제일 어려운 숙제임. 이해하려는 마음이 상상을 부르거든.'
        :g['관성']>=2?'체면·참을성이 강해서 관계를 오래 유지하는 힘이 좋음. 그래서 3주차 정의가 오히려 쉬움. 어려운 건 6월·12월 점검에서 솔직해지는 거임.'
        :'고집·자존심이 강해서 사람 곁에 오래 있는 힘이 좋음. 그래서 3개월 온도 점검이 제일 중요함. 편한 사람으로 남을지 연인으로 갈지가 여기서 갈림.')
    ]
  });

  blocks.push({
    h:'이별 시그널 — 이건 미리 알아두셈',
    kicker:'🚨 경고',
    warn:{t:'이 신호가 3개 이상이면 이미 끝물임', ps:[
      '대화가 일정 조율로만 바뀐다 (만날 시간, 갈 곳, 누가 먼저 갈지)',
      '상대가 네 하루를 묻지 않고 결과만 물어본다',
      '너도 설명을 줄인다. 귀찮아서가 아니라 정리되기 전에 말을 아끼는 거임',
      '싸우지 않는다. 싸움이 없으면 관계도 없음'
    ]},
    ps:[
      '네 사주는 이별을 혼자 준비하는 쪽임. '+(g['인성']>=2?'생각·멘탈 '+g['인성']+'개가 머릿속에서 먼저 정리해버려서, 상대는 어느 날 갑자기 통보받음. 그때 네 마음은 이미 세 달 전에 정리된 상태임.'
        :'생각을 오래 안 하는 대신, 어느 날 갑자기 확정해버림. 그래서 상대는 늘 당황하고 너는 늘 "원래 그럴 생각이었어"라고 함.'),
      '이번엔 다르게 해보셈. 정리하고 싶어지는 순간에 한 번만 말로 꺼내기. 그 한 번이 관계를 살리는 게 아니라, 너를 살림. 통보는 상대에게는 폭력이고 너에게는 습관이 됨.',
      '마지막으로 점수 '+score+'점은 연애가 잘될 확률이 아니라, 네가 움직일 수 있는 힘임. 점수가 낮게 나왔으면 사주 탓 말고 움직이는 횟수를 늘리셈. 이 사주는 움직이면 점수가 따라오는 구조임.'
    ]
  });

  return {
    hook:{tone:'lime', text:punchLove(ctx)},
    lead:['**지금 네 연애**, 이렇게 흘러가고 있음.',
          '부제: 썸 타다 우리 탈출. 나가는 쪽이 너가 아닐 수도 있음 ㅋㅋ'],
    blocks:blocks
  };
}

/* 03. 동물원 합사 테스트 ---------------------------------------------- */
function buildHabsa(ctx, partner){
  var a=ctx.animal, g=ctx.gc, R=ctx.R;
  if(!partner) return {needsPartner:true,
    lead:['상대 생년월일만 넣으면 바로 나옴.','누가 먼저 물어뜯는지 3초 안에 판정함 ㅋㅋ'], blocks:[]};

  var b=window.SZOO.animalFor(partner.R.dStem);
  var pR=partner.R, pg=partner.gc;
  var me=R.dayEl, you=pR.dayEl;
  var myBr=R.dBranch, pBr=pR.dBranch;
  var relGod=S.tenGod(R.dStem, pR.dStem);
  var backGod=S.tenGod(pR.dStem, R.dStem);
  var bRel=brRel(myBr,pBr), sRel=stemRel(R.dStem,pR.dStem);

  var pMax=0, pMin=0, pTop='비겁', ptv=-1;
  for(var e=1;e<5;e++){ if(pR.pct[e]>pR.pct[pMax]) pMax=e; if(pR.pct[e]<pR.pct[pMin]) pMin=e; }
  for(var kk in pg){ if(pg[kk]>ptv){ ptv=pg[kk]; pTop=kk; } }

  var elRelTxt, winner, sub, firstLove, elShort;
  if(me===you){ elRelTxt='같은 기운'; winner='둘 다'; firstLove='둘 다'; elShort='같은 기운';
    sub='동시에 물어뜯음. 그리고 둘 다 자기가 당했다고 말함 ㅋㅋ'; }
  else if((me+1)%5===you){ elRelTxt='내가 걔를 살찌우는 관계'; winner='너'; firstLove='너'; elShort='내가 살찌움';
    sub='먼저 물어뜯는 쪽은 너. 네가 다 퍼주다가 지쳐서 이가 나감.'; }
  else if((you+1)%5===me){ elRelTxt='걔가 날 살찌우는 관계'; winner='걔'; firstLove='걔'; elShort='걔가 살찌움';
    sub='먼저 물어뜯는 쪽은 걔. 다만 그 이빨이 네가 필요해서 나온 거임.'; }
  else if((me+2)%5===you){ elRelTxt='내가 걔를 누르는 관계'; winner='너'; firstLove='너'; elShort='내가 누름';
    sub='처음엔 네가 위. 문제는 걔가 익숙해지면 그 위에서 눕는다는 거.'; }
  else { elRelTxt='걔가 날 누르는 관계'; winner='걔'; firstLove='걔'; elShort='걔가 누름';
    sub='네가 참고 참다가 마지막에 한 번 크게 물음. 그게 제일 무서움.'; }

  var brTxt = bRel==='육합'?'내 자리가 서로 잘 붙는 조합 — 첫 만남이 유난히 자연스러움. 그래서 더 위험함. 편한 게 좋은 건 아닐 수 있음.'
            : bRel==='충'?'내 자리가 정면으로 부딪히는 조합 — 첫 만남부터 어딘가 부딪힘. 그 긴장감이 설렘으로 포장돼서 초반엔 오히려 강렬함.'
            : bRel==='삼형'?'서로를 자극하는 조합 — 같이 있으면 둘 다 예민해짐. 싸우는 방식이 비슷해서 끝이 안 남.'
            : bRel==='해'?'겉으론 멀쩡한데 한쪽이 은근히 소모되는 조합 — 그 소모를 말로 안 해서 오래 감.'
            : bRel==='자형'?'둘 다 같은 실수를 반복하는 조합 — 문제가 상대가 아니라 두 사람의 같은 습관임.'
            : bRel==='상형'?'예의를 안 지키는 순간 관계가 확 식는 조합 — 말투 하나로 판이 뒤집힘.'
            : bRel==='파'?'결정적인 순간에 한 명이 빠지는 조합 — 그 빠짐이 반복되면 신뢰가 아니라 습관이 됨.'
            : '내 자리에 특별히 붙는 힘도 부딪히는 힘도 없음. 이게 오히려 오래감. 극적이지 않은 대신 안 질림.';

  var stemRelTxt = sRel==='천간합'?'두 사람 중심 기둥이 서로 끌어당기는 자리 — 말이 안 통해도 끌림. 이 조합은 논리로 못 이김.'
              : sRel==='천간충'?'두 사람 중심 기둥이 정면으로 부딪히는 자리 — 생각하는 방식이 정반대. 처음엔 신선하고 나중엔 피곤함.'
              : '중심 기둥끼리 특별히 당기지도 부딪히지도 않음. 서로 이해하려면 말을 해야 하는 조합임. 눈치로는 절대 안 됨.';

  /* 싸움 트리거 후보 */
  var triggers=[];
  if(bRel==='충') triggers.push('걔가 결론부터 말할 때 — 정면으로 부딪히는 자리라 결론이 먼저 나오면 네가 방어부터 함. 그 방어가 걔에겐 공격으로 들림.');
  if(bRel==='삼형'||bRel==='자형') triggers.push('둘 다 예민한 날 겹칠 때 — 부딪히는 자리에서는 감정이 증폭됨. 한 명이 지친 날엔 아무 말도 안 하는 게 제일 안전함.');
  if(pg['관성']>=2) triggers.push('걔가 규칙을 정할 때 — 연락 시간, 만나는 주기, 관계의 이름. 네가 숨 쉴 틈을 달라고 하면 "왜 자꾸 도망가"가 돌아옴.');
  if(pg['식상']>=2) triggers.push('걔가 말로 이길 때 — 말빨·끼 강한 사람은 토론에서 이기려 함. 네가 지면 억울하고 이기면 관계가 상함.');
  if(pg['인성']>=2) triggers.push('걔가 해석할 때 — 네 말을 곱씹어 다른 뜻으로 받아들임. 네가 설명하면 더 깊어짐.');
  if(g['비겁']>=2) triggers.push('네가 "우리"를 먼저 말할 때 — 고집·자존심 강한 사주라 속도가 빠름. 걔가 그 속도를 못 따라오면 너는 애정 부족으로 읽음.');
  if(g['재성']>=2) triggers.push('돈 계산이 갈릴 때 — 한 명은 정산을 말하고 한 명은 분위기를 말함. 이때 "쿨하게" 넘기면 다음에 두 배로 옴.');
  if(g['관성']>=2) triggers.push('네가 참고 또 참다가 말할 때 — 체면·참을성 강한 사주는 참는 게 기본값이라, 말할 땐 이미 90%가 쌓인 상태임. 걔는 그걸 갑작스러운 폭발로 봄.');
  if(triggers.length<3) triggers.push('둘 중 한 명이 피곤할 때 — 피곤은 감정 조절을 먼저 망가뜨림. 이 조합은 피곤한 날의 말투에서 제일 많이 깨짐.');
  if(triggers.length<3) triggers.push('주변 사람이 두 사람 관계에 말을 보탤 때 — 이 조합은 밖에서 들어온 한마디에 판이 흔들림.');
  triggers=triggers.slice(0,3);

  var blocks=[];

  blocks.push({
    h:'나 vs 걔 — 타고난 본판 비교표',
    kicker:'📊 수치로 보기',
    table:{head:['항목','나','걔'],
      rows:[
        ['중심 기둥', stemTxt(R.dStem,false), stemTxt(pR.dStem,false)],
        ['내 자리', branchTxt(myBr,true), branchTxt(pBr,true)],
        ['기운 세기', strengthTxt(R), strengthTxt(pR)],
        ['최강 기운', EL_KO[ctx.maxEl]+' '+ctx.pct[ctx.maxEl]+'%', EL_KO[pMax]+' '+pR.pct[pMax]+'%'],
        ['빈 기운', EL_KO[ctx.minEl]+' '+ctx.pct[ctx.minEl]+'%', EL_KO[pMin]+' '+pR.pct[pMin]+'%'],
        ['센 성향', godKo(ctx.topGod)+' '+g[ctx.topGod], godKo(pTop)+' '+pg[pTop]],
        ['기둥 사이', godKo(relGod)+' ← 걔가 나를 보는 자리', godKo(backGod)+' ← 내가 걔를 보는 자리']
      ]},
    ps:[
      '이 표가 이 메뉴의 핵심임. 사람 궁합은 "잘 맞는다/안 맞는다"가 아니라 어느 칸에서 어긋나는지를 봐야 함. 네 중심 기둥은 '+stemTxt(R.dStem,true)+', 걔는 '+stemTxt(pR.dStem,true)+'. 기운으로 '+elRelTxt+'.',
      '기운 비율도 다름. 너는 '+EL_KO[ctx.maxEl]+' '+ctx.pct[ctx.maxEl]+'%로 '+EL_KO[ctx.maxEl]+josaI(EL_KO[ctx.maxEl])+' 판을 잡고 있고, 걔는 '+EL_KO[pMax]+' '+pR.pct[pMax]+'%임. 같은 말을 해도 그 말이 어느 쪽에서 나왔는지가 다름. 그래서 다툰 뒤에 서로 "그걸 그렇게 말해?"가 나옴.',
      '기운 세기도 갈림 — 너는 '+strengthTxt(R)+', 걔는 '+strengthTxt(pR)+'. '+
        (R.strength===pR.strength?'둘 다 같은 쪽이라 힘의 균형은 맞음. 대신 둘 다 물러서는 타이밍이 같아서, 싸움이 길어지면 둘 다 조용히 사라짐.'
        :'한 명은 밀고 한 명은 버팀. 이 구도는 초반엔 안정적인데, 버티는 쪽이 지치는 순간 관계가 통째로 흔들림.'),
      '타고난 자리 관계는 이거임. '+brTxt,
      stemRelTxt
    ]
  });

  var dA=deepProfile(ctx), dB=deepProfile(partner);
  blocks.push({
    h:'두 사람 그릇과 지금 시기',
    kicker:'🧬 한 겹 더',
    table:{head:['항목','나','걔'],
      rows:[
        ['월지 그릇', godKo(dA.bowl.god)+' · '+dA.bowl.txt, godKo(dB.bowl.god)+' · '+dB.bowl.txt],
        ['계절 온도', dA.climate.key, dB.climate.key],
        ['지금 10년', godKo(dA.dn.curGod)+' ('+dA.dn.cur.from+'~'+dA.dn.cur.to+'세)', godKo(dB.dn.curGod)+' ('+dB.dn.cur.from+'~'+dB.dn.cur.to+'세)']
      ]},
    ps:[
      '월지 그릇이 두 사람의 일하는 방식과 자존심을 정함. 너는 '+dA.bowl.txt+'이고, 걔는 '+dB.bowl.txt+'임. '+
        (dA.bowl.g===dB.bowl.g?'같은 그릇이라 목표를 세우는 방식이 비슷함. 대신 같은 지점에서 같이 무너지기 때문에, 한 명이 흔들리면 둘 다 흔들림.'
          :'다른 그릇이라 같은 일도 다르게 처리함. 이걸 틀렸다고 보면 끝없이 싸우고, 역할이 다르다고 보면 서로가 편해짐.'),
      '온도도 다름. 너는 '+CLIMATE_SAY[dA.climate.key]+', 걔는 '+CLIMATE_SAY[dB.climate.key]+'. '+
        (dA.climate.key===dB.climate.key?'둘 다 같은 온도라 뜨거울 때 같이 뜨겁고 식을 때 같이 식음. 그래서 싸움도 관계도 길게 감.'
          :'온도차가 있어서 한 명이 데우려 할 때 다른 한 명은 이미 지쳐 있음. 그래서 "네가 나를 안 챙긴다"가 반복해서 나옴.'),
      '지금 시기도 다름. 너는 '+godKo(dA.dn.curGod)+' 대운 중이고 걔는 '+godKo(dB.dn.curGod)+' 대운 중임. 대운은 10년짜리라 이 안에서 관계의 속도가 정해짐. '+
        (dA.dn.curG===dB.dn.curG?'같은 기운이라 지금은 두 사람이 같은 방향으로 밑고 당길 수 있음. 관계를 굳히기엔 지금이 맞는 시기임.'
          :'서로 다른 기운이라, 한 명은 미래를 말하고 한 명은 오늘을 말함. 이 시기엔 계획을 세울 때 시점을 반드시 맞춰야 함.'),
      '그리고 이 비교표는 좋고 나쁨이 아님. 두 사람이 어느 판에서 태어났고 지금 어느 방에 있는지를 보여주는 지도임. 지도가 있으면 길을 잃어도 다시 돌아올 수 있음.'
    ]
  });

  var L=dLayer(ctx), LP=dLayer(partner);
  var relX=D.rel2(myBr,pBr), stemX=D.stemRel(R.dStem,pR.dStem);
  var myY=L.yong.el, pY=LP.yong.el;
  var myYp=pR.pct[myY], pYp=ctx.pct[pY];
  var relSay = relX==='육합'?'일지가 붙어서 첫 만남이 유난히 편함. 그 편함이 설렘을 대신할 수 있음.'
    : relX==='삼합'?'일지가 한 방향으로 묶여서 목표가 같아짐. 대신 둘 다 같은 데서 같이 무너짐.'
    : relX==='방합'?'같은 편이 되는 자리라 편하고 오래감. 대신 설렘이 아니라 의리로 굳음.'
    : relX==='충'?'정면으로 부딪히는 자리라 긴장이 설렘으로 포장됨. 초반이 강렬한 이유임.'
    : relX==='형'||relX==='자형'?'서로 자극하는 자리라 싸우는 방식까지 닮아서 끝이 안 남.'
    : relX==='원진'?'이유 없이 서로 짜증나는 자리라, 나쁜 사람이 아닌데 같이 있으면 신경이 곤두섬.'
    : relX==='해'?'겉은 멀쩡한데 한쪽이 은근히 소모되는 자리. 그 소모를 말 안 해서 오래 감.'
    : relX==='파'?'결정적인 순간에 한 명이 빠지는 자리. 그 빠짐이 반복되면 습관이 됨.'
    : '특별히 붙지도 부딪히지도 않는 자리. 말로만 통하는 조합임.';
  var stemSay = stemX==='천간합'?'중심 기둥끼리 끌어당김. 말이 안 통해도 끌림.'
    : stemX==='천간충'?'중심 기둥이 정반대. 처음엔 신선하고 나중엔 피곤함.'
    : '중심 기둥끼리 특별히 안 당김. 눈치로는 절대 안 되고 말을 해야 함.';
  blocks.push({
    h:'간지·용신으로 본 정밀 궁합',
    kicker:'🧪 사주 물리',
    table:{head:['보는 자리','나','걔','판정'],
      rows:[
        ['중심 기둥', stemTxt(R.dStem,false), stemTxt(pR.dStem,false), stemX==='천간합'?'끌림':(stemX==='천간충'?'부딪힘':'무관')],
        ['일지 자리', branchTxt(myBr,true), branchTxt(pBr,true), D.relKo(relX)],
        ['내 용신', EL_KO[myY]+' '+L.yong.pct+'%', EL_KO[myY]+' '+myYp+'%', myYp>=22?'걔가 채워줌':(myYp<=10?'걔가 못 채움':'반만 채움')],
        ['걔 용신', EL_KO[pY]+' '+pYp+'%', EL_KO[pY]+' '+LP.yong.pct+'%', pYp>=22?'내가 채워줌':(pYp<=10?'내가 못 채움':'반만 채움')],
        ['기신 충돌', EL_KO[L.yong.gi], EL_KO[LP.yong.gi], (myY===LP.yong.gi||pY===L.yong.gi||L.yong.gi===LP.yong.gi)?'엇히는 자리':'없음'],
        ['일주', D.iljuKo(R.dIdx)+' '+BR_EMO[myBr], D.iljuKo(pR.dIdx)+' '+BR_EMO[pBr], L.ilju.t]
      ]},
    ps:[
      '일지 관계는 '+D.relKo(relX)+'. '+relSay+' 그리고 '+stemSay,
      '이 조합의 진짜 핵심은 용신 보완임. 네가 필요한 건 '+EL_KO[myY]+'이고 걔 사주엔 그게 '+myYp+'% 있음. '+
        (myYp>=22?'걔 옆에 있으면 네가 덜 마름. 네가 걔한테 유난히 편해지는 이유가 이 숫자임.':'반대로 걔가 필요한 '+EL_KO[pY]+josaEun(EL_KO[pY])+' 네 안에 '+pYp+'% 있음. ')+
        (pYp>=22?'걔도 너한테서 그걸 얻으니까, 이 관계는 서로가 서로의 약을 먹이는 구조임. 대신 한 명이 빠지면 둘 다 같이 마름.':'둘 다 서로의 빈 자리를 절반씩만 채움. 그래서 채워주는 사이가 아니라 같이 채워야 하는 사이임.'),
      '기신까지 보면 이럼. 네 기신은 '+L.yong.giKo+', 걔 기신은 '+LP.yong.giKo+'. '+
        ((myY===LP.yong.gi||pY===L.yong.gi)?'내게 필요한 기운이 걔한테는 독인 자리라, 끌리는데 같이 있으면 자존심이 자꾸 긁힘. 이건 성격이 아니라 기운임.':'기신이 곱치지는 않아서, 같이 있으면 기운이 갈리는 쪽은 아님.'),
      '그리고 일주 약점까지 보셈. 너는 '+L.ilju.w+', 걔는 '+LP.ilju.w+'. 이 두 가지가 한 순간에 같이 눌리면 그게 이 관계의 진짜 위험임. 성격 차이가 아니라 약점이 동시에 눌리는 날임.'
    ]
  });

  blocks.push({
    h:'판정: 먼저 반하는 쪽은 '+firstLove,
    kicker:'⚖️ 결론',
    quote:'궁합은 맞는다·안 맞는다가 아니라, 어디서 어긋나는지임.',
    cards:[
      {lb:'중심 기둥 관계', v:elShort, s:'기운 궁합'},
      {lb:'내 자리 관계', v:relKo(bRel), s:'잘 붙는지'},
      {lb:'먼저 물어뜯는 쪽', v:winner, s:'이건 정해져 있음'},
      {lb:'걔가 나를 보는 자리', v:godKo(relGod), s:'성향 기준'},
      {lb:'나', v:strengthTxt(R), s:'기운 세기'},
      {lb:'걔', v:strengthTxt(pR), s:'기운 세기'}
    ],
    ps:[
      sub,
      '**먼저 반하는 쪽**과 **먼저 물어뜯는 쪽**이 다를 수 있음. 반하는 건 기운이 당기는 거고, 물어뜯는 건 생활이 부딪히는 거임. 그래서 이 관계는 초반이 화려하고 중반이 아픔.',
      '걔가 너를 '+godKo(relGod)+' 자리로 봄. 이게 무슨 뜻이냐면, '+
        (relGod==='정관'||relGod==='편관'?'걔는 너를 "관리해야 할 사람"으로 봄. 그래서 챙기고 정하려 듦. 네가 그걸 애정으로 읽으면 좋은데, 통제로 느끼는 날이 반드시 옴.'
        :relGod==='정재'||relGod==='편재'?'걔는 너를 "현실적으로 함께 굴릴 사람"으로 봄. 그래서 계산이 빠르고, 네가 감정으로 말할 때 걔는 조건으로 답함.'
        :relGod==='식신'||relGod==='상관'?'걔는 너를 "재밌는 사람"으로 봄. 그래서 신날 때 제일 가깝고, 네가 힘들 때 제일 멀어짐.'
        :relGod==='정인'||relGod==='편인'?'걔는 너를 "보호할 사람"으로 봄. 그래서 다 받아주는데, 그 받아줌이 네 자립심을 갉아먹을 때가 있음.'
        :'걔는 너를 "같은 편"으로 봄. 편한데, 편한 만큼 설렘으로 넘어가는 데 시간이 걸림.'),
      '반대로 네가 걔를 보는 자리는 '+godKo(backGod)+'. '+(relGod===backGod
        ? '두 자리가 같으면 같은 사건을 비슷하게 기억함. 그래서 서운함도 비슷한 타이밍에 생기고, 그때 둘 다 먼저 말을 안 함. 이 조합의 싸움은 조용해서 오래 감.'
        : '이 두 자리가 서로 다르면 같은 사건을 완전히 다르게 기억함. 이게 나중에 "우리 그때 그 얘기였잖아"로 나오는 거임.')
    ]
  });

  blocks.push({
    h:'같은 우리 타임라인',
    kicker:'⏳ 3일 → 1년',
    steps:[
      {when:'첫 3일', t:'이상하게 좋음', d:'서로 다른 게 신기해서임. '+(bRel?('내 자리가 '+relKo(bRel)+(hasJong(relKo(bRel))?'이고':'고')):'내 자리에 특별히 붙는 힘도 부딪히는 힘도 없어서 그냥 편하게 시작하고,')+' 이 시기엔 단점이 개성으로 보임. 이 3일에 관계의 속도가 정해지니까 조심할 건 하나뿐임 — 약속을 너무 많이 잡지 마셈.'},
      {when:'3주', t:'첫 어긋남', d:'연락 템포가 갈림. 한 명은 하루 세 번, 한 명은 이틀에 한 번. 이때 "왜 답이 없어"를 말하면 관계가 되고, 혼자 해석하면 관계가 상함. 해석은 네 사주가 제일 잘하는 실수임.'},
      {when:'3개월', t:'형태가 굳음', d:'여기서 관계의 이름이 정해짐. '+(g['비겁']>=2?'네 고집·자존심이 강해서 "우리"라는 말이 빨리 나옴. 걔가 그 속도를 못 따라오면 너는 애정 부족으로 읽고, 걔는 부담으로 읽음.'
        :'네가 먼저 속도 내는 타입은 아님. 문제는 걔가 정의를 요구할 때 네가 "생각해볼게"로 도망친다는 거임. 이 도망이 걔 머릿속엔 거절로 저장됨.')},
      {when:'6개월', t:'생활이 드러남', d:'돈, 시간, 사람, 집안일 — 이 네 가지가 드러남. 이때 규칙이 없으면 한 명이 다 하고 한 명이 익숙해짐. 그리고 그 익숙함은 고마움이 아니라 당연함으로 굳음.'},
      {when:'1년', t:'둘 중 하나', d:'같은 실수를 반복하거나, 규칙을 말로 정하거나. 이 조합은 중간이 없음. 1년이 지나도 규칙이 없으면 그 관계는 이미 두 사람이 아니라 한 사람이 유지하고 있는 거임.'}
    ]
  });

  blocks.push({
    h:'싸움 터지는 정확한 트리거 3',
    kicker:'💥 여기서 깨짐',
    list:triggers,
    ps:[
      '싸움은 성격 차이에서 나는 게 아니라 타이밍에서 남. 같은 말도 지친 날엔 칼이 되고, 쉬는 날엔 농담이 됨. 그래서 "우리 성격 안 맞아"보다 "우리 피곤할 때 안 맞아"가 정확한 진단임.',
      '트리거는 이렇게 쓰셈. 싸움이 시작될 때 "지금 우리가 이 트리거에 걸렸나"만 확인해보셈. 대개 셋 중 하나임. 그걸 짚으면 싸움이 감정에서 생활로 내려와서, 풀 수 있는 문제가 됨. 못 푸는 건 감정이고, 풀 수 있는 건 생활임.',
      '그리고 화해 패턴도 정해져 있음. 너는 '+(g['인성']>=2?'머릿속에서 먼저 정리하고 조용히 거리를 둠. 걔는 그 조용함을 이별로 읽음. 화해는 네가 말을 꺼낼 때만 가능한데, 그 말이 제일 늦게 나옴.'
        :g['식상']>=2?'말로 풀어야 직성이 풀림. 근데 그 말이 화해가 아니라 재판이 됨. 이길 말이 아니라 멈출 말을 골라야 함.'
        :g['비겁']>=2?'먼저 연락하는 쪽이 됨. 문제는 연락하면서도 서운한 걸 안 말해서 같은 싸움이 두 달 뒤에 또 옴.'
        :'혼자 삭히고 행동으로 푸는 쪽임. 걔가 그걸 못 읽으면 화해가 아니라 냉전으로 보임.')+' 걔는 '+(
        pg['관성']>=2?'원인과 결론을 원함. "그때 네가 이렇게 말했잖아"로 시작하면 이 싸움은 절대 안 끝남.'
        :pg['식상']>=2?'말로 이기고 싶어 함. 이길 기회를 안 주는 게 화해의 기술임.'
        :pg['인성']>=2?'혼자 해석하고 혼자 정리함. 걔가 조용해지면 이미 마음속에서 결론을 낸 상태일 수 있음.'
        :'분위기로 푸는 쪽임. 말로 정리하려 들면 오히려 어색해짐.')+' 이 차이를 모르면 화해가 두 배로 걸림.'
    ]
  });

  var gapTxt;
  if(pMax===ctx.minEl){
    gapTxt='걔의 제일 센 '+EL_KO[pMax]+'('+pR.pct[pMax]+'%)이 네 빈 '+EL_KO[ctx.minEl]+'('+ctx.pct[ctx.minEl]+'%)을 정확히 채워주는 조합임. 흔한 조합이 아님 — 네가 걔한테 "이 사람은 다르다"고 느끼는 이유가 여기 있음.';
  } else if(ctx.maxEl===pMin){
    gapTxt='네 제일 센 '+EL_KO[ctx.maxEl]+'('+ctx.pct[ctx.maxEl]+'%)이 걔의 빈 '+EL_KO[pMin]+'('+pR.pct[pMin]+'%)을 채우는 구도임. 네가 먼저 다가가고 먼저 퍼주는 관계라, 초반엔 네가 더 좋아 보임.';
  } else {
    gapTxt='서로의 빈 곳이 정확히 맞물리진 않음. 그래서 채워주는 관계가 아니라 같이 채워야 하는 관계임. 이게 오래 가려면 각자 빈 곳을 스스로 아는 게 먼저임.';
  }
  blocks.push({
    h:'서로의 빈 곳 — 여기서 끌리고 여기서 지침',
    kicker:'🕳️ 기운 빈칸 대조',
    ps:[
      gapTxt,
      '네 빈 곳은 '+EL_KO[ctx.minEl]+' '+ctx.pct[ctx.minEl]+'% — '+LACK_MEAN[ctx.minEl]+'. 이건 걔가 채워줄 수 있는 것도 있고, 네가 혼자 연습해야 하는 것도 있음.',
      '걔의 빈 곳은 '+EL_KO[pMin]+' '+pR.pct[pMin]+'% — '+LACK_MEAN[pMin]+'. 걔가 이 자리에서 무너질 때 네가 "왜 저래"가 아니라 "또 저 칸이네"로 보면 싸움이 줄어듦.',
      '이 두 줄을 서로에게 읽어주면 싸움이 절반은 줄어듦. 이건 이해가 아니라 정보라서. 상대가 왜 그렇게 구는지가 성격이 아니라 칸이라는 걸 알면, 그때부터는 사람을 미워하는 대신 칸을 맞추게 됨.'
    ]
  });

  blocks.push({
    h:'절대 해선 안 되는 금기 3',
    kicker:'경고',
    warn:{t:'한 번 하면 되돌리기 어려운 것들', ps:[
      '싸운 김에 "네가 원래 이런 사람이야"라고 정리하기 — 이 한마디는 그날의 싸움이 아니라 상대의 인격을 건드림. 잊혀도 기억엔 남음.',
      '주변 사람에게 이 관계 얘기하기 — 이 조합은 밖에서 들어온 한마디에 판이 흔들림. 하소연 한 번이 관계의 주인이 됨.',
      '돈을 감정의 도구로 쓰기 — 더 내거나 덜 내는 걸로 서운함을 표현하는 순간, 관계의 기준이 돈이 됨. 이건 회복이 안 됨.'
    ]},
    ps:[
      '이 세 개는 사주와 상관없이 관계를 끝내는 것들임. 근데 네 사주는 '+(g['관성']>=2?'체면·참을성이 강해서 "정리해서 말하는" 습관이 있음. 그 정리가 상대에겐 판결로 들림. 말은 정확한데 온도가 없어서.'
        :'말이 늦게 나오는 편이라, 나올 때 이미 정리된 문장임. 그래서 상대는 대화가 아니라 통보를 받은 기분이 됨.')+' 이걸 알면 싸움의 절반은 줄어듦.'
    ]
  });

  blocks.push({
    h:'찰떡 공략법',
    kicker:'💚 이렇게 하면 오래 감',
    list:[
      '규칙을 첫 달에 말로 정하기 — 연락, 돈, 만나는 주기. 이 조합은 규칙이 있으면 안정되고, 없으면 한 명이 다 함. 규칙은 감정을 덜어주는 장치임.',
      '싸움엔 결론을 미루기 — 그날은 사실만 말하고, 결론은 다음 날. '+(bRel==='충'?'특히 정면으로 부딪히는 조합이라 그날의 결론은 반드시 틀어짐.':'이 조합은 그날의 감정이 결론을 오염시킴.')+'',
      '네가 지친 걸 미리 말하기 — 지친 뒤에 말하면 그건 불만이고, 지치기 전에 말하면 정보임. 상대는 정보엔 반응하고 불만엔 반응 안 함.',
      '걔의 침묵을 해석하지 않기 — '+(pg['인성']>=2?'걔는 생각이 길어서 침묵이 기본값임. 그 침묵은 이별 예고가 아니라 정리 시간임.':'침묵은 대개 피곤함임. 이유를 만들어 넣으면 그게 진짜 이유가 됨.')+'',
      '한 달에 한 번, 사실만 3분 — 감정 말고 사실만. 이 3분이 이 관계의 유지비임.'
    ],
    ps:[
      '이 다섯 개는 순서가 있음. 규칙이 없으면 나머지는 다 의미가 없어짐. 그래서 첫 달에 규칙 하나만 정해도 이 관계의 절반은 해결됨. 규칙은 감정을 식히는 게 아니라, 감정이 터질 자리를 미리 줄여주는 거임.',
      '그리고 규칙을 정할 때는 벌칙을 넣지 마셈. "안 지키면 나는 화낸다"가 들어가면 규칙이 아니라 시험이 됨. 이 조합은 시험에 약함. 둘 다 지킬 수 있는 것만 정하셈.',
      '마지막으로 하나. 이 관계에서 네가 반복해서 참는 지점을 하나만 적어보셈. 그게 이 합사의 진짜 주제임. 성격 차이가 아니라 그 지점 때문에 이 관계가 힘든 거고, 그 지점을 말할 수 있으면 이 관계는 오래 감.',
      '결론은 이거임 — '+(bRel==='충'||bRel==='삼형'||bRel==='자형'?'부딪히는 게 정상인 조합임. 부딪힌 뒤에 말이 통하면 오래 감. 안 통하면 그때 정리하면 됨. 지금 정리할 필요는 없음.'
        :'치명적으로 부딪히는 자리는 없음. 근데 무해함이 무관심이 되지 않게 한 번씩 말로 확인하셈. 이 조합은 조용히 식는 게 제일 무서움.')+' 그리고 걔 이름을 부를 때 네 목소리가 편한지 한 번 확인해보셈. 그게 답일 때가 많음.'
    ]
  });

  return {hook:{tone:'sky', text:punchHabsa(ctx,partner)},
          lead:['판정 완료.','상대 개체 **'+b.name+'** — 같은 우리에 넣기 전에 아래 읽어봐.'], blocks:blocks};
}

/* 04. 야생 방생 타이밍 ------------------------------------------------ */
function buildEscape(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);
  var rels=d.rels;

  var verdict, vsub;
  if(g['식상']>g['관성']){
    verdict='이번엔 헤어짐.';
    vsub='단, 조건 하나 있음. 네가 말을 해야 헤어짐. 말 안 하면 또 1년 감.';
  } else if(g['관성']>g['식상']+1){
    verdict='못 헤어짐.';
    vsub='정확히는 마음은 떠났는데 몸이 출근함. 지금도 그럴 확률 높음. 근데 이유는 상사가 아니라 네 사주 구조임.';
  } else {
    verdict='헤어지긴 함.';
    vsub='문제는 다음 우리도 비슷하다는 거. 상사 바꾸는 게 아니라 네 대응을 바꿔야 함.';
  }

  var boss = g['관성']>=3?'밀어붙이는 상사 — 기준이 수시로 바뀌고, 잘해도 "잘했다"는 말이 없음. 네 체면·참을성 '+g['관성']+'개는 이 유형에 제일 약함. 이유는 네가 그 사람 기준을 내 기준으로 착각하기 때문임.'
            : g['관성']>=2?'규칙대로 하는 상사 — 규칙과 보고를 중시함. 싫어도 형식만 맞추면 크게 안 부딪힘. 네가 힘든 건 지시가 아니라 그 사람의 무관심일 때가 많음.'
            : '체면·참을성이 약한 타고난 본판이라 사실 상사보다 "조직의 공기"에 지침. 누가 시켜서가 아니라 매일 반복돼서 힘든 쪽임. 그래서 사람을 바꿔도 공기가 비슷하면 또 지침.';

  var leaveMonths = mos.filter(function(m){ return ['정관','편관','정재','편재'].indexOf(m.god)>=0; }).map(function(m){ return m.label+'('+godKo(m.god)+')'; });

  var seunTxt = (now.god==='정관'||now.god==='편관')?'그리고 올해는 체면·참을성 기운이 들어와서 조직·직장 이슈가 그대로 드러나는 중임. 이직 서류 넣기엔 현실적인 해인데, 문제는 이 해에 "준비됐다"는 확신이 안 온다는 거. 확신은 원래 안 오니까 서류부터 넣으셈.'
    :(now.god==='정재'||now.god==='편재')?'그리고 올해는 돈 냄새 기운이라 조건과 연봉이 먼저 보이는 중임. 이직을 "돈 계산"으로 접근하면 잘 굴러가고, 감정으로 접근하면 같은 자리에서 또 맴돎.'
    :(now.god==='식신'||now.god==='상관')?'그리고 올해는 말빨·끼 기운이라 네가 말을 하게 되는 중임. 이직은 말에서 시작되니, 누가 "요즘 어떠냐" 물을 때가 타이밍임. 그 질문에 "그냥 그래"라고 답하면 또 1년 감.'
    :(now.god==='정인'||now.god==='편인')?'그리고 올해는 생각·멘탈 기운이라 준비하고 공부하긴 좋은데 시작은 늦는 중임. 자격·포트폴리오를 올해 끝내고 실제 이동은 그다음에 잡으셈.'
    :'그리고 올해는 고집·자존심 기운이라 사람이 몰리는 중임. 이직도 소개·입소문으로 될 확률이 높으니, 아는 사람에게 먼저 물어보셈.';

  /* 앞으로 6개월을 두 달씩 세 구간으로 */
  var quarters=[{lb:'이번 달~'+(mos[1]?mos[1].label:''),ms:mos.slice(0,2)},
                {lb:(mos[2]?mos[2].label:'')+'~'+(mos[3]?mos[3].label:''),ms:mos.slice(2,4)},
                {lb:(mos[4]?mos[4].label:'')+'~'+(mos[5]?mos[5].label:''),ms:mos.slice(4,6)}];
  var QV={
    move:['면접·지원·상담을 실제로 넣는 구간. 마음만 먹는 달이 아니라 서류가 나가는 달임.',
          '결과가 나오는 구간. 많이 넣기보다 한 곳을 정해서 밀어붙이는 게 맞음.',
          '움직임이 붙는 구간. 여기 쓴 지원서가 다음 분기에 답으로 돌아옴.'],
    half:['한두 개만 넣어도 결과가 나옴. 많이 넣으면 오히려 흩어짐.',
          '문이 반쯤 열린 구간. 조건을 낮추면 들어가고, 높이면 기다리게 됨.'],
    hold:['준비만 하는 구간. 여기서 나가면 새 우리에서 같은 일이 반복됨.',
          '버티는 구간. 대신 자격·포트폴리오를 여기서 끝내두면 다음이 쉬움.'],
    watch:['큰 결정보다 정보 모으기. 이 구간에 들은 얘기가 다음 판을 바꿈.',
           '관찰 구간. 지원보다 사람 보기. 새 상사 될 사람의 말투를 여기서 미리 봄.']
  };
  var QT={move:['움직이는 분기','결과 나오는 분기','밀어붙이는 분기'],
          half:['반쯤 열린 분기','조건 맞추는 분기'],
          hold:['버티는 분기','준비하는 분기'],
          watch:['관찰하는 분기','정보 모으는 분기']};
  var qSteps=quarters.map(function(q,qi){
    var move=0, hold=0;
    q.ms.forEach(function(m){
      if(['정관','편관','정재','편재'].indexOf(m.god)>=0) move+=2;
      else if(m.god==='식신'||m.god==='상관') move+=1;
      else if(m.god==='정인'||m.god==='편인') hold+=2;
      else hold+=1;
    });
    var key = move>=4?'move':(move>=3?'half':(hold>=4?'hold':'watch'));
    return {when:q.lb, t:pickVary(QT[key],qi),
            d:pickVary(QV[key],qi)+' · 월운: '+q.ms.map(function(m){ return m.label+'('+godKo(m.god)+')'; }).join(', ')};
  });

  var reasonList=[];
  if(g['관성']>=2) reasonList.push('"여기서 나가면 다음은 더하다더라"가 제일 무섭다 — 근데 그건 네가 겪은 게 아니라 들은 거임. 들은 걸로 1년을 버티면 그 1년은 네 것이 아님.');
  if(g['인성']>=2) reasonList.push('"이번엔 제대로 준비해서 나가야지"라는 조건 — 그 조건은 영원히 안 맞음. 준비는 끝나는 게 아니라 계속 늘어나는 거라, 기준을 안 정하면 시작이 안 됨.');
  if(g['재성']>=2) reasonList.push('연봉과 안정이 계산에 들어온다 — 계산은 맞음. 다만 계산에 안 들어가는 게 하나 있음. 매일 아침 드는 마음의 무게는 숫자로 안 잡힘.');
  if(g['식상']>=2) reasonList.push('말은 퇴근길 단톡방에서 다 한다 — 그 말이 회의실에서 안 나와서 문제가 안 드러남. 조직은 네 불만을 모르고, 너는 조직이 모른다고 더 화남.');
  reasonList.push('상사가 바뀌길 기다린다 — 사람은 안 바뀜. 바뀌는 건 자리뿐이고, 그 자리에 또 같은 사람이 앉음. 네 사주가 그 유형을 계속 불러들이는 구조라서.');
  reasonList=reasonList.slice(0,3);

  var blocks=[];

  blocks.push({
    h:'진단: 네 이직 성향',
    kicker:'🧾 타고난 본판 수치',
    cards:[
      {lb:'체면·참을성', v:g['관성']+'개', s:'조직·책임'},
      {lb:'말빨·끼', v:g['식상']+'개', s:'말·반항'},
      {lb:'생각·멘탈', v:g['인성']+'개', s:'준비·망설임'},
      {lb:'돈 냄새', v:g['재성']+'개', s:'돈 계산'},
      {lb:'지금 10년 큰 흐름', v:godKo(dn.curGod), s:dn.cur.from+'~'+dn.cur.to+'세'},
      {lb:'기운', v:strengthTxt(R), s:'기운 세기'}
    ],
    ps:[
      '직장 문제를 사주로 보는 이유는 하나임. 같은 상사를 만나도 누구는 3개월 만에 나가고 누구는 5년을 버팀. 그 차이가 성격이 아니라 구조에서 나오기 때문임.',
      '네 타고난 본판은 '+godSummary(g)+'. 여기서 핵심은 체면·참을성 '+g['관성']+'개와 말빨·끼 '+g['식상']+'개임. 체면·참을성은 "버티는 힘", 말빨·끼는 "말하는 힘"임. '+
        (g['관성']>g['식상']?'네 경우 버티는 힘이 말하는 힘보다 큼. 그래서 속으로는 다 정리했는데 밖으로는 안 나감. 이게 5년을 만드는 구조임.'
        :g['식상']>g['관성']?'네 경우 말하는 힘이 더 큼. 그래서 불만은 잘 말하는데 결정을 못 내림. 말로 풀어서 속이 시원해지고, 그 시원함이 행동을 대신함.'
        :'두 힘이 비슷함. 그래서 결정이 늦어지고, 늦어진 만큼 명분이 쌓임. 명분이 쌓이면 나갈 때는 조용히 나감.'),
      '10년 큰 흐름은 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세. '+
        (dn.curG==='관성'?'체면·참을성 10년 큰 흐름이라 이 10년은 조직·책임이 주제임. 이 구간에 직장 문제를 안 정리하면 다음 10년 흐름에도 같은 형태로 옴.'
        :dn.curG==='식상'?'말빨·끼 10년 큰 흐름이라 말과 표현이 세지는 구간임. 이직도 말에서 시작될 확률이 높음. 누가 물어볼 때 준비돼 있어야 함.'
        :dn.curG==='재성'?'돈 냄새 10년 큰 흐름이라 돈 계산이 판단의 중심이 됨. 이 구간의 이직은 연봉 협상이 승부처임. 마음보다 조건을 먼저 보셈.'
        :dn.curG==='인성'?'생각·멘탈 10년 큰 흐름이라 배우고 준비하는 쪽으로 기움. 이 구간에 자격을 하나 더 따두면 다음 10년이 편해짐.'
        :'고집·자존심 10년 큰 흐름이라 사람 인연이 판을 바꾸는 구간임. 이직도 소개로 될 확률이 높음. 아는 사람에게 "요즘 어떠냐"를 먼저 물어보셈.')+
        ' 다음 10년 큰 흐름은 '+dn.nxtHan+'('+godKo(dn.nxtGod)+') '+dn.nxt.from+'세부터임. 지금 정리해두면 다음 10년 큰 흐름이 시작될 때 몸이 가벼움.',
      '그리고 이 사주는 월지가 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'인데, '+d.climate.txt+' 그래서 직장에서 네가 버티는 방식이 '+
        (d.bowl.g==='관성'?'남이 정한 기준을 내 기준으로 착각하는 쪽으로 굳어 있음. 그래서 잘해도 인정이 없으면 불안하고, 그 불안이 5년을 만듦.'
          :d.bowl.g==='인성'?'혼자 이해하고 혼자 정리하는 쪽으로 굳어 있음. 그래서 불만을 말하기 전에 이미 세 번 검토한 상태가 되고, 말할 때는 통보가 됨.'
          :d.bowl.g==='식상'?'말로 풀고 말로 잊는 쪽으로 굳어 있음. 그래서 회의실에서 말이 안 나오면 그것도 네 선택임.'
          :d.bowl.g==='재성'?'조건과 손익으로 판단하는 쪽으로 굳어 있음. 그래서 연봉이 맞으면 참고, 안 맞으면 바로 여기서 마음이 떠남.'
          :'사람과의 의리로 버티는 쪽으로 굳어 있음. 그래서 회사가 아니라 사람 때문에 못 떠남.'),
      '대운 자리도 봐야 함. 지금 대운 '+dn.curHan+'가 네 '+(d.dRel==='충'?'나 자리와 부딪히고 '+d.dRelM+' 자리도 부딪혀서 몸과 판이 동시에 흔들리는 구간임. 이 구간엔 큰 결정을 내리면 두 배로 되돌아옴.':d.dRel==='육합'?'나 자리와 붙어서 버티는 힘이 생기는 구간임. 그래서 지금은 움직이는 것보다 자리를 다지는 쪽이 맞음.':d.dRelM==='충'?'달 자리와 부딪혀서 조직·상사 쪽이 먼저 흔들리는 구간임. 이직을 생각한다면 바로 이 구간임.':'나 자리와 특별히 얽히지 않아서 판이 조용한 구간임. 조용할 때 준비하는 사람이 다음에 이김.')
    ]
  });

  blocks.push({
    h:'어떤 자리에서 버티고 어떤 자리에서 깨지나',
    kicker:'🧭 일의 결',
    ps:[
      '네가 오래 갈 수 있는 자리는 이쪽임. '+L.work,
      '반대로 여기서는 빨리 지침. '+L.workMis+' 그리고 '+L.ilju.s+' 이 기질이 직장에서 '+L.ilju.w+'로 나옴. 그래서 상사가 아니라 자리 형태가 너를 먼저 지치게 함.',
      (d.sins.some(function(s){return s.n==='역마';})?'역마 자리가 있어서 이동 자체는 무섭지 않은 사주임. 문제는 옮기는 이유임. 도망으로 옮기면 새 우리에서 같은 자리를 또 만듦.':'역마가 없는 사주라 이동 자체가 기운을 씀. 그래서 이직은 결심이 아니라 준비로 하는 쪽이 맞음. 서류와 생활비를 먼저 만들어두셈.')+
        ' 이번 10년은 '+dn.curHan+'('+godKo(dn.curGod)+')라 '+D.DAEUN_DEEP[dn.curGod]+' '+(d.dRel==='충'?'게다가 대운이 네 일지와 부딪히는 중이라 몸과 판이 동시에 흔들림. 이 구간엔 큰 결정을 미루는 게 맞음.':d.dRel==='육합'?'대운이 네 일지와 붙어 있어서 버티는 힘이 생기는 구간임. 지금은 자리를 다지는 쪽이 맞음.':'대운이 일지와 특별히 얽히지 않아서 판이 조용한 구간임. 조용한 구간엔 서류를 미리 쓰는 쪽이 이김.')
    ]
  });

  blocks.push({
    h:'상사 유형부터',
    kicker:'😤 개떡같은 그분',
    ps:[
      boss,
      '네 사주가 이 상사에게 특히 약한 이유는 따로 있음. '+(g['관성']>=2?'체면·참을성이 많으면 남의 기준을 내 기준으로 착각함. 그래서 "저 사람이 인정하면 나는 잘하고 있는 것"이 됨. 인정을 안 하면 잘해도 불안함.':'체면·참을성이 얇으면 기준이 밖에 없어서, 상사의 말 한마디가 그날의 날씨가 됨. 그래서 컨디션이 사람에게 달림.'),
      '그리고 이 상사는 아마 너를 나쁘게 보지 않을 거임. 그게 더 힘든 부분임. 나쁜 사람이면 미워라도 하지, 이 유형은 "그냥 그런 사람"이라 미움도 정리가 안 됨. 그래서 퇴사 사유도 명확하게 안 써짐.'
    ]
  });

  blocks.push({
    h:'못 나가는 진짜 이유 3',
    kicker:'💣 팩폭',
    list:reasonList,
    ps:[
      '이 셋 중에 하나는 반드시 맞음. 셋 다 맞아도 이상하지 않은 게, 이 셋은 서로를 강화하는 구조라서 하나를 깨면 나머지도 같이 약해짐.',
      '그리고 '+(a.bad[0])+' — 이 성질이 직장에서 "버티는 능력"으로 포장돼 있음. 근데 버티는 능력이 아니라 미루는 능력임. 이 둘은 겉으로 똑같이 보임.'
    ]
  });

  blocks.push({
    h:'앞으로 6개월 이동 창',
    kicker:'📅 언제 나갈까',
    steps:qSteps,
    ps:[
      '이건 오늘부터 여섯 달을 두 달씩 세 구간으로 나눠서 본 거임. 그 달 기운이 네 중심 기둥 기준으로 실행(체면·돈)인지 준비(생각)인지로 계산해서, 실행이 많으면 서류가 나가고 준비가 많으면 마음만 커짐.',
      '문이 열리는 달: '+(leaveMonths.length?leaveMonths.slice(0,4).join(', '):'해당 없음 — 다음 달부터 직접 정하셈')+'. 이 달에 면접·지원·상담을 실제로 넣으셈. 마음만 먹는 달 아님. 이 달을 놓치면 다음 문은 석 달 뒤에 열림.',
      '버텨야 하는 달: '+(function(){ var z=mos.filter(function(m){ return m.god==='정인'||m.god==='편인'; }).map(function(m){ return m.label; }); return z.length?z.join(', '):'딱히 없음 — 대신 마음이 조급한 주에 스스로를 멈추셈'; })()+'. 이 달엔 결정을 미루는 게 맞음. 생각·멘탈 달에 나가면 준비가 아니라 도망이 되고, 새 우리에서 같은 사람을 다시 만남.',
      '한 가지만 기억하셈. 나가는 달은 정해져 있는데, 준비는 어느 달에 해도 됨. 그래서 순서는 늘 **"버티는 달에 준비, 열리는 달에 실행"**임. 이 순서를 거꾸로 하면 지원서는 내는데 면접에서 말이 안 나옴.'
    ]
  });

  blocks.push({
    h:'지금 10년 — 이 대운에 나가면',
    kicker:'🌊 지금 흐름',
    quote:'나가는 쪽 아픔은 6개월이면 끝나고, 버티는 쪽 아픔은 끝나는 날이 없음.',
    ps:[
      '지금은 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세 대운이고, 올해는 '+pzKo(now.idx)+' '+BR_EMO[now.branch]+'('+godKo(now.god)+')가 들어와 있음. '+seunTxt,
      '대운과 올해가 겹치는 지점도 봐야 함. 대운 '+dn.curHan+'('+godKo(dn.curGod)+')에 올해 '+godKo(now.god)+josaI(godKo(now.god))+' 오면, '+
        ((dn.curG==='관성'&&(now.god==='식신'||now.god==='상관'))||(dn.curG==='식상'&&(now.god==='정관'||now.god==='편관'))?'서로 부딪히는 조합임. 말하고 싶은데 책임이 잡는 구조라, 이 시기엔 결정이 유난히 안 됨. 대신 말한 걸 문서로 남기면 그게 다음 근거가 됨.'
        :(dn.curG===godGroup(now.god))?'같은 기운이 두 번 오는 흐름임. 크게 바뀌지 않고 방향만 굳어지니, 바꾸고 싶으면 의식적으로 반대쪽 행동을 해야 함.'
        :'서로 다른 결이 겹치는 흐름임. 이 흐름이면 이직 같은 변화가 어색하지 않게 붙음. 다만 준비 없이 나가면 새 자리 첫 3개월이 힘듦.'),
      '결론적으로 지금은 "나가도 되는 시기"임. 나가는 게 쉬운 시기는 아니지만, 안 나가면 다음 10년 흐름이 시작될 때 같은 계산을 또 하고 있을 시기임.'
    ]
  });

  blocks.push({
    h:'이직 전 꼭 챙길 3',
    kicker:'✅ 체크리스트',
    list:[
      '실수령액으로 비교하기 — 연봉이 아니라 통장에 찍히는 금액. 4대보험, 퇴직금 포함 여부, 식대·교통비가 여기서 갈림. 이 계산을 안 하면 3개월 뒤에 후회함.',
      '새 상사 유형 확인하기 — 면접에서 "이 자리가 왜 비었나"를 물어보셈. 그 답에 새 상사의 성격이 다 들어 있음. 이 질문 하나가 1년을 바꿈.',
      '생활비 3개월치 확보 — 이건 돈이 아니라 마음의 문제임. 3개월치가 있으면 새 자리에서 "안 맞으면 그만두지"가 가능해짐. 그 여유가 태도로 보이고, 태도가 평가를 바꿈.',
      '퇴사 사유를 세 문장으로 — 감정 말고 사실로. 이 세 문장이 면접 답변이 되고, 나중에 나를 설득하는 근거도 됨.'
    ],
    ps:[
      '네 사주는 '+(g['재성']>=2?'돈 냄새가 받쳐줘서 계산이 빠름. 그래서 첫 번째 항목은 원래 잘함. 문제는 두 번째임 — 사람을 안 보고 조건만 봄.':'돈 냄새가 얇아서 계산이 느림. 그래서 첫 번째 항목을 꼭 종이에 적어두셈. 머리로 하면 빠뜨림.')+' 이 네 개 중 두 개만 갖고 나가도 새 우리에서 덜 흔들림.'
    ]
  });

  blocks.push({
    h:'지금 나가면 vs 1년 더 버티면',
    kicker:'⚖️ 양쪽 비교',
    table:{head:['항목','지금 나가면','1년 더 버티면'],
      rows:[
        ['돈','첫 3개월은 손해. 생활비 3개월치 있으면 버팀','연봉은 조금 오르지만 지출도 같이 올라서 남는 건 비슷함'],
        ['마음','불안하지만 숨은 쉬어짐','익숙하지만 매일 아침이 무거움. 이 무게는 숫자로 안 잡힘'],
        ['경력','새 자리 첫 3개월이 평판을 정함','1년이 쌓이지만 이직 사유는 더 애매해짐'],
        ['관계','정리되는 사람이 생김. 대신 남는 사람이 진짜임','관계는 유지되지만 네가 더 지침. 그 지침이 말투로 나옴'],
        ['시간','준비 없이 나가면 6개월은 헤맴','준비할 시간을 벌지만, 미루는 시간도 같이 벌어짐']
      ]},
    ps:[
      '이 표는 겁주려고 만든 게 아님. 양쪽 다 손해가 있다는 걸 보여주려는 거임. 사람들이 이직을 못 하는 이유는 손해가 커서가 아니라, 한쪽 손해만 세기 때문임.',
      '네 사주는 체면·참을성 '+g['관성']+'개라 "버티는 쪽 손해"를 잘 못 셈. 버티는 건 참는 거라서 매일 조금씩 나가는데, 그 조금이 안 보임. 반대로 나가는 쪽 손해는 한 번에 크게 보임. 그래서 늘 버티는 쪽을 고름.',
      '그래서 이 표를 볼 때는 "어느 쪽이 덜 아픈가"가 아니라 "어느 쪽 아픔이 끝이 있나"로 보셈. 나가는 쪽 아픔은 6개월이면 끝나고, 버티는 쪽 아픔은 끝나는 날이 정해져 있지 않음.'
    ]
  });

  blocks.push({
    h:'방생 후 90일',
    kicker:'🏠 새 우리 주의',
    ps:[
      '새 우리에서 3개월은 조용히 하셈. 네 사주는 새 환경에서 본색을 빨리 드러내는 편이라 초반에 평판이 정해짐. 여기서 "일단 맞춰보자"가 아니라 "이 사람들이 뭘 중요하게 여기나"를 먼저 보셈.',
      '특히 첫 달엔 말을 아끼셈. '+(g['식상']>=2?'말빨·끼가 강해서 말이 먼저 나감. 새 조직에서 그 말이 농담으로 안 들리고 평가로 들릴 수 있음.':'말이 늦게 나오는 편이라 첫 달엔 조용한 게 오히려 도움이 됨. 다만 3개월이 지나도 말이 안 나오면 "의욕 없음"으로 읽힘. 3개월째엔 한 번씩 먼저 말하셈.'),
      '그리고 — 상사 바꿔도 네 사주는 안 바뀜. 체면·참을성 '+g['관성']+'개인 네가 배울 건 "참는 법"이 아니라 "선을 말로 긋는 법"임. 이걸 안 배우면 새 우리에서 같은 상사를 다시 만남. 사람이 같은 게 아니라 네가 같은 자리를 만들기 때문임.',
      '마지막: 개떡같은 상사랑 헤어지는 건 이직이 아니라 회복임. 이번엔 회복부터 하자. 회복한 사람이 다음 자리에서 더 잘함. 지친 사람은 좋은 자리도 못 알아봄.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchEscape(ctx)},
    lead:['결론부터. **'+verdict+'**', vsub],
    blocks:blocks
  };
}

/* 05. 사료값 털이범 추적 ---------------------------------------------- */
function buildMoney(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);

  var culprit, why, evidence;
  if(g['식상']>=Math.max(g['비겁'],g['재성'],g['인성'],g['관성'])){
    culprit='범인: 너'; why='충동과 자기만족';
    evidence='말빨·끼 '+g['식상']+'개. 이 기운은 "지금 재밌으면 일단 삼"으로 작동함. 필요한 게 아니라 기분 좋아지는 걸 삼. 그리고 그 순간엔 합리화가 엄청 빠름 — "이 정도는 나한테 주는 거지"가 그 문장임.';
  } else if(g['비겁']>=Math.max(g['재성'],g['인성'],g['관성'])){
    culprit='범인: 네 지인들'; why='의리와 쩔더라';
    evidence='고집·자존심 '+g['비겁']+'개. 사람한테 쓰는 돈은 안 아까운 사주임. 문제는 그 사람들이 네 지갑을 "우리 지갑"으로 안다는 거. 그리고 정산을 말 안 하니까 그 인식이 굳음.';
  } else if(g['인성']>=Math.max(g['재성'],g['관성'])){
    culprit='범인: 네 불안'; why='새벽 쇼핑과 구독';
    evidence='생각·멘탈 '+g['인성']+'개. 생각이 많아지면 불안해지고, 불안해지면 뭐라도 사서 마음을 달램. 대개 새벽에. 문제는 그 물건이 도착할 때쯤엔 불안이 이미 다른 데로 가 있다는 거임.';
  } else if(g['재성']>=Math.max(g['관성'])){
    culprit='범인: 네 체면'; why='"이 정도는 투자지"';
    evidence='돈 냄새 '+g['재성']+'개. 돈을 아는 사주인데, 그래서 "이건 투자"라는 말에 약함. 그 투자 돌아온 적 있음? 없으면 그건 투자가 아니라 취향임.';
  } else {
    culprit='범인: 네 체면'; why='남에게 보이는 소비';
    evidence='체면·참을성 '+g['관성']+'개. 사람과 자리를 아끼는 사주라, 그 자리의 값을 네가 냄. 그리고 아무도 모름. 이게 제일 억울한 지출임.';
  }

  var leakMonths = mos.filter(function(m){ return ['겁재','편재','상관'].indexOf(m.god)>=0; }).map(function(m){ return m.label; });
  var gainMonths = mos.filter(function(m){ return ['정재','정관','식신'].indexOf(m.god)>=0; }).map(function(m){ return m.label; });
  var MN={
    leak:['새는 기운이 겹침 — 결제 전에 하루 미루셈',
          '충동이 올라오는 달. 앱 결제 버튼이 제일 위험함',
          '작은 지출이 여러 번 나는 달. 합치면 커짐'],
    gain:['돈이 도는 달 — 들어오면 바로 떼어놓기',
          '수입이 있는 달. 쓸 곳을 정하기 전에 옮기는 게 핵심',
          '이 달에 기준만 정해두면 1년이 편해짐',
          '돈이 들어오는 달. 들어온 날 바로 옮기면 다음 달이 가벼움'],
    watch:['평범한 달. 평범한 달에 안 새면 나머지가 남음',
           '큰일 없는 달. 이 달을 넘기면 다음이 쉬워짐',
           '무난한 달. 무난할 때 기록해두면 다음 달이 보임',
           '잔잔한 달. 고정 지출 점검하기 좋은 달임',
           '새는 게 없어도 심심한 달. 이 달엔 기록만 해두셈'],
    chung:['내 자리가 부딪히는 달 — 판단이 급해져서 큰 지출이 나감',
           '부딪히는 달. 계약·결제는 하루만 미루셈'],
    hap:['내 자리가 붙는 달 — 만남·선물·모임으로 나감',
         '사람 때문에 나가는 달. 한도만 정해두셈']
  };
  var mcnt={leak:0,gain:0,watch:0,chung:0,hap:0};
  function mnext(k){ var v=pickVary(MN[k],mcnt[k]); mcnt[k]++; return v; }
  var monthRows = mos.map(function(m){
    var r=brRel(m.branch,R.dBranch);
    var key, verdict;
    if(['겁재','편재','상관'].indexOf(m.god)>=0){ key='leak'; verdict='털리는 달'; }
    else if(['정재','정관','식신'].indexOf(m.god)>=0){ key='gain'; verdict='들어오는 달'; }
    else { key='watch'; verdict='지켜보는 달'; }
    if(r==='충'){ key='chung'; verdict='주의'; }
    else if(r==='육합'){ key='hap'; verdict='사람 지출'; }
    return [m.label, STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], godKo(m.god), verdict, mnext(key)];
  });

  var investStyle, investWhy, badInvest;
  if(g['재성']>=3 && R.strength==='강'){
    investStyle='직접 굴리는 형';
    investWhy='돈 냄새가 '+g['재성']+'개에 기운도 짱짱해서 돈을 직접 다루는 힘이 있음. 남에게 맡기면 답답해서 결국 다시 꺼내옴. 이 사주는 공부한 만큼 버는 구조라, 모르는 것에 넣으면 반드시 잃음.';
    badInvest='안 맞는 유형: 지인 따라 들어가는 테마주, 설명을 못 하는 상품, "원금 보장"이라는 말이 붙은 모든 것. 이 셋은 네 계산을 무력화함.';
  } else if(g['재성']<=1 || R.strength==='약'){
    investStyle='자동으로 묶는 형';
    investWhy='돈 냄새가 '+g['재성']+'개, '+(R.strength==='약'?'기운 예민':'기운 무난')+'이라 돈을 붙잡는 힘이 약함. 의지로 하면 반드시 샘. 이 사주는 손이 닿기 전에 묶어야 함 — 자동이체, 따로 통장, 봉투.';
    badInvest='안 맞는 유형: 직접 매매하는 주식, 레버리지, "이번엔 다르다"는 확신. 네 사주는 확신이 오면 그게 신호가 아니라 함정임.';
  } else if(g['인성']>=2){
    investStyle='공부한 것만 하는 형';
    investWhy='생각·멘탈 '+g['인성']+'개라 이해 못 한 것엔 손이 안 감. 이건 강점임. 다만 이해하는 데 시간이 오래 걸려서 기회를 놓치는 게 흠임. 이 사주는 "모르면 안 한다"가 최고의 방어막임.';
    badInvest='안 맞는 유형: 유행하는 단타, 남이 벌었다는 얘기로 들어가는 것, 뉴스만 보고 결정하는 것. 네 사주는 확인 안 하면 잠을 못 자고, 잠 못 자면 손절을 못 함.';
  } else {
    investStyle='벌어서 버는 형';
    investWhy='말빨·끼가 받쳐주는 사주라 재테크보다 수입을 키우는 쪽이 맞음. 아끼는 재주보다 버는 재주가 큰 구조임. 그래서 지출을 줄이는 것보다 들어오는 길을 하나 더 만드는 게 효율적임.';
    badInvest='안 맞는 유형: 묶어두는 장기 상품, 환전·수수료를 따져야 하는 상품, 관리가 필요한 것. 네 사주는 손이 안 가면 그냥 잊어버림.';
  }

  var blocks=[];

  blocks.push({
    h:'증거 1 — 네 타고난 본판의 비율',
    kicker:'🧾 수사 기록',
    quote:'범인은 밖에 없음. 늘 같은 자리에서 샘.',
    cards:[
      {lb:'고집·자존심', v:g['비겁']+'개', s:'사람에게 샘'},
      {lb:'말빨·끼', v:g['식상']+'개', s:'기분에 샘'},
      {lb:'돈 냄새', v:g['재성']+'개', s:'돈 보는 눈'},
      {lb:'체면·참을성', v:g['관성']+'개', s:'체면에 샘'},
      {lb:'생각·멘탈', v:g['인성']+'개', s:'불안에 샘'},
      {lb:'빈 기운', v:EL_KO[ctx.minEl], s:ctx.pct[ctx.minEl]+'%'}
    ],
    ps:[
      '네 타고난 판은 '+wonkukTxt(R)+'. 이 안에서 '+godSummary(g)+'가 나옴. 돈이 새는 데는 다 이유가 있고, 그 이유는 대개 이 다섯 개 중 제일 큰 놈임.',
      evidence,
      '기운으로 보면 '+elLine(ctx)+'. '+(ctx.pct[ctx.minEl]<=10?'가장 빈 '+EL_KO[ctx.minEl]+josaI(EL_KO[ctx.minEl])+' '+ctx.pct[ctx.minEl]+'%라는 건, 돈을 지키는 데 필요한 그 기운의 방어막이 얇다는 뜻임. 지출은 늘 그 자리로 뚫림.'
        :'가장 센 '+EL_KO[ctx.maxEl]+josaI(EL_KO[ctx.maxEl])+' '+ctx.pct[ctx.maxEl]+'%라, 돈도 이 기운 쪽으로 움직임. 이 기운이 과하면 그 방식에 끌려서 지출이 반복됨.'),
      '타고난 기운은 '+strengthTxt(R)+' 쪽. '+(R.strength==='강'?'기운이 세서 돈을 버는 힘은 좋은데, 그 힘으로 "내가 관리하면 되지"를 반복함. 관리한다고 생각하는 지출이 제일 큼.'
        :R.strength==='약'?'기운이 약해서 큰 결제 앞에서 판단이 흔들림. 그래서 결제 전에 한 명에게 물어보는 장치가 꼭 필요함. 혼자 하면 늘 같은 자리에서 삼.'
        :'반반이라 극단은 안 감. 대신 "이 정도면 괜찮다"에서 멈추는 습관이 있어서, 그 "정도"가 매달 조금씩 커짐.'),
      '한 겹 더 보면, 월지가 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'이고 '+d.climate.txt+' 그래서 돈이 새는 방식도 이렇게 굳어 있음. '+
        (d.bowl.g==='식상'?'기분이 재료인 구조라 지출은 즐거울 때 나고, 기록은 안 남음. 이 구조는 통장을 나누지 않으면 구조적으로 못 잡음.'
          :d.bowl.g==='재성'?'돈을 아는 구조인데, 그래서 "이건 투자"라는 말에 약함. 그 투자 목록을 한 번 써서 돌아온 게 뭔지 세어보셈.'
          :d.bowl.g==='관성'?'체면이 재료인 구조라 남이 보는 자리에서 나감. 혼자 있는 날의 지출은 의외로 작다는 게 증거임.'
          :d.bowl.g==='인성'?'불안이 재료인 구조라 밤에 결제가 나감. 새벽 결제는 물건을 사는 게 아니라 불안을 덮는 것임.'
          :'사람이 재료인 구조라 혼자 있을 땐 안 쓰고 같이 있을 때 씀. 내역을 보면 누구와 있었는지가 보일 정도임.')
    ]
  });

  var jaeN=D.jaeCount(L.gt), jeongN=L.gt.c['정재']||0, pyeonN=L.gt.c['편재']||0;
  var sikN=(L.gt.c['식신']||0)+(L.gt.c['상관']||0), biN=(L.gt.c['비견']||0)+(L.gt.c['겁재']||0);
  var struct, structWhy;
  if(jaeN>=3 && R.strength!=='약'){ struct='신강재왕'; structWhy='돈이 여러 문으로 들어오고 들 힘도 있음. 문제는 관리가 아니라 "내가 다 관리한다"는 착각임.'; }
  else if(jaeN>=3 && R.strength==='약'){ struct='재다신약'; structWhy='돈은 눈에 많이 보이는데 들 힘이 얇음. 혼자 다 벌려 들면 돈이 사람을 이김. 나눠서 벌고 나눠서 지켜야 함.'; }
  else if(jaeN<=1 && R.strength==='강'){ struct='비겁 강 · 재 약'; structWhy='내 힘으로 버는데 돈이 안 고임. 벌이를 내 몸에서 시스템으로 옮겨야 남음.'; }
  else if(jaeN<=1 && R.strength==='약'){ struct='재성 희소'; structWhy='큰돈보다 한 우물 월급형. 잘하는 일을 오래 해서 단가를 올리는 쪽이 맞음.'; }
  else { struct='재관 균형'; structWhy='들어오는 문과 나가는 문이 반반. 기준만 세우면 새지 않음.'; }
  blocks.push({
    h:'돈의 그릇 — '+struct,
    kicker:'⚖️ 신강약 × 재성',
    quote:'돈은 많이 버는 사람이 남기는 게 아니라, 들 힘이 있는 사람이 남김.',
    cards:[
      {lb:'재물 구조', v:struct, s:'신강약 × 재성'},
      {lb:'재성', v:jaeN+'개', s:'정재 '+jeongN+' · 편재 '+pyeonN},
      {lb:'식상', v:sikN+'개', s:'벌이 재료'},
      {lb:'비겁', v:biN+'개', s:'사람에게 새는 통로'},
      {lb:'용신', v:EL_KO[L.yong.el], s:L.yong.pct+'% 있음'},
      {lb:'기신', v:EL_KO[L.yong.gi], s:L.yong.giPct+'% 있음'}
    ],
    ps:[
      structWhy,
      '그리고 네가 재물을 들 힘이 있는지는 기운 세기가 정함. 네 기운은 '+L.str.ko+'이고, 재성은 '+jaeN+'개라 '+L.str.out+' '+(jaeN>=3?'재성이 여러 개면 문이 여러 개라는 뜻이라, 문을 다 열어두면 어느 문으로 나가는지 모르게 됨.':'재성이 적으면 문이 하나라는 뜻이라, 그 문을 넓히는 데 집중하는 게 맞음.'),
      '돈이 붙는 방향은 용신인 '+EL_KO[L.yong.el]+'임. '+D.YONG[L.yong.el]+' 반대로 기신인 '+EL_KO[L.yong.gi]+josaI(EL_KO[L.yong.gi])+' 과해지면 새는 구멍도 그쪽으로 뚫림. '+D.GI[L.yong.gi],
      '일주까지 보면 이럼. '+L.ilju.s+' 그래서 돈에서도 '+L.ilju.w+'. 이 결은 고치는 게 아니라 미리 알아두고 장치를 만드는 거임.'
    ]
  });

  blocks.push({
    h:'증거 2 — 돈이 나가는 구조',
    kicker:'🕳️ 구멍의 위치',
    ps:[
      '돈은 버는 힘보다 새는 구조가 생활을 정함. 그리고 새는 구조는 사주에서 위치가 정해져 있음. 돈 냄새 '+g['재성']+'개는 "돈을 보는 눈"인데, 이게 '+
        (g['재성']===0?'거의 비어 있음. 눈이 없으면 아깝다는 감각이 늦게 옴. 결제하고 나서야 아까워짐.'
        :g['재성']<=2?'1~2개라 감각은 있는데 지키는 힘이 약함. 알면서도 넘기는 쪽임. 그 넘김이 월급의 일부가 됨.'
        :'3개 이상이라 감각이 좋음. 문제는 그 감각이 사람과 체면 앞에서 꺼진다는 거. 돈을 아는 사람이 더 크게 나갈 때가 이 사주임.'),
      '말빨·끼 '+g['식상']+'개는 돈이 드나드는 통로임. '+(g['식상']>=2?'말빨·끼가 강하면 돈이 "표현"으로 나감 — 사고 싶은 것, 먹고 싶은 것, 해보고 싶은 것. 이건 낭비가 아니라 네가 사는 방식인데, 문제는 속도임. 한 달에 세 번이면 취향이고, 세 번씩 네 달이면 구조임.'
        :'말빨·끼가 얇으면 충동은 적은데 대신 "준비"라는 이름으로 나감. 필요할 것 같아서 사고, 안 쓰면 아까워서 또 사고. 이 순환의 이름이 대개 구독임.'),
      '고집·자존심 '+g['비겁']+'개는 사람에게 쓰는 돈임. '+(g['비겁']>=2?'이게 강하면 혼자 있을 땐 의외로 안 씀. 그래서 내역을 보면 다 같이 먹은 자리임. 문제는 그 자리를 네가 만들었다는 거. 먼저 부르고 먼저 내는 쪽이 늘 너임.'
        :'약한 편이라 사람 때문에 나가는 돈은 적음. 대신 그 자리에서 "내가 안 내면 어색할까" 하는 체면값이 조금씩 나감. 금액은 작은데 횟수가 많음.'),
      '생각·멘탈 '+g['인성']+'개는 불안 지출임. '+(g['인성']>=2?'생각이 많아지는 밤에 결제가 나감. 그 물건이 도착할 때쯤엔 불안이 다른 데로 가 있어서 안 뜯는 택배가 쌓임. 그 택배가 이번 달 지출의 증거임.'
        :'생각·멘탈이 얇아서 불안 지출은 적은 편임. 대신 미리 준비를 안 해서 급할 때 비싸게 삼. 이게 반복되면 같은 물건을 두 번 사게 됨.'),
      '10년 큰 흐름은 '+dn.curHan+'('+godKo(dn.curGod)+') 구간임. '+(dn.curG==='재성'?'돈 냄새 10년 큰 흐름이라 돈이 주제인 10년임. 이 구간에 구조를 안 잡으면 10년 내내 같은 액수로 샘.'
        :dn.curG==='비겁'?'고집·자존심 10년 큰 흐름이라 사람에게 나가는 돈이 커지는 구간임. 이 10년은 혼자 쓰는 돈보다 같이 쓰는 돈이 문제임.'
        :dn.curG==='식상'?'말빨·끼 10년 큰 흐름이라 쓰고 싶은 게 많아지는 구간임. 이 10년은 버는 힘도 같이 커지니까, 먼저 떼어놓는 습관만 들이면 됨.'
        :dn.curG==='인성'?'생각·멘탈 10년 큰 흐름이라 배움에 돈이 들어가는 구간임. 이건 낭비가 아니라 투자임. 다만 배우는 걸로 불안을 달래면 끝이 없음.'
        :'체면·참을성 10년 큰 흐름이라 책임·체면에 돈이 나가는 구간임. 이 10년은 남에게 보이는 지출을 줄이는 게 곧 저축임.')
    ]
  });

  blocks.push({
    h:'지갑 열리는 심리 트리거 3',
    kicker:'🔓 이 순간에 열림',
    list:[
      (g['식상']>=2?'기분이 좋아졌을 때 — "오늘은 나한테 잘해주자"가 나오면 그날 지출이 제일 큼. 기분이 좋은 날은 지출이 나쁘게 느껴지지 않아서 기록도 안 남김.'
        :'하루가 지치고 아무것도 안 남았을 때 — 그 허무함을 뭔가로 채움. 채우는 순간엔 좋고 다음 날 아까움. 이 순환이 반복되면 지출이 아니라 습관이 됨.'),
      (g['비겁']>=2?'사람이 "너밖에 없다"고 할 때 — 이 문장이 지갑 열쇠임. 돈이 아까운 게 아니라 그 말을 잃기 싫어서 냄. 그래서 그 사람은 계속 그 말을 씀.'
        :'누가 나를 인정해줄 때 — 밥 한 번, 선물 하나로 마음이 열림. 문제는 그 인정이 유료라는 거. 인정은 관계에서 오는 게 아니라 네가 만든 자리에서 오는데, 그 자리의 값을 네가 냄.'),
      (g['인성']>=2?'불안이 말이 되기 전, 새벽 2시 — 이 시간엔 판단이 아니라 상상이 결제함. 그때 산 것 중에 아침에 봐도 만족스러운 건 거의 없음.'
        :'남이 좋다고 할 때 — 특히 살림·육아·자기계발 쪽에서 "이거 없으면 큰일 난다"는 말에 약함. 그 말이 불안을 정확히 건드림.')
    ],
    ps:[
      '이 트리거는 의지로 막을 수 없음. 그래서 방법이 하나뿐임 — 트리거가 오는 시간대와 상황을 미리 알고, 그 순간에 결제 수단을 손에서 떼어놓는 거. 의지가 아니라 거리임.',
      '그리고 기억할 것. 네 본캐 팩폭에 이런 줄이 있음 — '+(a.bad[1])+'. 이 성질이 돈에서 나오면 "나중에 후회할 걸 알면서 지금 넘기는" 형태가 됨. 네 사주는 후회를 미리 아는 게 아니라, 넘기고 나서 아는 쪽임. 그래서 하루만 미루는 장치가 제일 효과 있음.'
    ]
  });

  blocks.push({
    h:'앞으로 6개월 돈 달력',
    kicker:'💸 들어오는 달 · 털리는 달',
    table:{head:['월','그 달','기운','판정','한 줄'], rows:monthRows},
    ps:[
      '이 표는 오늘부터 여섯 달을 본 거임. 그 달 기운을 네 중심 기둥 기준으로 풀고, 그 달 자리가 내 자리와 부딪히는지까지 봤음. 같은 "털리는 달"이라도 나 자리와 부딪히는 달이 겹치면 금액이 두 배가 됨.',
      '들어오는 달: '+(gainMonths.length?gainMonths.join(', '):'특별히 없음 — 들어오는 날 바로 떼는 규칙만 지키셈')+'. 들어오는 달에 "이번엔 남기자"를 하면 다음 달에 또 털림. 들어오는 날에 먼저 떼어놓으셈. 순서가 반대면 구조가 안 잡힘.',
      '털리는 달: '+(leakMonths.length?leakMonths.join(', '):'특별히 없음 — 경고등이 안 켜지는 달이 제일 위험함')+'. 이 달엔 카드 알림을 켜두셈. 감시가 아니라 관찰임. 알림을 보는 것만으로 금액이 줄어드는 게 이 사주임.'
    ]
  });

  blocks.push({
    h:'네 재테크 스타일은 '+investStyle,
    kicker:'🌱 맞는 방식',
    ps:[
      investWhy,
      '테크닉보다 중요한 건 순서임. 이 사주는 '+(R.strength==='강'?'벌고 나서 관리하는 순서가 맞음. 관리부터 하려 들면 답답해서 못 버팀.':'관리하고 나서 버는 순서가 맞음. 버는 것부터 하려 들면 관리가 안 돼서 새는 금액이 더 커짐.')+
        ' 그리고 이 구조에서 제일 효과 있는 한 가지는 '+(g['재성']<=2?'자동이체임. 손이 닿지 않게 만드는 게 유일한 방법임.':'기준을 정하는 것임. 얼마부터 결정하고 보는 습관 하나가 나머지 계산을 다 바꿈.'),
      '지금 시점은 '+pzKo(now.idx)+' '+BR_EMO[now.branch]+'('+godKo(now.god)+')에 '+dn.curHan+'('+godKo(dn.curGod)+') 대운 구간임. '+
        (dn.curG==='재성'?'돈 냄새 10년이라 돈이 주제인 구간임. 이 구간엔 들어오는 문을 하나로 정하는 게 먼저임.'
        :dn.curG==='관성'?'체면·참을성 10년이라 고정 지출이 정리되는 구간임. 구독·보험·통신비를 한 번 훑으면 1년치가 남음.'
        :dn.curG==='식상'?'말빨·끼 10년이라 돈이 표현으로 나가는 구간임. 이 구간엔 "사는 대신 만들어보기"가 제일 큰 절약임.'
        :dn.curG==='인성'?'생각·멘탈 10년이라 배움에 돈이 드는 구간임. 배우되 자격·결과물이 남는 것만 고르셈. 안 남는 배움은 취미값이 됨.'
        :'고집·자존심 10년이라 사람에게 나가는 돈이 커지는 구간임. 혼자 쓰는 돈보다 같이 쓰는 돈이 문제임.')+
        ' 그리고 올해는 '+(now.god==='정재'||now.god==='편재'?'돈 냄새가 한 번 더 들어와서 돈 이야기가 판을 바꾸는 중임. 올해 기준을 정하면 내년이 편해짐.':now.god==='정관'||now.god==='편관'?'체면·참을성이 들어와 고정 지출을 정리하기 좋은 해임. 지금 한 번 훑으셈.':now.god==='식신'||now.god==='상관'?'말빨·끼가 들어와 돈이 표현으로 나가는 해임. 이럴 때일수록 자동이체가 답임.':'생각·멘탈이 들어와 새벽 결제가 늘기 쉬운 해임. 잠드는 시간을 앞당기는 게 곧 절약임.')
    ]
  });

  blocks.push({
    h:'안 맞는 투자 유형',
    kicker:'💣 팩폭',
    warn:{t:'이건 하면 안 됨 — 사주가 안 받쳐줌', ps:[
      badInvest,
      '빌려서 하는 모든 것 — 레버리지, 신용, 지인 돈. 네 사주는 손실 앞에서 자존심이 먼저 나와서 손절이 늦음. 빌린 돈은 그 늦음이 이자가 됨.',
      '설명을 세 문장으로 못 하는 상품 — 세 문장이 안 나오면 네가 이해한 게 아님. 이해 못 한 것에 넣은 돈은 공부가 아니라 수업료인데, 그 수업이 안 끝남.'
    ]},
    ps:[
      '이걸 적는 이유는 겁주려는 게 아니라, 네가 안 해도 되는 실패를 미리 빼두려는 거임. 재테크는 맞는 걸 찾는 일보다 안 맞는 걸 안 하는 일이 먼저임. 안 맞는 걸 안 하면 평균은 자동으로 올라감.'
    ]
  });

  var rx;
  if(culprit==='범인: 너'){
    rx=['네 말빨·끼 '+g['식상']+'개는 기분이 재료임. 그래서 "참는 법"이 안 통함. 대신 기분이 올라오는 시간을 알아두면 됨. 대개 밤 10시 이후, 일이 끝난 직후, 그리고 뭔가 잘 풀린 날. 이 세 시간엔 결제 앱을 열지 않는 것만으로 지출이 바뀜.',
        '그리고 말빨·끼는 만들면 만족함. 사고 싶은 게 생기면 그걸 만드는 쪽으로 한 번 돌려보셈. 만드는 데 드는 돈이 사는 돈보다 훨씬 적고, 만들고 나면 사고 싶은 마음도 같이 줄어듦.',
        '마지막으로 기분 좋은 날의 지출을 따로 적어보셈. 이 사주는 나쁜 날보다 좋은 날에 더 많이 씀. 그게 반복되면 월급이 기분을 따라가게 됨.'];
  } else if(culprit==='범인: 네 지인들'){
    rx=['고집·자존심 '+g['비겁']+'개는 사람이 재료임. 그래서 사람을 줄이라는 말은 안 통함. 대신 역할을 나누셈. 부르는 사람과 내는 사람을 분리하면 지갑이 지켜짐. 이 사주는 먼저 부르는 쪽이라, 부르되 계산은 나눠야 함.',
        '그리고 "다음에 내가"를 세 번 들었으면 그다음엔 그 자리에서 정산하셈. 미루면 그 사람 기억엔 "안 냈다"가 아니라 "괜찮다더라"로 남음. 네 사주는 관계를 아끼느라 그 말을 하고, 상대는 그 말을 허락으로 받아들임.',
        '모임 자체를 줄이지 마셈. 대신 모임에 쓰는 돈을 달마다 봉투로 정해두셈. 봉투가 비면 그달은 끝. 이 방식이 이 사주에 제일 덜 아픔.'];
  } else if(culprit==='범인: 네 불안'){
    rx=['생각·멘탈 '+g['인성']+'개는 생각이 재료임. 그래서 밤에 결제가 나감. 그래서 제일 효과 있는 건 결제 차단이 아니라 생각의 출구를 만드는 거임. 밤에 뭔가 사고 싶으면 그걸 메모에 적고 다음 날 아침에 다시 봄. 아침의 판단이 밤보다 정확함.',
        '그리고 구독을 한 번 전부 나열해보셈. 안 쓰는데 결제되는 게 반드시 있음. 이 사주는 "혹시 쓸까 봐" 끊지를 못하는데, 그 혹시가 1년이면 몇 십만 원임.',
        '불안할 때 사는 건 물건이 아니라 마음의 진정제임. 그래서 물건이 와도 불안은 안 사라짐. 대신 산 기록을 보면 그날 네가 뭘 불안해했는지 보임. 그게 이 사주의 지출 일기임.'];
  } else {
    rx=['체면·참을성·돈 냄새 '+ (g['관성']+g['재성']) +'개는 체면이 재료임. 그래서 "이 정도는 써야지"가 기준이 됨. 문제는 그 기준이 매번 조금씩 올라간다는 거. 그래서 기준을 고정해야 함. 금액을 정하고, 그 금액을 넘으면 이유를 말로 설명하는 규칙.',
        '그리고 남에게 보이는 소비를 한 달만 기록해보셈. 남이 안 보는 지출은 의외로 작음. 이 사주는 혼자 있을 때 안 쓰고, 누가 볼 때 씀. 그 차이를 알면 줄일 곳이 바로 보임.',
        '체면은 나쁜 게 아님. 다만 체면값을 남이 정하게 두면 안 됨. 네가 정한 숫자 안에서 체면을 지키면, 그게 진짜 품위임.'];
  }
  blocks.push({
    h:'사육사 3주 지갑 봉인 처방',
    kicker:'🔒 3주만 해보셈',
    steps:[
      {when:'1주차', t:'관찰만', d:'금액을 줄이지 말고 그냥 다 씀. 대신 쓰고 나서 두 줄만 적음 — 무엇에, 왜. 왜를 못 쓰겠으면 그게 트리거임. 1주차 목표는 절약이 아니라 지도 그리기임.'},
      {when:'2주차', t:'한 가지만 봉인', d:'1주차에서 제일 많이 나온 카테고리 하나만 막음. 두 개 막으면 반동이 와서 더 씀. 하나만 막으면 3주 뒤에 습관이 됨. 이 사주는 한 번에 하나가 맞음.'},
      {when:'3주차', t:'먼저 떼기', d:'들어오는 날에 고정 금액을 다른 통장으로 옮김. 금액은 작아도 됨. 중요한 건 순서임 — 쓰고 남은 걸 모으는 게 아니라, 떼고 남은 걸 씀.'}
    ],
    ps:[
      '3주인 이유는 습관이 아니라 확인 때문임. 이 사주는 결과를 봐야 다음이 움직임. 3주 뒤에 통장을 보면 "안 해도 되는 지출"이 눈에 보이고, 그게 의지보다 강한 동기가 됨.',
      '그리고 이 3주 동안 사람에게 쓰는 돈은 한도만 정하셈. 한도는 감정 말고 숫자로. 숫자는 배신 안 함. '+(g['비겁']>=2?'고집·자존심이 강한 사주라 사람 앞에서 숫자가 흐려짐. 그래서 미리 정해놓는 게 유일한 방법임.':'사람에게 쓰는 돈은 아깝지 않은 사주라, 한도를 안 정하면 여기서 다 나감.')
    ].concat(rx)
  });

  blocks.push({
    h:'수사 종결',
    kicker:'🧢 마무리',
    ps:[
      '범인 잡아서 미안해할 필요 없음. 이 사주 원래 그렇게 생겼음. 문제는 성격이 아니라 구조니까, 구조만 고치면 됨. 그리고 구조는 세 가지만 바꿔도 바뀜 — **결제 전 하루, 들어오면 먼저 떼기, 사람 앞에서 숫자 말하기**.',
      '네가 진짜 잃는 건 돈이 아니라 돈 때문에 드는 마음임. 카드값 볼 때의 그 느낌. 그 느낌이 한 달에 한 번씩 오면 1년에 열두 번이고, 10년이면 백스무 번임. 그 백스무 번을 아끼는 게 이 메뉴의 값임.',
      '마지막으로 — 털린 돈으로 산 것 중에 아직 쓰는 게 있으면 그건 낭비가 아니었음. 안 쓰는 것만 세면 됨. 세어보면 답이 나옴.'
    ]
  });

  return {
    hook:{tone:'lime', text:punchMoney(ctx)},
    banner:{big:culprit, sub:'사료값 털이범: '+why},
    lead:['수사 결과, 네 지갑 구멍 낸 범인은 **이 우리 안에** 있었음.',
          '체포는 안 함. 대신 다음 달부터 관리함.'],
    blocks:blocks
  };
}

/* ------------------------------------------------------------------
   4. 메뉴 데이터 (추가 시 여기에만 넣으면 됨)
   ------------------------------------------------------------------ */
/* =====================================================================
   2027 신년사주 / 전애인 소각장 / 배우자 몽타주 / 배터리 / 합격
   ===================================================================== */

/* 01. 2027년 어떻게 버팀? --------------------------------------------- */
function buildNewyear(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal, y=year2027(R.dStem);
  var d=deepProfile(ctx);
  var rels=d.rels;
  var hp=hourPillar(R);
  var minEl=ctx.minEl;
  var dnTxt=d.dn.curHan+'('+godKo(d.dn.curGod)+') '+d.dn.cur.from+'~'+d.dn.cur.to+'세 대운';
  var dnWhy=(d.dn.curG==='관성'?'자리와 책임이 주제임. 그 안에서 2027년은 버티는 칸임.'
    :d.dn.curG==='재성'?'돈과 조건이 주제임. 그 안에서 2027년은 계산이 맞아야 움직이는 칸임.'
    :d.dn.curG==='식상'?'말과 결과물이 주제임. 그 안에서 2027년은 밖으로 나가는 칸임.'
    :d.dn.curG==='인성'?'배움과 정리가 주제임. 그 안에서 2027년은 안으로 모으는 칸임.'
    :'사람이 주제임. 그 안에서 2027년은 누구를 남길지 정하는 칸임.');

  var NY={
    honey:['이번 생에 제일 값싼 도파민이 이 달에 옴. 밖에 나가 있으면 뭐라도 됨',
           '사람이 붙는 달. 소개·모임·지원서, 이 달엔 다 붙여보셈',
           '돈이 도는 달. 들어오는 것보다 나가는 걸 조심하면 남는 달',
           '말이 잘 풀리는 달. 미뤄둔 연락·약속 여기서 털어내셈',
           '결정이 이상하게 잘 되는 달. 원래 넌 결정을 미루는 쪽인데 이 달만 다름'],
    hell:['몸이 먼저 아픈 달. 컨디션 관리 안 하면 이 달이 통째로 사라짐',
          '돈 아니면 사람, 둘 중 하나가 새는 달. 계약·보증·대출은 이 달 피하셈',
          '말 한마디로 관계가 접히는 달. 참는 게 미덕이 아니라 생존임',
          '일이 두 배로 들어오는데 결과는 반쪽인 달. 새 일은 받지 마셈',
          '멘탈이 얇아지는 달. 여기서 결론 내면 3년치 후회가 따라옴'],
    plain:['무난한 달. 크게 벌지도 잃지도 않음',
           '숨 고르는 달. 이 달에 채워두면 다음 달이 편해짐',
           '애매한 달. 결정은 다음 달로 넘기는 게 나음',
           '그냥 흘러가는 달. 기록만 해두면 나중에 도움 됨']
  };
  var cnt={honey:0,hell:0,plain:0};
  function nxt(k){ var v=pickVary(NY[k],cnt[k]); cnt[k]++; return v; }

  var rows=[]; var honeyM=[], hellM=[];
  y.months.forEach(function(m){
    var rel=brRel(m.branch, R.dBranch);
    var bad=['충','형','삼형','해','파','자형'].indexOf(rel)>=0;
    var good=(rel==='육합')||(['정재','편재','식신','상관'].indexOf(m.god)>=0);
    var verdict, key;
    if(bad){ verdict='불지옥'; key='hell'; hellM.push(m.label); }
    else if(good){ verdict='꿀빨기'; key='honey'; honeyM.push(m.label); }
    else { verdict='무난'; key='plain'; }
    rows.push([m.label, STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], godKo(m.god), verdict, nxt(key)]);
  });

  var hellN=hellM.length, honeyN=honeyM.length;
  var score=100 - hellN*5 - (R.strength==='약'?8:0) - (ctx.pct[minEl]<=10?8:0) + honeyN*2;
  if(score>94) score=94; if(score<32) score=32;

  var h1=0,h2=0;
  rows.forEach(function(r,i){ if(r[3]==='불지옥'){ if(i<6) h1++; else h2++; } });
  var halfTxt=function(n){ return n===0?'꿀단지':(n<=1?'무난':(n===2?'험함':'불지옥')); };

  var blocks=[];

  blocks.push({
    h:'2027 인생 난이도',
    kicker:'📅 총점',
    quote:'난이도가 높다는 건 나쁜 해가 아니라, 아무 때나 움직이면 안 되는 해라는 뜻임.',
    cards:[
      {lb:'난이도', v:score+'점', s:'높을수록 험함'},
      {lb:'상반기', v:halfTxt(h1), s:'1~6월'},
      {lb:'하반기', v:halfTxt(h2), s:'7~12월'},
      {lb:'꿀 구간', v:(honeyM.slice(0,2).join('·')||'없음'), s:'이때 밀어야 함'},
      {lb:'지뢰 구간', v:(hellM.slice(0,2).join('·')||'없음'), s:'이때 숨 죽이고'},
      {lb:'2027년 운', v:godKo(y.god), s:'한 해 기운'}
    ],
    ps:[
      '점수는 이렇게 뽑았음. 2027년 열두 달 중 네 자리랑 정면으로 부딪히는 달이 몇 개냐, 네 기운이 센 쪽이냐 약한 쪽이냐, 그리고 가장 비어 있는 기운이 뭐냐. 이 셋이 겹치는 달은 무조건 험함.',
      '네 타고난 네 글자는 '+wonkukTxt(R)+'. 기운은 '+godSummary(g)+'. 이 조합은 한 해를 오래 버티는 쪽이 아니라, 짧게 몰아서 치고 빠지는 쪽에 맞춰져 있음. 그래서 2027년도 \"골고루 열심히\" 하면 반드시 중간에 꺼짐.',
      '2027년은 '+pzKo(y.idx)+' '+BR_EMO[y.branch]+' — '+godKo(y.god)+' 기운으로 들어옴. '+
        (y.god==='정관'||y.god==='편관'?'체면·참을성의 해라 규칙·책임이 몸에 걸림. 이 해는 재미보다 자리가 중요해지고, 자리를 지키느라 기력이 먼저 나감.'
        :y.god==='비견'||y.god==='겁재'?'고집·자존심의 해라 사람이 몰림. 사람이 늘면 돈도 말도 같이 늘어서 시끄러운 해가 됨. 정리가 곧 성과임.'
        :y.god==='정인'||y.god==='편인'?'생각·멘탈의 해라 공부·자격·정리 쪽으로 판이 열림. 대신 생각이 길어져서 실행이 늦고, 늦은 만큼 조급함이 옴.'
        :y.god==='식신'||y.god==='상관'?'말빨·끼의 해라 말이 밖으로 나가는 해임. 잘 나가면 사람이 모이고, 삐끗하면 말이 기록으로 남음.'
        :'돈 냄새의 해라 현실 문제가 제일 크게 다가옴. 이 해는 감정보다 장부가 먼저임. 장부가 맞으면 마음도 따라옴.'),
      '기운은 '+elLine(ctx)+'. '+
        (ctx.pct[minEl]<=10?'특히 '+EL_KO[minEl]+josaI(EL_KO[minEl])+' '+ctx.pct[minEl]+'%라는 게 이 해의 급소임. 다섯 기운은 각각 시작하기·표현하기·버티기·선 긋기·감정 다루기를 맞는데, 그중 네 빈 자리가 여기임. 그 자리가 2027년에 계속 문제로 올라와서, 그 자리만 따로 챙겨도 난이도가 두 단계 내려감.'
        :'제일 센 '+EL_KO[ctx.maxEl]+josaI(EL_KO[ctx.maxEl])+' 판을 잡고 있음. 그 기운이 과하면 그 기운대로 밀어붙이다가, 반대쪽 기운이 필요한 달에 한 번 크게 미끄러짐. 그 달이 보통 지뢰 구간임.'),
      (rels.length?'타고난 자리끼리 부딪히는 데도 봤음. '+rels.map(function(r){ return r.what+' '+r.rel; }).join(', ')+'. 이건 성격이 아니라 판에 새겨진 구조라, 2027년에도 같은 자리에서 같은 방식으로 터짐. 사람이 아니라 판이 반복시키는 거임.'
        :'타고난 자리끼리 크게 부딪히는 데는 없음. 그래서 2027년은 극적으로 터지진 않는데, 대신 애매하게 오래 아픔. 확 쓸어내지 못해서 12월까지 끌고 감.')
    ]
  });

  var needMonths=y.months.filter(function(m){ return S.elOfStem(m.stem)===d.needEl || S.elOfBranch(m.branch)===d.needEl; }).map(function(m){ return m.label; });
  var sinsTxt=d.sins.length?d.sins.map(function(s){ return s.n; }).join(' · '):'딱히 없는 편';
  var L=dLayer(ctx);
  var yStem=y.stem, yBr=y.branch;
  var yEl=S.elOfBranch(yBr), yStemEl=S.elOfStem(yStem);
  var gStem=S.tenGod(R.dStem,yStem), sRelY=D.stemRel(R.dStem,yStem);
  var bRelD=D.rel2(R.dBranch,yBr), bRelM=D.rel2(R.mIdx%12,yBr), bRelY=D.rel2(R.yIdx%12,yBr);
  var supY=(yEl===L.yong.el||yStemEl===L.yong.el);
  var supGi=(yEl===L.yong.gi||yStemEl===L.yong.gi);
  var yongMonths=y.months.filter(function(m){ return S.elOfStem(m.stem)===L.yong.el||S.elOfBranch(m.branch)===L.yong.el; }).map(function(m){ return m.label; });
  blocks.push({
    h:'2027년 정미년이 네 여덟 글자에 하는 짓',
    kicker:'🔎 간지 한 글자씩',
    table:{head:['보는 자리','2027년','내 사주','작용'],
      rows:[
        ['천간', STEM_WORD[yStem]+' '+STEM_EMO[yStem], '내 일간 '+STEM_WORD[R.dStem], godKo(gStem)+(sRelY?' · '+sRelY:'')],
        ['지지', BR_WORD[yBr]+' '+BR_EMO[yBr], '내 일지 '+BR_WORD[R.dBranch], D.relKo(bRelD)],
        ['내 용신', EL_KO[L.yong.el], L.yong.pct+'% 있음', supY?'힘 실리는 해':'비는 대로 감'],
        ['내 기신', EL_KO[L.yong.gi], L.yong.giPct+'% 있음', supGi?'부담 오는 해':'안 걸리는 해'],
        ['일주', D.iljuKo(R.dIdx)+' '+BR_EMO[R.dBranch], L.ilju.t, '']
      ]},
    ps:[
      '2027년은 '+pzKo(y.idx)+' '+BR_EMO[yBr]+'년, 천간이 '+STEM_WORD[yStem]+'이고 지지가 '+BR_WORD[yBr]+'임. 네 일간 기준으로 천간은 '+godKo(gStem)+' 기운이라 '+D.SEUN_DEEP[gStem]+(sRelY?(' 그리고 두 글자가 '+sRelY+'이라 '+(sRelY==='천간합'?'서로 묶여서 그 해에 사람과 일이 붙음. 끊으려던 게 안 끊기기도 함.':'정면으로 부딪혀서 말과 결정이 갈라짐. 이 해엔 말을 문서로 남기셈.')):''),
      '지지는 '+D.relKo(bRelD)+'. '+(bRelD==='충'?'내 자리와 부딪히니 그 해에 이사·이직·관계 변화가 겹치기 쉬움. 결정은 3개월 단위로 나눠 확인하셈.':bRelD==='육합'||bRelD==='삼합'||bRelD==='방합'?'내 자리와 붙으니 사람을 통해 일이 풀림. 소개·연결이 힘이 되는 해임.':bRelD==='원진'?'이유 없이 짜증나는 자리라, 관계에서 작은 일이 크게 느껴짐. 말 줄이는 게 답임.':'내 자리와 크게 안 부딪히는 해라 정한 방향으로 쌓기 좋음.')+
        ' 월지와는 '+D.relKo(bRelM)+', 해 자리와는 '+D.relKo(bRelY)+'임. 같은 해라도 어느 자리에 걸리는지로 체감이 달라짐.',
      '용신·기신으로 보면 이럼. 네가 채워야 하는 기운은 '+EL_KO[L.yong.el]+'인데 2027년엔 '+(supY?'그게 들어옴. 그래서 이 해는 그 방향으로 움직일 때 판이 열림.':'그게 안 들어옴. 그래서 이 해는 새로 벌이는 해가 아니라 지키는 해임.')+' 용신이 들어오는 달은 '+(yongMonths.length?yongMonths.join('·'):'딱히 없음')+'이라, 문이 열린 달만 집중해서 쓰셈. 기신인 '+EL_KO[L.yong.gi]+josaEun(EL_KO[L.yong.gi])+' '+(supGi?'이 해에 같이 들어와서 그 달엔 판단이 급해짐.':'크게 안 걸림.')+' '+D.GI[L.yong.gi],
      '마지막으로 일주. '+L.tag+' '+L.ilju.t+' — 이 기질의 약점은 이거임. '+L.ilju.w+'. 2027년엔 이 약점이 '+(supGi?'기신 달에 제일 크게 나옴. 그 달만 조심해도 한 해가 반으로 줄어듦.':'늘 그런 건데, 유난히 바쁜 달에 크게 나옴. 바쁜 달엔 결정을 미루셈.')
    ]
  });

  blocks.push({
    h:'2027년을 네 사주로 다시 뜯으면',
    kicker:'🔬 한 겹 더',
    table:{head:['보는 눈','이 사주','2027년엔 이렇게'],
      rows:[
        ['계절·조후', d.bowl.season+' 출생 · '+d.climate.key, (d.climate.need!==null?EL_KO[d.climate.need]+'이 있는 달에 판이 열림':'사계절 다 버팀')],
        ['월지 그릇', godKo(d.bowl.god)+' · '+d.bowl.txt, (d.bowl.g==='관성'?'자리를 지키는 게 성과가 되는 해':d.bowl.g==='인성'?'배우고 정리하는 게 성과가 되는 해':d.bowl.g==='식상'?'말과 결과물이 성과가 되는 해':d.bowl.g==='재성'?'돈과 조건이 먼저 보이는 해':'사람을 고르는 게 성과가 되는 해')],
        ['신살', sinsTxt, (d.sins.some(function(s){return s.n==='역마';})?'이사·이동·출장이 겹침':d.sins.some(function(s){return s.n==='화개';})?'혼자 파는 시간이 길어짐':d.sins.some(function(s){return s.n==='도화';})?'사람이 붙어서 정리가 필요함':'사건보다 사람으로 풀리는 해')],
        ['지금 10년', dnTxt, dnWhy]
      ]},
    ps:[
      d.climate.txt+' 그래서 2027년은 '+EL_KO[d.needEl]+josaI(EL_KO[d.needEl])+' 들어오는 달에 판이 열리고, '+EL_KO[ctx.maxEl]+'이 과하게 들어오는 달에 미끄러짐. '+NEED_ACT[d.needEl]+'이 이 해의 숙제임.',
      '월지 그릇이 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'인데, 이 그릇은 2027년에 '+
        (d.bowl.g==='관성'?'"버티면 이긴다"로 작동함. 그래서 안 해도 되는 책임을 받으면 그게 이 해의 지뢰가 됨.'
        :d.bowl.g==='인성'?'"정리하면 이긴다"로 작동함. 그래서 결정을 미루는 게 아니라 순서를 정하는 데 쓰셈.'
        :d.bowl.g==='식상'?'"말하면 이긴다"로 작동함. 그래서 말로 되는 일과 기록으로 남는 일을 구분해야 함.'
        :d.bowl.g==='재성'?'"계산하면 이긴다"로 작동함. 그래서 돈이 걸린 결정에서 다른 사람을 이기면 관계를 잃음.'
        :'"사람이 이긴다"로 작동함. 그래서 이 해에 누구를 남길지가 다음 3년을 정함.'),
      '신살은 이렇게 읽음 — '+sinsTxt+'. 신살은 사건이 아니라 소재임. 역마가 있으면 이동이 소재가 되고, 화개가 있으면 혼자가 소재가 되고, 도화가 있으면 사람이 소재가 됨. 소재를 알면 그 달에 무슨 말이 나올지 미리 압 수 있음.',
      '마지막으로 대운. '+dnTxt+'이라 2027년은 이 10년의 한 칸일 뿐임. 그래서 이 해에 다 해결하려는 게 제일 위험함. 한 칸만 넘기셈.',
      hp?('시주 '+hp.txt+'까지 넣었으니 이 해 계산은 네 칸 전부 반영된 거임. 시주가 붙으면 말년·속마음 쪽 무게가 달라지는데, 네 경우 '+(hp.g==='관성'?'책임이 먼저 오는 쪽':hp.g==='인성'?'생각이 먼저 오는 쪽':hp.g==='식상'?'말이 먼저 나가는 쪽':hp.g==='재성'?'현실이 먼저 오는 쪽':'사람이 먼저 오는 쪽')+'이라, 2027년 결정도 그쪽으로 기울어 있음. 그 기울기를 알면 같은 결정도 덜 후회함.')
        :'시간을 넣으면 이 표가 더 날카로워짐. 시주는 말년·속마음 자리라서, 넣는 순간 하반기 판정과 기운 비율이 바뀔 수 있음. 부모님이 기억하시면 꼭 한 번 더 뽑아보셈.'
    ]
  });

  var honeySteps=[];
  honeyM.slice(0,3).forEach(function(lb,i){
    honeySteps.push({
      when:lb,
      t:(i===0?'여기서 제일 큰 걸 던지셈':(i===1?'두 번째 카드 꺼내셈':'마무리 정산하는 달')),
      d:(i===0?'지원서·계약·고백·이사처럼 되돌리기 어려운 걸 이 달에 몰아넣으셈. 판이 열려 있는 달엔 같은 실력도 다르게 붙음. 반대로 이 달을 그냥 보내면 내년에도 같은 자리에서 같은 고민 함.'
        :i===1?'첫 달에 못 한 걸 이 달에 붙이셈. 이 달은 사람이 붙는 달이라 소개·연결이 잘 됨. 혼자 하지 말고 한 명만 끌고 들어가도 결과가 달라짐.'
        :'번 돈·쓴 돈·한 일을 숫자로 정리하는 달. 네 사주는 기록을 안 하면 같은 실수를 반복하는 쪽이라, 이 달에 장부 하나만 만들어두면 2028년이 편해짐.')
    });
  });
  if(!honeySteps.length){
    honeySteps.push({when:'3월·9월 전후', t:'판이 바뀌는 달', d:'이 해는 꿀 구간이 뚜렷하지 않음. 그래서 계절이 바뀌는 달에만 움직이셈. 그 달에 한 번 크게 걸고, 나머지 달은 지키는 데 쓰는 게 맞음.'});
  }

  blocks.push({
    h:'꿀빨기 구간 — 여기서 다 쏟아야 함',
    kicker:'🍯 판 열린 달',
    steps:honeySteps,
    ps:[
      '문제는 꿀 구간이 짧다는 거임. 네 사주는 판이 열려 있을 때 몰아치는 힘은 좋은데, 열려 있는 걸 눈치채는 게 늦음. 그래서 좋은 달을 절반쯤 흘려보내고 나서 \"아 아까웠다\" 함.',
      '룰은 하나임. 꿀 구간엔 새로 시작하고, 나머지 달엔 시작한 걸 지키기만 하셈. 이 사주는 동시에 두 개를 못 굴림. 하나씩 가면 오히려 빠름.'
    ]
  });

  blocks.push({
    h:'불지옥 구간 — 여기서 인생 깨짐',
    kicker:'🔥 조심할 달',
    warn:{t:'이 달엔 결정·계약·고백 전부 미루셈', ps:[
      (hellM.length?hellM.join('·')+' — 부딪히는 달이라 네 말이 상대에게 다르게 도착함. 같은 말도 이 달엔 사건이 됨.':'딱 집어 말하기 어려운 해라, 몸이 먼저 이상해지는 달을 지뢰로 보셈.'),
      '이 달에 사표·이별·이사·투자 결정을 하면 3년치 후회가 따라옴. 이유는 간단함 — 판이 흔들리는 달엔 네 판단도 같이 흔들림',
      '이 달에 해도 되는 것: 정리, 청소, 병원, 미뤄둔 서류. 결정이 아닌 일은 다 괜찮음'
    ]},
    ps:[
      '불지옥 달은 나쁜 일이 오는 달이 아니라, 네가 제일 못하는 방식으로 일이 오는 달임. 지뢰 달에 네가 깨지는 방식은 이럼 — '+
        (g['관성']>=3?'체면·참을성이 세서 남이 정한 일을 거절하지 못함. 그래서 지뢰 달엔 남의 일이 네 몫으로 넘어옴.'
        :g['비겁']>=3?'고집·자존심이 세서 \"내가 하면 된다\"로 다 떠안음. 지뢰 달엔 그 자존심이 부채가 됨.'
        :g['식상']>=3?'말빨·끼가 세서 말이 먼저 나감. 지뢰 달엔 그 말이 그대로 사건이 됨.'
        :g['인성']>=3?'생각·멘탈이 세서 혼자 오래 고민함. 지뢰 달엔 고민이 결론을 대신 내려서 손해 봄.'
        :'돈 냄새가 세서 현실 계산이 빠름. 지뢰 달엔 그 계산이 조급해져서 급하게 손절함.'),
      '그래서 이 달의 목표는 좋은 일 만들기가 아니라, 나쁜 일을 안 만드는 거임. 이 해는 지키면 이기는 해임.'
    ]
  });

  blocks.push({
    h:'2027 월별 달력',
    kicker:'🗓️ 열두 달 판정',
    table:{head:['월','그 달','기운','판정','한 줄'], rows:rows},
    ps:[
      '이 표는 2027년 열두 달의 그 달 기운을 네 중심 기둥 기준으로 바꾸고, 그 달 자리가 네 자리와 붙는지 부딪히는지까지 본 거임. 같은 \"꿀빨기\"라도 부딪히는 달은 꿀이 아니라 사탕발림임.',
      '읽는 법은 간단함. 꿀빨기 달에 큰 걸 던지고, 무난한 달에 그걸 유지하고, 불지옥 달엔 아무것도 안 하면 됨. 이 순서만 지켜도 2027년 점수가 두 배로 올라감.',
      hp?('그리고 이번엔 시주까지 넣고 봤음. 시주가 '+hp.txt+' 자리라 '+(hp.g==='관성'?'말년과 책임 쪽에 무게가 붙음. 그래서 2027년 하반기에 "자리를 지켜야 한다"는 압박이 특히 세짐. 거절할 것 하나를 지금 정해두셈.'
        :hp.g==='인성'?'생각과 정리 쪽에 무게가 붙음. 그래서 2027년 하반기에 혼자 결론 내리기 쉬움. 결론은 말로 한 번 꺼낸 뒤에 내리셈.'
        :hp.g==='식상'?'표현 쪽에 무게가 붙음. 그래서 2027년에 말이 밖으로 나가는 일이 많아짐. 그 말이 기록으로 남는 자리만 조심하셈.'
        :hp.g==='재성'?'현실과 돈 쪽에 무게가 붙음. 그래서 2027년 하반기에 돈 이야기가 판을 바꿈. 숫자를 먼저 정해두면 편해짐.'
        :'사람 쪽에 무게가 붙음. 그래서 2027년에 사람 때문에 달력이 바뀌는 일이 생김. 정리할 사람 하나를 지금 정해두셈.')
        +' 네 시주 '+STEM_READ[hp.hs]+BR_READ[hp.hb]+'가 들어가면서 네 칸 전체 기운 비율도 다시 계산됐으니, 위 표는 시주 포함 기준임.')
        :('그리고 하나 — 네가 태어난 시간을 몰라서 시주 한 칸이 비어 있음. 그래도 큰 방향은 안 바뀜. 다만 하반기 흐름은 시주에 따라 조금 달라질 수 있으니, 부모님이 기억하시면 꼭 넣고 다시 뽑아보셈.')
    ]
  });

  blocks.push({
    h:'2027 버티는 룰 다섯 개',
    kicker:'🛡️ 생존 룰',
    list:[
      '큰 결정은 꿀 구간에만 — 이 사주는 결정의 질이 아니라 결정의 시점에서 갈림',
      '기력 관리가 곧 성적 — '+EL_KO[ctx.maxEl]+josaI(EL_KO[ctx.maxEl])+' 센 대신 '+EL_KO[minEl]+josaI(EL_KO[minEl])+' 약해서, 몸이 먼저 꺼지면 그 해가 통째로 사라짐',
      '사람은 줄이고, 약속은 문서로 — 말로 한 약속이 이 해에 제일 비싸게 돌아옴',
      '번 돈의 30%는 손대지 마셈 — 이 해는 들어오는 것보다 새는 게 문제임',
      '12월에 1월의 나에게 편지 쓰기 — 이 사주는 기록이 없으면 같은 자리에서 또 넘어짐'
    ],
    ps:[
      '룰은 많을 필요 없음. 다섯 개 중 셋만 지켜도 2027년은 무난하게 지나감. 문제는 이 사주가 룰을 세우는 건 잘하는데, 3월쯤 잊는다는 거임.',
      '그래서 룰을 어디에 붙여두셈. 폰 배경, 지갑, 화장대 거울. 이 사주는 눈에 안 보이면 없는 것과 같음.'
    ]
  });

  blocks.push({
    h:'연말에 남는 것',
    kicker:'🎬 2027 총평',
    ps:[
      '2027년이 끝날 때 네 손에 남는 건 크게 두 가지임. 하나는 '+godKo(y.god)+' 기운이 데려온 자리 — 이건 네가 움직여야 남음. 다른 하나는 네가 정리한 것 — 이건 안 움직여도 남음.',
      '이 해는 \"얻는 해\"가 아니라 \"고르는 해\"임. 고르는 해에 다 잡으려 하면 다 놓침. 그리고 고르는 기준은 재능이 아니라 기력임. 기력이 남는 쪽을 고르셈.',
      '마지막으로. 이 글은 재미로 보는 거지만, 한 가지만 진짜로 챙기셈 — 꿀 구간 목록을 캘린더에 넣어두는 것. 그거 하나로 2027년 난이도는 확실히 내려감.'
    ]
  });

  return {
    hook:{tone:'sky', text:punchNewyear(ctx)},
    lead:['**2027년 네 인생 난이도**, 미리 뽑아봄.',
          '꿀빨기 구간이랑 불지옥 구간이 둘 다 있음. 문제는 순서임 ㅋㅋ'],
    blocks:blocks
  };
}

/* 06. 전애인 소각장 --------------------------------------------------- */
function buildExlove(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);
  var minEl=ctx.minEl;

  var backfire=Math.max(12,Math.min(92, 36 + g['인성']*7 + (R.strength==='약'?8:0) - g['식상']*2 + (d.dRel==='충'?5:0)));
  var myCall = Math.max(10,Math.min(88, 44 + g['인성']*5 + (g['비겁']>=2?6:0) - g['관성']*4));
  var redo   = Math.max(6, Math.min(58, 22 + g['인성']*4 + (g['비겁']>=3?8:0) - g['재성']*3));
  var ember  = Math.max(5, Math.min(95, 28 + g['인성']*8 + (ctx.pct[minEl]<=10?10:0) + (d.sins.some(function(s){return s.n==='화개';})?6:0)));

  var EX={
    come:['연락 옴. 단, 용건 있는 척함. 그게 이 사람 방식임',
          '소식 들림. 직접이 아니라 지인 통해서. 그게 제일 지저분함',
          '이 달엔 조용함. 대신 네가 검색창에 이름 쳐봄',
          '기념일 근처에서 흔적 남김. 좋아서가 아니라 심심해서임'],
    me:['네가 먼저 봄. 새벽에. 이 달엔 폰을 침대 밖에 두셈',
        '네가 안 봄. 대신 꿈에서 봄. 이게 더 오래 감',
        '네가 참음. 참은 게 아니라 미룬 거임. 다음 달에 옴',
        '네가 정리함. 이 달은 진짜로 손 놓아도 되는 달'],
    die:['아무 일도 안 일어남. 연락도 소식도 없음. 이게 제일 좋은 결과임',
         '지인 통해서 소식 한 번. 듣고 나면 3일 아픔',
         '연락 한 번. 답장 안 하면 끝, 하면 3개월 더 감',
         '네가 먼저 연락할 뻔한 달. 하루만 버티면 사라짐']
  };
  var c1=0,c2=0,c3=0;
  function nx(k){ if(k==='come'){var v=pickVary(EX.come,c1);c1++;return v;} if(k==='me'){var w=pickVary(EX.me,c2);c2++;return w;} var z=pickVary(EX.die,c3);c3++;return z; }

  var rows=mos.map(function(m){
    var rel=brRel(m.branch,R.dBranch);
    var k = (rel==='충')?'come':((m.god==='정인'||m.god==='편인')?'me':'die');
    var verdict = (k==='come')?'연락 올 달':(k==='me')?'네가 무너질 달':'조용한 달';
    return [m.label, STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], verdict, nx(k)];
  });

  var blocks=[];

  blocks.push({
    h:'지금 네 미련 잔량',
    kicker:'🔥 소각 전 상태',
    quote:'미련은 마음이 아니라 습관임. 그래서 시간이 지나도 안 타고, 행동을 바꿔야 탐.',
    cards:[
      {lb:'후폭풍 확률', v:backfire+'%', s:'걔가 다시 흔들 확률'},
      {lb:'내가 먼저', v:myCall+'%', s:'네가 연락할 확률'},
      {lb:'재회 성공', v:redo+'%', s:'다시 만나면 유지될 확률'},
      {lb:'미련 잔량', v:ember+'%', s:'아직 타고 있는 양'},
      {lb:'최악의 달', v:(rows.filter(function(r){return r[2]==='네가 무너질 달';})[0]||['3월'])[0], s:'폰 내려놓을 달'},
      {lb:'기운', v:strengthTxt(R), s:'기운 세기'}
    ],
    ps:[
      '숫자는 이렇게 뽑았음 — 네 사주에서 \"혼자 복기하는 힘\"(생각·멘탈)이 몇 개인지, \"현실 챙기는 힘\"(돈 냄새)이 몇 개인지, 그리고 기운이 약한 쪽인지. 복기하는 힘이 세고 현실이 얇으면 미련이 오래 탐.',
      '네 타고난 네 글자는 '+wonkukTxt(R)+'. 기운은 '+godSummary(g)+'. '+
        (g['인성']>=3?'생각·멘탈 '+g['인성']+'개는 이 사주에서 제일 무서운 조합임. 지난 대화를 문장 단위로 다시 읽고, 안 한 말을 지어내서 붙임. 그래서 헤어진 뒤가 더 바쁨.'
        :g['비겁']>=3?'고집·자존심이 세서 \"내가 먼저 연락은 못 함\"이 원칙이 됨. 대신 그 원칙 지키느라 밤에 혼자 다 뒤짐.'
        :g['관성']>=3?'체면·참을성이 세서 겉으로는 완벽하게 정리된 척함. 근데 속은 정리 안 됐고, 그 겉과 속의 차이가 제일 오래 감.'
        :g['식상']>=3?'말빨·끼가 세서 헤어짐도 말로 정리함. 문제는 그 말이 상대에게 계속 각인돼서, 상대가 가끔 그 말에 기대어 돌아옴.'
        :'돈 냄새가 세서 손해 본 시간·돈을 계산함. 그 계산이 미련보다 오래 감. 이 사주는 감정보다 손익이 먼저 남음.'),
      '그리고 하나 더. 미련 잔량이 '+ember+'%인데, 이 숫자는 네가 아직 사랑한다는 뜻이 아님. 아직 결론이 안 났다는 뜻임. 결론이 안 난 일은 계속 머리에 남음.',
      '한 겹 더 보면, 월지가 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'이고 '+d.climate.txt+' 그래서 걔를 잊는 방식도 이 그릇을 따라감. '+
        (d.bowl.g==='인성'?'이해하려는 쪽으로 굳어 있음. 이해가 끝나면 잊히는 게 아니라, 이해하는 동안 계속 살아남.'
          :d.bowl.g==='관성'?'정리하는 쪽으로 굳어 있음. 정리한 문장이 서면 잊혀지는데, 그 문장을 못 쓰고 있음.'
          :d.bowl.g==='식상'?'말로 푸는 쪽으로 굳어 있음. 누군가한테 다 말한 뒤에야 가벼워짐. 혼자 삼키면 오래 감.'
          :d.bowl.g==='재성'?'손익을 재는 쪽으로 굳어 있음. 아까운 게 뭔지를 명확히 하면 미련이 줄어듬.'
          :'사람으로 채우는 쪽으로 굳어 있음. 그래서 걔 자리에 누가 들어오면 빨리 잊히는데, 그게 또 다른 미련을 만듬.'),
      '지금 10년은 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세 대운임. '+(d.dn.curG==='인성'?'생각이 깊어지는 구간이라 미련이 지식처럼 쌓임. 그래서 이 구간엔 이해보다 행동이 먼저임.'
        :d.dn.curG==='관성'?'체면이 앞서는 구간이라 "먼저 연락은 못 한다"가 원칙이 됨. 그 원칙이 밤을 길게 만듬.'
        :d.dn.curG==='식상'?'말이 세지는 구간이라 미련도 말로 나감. 한 사람에게 다 쏟아내면 가벼워짐.'
        :d.dn.curG==='재성'?'현실이 먼저 보이는 구간이라, 아까운 시간과 돈을 계산하다 보면 미련이 줄어듬.'
        :'사람이 몰리는 구간이라 새 인연이 미련을 덮어줌. 다만 덮은 것과 뚫린 것은 다름.'),
      '일주·일지까지 보면 이럼. '+L.ilju.s+' 그리고 네 일지가 '+BR_WORD[R.dBranch]+'라 '+L.bri+' 그래서 걔를 잊는 방식도 이 방에서 나옴. '+L.ilju.w+'.',
      '네가 채워야 하는 기운은 '+L.yong.emo+' '+L.yong.ko+'인데 지금 '+L.yong.pct+'%라, '+(L.yong.filled?'이미 있어서 미련이 오래 안 감. 대신 채워진 걸로 판단해서 또 놓침.':'이게 비어 있어서 같은 자리로 돌아감. '+D.YONG[L.yong.el])
    ]
  });

  blocks.push({
    h:'걔가 다시 흔드는 방식',
    kicker:'👀 패턴',
    ps:[
      '전애인이 오는 방식은 딱 세 가지임. 첫째, 용건 있는 척 — \"네가 갖고 있던 거 있잖아\". 둘째, 취한 척 — 새벽 두 시에 사라지는 메시지. 셋째, 소식통 — 지인 통해서 네 근황을 물음.',
      '이 셋은 전부 연락이 아니라 확인임. 걔는 너를 다시 만나고 싶은 게 아니라, 네가 아직 자기를 기억하는지 확인하러 옴. 그 확인에 답하면 걔는 만족하고 사라짐.',
      '네가 조심할 건 두 번째임. '+(
        g['인성']>=3?'너는 받은 메시지를 100번 읽는 쪽이라, 취한 척 온 한 줄이 제일 오래 남음. 그 한 줄은 답장을 안 해야 완성이 됨.'
        :'너는 답장을 안 하다가도 다음 날 아침에 결국 함. 아침에 하는 답장은 대개 후회로 끝남.'),
      '기억하셈. 진짜로 돌아오려는 사람은 취한 밤이 아니라 맑은 낮에 옴. 새벽에 온 연락은 연락이 아니라 호출임.'
    ]
  });

  blocks.push({
    h:'앞으로 6개월 후폭풍 달력',
    kicker:'📅 연락·검색 타이밍',
    table:{head:['달','그 달','판정','한 줄'], rows:rows},
    ps:[
      '오늘부터 여섯 달만 잘라봤음. 미련은 시간이 지나서 타는 게 아니라, 달이 바뀌며 흔들릴 때 다시 타오름. 그래서 여섯 달만 알고 있으면 나머지는 가벼움.',
      '연락 올 달은 걔 쪽 사정이 흔들리는 달임. 네가 뭘 해도 오고, 안 해도 옴. 그래서 이 달엔 아무것도 안 하는 게 답임.',
      '네가 무너질 달은 네 생각·멘탈이 과열되는 달임. 이 달엔 폰을 침대 밖에 두고, 새벽엔 검색창을 안 여는 것만으로 절반은 막힘.'
    ]
  });

  blocks.push({
    h:'소각 루틴 — 7일',
    kicker:'🧯 지금 바로',
    steps:[
      {when:'1일차', t:'방 하나만 정리', d:'그 사람 물건·사진·메시지는 버리지 말고 한 상자에 넣어서 눈에 안 보이는 곳에 둠. 버리면 미련이 남고, 두면 매일 봄. 상자 하나가 답임.'},
      {when:'2~3일차', t:'대화 기록 안 열기', d:'읽고 싶으면 읽되, 대화를 \"새로\" 하지 마셈. 이 사주는 안 한 말을 지어내는 힘이 세서, 기록을 열면 없는 대화가 다시 시작됨.'},
      {when:'4일차', t:'몸부터', d:'잠·밥·물. 이 사주는 기운이 약해지면 판단이 먼저 망가짐. 미련은 마음이 아니라 몸이 지쳐서 커지는 감정임.'},
      {when:'5~6일차', t:'새 약속 하나', d:'사람 만나기. 그 사람 대신 들어올 사람이 아니라, 그 시간을 대신 채울 약속. 비어 있는 시간이 제일 위험함.'},
      {when:'7일차', t:'한 문장 정리', d:'\"이 관계에서 내가 얻은 것\" 한 줄, \"잃은 것\" 한 줄. 두 줄이 같은 무게면 아직 정리 안 된 거고, 얻은 게 더 크면 끝난 거임.'}
    ],
    ps:[
      '7일은 마법이 아님. 7일 동안 그 사람을 안 꺼내는 습관을 만드는 거임. 습관이 안 바뀌면 1년이 지나도 같은 자리임.',
      '그리고 이 루틴에서 제일 어려운 건 1일차임. 상자에 넣는 순간 \"이걸 왜 넣지\" 하는 생각이 들어서. 그 생각이 들면 그냥 넣으셈. 생각은 나중에 해도 됨.'
    ]
  });

  blocks.push({
    h:'하면 안 되는 짓',
    kicker:'🚫 경고',
    warn:{t:'이거 하나만 해도 3개월 리셋됨', ps:[
      '새벽에 \"잘 지내?\" 보내기 — 답이 오면 더 아프고, 안 오면 3일 아픔',
      '걔 인스타·스레드 정독하기 — 훔쳐보는 순간 미련이 새로 생성됨',
      '지인에게 걔 근황 묻기 — 그 지인이 나중에 양쪽에 다 말함',
      '지금 만나는 사람에게 걔 얘기하기 — 비교하는 순간 새 관계도 같이 죽음'
    ]},
    ps:[
      '이 네 개는 \"의지\"로 막는 게 아님. 환경으로 막아야 함. 새벽엔 폰을 다른 방에, 앱은 로그아웃, 지인에겐 \"걔 얘기 하지 말아줘\" 한마디.',
      '특히 네 사주는 '+(g['인성']>=3?'생각이 길어서 혼자 상상하는 힘이 특히 셈. 그 상상이 걔를 실제보다 좋은 사람으로 만듦.':'결정이 빠른 편이라 \"한 번만 확인하자\"로 끝냄. 그 한 번이 반복되는 게 문제임.'),
      '한 번 더 말함. 걔가 보고 싶은 게 아니라, 그때의 네가 그리운 거임. 그건 걔가 아니라 네가 채워야 함.'
    ]
  });

  blocks.push({
    h:'재회, 해도 되는 경우',
    kicker:'💔 냉정 판정',
    ps:[
      '재회 성공 확률 '+redo+'%는 유지될 확률임. 다시 만나느냐가 아니라, 만나서 버티느냐를 본 숫자임. 이 사주는 재회 자체는 잘하는데 유지에서 자주 깨짐.',
      '재회가 말이 되는 조건은 세 개임. 하나, 헤어진 이유가 사라졌는가(상황 문제였는가). 둘, 그 사람이 먼저 변한 걸 보여줬는가(말이 아니라 행동). 셋, 네가 그 사람 없이도 한 달을 버텨봤는가. 셋 중 둘이 안 되면 재회는 반복 재생임.',
      '그리고 이 사주는 '+(
        g['관성']>=2?'체면·참을성이 있어서 재회하면 \"이번엔 다르게\" 하려고 혼자 노력함. 그 노력이 상대에게는 안 보여서 또 같은 자리에서 깨짐.'
        :'감정이 올라오면 판단이 같이 올라감. 그래서 재회의 순간엔 다 맞아 보임. 문제는 3주 뒤임.'),
      '결론은 이거임. 재회는 감정이 아니라 조건으로 판단하셈. 조건표에 체크가 두 개 이상이면 해보고, 아니면 소각장에 넣으셈. 소각장은 잔인한 게 아니라 위생임.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchExlove(ctx)},
    lead:['**전애인**, 아직 네 머릿속에서 살아 있음.',
          '걔가 올지, 네가 갈지, 둘 다 아닐지 — 지금 판 갈라봄 🔥'],
    blocks:blocks
  };
}

/* 07. 미래 배우자 사육 설명서 ------------------------------------------ */
var SPOUSE=[
  {file:'spouse-rat.jpg', name:'계산 끝난 쥐', job:'회계·자금 관리',
   first:'첫 만남에 계산이 빠름. 더치페이 금액을 1원까지 맞춰서 오히려 웃김',
   meet:'회사 근처 백반집, 지인 소개, 또는 업무 메신저',
   traits:['지출 장부를 앱으로 관리함. 네 소비는 3개월치 보고 판단함','말은 짧은데 기억은 정확함. 3년 전에 한 말도 인용함','싸우면 논리로 옴. 감정은 나중에 혼자 정리함'],
   money:'생활비 통장 따로. 큰돈은 반드시 문서로 남김',
   house:'서랍은 완벽, 책상은 엉망. 그 불균형이 이 사람임',
   week:'주말엔 집에서 장부 정리. 나가자고 하면 경비부터 계산함',
   fight:'싸우면 말이 줄고 표정이 굳음. 화해는 다음 날 논리로 옴',   warn:'가끔 너를 \"지출 항목\"으로 봄. 그럴 때 웃어넘기면 다음 달도 그럼'},
  {file:'spouse-ox.jpg', name:'안전모 쓴 소', job:'현장·생산 관리',
   first:'말수 적고 손이 먼저 나감. 첫 만남에 짐을 다 들어줌',
   meet:'현장·동호회·아파트 관리사무소 쪽 인연',
   traits:['약속을 안 어김. 대신 약속을 안 잡음','화가 나도 말이 아니라 표정으로 오래 감','돈보다 시간을 아낌. 일찍 자고 일찍 일어남'],
   money:'월급은 들어오면 자동이체. 저축이 취미임',
   house:'고장 난 건 다 고침. 대신 고친 자리가 어긋나 있음',
   week:'주말엔 집·차·수리. 놀러 가려면 미리 계획해야 움직임',
   fight:'싸우면 말없이 나가서 일함. 저녁에 아무 일 없던 것처럼 돌아옴',   warn:'네가 \"고쳐줘\"를 습관처럼 하면 조용히 지침. 그 지침이 제일 무서움'},
  {file:'spouse-tiger.jpg', name:'가죽재킷 호랑이', job:'영업·사업',
   first:'들어오면 방 온도가 올라감. 목소리·옷·차가 다 큼',
   meet:'술자리, 모임, 또는 일 때문에 만난 사람의 소개',
   traits:['시작은 화려하고 마무리는 남이 함. 근데 결과는 냄','자존심이 세서 사과를 못 함. 대신 선물로 함','사람 좋아함. 그게 무기이자 사고 원인'],
   money:'크게 벌고 크게 씀. 통장 잔고가 롤러코스터',
   house:'집에 손님 많음. 주말마다 사람 옴',
   week:'주말엔 사람 만남. 집에 있으면 못 견딤',
   fight:'싸우면 목소리부터 커짐. 끝나면 다음 날 선물로 옴',   warn:'네가 이 사람 리듬에 맞추면 3년 뒤 네 친구가 다 사라짐'},
  {file:'spouse-rabbit.jpg', name:'민트 간호복 토끼', job:'간호·교육',
   first:'다정하고 말이 부드러움. 근데 기준은 칼같음',
   meet:'병원, 학교, 아이 관련 자리에서 인연',
   traits:['남 잘 챙기다 자기는 마지막에 먹음','싫은 소리를 못 해서 몸으로 티 냄','정리정돈이 습관. 집이 조용해야 함'],
   money:'쓸 곳엔 쓰고 아낄 곳엔 아낌. 가족 쪽 지출이 큼',
   house:'집이 깨끗하고 냄새에 예민함',
   week:'주말엔 집 정리·장보기. 조용한 게 회복임',
   fight:'싸우면 참다가 몸이 아파서 그때서야 말함',   warn:'이 사람은 참다가 어느 날 몸이 아파서 멈춤. 그때 병원비가 청구서임'},
  {file:'spouse-wolf.jpg', name:'네이비 정장 늑대', job:'대표·기획',
   first:'말이 정확하고 결론부터 말함. 첫 만남에 좀 무서움',
   meet:'일 관련 자리, 프로젝트, 또는 소개팅에서 조건 맞는 쪽',
   traits:['일이 우선. 그게 애정이 없다는 뜻은 아님','계획을 세우고 그 계획대로 안 되면 예민해짐','칭찬을 아낌. 대신 한 번 하면 진짜임'],
   money:'돈을 목적이 아니라 수단으로 봄. 투자에 진심',
   house:'집에서도 노트북. 주말에도 메일 확인',
   week:'주말에도 노트북. 대신 일이 끝나면 몰아서 놀아줌',
   fight:'싸우면 논리로 정리하려 함. 감정은 혼자 삼킴',   warn:'이 사람과 살면 네가 \"기다리는 사람\"이 될 수 있음. 그 역할이 3년 가면 병남'},
  {file:'spouse-snake.jpg', name:'흰 가운 뱀', job:'연구·분석',
   first:'말이 적고 표정이 없음. 근데 기억은 다 함',
   meet:'도서관, 연구실, 온라인 커뮤니티, 또는 오래 아는 사이',
   traits:['혼자 있는 시간이 필요함. 그걸 이해해야 함','분석적. 다툼도 데이터로 함','좋아하는 표현이 티 안 나게 옴'],
   money:'새는 돈을 싫어함. 구독료 하나하나 점검함',
   house:'조용하고 어두운 집. 물건은 적음',
   week:'주말엔 혼자 있는 시간이 필요함. 같이 있어도 각자 함',
   fight:'싸우면 침묵함. 그 침묵을 화로 읽으면 일이 커짐',   warn:'이 사람의 침묵을 \"화\"로 해석하면 판이 커짐. 침묵은 그냥 충전임'},
  {file:'spouse-horse.jpg', name:'린넨셔츠 말', job:'여행·영업',
   first:'웃음이 크고 어디서든 친구가 생김. 첫 만남에 밥값을 먼저 냄',
   meet:'여행지, 공항, 운동 모임, 또는 친구의 친구',
   traits:['가만히 있으면 몸이 근질거림. 주말마다 나감','약속 시간에 늘 조금 늦음. 대신 분위기로 다 덮음','싫은 얘기는 안 하고 넘김'],
   money:'경험에 씀. 통장은 얇은데 사진은 많음',
   house:'집은 숙소. 짐은 늘 반쯤 싸여 있음',
   week:'주말엔 무조건 나감. 집에 있으면 병남',
   fight:'싸우면 말로 웃겨서 넘김. 근데 안 풀린 건 쌓임',   warn:'이 사람과 살면 네가 집 지키는 사람이 됨. 그 역할 분담을 첫해에 정해야 함'},
  {file:'spouse-sheep.jpg', name:'청 앞치마 양', job:'카페·자영업',
   first:'목소리가 낮고 편안함. 말 끊고 들어주는 타입',
   meet:'동네 카페, 단골 가게, 또는 이웃 인연',
   traits:['눈치가 빨라서 분위기 먼저 맞춤','자기 얘기는 잘 안 함. 그래서 오해가 쌓임','손이 느린데 결과물은 깔끔함'],
   money:'현금 흐름에 밝음. 대신 남에게 잘 빌려줌',
   house:'집에 냄새·조명에 신경 씀. 손님 대접이 남다름',
   week:'주말엔 가게·집. 쉬는 날에도 손이 감',
   fight:'싸우면 미안하다고 먼저 말함. 근데 이유는 안 말함',   warn:'이 사람은 거절을 못 해서 빌려주고, 네가 그걸 정리해야 함'},
  {file:'spouse-monkey.jpg', name:'후드티 개발자 원숭이', job:'개발·IT',
   first:'말은 빠른데 인사는 어색함. 첫 만남에 폰을 자주 봄',
   meet:'온라인, 커뮤니티, 또는 친구의 회사 사람',
   traits:['머리는 새벽에 제일 잘 돌아감','설명을 잘 하는데 감정 설명은 못 함','장난으로 애정을 표현함'],
   money:'돈은 관심 없는데 구독은 많음. 장비에 씀',
   house:'책상이 집의 중심. 박스가 안 치워짐',
   week:'주말엔 게임·코딩. 밤낮이 바뀜',
   fight:'싸우면 말로 논리를 세움. 감정은 못 말함',   warn:'이 사람의 \"나중에\"는 진짜 나중임. 기한을 말로 정해야 함'},
  {file:'spouse-rooster.jpg', name:'베이지 정장 닭', job:'공무원·관리',
   first:'깔끔하고 예의 바름. 첫 만남에 시간을 정확히 지킴',
   meet:'시험 준비 모임, 관공서 인연, 또는 부모님 소개',
   traits:['규칙에 강함. 예외를 싫어함','일에 대한 자부심이 큼. 야근을 당연히 여김','칭찬보다 지적이 먼저 나옴'],
   money:'안정 지향. 적금·연금에 진심',
   house:'정리정돈 철저. 물건 위치가 정해져 있음',
   week:'주말엔 계획대로. 갑자기 바뀌면 예민해짐',
   fight:'싸우면 지적부터 함. 그게 애정인데 상처로 옴',   warn:'이 사람과 살면 네 물건 위치가 계속 바뀜. 그게 사랑인지 통제인지 구분해야 함'},
  {file:'spouse-dog.jpg', name:'츄리닝 골든리트리버', job:'체육·현장',
   first:'웃음이 크고 사람을 편하게 만듦. 첫 만남에 다 같이 웃음',
   meet:'운동 모임, 아파트 단지, 또는 친구 모임',
   traits:['기분이 얼굴에 다 씀. 숨길 줄 모름','사람 좋아하고 강아지 좋아함','약속을 잘 지키는데 정리는 못 함'],
   money:'쓸 사람에게 씀. 본인은 검소함',
   house:'집이 시끄럽고 따뜻함. 청소는 조금 미룸',
   week:'주말엔 운동·사람. 집에 있으면 심심해함',
   fight:'싸우면 금방 풀림. 대신 같은 걸 또 반복함',   warn:'이 사람은 착해서 문제가 아니라, 착해서 네가 다 정리하게 됨'},
  {file:'spouse-pig.jpg', name:'셰프복 돼지', job:'요식업·조리',
   first:'첫 만남에 먹을 걸 시켜줌. 그게 이 사람 애정 표현',
   meet:'맛집, 단골 식당, 또는 지인 모임',
   traits:['먹는 것에 진심. 기분이 입에 다 나옴','손이 크고 인심이 좋음','살찌는 걸 신경 안 씀. 같이 살찌면 좋아함'],
   money:'재료비에 아낌없이 씀. 대신 저축은 남이 함',
   house:'냉장고가 집의 절반. 주방이 제일 넓어야 함',
   week:'주말엔 먹으러 감. 하루 종일 먹는 계획을 세움',
   fight:'싸우면 먹을 걸로 풀자고 함. 근데 할 말은 안 함',   warn:'이 사람과 살면 네 몸무게가 같이 늠. 그게 행복인지 확인은 필요함'}
];

function buildSpouse(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);
  var br=R.dBranch;
  var sp=SPOUSE[br%12];
  var branchName=BR_WORD[br]+' '+BR_EMO[br];

  var meetN = 2 + (g['인성']>=3?1:0) + (g['식상']>=3?1:0);
  var honey=mos.filter(function(m){ return ['정재','편재','정관','편관'].indexOf(m.god)>=0; });
  var honeyTxt=honey.length?honey.slice(0,3).map(function(m){ return m.label; }).join('·'):'딱히 없음';

  var life = Math.max(30,Math.min(96, 62 + g['재성']*5 + (R.strength==='강'?8:0) - g['식상']*2));
  var aff  = Math.max(28,Math.min(96, 48 + g['식상']*7 + (g['인성']>=3?-6:0)));
  var cash = Math.max(30,Math.min(96, 50 + g['재성']*8));
  var chore= Math.max(24,Math.min(96, 44 + g['관성']*7));
  var nag  = Math.max(20,Math.min(96, 38 + g['관성']*6 + g['비겁']*4));

  var blocks=[];

  blocks.push({
    h:'배우자 자리 · 나 자리가 말하는 사람',
    kicker:'💍 몽타주 도착',
    img:'assets/'+sp.file,
    imgAlt:'사주 배우자 자리에 매칭된 동물 몽타주 — '+sp.name,
    imgCap:'나 자리 '+branchName+' 기준 · '+sp.job+' · '+sp.name,
    quote:'배우자 자리는 취향이 아니라 구조임. 끌리는 사람과 같이 살 수 있는 사람은 다름.',
    ps:[
      '네 자리가 '+branchName+'. 이 자리가 \"같이 사는 사람\"의 자리임. 그래서 지금 뽑힌 이 동물은 네가 좋아하는 타입이 아니라, 네 판이 실제로 붙는 타입임. 좋아하는 타입과 붙는 타입이 다르면 그게 인생 흔들리는 지점임.',
      '이 사람 첫인상은 이럼 — '+sp.first+'. 처음엔 매력으로 보이거나 별로로 보이거나 둘 중 하나임. 어느 쪽이든 6개월 뒤에는 반대로 느낌. 이 자리는 처음 인상이 오래 안 감.',
      '직업 쪽으로 보면 '+sp.job+' 쪽. 정확히 이 직업만 고집하진 말고, 이 사람의 \"일하는 방식\"을 기준으로 보셈. 혼자 판 만들고 손으로 마무리하는 일이면 다 가까움.',
      '월지 그릇도 같이 봐야 함. 네 월지가 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'인데, 이 그릇이 배우자를 고르는 진짜 기준임. 그래서 '+
        (d.bowl.g==='관성'?'책임지는 사람에게 끌림. 말은 안 하지만, 약속을 지키는지 보고 마음이 정해짐.'
          :d.bowl.g==='인성'?'나를 이해해주는 사람에게 끌림. 설명을 많이 하지 않아도 알아주는 쪽이면 마음이 열림.'
          :d.bowl.g==='식상'?'같이 있으면 재밌는 사람에게 끌림. 조용한 사람은 좋은 사람이어도 3주를 못 넘김.'
          :d.bowl.g==='재성'?'생활이 되는 사람에게 끌림. 감정보다 통장·습관·일정이 맞는지부터 봄.'
          :'나를 내 편으로 만들어주는 사람에게 끌림. 그래서 의리가 애정보다 먼저 오는 경우가 많음.')
    ]
  });

  blocks.push({
    h:'배우자궁 정밀 판독 — 어떤 결의 사람이 맞나',
    kicker:'🧬 일지 한 글자',
    cards:[
      {lb:'배우자궁', v:BR_WORD[br]+' '+BR_EMO[br], s:'일지 그 자리'},
      {lb:'맞는 결', v:EL_KO[L.yong.el]+' 사람', s:L.person},
      {lb:'피할 결', v:EL_KO[L.yong.gi]+' 사람', s:L.giPerson},
      {lb:'내 일주', v:D.iljuKo(R.dIdx)+' '+BR_EMO[br], s:L.ilju.t},
      {lb:'기운', v:L.str.ko, s:'이 사주 세기'},
      {lb:'지금 10년', v:godKo(dn.curGod), s:dn.cur.from+'~'+dn.cur.to+'세'}
    ],
    ps:[
      '배우자궁은 일지 한 글자가 정함. 네 일지는 '+BR_WORD[br]+' '+BR_EMO[br]+'이고, 이 자리가 가리키는 사람은 '+L.spouseKind+'임. 정확히 그 사람이 아니라, 일하는 방식이 그쪽인 사람을 보셈.',
      '속으론 이럼. '+L.bri+' 그래서 결혼 상대로는 화려한 사람보다 이 방에 들어올 수 있는 사람이 맞음. 이 방에 못 들어오는 사람은 3년 뒤에 남남이 되기 쉬움.',
      '너를 채워주는 쪽은 '+L.person+'임. 네가 필요한 '+EL_KO[L.yong.el]+'을 채워주는 사람이라 같이 있으면 덜 마름. '+D.YONG[L.yong.el]+' 반대로 '+L.giPerson+' 쪽은 끌려도 나중에 지침. '+D.GI[L.yong.gi],
      '그리고 네 일주 '+L.tag+'. '+L.ilju.w+' 이 결혼에서도 그대로 나옴. 상대가 그걸 성격이 아니라 너로 받아들이게 하려면 첫해에 말로 꺼내야 함. 안 꺼내면 상대는 3년 뒤에 청구서를 냄.'
    ]
  });

  blocks.push({
    h:'이 사람, 평생 먹여 살릴 수 있나',
    kicker:'🍚 생활력 체크',
    cards:[
      {lb:'생활력', v:life+'점', s:'혼자도 굴러감'},
      {lb:'애정 표현', v:aff+'점', s:'말보다 행동'},
      {lb:'돈 관리', v:cash+'점', s:'장부 감각'},
      {lb:'집안일', v:chore+'점', s:'알아서 하는 편'},
      {lb:'잔소리', v:nag+'점', s:'높을수록 시끄러움'},
      {lb:'기운', v:strengthTxt(R), s:'네 기운'}
    ],
    ps:[
      '이 점수는 네 사주가 이 사람과 살 때 어느 쪽으로 기울지 본 거임. 상대를 평가한 게 아니라, 둘이 붙었을 때 어디가 편하고 어디가 무너지는지를 본 거임.',
      '생활력 '+life+'점은 이 사주에서 '+(life>=70?'꽤 높은 편임. 이 사람은 네가 무너져도 집이 굴러가게 하는 쪽임. 대신 그게 당연해지면 네가 아무것도 안 하게 됨.':'낮은 편임. 둘이 살면 집안 운영을 누가 맡는지를 첫해에 정해야 함. 안 정하면 네가 다 하고, 그게 5년 뒤에 터짐.'),
      '돈 관리 '+cash+'점은 '+(cash>=70?'안정 쪽임. 이 사람이 장부를 잡으면 집이 안 흔들림. 대신 네 지출에 대한 감시가 붙음.':'느슨한 쪽임. 이 사람은 돈을 쓰는 데 낙관적임. 그래서 통장은 한 개로 두지 말고, 생활비·비상금·큰돈을 갈라놓는 게 맞음.'),
      '잔소리 '+nag+'점은 '+(nag>=65?'높음. 이 사람은 애정이 잔소리로 나오는 타입임. 그걸 못 견디면 둘 다 지침.':'낮은 편임. 대신 말을 안 해서 네가 눈치로 알아야 함. 그게 더 피곤할 때가 있음.')
    ]
  });

  blocks.push({
    h:'같이 살면 이렇게 됨',
    kicker:'🏠 생활 그림',
    steps:[
      {when:'아침', t:'누가 먼저 일어나나', d:'이 사주는 아침에 말이 없는 쪽임. 그래서 아침 인사가 없는 게 서운함으로 쌓임. 아침엔 말 대신 커피 한 잔을 놓는 규칙을 첫달에 만드셈.'},
      {when:'주말', t:'같이 있으면 뭐 하나', d:'이 사람은 '+sp.week+'. 네 사주는 주말에 사람을 정리하고 싶어 하는 쪽이라, 주말 하루는 각자 쓰는 날로 정해두는 게 오래 감.'},
      {when:'다툼', t:'어떻게 끝나나', d:'이 사주는 다툼에서 결론을 빨리 내려고 함. 이 사람은 '+sp.fight+'. 그래서 싸움은 \"결론\"이 아니라 \"시간\"으로 끝내야 함. 하루 뒤에 다시 말하는 규칙이 필요함.'},
      {when:'큰돈', t:'누가 결정하나', d:'이 사람의 돈 습관은 이럼 — '+sp.money+'. 그래서 큰돈은 이 사람이, 생활비는 네가 잡는 분업이 제일 안 부딪힘.'}
    ],
    ps:[
      '이 네 장면만 미리 정해두면 결혼 생활의 80%는 예측 가능해짐. 안 정하면 80%가 즉흥이고, 즉흥은 늘 네 몫이 됨.',
      '그리고 이 사주는 '+(
        g['관성']>=3?'체면·참을성이 세서 \"집안이 원하는 모습\"을 먼저 신경 씀. 그래서 둘만의 규칙보다 남이 보는 모습이 앞설 때가 있음. 그때마다 \"우리 집 규칙\"을 다시 꺼내셈.'
        :g['비겁']>=3?'고집·자존심이 세서 자기 방식을 안 바꿈. 그래서 첫해에 정한 규칙이 10년 감. 첫해를 대충 넘기면 안 됨.'
        :g['식상']>=3?'말빨·끼가 세서 재미는 보장됨. 문제는 말이 앞서서 안 지킬 약속을 쉽게 함. 약속은 말이 아니라 달력에 적으셈.'
        :g['인성']>=3?'생각이 길어서 혼자 결론 내리고 혼자 서운해함. 그 습관이 결혼에서 제일 큰 적임. 말로 확인하는 연습이 필요함.'
        :'돈 냄새가 세서 생활의 현실을 놓치지 않음. 대신 감정을 장부처럼 다룰 때가 있음. 그때는 숫자를 내려놓으셈.')
    ]
  });

  blocks.push({
    h:'어디서, 언제 만나나',
    kicker:'📍 만남 좌표',
    ps:[
      '만나는 자리는 크게 세 곳임 — '+sp.meet+', 그리고 네가 \"일 때문에 어쩔 수 없이\" 가는 자리. 이 사주는 준비된 소개보다 어쩔 수 없이 간 자리에서 붙음.',
      '앞으로 여섯 달 중 사람이 붙는 달은 '+honeyTxt+'. 이 달엔 밖에 나가 있는 게 중요함. 집에 있으면 인연이 문을 두드리는 게 아니라 그냥 지나감.',
      '시기로 보면 지금 10년 큰 흐름이 '+dn.curHan+'('+godKo(dn.curGod)+') '+dn.cur.from+'~'+dn.cur.to+'세 구간임. '+
        (dn.curG==='관성'?'체면·참을성의 10년이라 \"자리가 정해지는\" 쪽으로 감. 결혼·계약·책임이 주제인 구간이라 지금이 정리하기 좋은 때임.'
        :dn.curG==='재성'?'돈 냄새의 10년이라 현실 조건이 먼저 보임. 이 구간엔 조건이 맞는 사람이 빨리 붙음. 감정은 뒤에 따라옴.'
        :dn.curG==='인성'?'생각·멘탈의 10년이라 혼자 정리하는 쪽으로 감. 이 구간엔 소개보다 오래 아는 사이에서 붙음.'
        :dn.curG==='식상'?'말빨·끼의 10년이라 밖으로 나가는 힘이 셈. 이 구간엔 새로운 자리에서 붙고, 그게 오래 감.'
        :'고집·자존심의 10년이라 사람이 몰림. 이 구간엔 고르는 게 일임. 다 받으면 판이 엉킴.'),
      '결혼 시기를 딱 하나로 말하긴 어렵지만, 이 사주는 \"자리가 정해지는 흐름\"에 결혼이 붙음. 지금 대운이 그 흐름이고, 그 안에서 '+honeyTxt+' 쪽에 사람 붙는 냄새가 남. '+(d.climate.need!==null?'그리고 이 사주는 '+d.climate.txt+' '+(d.climate.full?'그래서 온도가 비슷한 사람 옆에서 유난히 편해짐. 반대로 텐션이 다른 사람은 좋은 사람이어도 3개월이 지치게 됨.':d.climate.el+' 기운을 가진 사람 옆에서 유난히 편해짐. 그게 배우자 고르는 실질 기준임.'):'')
    ]
  });

  blocks.push({
    h:'이 사람 데려오면 생기는 일',
    kicker:'👨‍👩‍👧 주변 반응',
    list:[
      '네 친구들은 처음엔 \"왜 저 사람?\" 함. 6개월 뒤엔 \"너 편해 보인다\"로 바뀜',
      '부모님은 직업부터 봄 — '+sp.job+' 쪽이면 반응이 갈림. 좋게든 나쁘게든 직업으로 먼저 판단하니 미리 설명을 준비하셈',
      '이 사람 쪽 사람들이 네 생활에 자주 들어옴. 그게 부담이면 첫해에 선을 그어야 함',
      '명절·경조사가 늘어남. 이 사주는 그 자리에서 기력이 제일 많이 빠지니, 한 번 가면 하루는 비워두셈',
      '둘이 있으면 조용함. 시끄러운 걸 원하면 이 사람은 안 맞음'
    ],
    ps:[
      '이 사람과 사는 집은 조용한 쪽임. 네 사주가 사람을 줄이는 쪽이라 그 조용함이 맞긴 한데, 조용함이 서운함으로 바뀌는 순간이 옴. 그때 말로 꺼내는 게 이 관계의 숙제임.',
      '그리고 이 사람의 경고 하나만 기억하셈 — '+sp.warn+'. 이건 사랑이 식어서가 아니라 습관이 굳어서 생기는 일임. 굳기 전에 한 번 말하셈.'
    ]
  });

  blocks.push({
    h:'데려오기 전 마지막 체크',
    kicker:'⚠️ 이 셋 중 둘이면 다시 생각하셈',
    ps:[
      '몽타주가 맞는지보다 이 셋이 더 중요함. 이건 사주가 아니라 생활 문제라서, 여기서 걸리면 결혼 뒤에 100% 다시 나옴.'
    ],
    warn:{t:'이 셋 중 둘이면 다시 생각하셈', ps:[
      '이 사람의 '+sp.job+' 일이 네 생활 시간을 먼저 가져가는가',
      '이 사람이 싫은 소리를 했을 때 네가 웃어넘기는가 (넘기면 3년 뒤 청구서 옴)',
      '이 사람 앞에서 네가 말투를 바꾸는가 (편한 사람에게는 편한 얼굴이 나와야 함)'
    ]}
  });

  blocks.push({
    h:'사육 주의사항',
    kicker:'🎬 마지막',
    ps:[
      '이 메뉴는 재미로 보는 거임. 사람은 몽타주로 정해지지 않음. 다만 이 사주가 어떤 사람에게 편해지는지는 꽤 정확하게 나옴. 그 감각만 챙기셈.',
      '마지막으로 하나. 이 사주는 '+a.name+' — '+a.bad[0]+'. 이 성질이 결혼에서도 그대로 나옴. 고칠 필요는 없는데, 미리 알아두면 상대가 그걸 \"성격\"이 아니라 \"너\"로 받아들이게 됨.'
    ]
  });

  return {
    hook:{tone:'sky', text:punchSpouse(ctx)},
    lead:['네 배우자 자리, 몽타주로 뽑아봄. **'+sp.name+'** — '+sp.job+' 쪽임.',
          '평생 먹여 살릴 각오가 되는지 아래에서 확인하셈 ㅋㅋ'],
    blocks:blocks
  };
}

/* 08. 배터리 1% 방전주의보 -------------------------------------------- */
function buildBattery(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), L=dLayer(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,4);
  var minEl=ctx.minEl;

  var bat=Math.max(8,Math.min(88, 74 - g['관성']*7 - (ctx.pct[minEl]<=10?9:0) + (R.strength==='강'?6:-4) + g['인성']*1 + (d.dRel==='충'?-4:0)));

  var drain=[
    {k:'관성', n:g['관성'], what:'남의 기준·책임', d:'남이 정한 마감과 눈치. 네 일이 아닌데 네 몫으로 넘어오는 일이 제일 많이 빨아감'},
    {k:'비겁', n:g['비겁'], what:'사람', d:'사람 많은 자리. 좋아서 가는데 돌아오면 기력이 반쯤 없음. 이 사주는 사람을 정리해야 충전됨'},
    {k:'재성', n:g['재성'], what:'돈 걱정', d:'계산하고 비교하는 시간. 잔고 확인을 하루 세 번 하면 그날은 이미 반 방전'},
    {k:'식상', n:g['식상'], what:'말·약속', d:'말을 많이 하는 날. 재밌는데 끝나면 말라 있음. 특히 안 해도 될 약속이 문제임'},
    {k:'인성', n:g['인성'], what:'생각', d:'혼자 복기하는 시간. 안 한 말을 지어내고 결론을 미리 내면서 기력을 씀'}
  ].sort(function(x,y2){ return y2.n-x.n; });
  var top3=drain.slice(0,3);
  var top1=top3[0];
  var charge = g['인성']>=3?'혼자 있는 시간':(g['비겁']>=3?'편한 사람 한 명':(g['식상']>=3?'말로 털어내기':(g['관성']>=3?'규칙 줄이기':'숫자 놓기')));

  var rows=mos.map(function(m){
    var rel=brRel(m.branch,R.dBranch);
    var low=(rel==='충')||(m.god==='편관'||m.god==='정관');
    var up=(rel==='육합')||(m.god==='정인'||m.god==='편인'||m.god==='식신'||m.god==='상관');
    var verdict = low?'방전 위험':(up?'충전 가능':'무난한 달');
    var line = low?'일정 비우고 사람 줄이셈':(up?'쉬는 걸 일정에 먼저 넣으셈':'평소대로만 해도 버팀');
    return [m.label, STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], verdict, line];
  });

  var blocks=[];

  blocks.push({
    h:'지금 네 배터리',
    kicker:'🔋 잔량',
    quote:'기력은 의지로 안 올라감. 이 사주는 \"더 열심히\"가 제일 빨리 방전되는 구조임.',
    cards:[
      {lb:'잔량', v:bat+'%', s:'지금 이 사주 기준'},
      {lb:'1위 주범', v:top1.what, s:top1.n+'개'},
      {lb:'회복 속도', v:(R.strength==='강'?'빠름':'느림'), s:'하루 쉬면'},
      {lb:'최악 요일', v:(g['관성']>=3?'월요일':'수요일'), s:'제일 꺼지는 날'},
      {lb:'충전 방식', v:charge, s:'이게 맞는 쪽'},
      {lb:'기운', v:elLine(ctx), s:'센 쪽·빈 쪽'}
    ],
    ps:[
      '잔량 '+bat+'%는 \"네가 게을러서\"가 아니라 구조임. '+godSummary(g)+' — 이 조합에서 '+top1.what+'이 제일 많이 빨아감. 아무리 의지로 버텨도 이 구멍은 안 막힘.',
      '네 타고난 네 글자는 '+wonkukTxt(R)+'. 이 판은 '+EL_KO[ctx.maxEl]+josaI(EL_KO[ctx.maxEl])+' 세고 '+EL_KO[minEl]+josaI(EL_KO[minEl])+' 얇은 구조임. 그래서 '+EL_KO[ctx.maxEl]+' 쪽으로는 과하게 쓰고, '+EL_KO[minEl]+' 쪽은 늘 부족함. 그 부족이 피로로 옴.',
      '그리고 이 사주는 '+a.name+' — '+a.watch+'. 이 문장이 농담이 아니라 실제 사용 설명서임. 이 개체는 관리 안 하면 조용히 꺼짐.',
      '한 겹 더 보면, 월지가 '+godKo(d.bowl.god)+' 자리라 '+d.bowl.txt+'이고 '+d.climate.txt+' 그래서 기력도 이쪽에서 셀 수 있음. '+
        (d.bowl.g==='관성'?'남의 기준을 지키느라 꺼짐. 네 일이 아닌데도 기준을 맞추려는 습관이 충전기를 뽑아감.'
          :d.bowl.g==='인성'?'혼자 파느라 꺼짐. 생각을 끝내지 못하고 계속 굴리는 게 제일 큰 소모임.'
          :d.bowl.g==='식상'?'말하고 나서 꺼짐. 재밌게 놀고 집에 오면 완전 방전임. 그게 사람 문제가 아니라 그릇 문제임.'
          :d.bowl.g==='재성'?'숫자를 봄으로 꺼짐. 잔고·가계부·할인 이익을 하루에 몇 번씩 다시 계산함.'
          :'사람 사이에서 꺼짐. 인연을 관리하느라 기력을 씀. 그래서 혼자인 시간이 충전이 아니라 유일한 회복임.'),
      '잔량을 올리는 방법은 딱 두 가지임. 하나는 덜 쓰기, 다른 하나는 먼저 채우기. 이 사주는 둘 다 안 하고 "버티기"로 가는데, 버티기는 기력을 쓰는 방식이지 아끼는 방식이 아님. 그래서 버틸수록 잔량이 빨리 줄어듦.',
      '일주까지 보면 방전 방식이 더 선명해짐. '+L.ilju.s+' 그래서 이 사주는 '+L.ilju.w+'. 이게 기력에서 나오면 "의지 부족"이 아니라 '+EL_KO[ctx.minEl]+'이 '+ctx.pct[ctx.minEl]+'%라서 그 자리에 쓸 힘이 없는 거임.',
      '그리고 태어난 계절이 '+L.season.t+'. 그 계절엔 '+seasonDip(ctx.minEl)+'에 먼저 꺼짐. '+L.season.w+' 그래서 그 계절엔 일정을 절반으로 줄이는 게 충전이 아니라 생존임.',
      '네가 채워야 하는 기운은 '+L.yong.emo+' '+L.yong.ko+'인데 지금 '+L.yong.pct+'%라, '+D.YONG[L.yong.el]+' 충전도 이 방향으로 하는 게 맞음. 의지로 잔량을 올리려는 순간이 제일 빨리 꺼지는 순간임.'
    ]
  });

  blocks.push({
    h:'기력 빨아먹는 주범 TOP 3',
    kicker:'🧛 범인',
    list:[
      top1.what+' — '+top1.d,
      top3[1].what+' — '+top3[1].d,
      top3[2].what+' — '+top3[2].d,
      '그리고 공통 주범 하나 — 잠. 이 사주는 잠이 부족하면 판단이 먼저 망가지고, 판단이 망가지면 사람·돈이 같이 샘',
      '숨은 주범 — 알림. 하루에 몇 번씩 끊기는 게 제일 큰 소모임'
    ],
    ps:[
      '주범은 사람이 아니라 순서일 때가 많음. 아침에 남의 메시지부터 보면 하루 종일 남의 리듬으로 삼. 이 사주는 그게 특히 심함.',
      '그래서 충전은 \"쉬는 것\"이 아니라 \"순서를 바꾸는 것\"임. 아침 30분은 남의 것 안 보기. 그거 하나로 잔량이 10%는 올라감.',
      '주범을 지우는 순서도 알려줌. 첫째, 알림부터 끄기(가장 쉽고 효과 큼). 둘째, 하루에 한 번은 폰을 다른 방에 두기. 셋째, 사람 약속을 주 2회로 줄이기. 이 셋은 의지가 아니라 설정으로 되는 일이라 이 사주에 제일 잘 맞음.'
    ]
  });

  blocks.push({
    h:'방전 직전 신호',
    kicker:'🚨 경고',
    warn:{t:'이 신호 3개면 이미 1%임', ps:[
      '씻는 게 귀찮아짐 (이게 제일 정확한 신호임)',
      '답장을 다 읽었는데 답을 안 함. 미루는 게 아니라 손이 안 감',
      '좋아하던 것도 재미없음. 취미를 안 꺼내게 됨',
      '잘 자는데도 안 개운함. 이건 몸이 아니라 머리가 안 꺼진 거임'
    ]},
    ps:[
      '이 신호는 대개 2주 전부터 옴. 그때는 이미 늦은 게 아니라, 그때 멈추면 3일이면 돌아옴. 문제는 이 사주가 그 신호를 \"의지 부족\"으로 해석한다는 거임.',
      '방전은 게으름이 아님. '+EL_KO[minEl]+josaI(EL_KO[minEl])+' '+ctx.pct[minEl]+'%인 사주는 그 자리가 원래 얇아서, 거기로 계속 일이 몰리면 반드시 꺼짐. 그 자리를 피하는 게 관리임.'
    ]
  });

  blocks.push({
    h:'3일 충전 루틴',
    kicker:'⚡ 심폐소생',
    steps:[
      {when:'1일차', t:'아무것도 안 하기', d:'정말로 아무것도. 이 사주는 \"집에서 일 정리\"를 쉬는 걸로 착각함. 그건 일임. 하루는 입력을 다 끄셈.'},
      {when:'2일차', t:'몸부터', d:'잠·물·밥. 세 개만. 이 사주는 기운이 약해지면 감정이 먼저 무너지고, 그 감정이 판단을 대신함.'},
      {when:'3일차', t:'하나만 정리', d:'집 한 칸, 서류 한 뭉치, 사람 한 명. 딱 하나. 이 사주는 여러 개를 한 번에 정리하려다 다시 꺼짐.'}
    ],
    ps:[
      '3일로 안 돌아오면 그건 방전이 아니라 소진임. 그때는 병원·상담이 순서임. 이 사주는 참는 힘은 좋은데 회복은 느림.',
      '네 충전 방식은 '+charge+'임. '+(
        g['인성']>=3?'혼자 있는 시간. 이 사주는 사람과 있으면 충전이 아니라 소모됨. 혼자 있는 걸 미안해하지 마셈.'
        :g['비겁']>=3?'편한 사람 한 명. 여럿 말고 한 명. 이 사주는 사람 수가 늘면 기력이 샘.'
        :g['식상']>=3?'말을 안 하면 몸이 먼저 아픔. 혼자 삼키지 말고 한 명에게 다 쏟아내셈.'
        :g['관성']>=3?'규칙을 줄이기. 이 사주는 해야 할 목록이 많을수록 꺼짐. 목록을 반으로 줄이는 게 충전임.'
        :'돈 계산을 멈추기. 이 사주는 숫자를 놓으면 편해지고, 숫자를 붙잡으면 잠이 얕아짐.')
    ]
  });

  blocks.push({
    h:'앞으로 4개월 위험 달',
    kicker:'📅 방전 달력',
    table:{head:['달','그 달','판정','한 줄'], rows:rows},
    ps:[
      '방전 위험 달은 일이 몰리는 달이 아니라, 네가 거절을 못 하는 달임. 그래서 위험 달엔 일정을 비워두는 게 제일 좋은 대비임.',
      '이 표는 오늘부터 넉 달만 봤음. 지금 꺼지면 다음 계절까지 끌고 가는 사주라, 이 넉 달만 버티면 흐름이 바뀜.'
    ]
  });

  blocks.push({
    h:'멘탈 심폐소생 5문장',
    kicker:'🫀 그대로 읽어도 됨',
    list:[
      '지금 내가 안 하는 게 게으른 게 아니라, 순서가 틀어진 거임',
      '이 일은 내 일이 아닐 수 있음. 확인부터 하자',
      '답장은 내가 회복된 다음에 해도 늦지 않음',
      '사람을 줄이는 건 나쁜 사람이 되는 게 아니라, 오래 가기 위한 것임',
      '오늘 하나만 하면 오늘은 성공임'
    ],
    ps:[
      '이 문장들은 위로가 아니라 도구임. 이 사주는 스스로에게 말이 제일 거친 쪽이라, 남에게 하는 말투를 자기한테 써야 기력이 남.',
      '마지막으로. 잔량 '+bat+'%는 오늘의 숫자지 인생의 숫자가 아님. 이 사주는 회복이 느린 대신, 한 번 채우면 오래 감. 오늘 한 칸만 채우셈.',
      '그리고 방전이 반복되면 그건 성격이 아니라 습관임. 습관은 3주면 줄어듦. 3주 동안 잔량을 매일 적어보셈. 숫자를 보는 순간, 이 사주는 자기를 아끼는 쪽으로 움직임.'
    ]
  });

  return {
    hook:{tone:'lime', text:punchBattery(ctx)},
    lead:['네 배터리 지금 **'+bat+'%** 나옴.',
          '주범은 사람도 일도 아닐 수 있음. 순서일 확률이 높음 ㅋㅋ'],
    blocks:blocks
  };
}

/* 09. 합격자 명단에 내 이름 있을까? ------------------------------------- */
/* ==================================================================
   합격운 계산 — buildExam·punchExam이 같은 숫자를 쓰게 한 곳에서 계산
   ================================================================== */
function examCalc(ctx){
  var g=ctx.gc, R=ctx.R, a=ctx.animal;
  var d=deepProfile(ctx), dn=d.dn, now=nowYear(R), mos=nextMonths(R,6);
  var hp=hourPillar(R);
  var noble=d.sins.some(function(s){ return s.n==='천을귀인'; });
  var yd=D.yongOf(R,ctx.pct,d.climate.need);
  var bowlG=d.bowl.g;
  var nowD=new Date(), startY=nowD.getFullYear(), startM=nowD.getMonth()+1;
  var startTxt=startY+'년 '+startM+'월';
  function cl(x,lo,hi){ return Math.max(lo,Math.min(hi,Math.round(x))); }

  /* 단계별 힘 — 사주마다 다르게 */
  var doc = 46 + g['관성']*9 + g['인성']*4 + (bowlG==='관성'?7:0) + (R.strength==='강'?4:0) - (g['식상']>=3?5:0);
  var pw  = 44 + g['인성']*9 + g['관성']*4 + (bowlG==='인성'?7:0) + (R.strength==='강'?3:-3) - (g['비겁']>=3?4:0);
  var iw  = 40 + g['식상']*9 + g['비겁']*4 + (bowlG==='식상'?8:0) + (d.climate.key==='한랭'?-5:0) - (g['인성']>=4?5:0);
  var lw  = 40 + (noble?14:0) + (dn.curG==='관성'?10:dn.curG==='인성'?7:dn.curG==='식상'?5:dn.curG==='재성'?2:-2)
            + (d.dRel==='육합'?6:0) + (d.dRel==='충'?-7:0);
  doc=cl(doc,28,95); pw=cl(pw,28,95); iw=cl(iw,28,95); lw=cl(lw,26,95);
  var nowBonus = (godGroup(now.god)==='관성')?5:(godGroup(now.god)==='인성')?3:(godGroup(now.god)==='식상')?2:-2;
  var total = cl(doc*0.15 + pw*0.30 + iw*0.35 + lw*0.20 + nowBonus, 30, 96);

  var stages=[['서류',doc],['필기',pw],['면접',iw],['최종',lw]];
  var weak=stages.slice().sort(function(x,y){ return x[1]-y[1]; })[0];
  var strong=stages.slice().sort(function(x,y){ return y[1]-x[1]; })[0];

  /* 6개월 합격·발표 운 */
  function monthPower(m){
    var s=50;
    if(m.god==='정관'||m.god==='편관') s+=12;
    else if(m.god==='정인'||m.god==='편인') s+=8;
    else if(m.god==='식신'||m.god==='상관') s+=6;
    else if(m.god==='정재'||m.god==='편재') s+=2;
    else s-=3;
    var rb=brRel(m.branch, R.dBranch);
    if(rb==='육합') s+=8; else if(rb==='충') s-=9; else if(rb==='삼형'||rb==='자형'||rb==='상형') s-=5; else if(rb==='해'||rb==='파') s-=3;
    var rd=brRel(m.branch, dn.cur.idx%12);
    if(rd==='육합') s+=5; else if(rd==='충') s-=5;
    if(S.elOfStem(m.stem)===d.needEl || S.elOfBranch(m.branch)===d.needEl) s+=5;
    if(S.elOfStem(m.stem)===yd.el || S.elOfBranch(m.branch)===yd.el) s+=4;
    if(S.elOfStem(m.stem)===yd.gi || S.elOfBranch(m.branch)===yd.gi) s-=3;
    if(S.elOfStem(m.stem)===ctx.maxEl && ctx.pct[ctx.maxEl]>=35) s-=3;
    return cl(s,20,95);
  }
  var MP={
    peak:['이 달에 결과가 딱 붙음. 발표·통보가 오면 그 자리에서 답하지 말고 하루 뒤에 답하셈',
          '이번 판 정점. 면접·발표·서류 마감을 전부 이 달로 몰아넣으셈',
          '판이 네 쪽으로 확 기운 달. 조용히 준비한 사람이 여기서 이름 올림'],
    good:['합격선 위. 실수만 안 하면 붙음','점수 나오는 달. 밀어둔 걸 여기서 끝내셈','흐름 좋음. 새로 벌이지 말고 마무리만'],
    mid:['합격선 바로 아래. 여기서 뭘 바꾸면 떨어짐','준비는 쌓이는데 결과는 다음 달에 옴. 조급해하면 손해','판이 안 열린 달. 기록해두는 데 쓰셈'],
    bad:['여기서 밀면 깨짐. 서류·면접을 이 달에 걸치지 않게 조정하셈','판이 흔들리는 달. 결과가 나와도 그 자리에서 판단하지 마셈','부딪히는 달이라 말이 다르게 도착함. 중요한 통화는 다음 달로']
  };
  var c1=0,c2=0,c3=0,c4=0;
  var rows=mos.map(function(m){
    var p=monthPower(m);
    var key = p>=72?'peak':(p>=60?'good':(p>=48?'mid':'bad'));
    var vc = {peak:'합격운 피크',good:'좋음',mid:'무난',bad:'조심'}[key];
    var line;
    if(key==='peak'){ line=pickVary(MP.peak,c1); c1++; }
    else if(key==='good'){ line=pickVary(MP.good,c2); c2++; }
    else if(key==='mid'){ line=pickVary(MP.mid,c3); c3++; }
    else { line=pickVary(MP.bad,c4); c4++; }
    return {label:m.label, han:STEM_READ[m.stem]+BR_READ[m.branch]+' '+BR_EMO[m.branch], p:p, vc:vc, line:line,
            m:m, key:key};
  });
  var rank=rows.slice().sort(function(x,y){ return y.p-x.p; });
  var peak=rank[0], second=rank[1];
  var peakTxt=peak.label, peakP=peak.p;
  var bads=rows.filter(function(r){ return r.key==='bad'; }).map(function(r){ return r.label; });
  var badTxt=bads.length?bads.join('·'):'없음';

  /* 판정은 한 곳에서만 정한다 — 단계 총점과 6개월 피크가 서로 다른 말을 하지 않게 */
  var verdict, vsub, head, headShort;
  if(peakP<56){
    verdict='이번 6개월은 아님'; headShort='아닌 판';
    head='이번 6개월은 판이 안 열렸음';
    vsub='6개월 중 제일 센 달도 '+peakP+'점. 때가 아니라는 뜻이라 다음 판에 걸어야 함.';
  } else if(total>=76 && peakP>=68){
    verdict='붙는 판'; headShort='붙는 판';
    head='이번엔 진짜 붙을 각인데??';
    vsub=peakTxt+'에 합격선이 딱 걸림. 그 달에 면접·발표가 걸리면 이름 올라감.';
  } else if(total>=62){
    verdict='비비는 판'; headShort='비비는 판';
    head='한 칸만 뚫으면 이름 올라감';
    vsub=peakTxt+'에 판이 제일 크게 열림. 그 달에 면접·발표를 몰아넣어야 위로 올라감.';
  } else {
    verdict='한 칸 뚫으면 뒤집히는 판'; headShort='한 칸 승부';
    head='한 칸만 뚫으면 바로 뒤집힘';
    vsub=peakTxt+'에 문이 열림. 약한 칸 하나만 막고 그 달에 걸면 판이 뒤집힘.';
  }
  var headSub = vsub;

  /* 무기 1개 */
  var weapon, weaponWhy, weaponUse;
  if(bowlG==='관성' || g['관성']>=Math.max(g['인성'],g['식상'],g['재성'],g['비겁'])){
    weapon='기준·형식'; weaponWhy='체면·참을성 '+g['관성']+'개에 월지가 '+d.bowl.txt+'임. 시킨 걸 정확히 해내는 게 얼굴에 그대로 나오는 사주라, 평가자는 이걸 능력보다 먼저 봄.';
    weaponUse='답변은 결론 한 문장 → 근거 두 개 → 사례 하나, 이 순서로만 말하셈. 준비가 반만 돼 있어도 단단해 보임.';
  } else if(bowlG==='인성' || g['인성']>=Math.max(g['식상'],g['재성'],g['비겁'])){
    weapon='근거·맥락'; weaponWhy='생각·멘탈 '+g['인성']+'개에 월지가 '+d.bowl.txt+'임. 파고든 사람만 답할 수 있는 깊이가 있어서, 모르는 질문도 원리로 연결하는 힘이 그 자리에서 티 남.';
    weaponUse='모르는 질문엔 "정확히는 모릅니다. 다만 원리는 이렇게 이해했습니다"로 시작하셈. 이 한 문장이 감점을 가점으로 바꿈.';
  } else if(bowlG==='식상' || g['식상']>=Math.max(g['재성'],g['비겁'])){
    weapon='말·순발력'; weaponWhy='말빨·끼 '+g['식상']+'개에 월지가 '+d.bowl.txt+'임. 같은 답도 사람을 붙잡는 말로 나가서 면접에서 이기는 사주임.';
    weaponUse='답 끝에 질문 하나를 붙이셈. "이 자리에서 그 부분은 어느 쪽을 더 중요하게 보나요" — 대화로 만들면 그 방은 네 것임.';
  } else if(bowlG==='재성' || g['재성']>=Math.max(g['비겁'])){
    weapon='숫자·실무'; weaponWhy='돈 냄새 '+g['재성']+'개에 월지가 '+d.bowl.txt+'임. 말이 아니라 숫자와 사례로 증명하는 사주라 실무·실기·서류에서 강함.';
    weaponUse='경험은 금액·기간·비율로 말하셈. "줄였다"가 아니라 "3주에 20% 줄였다"로 말하면 그 자리에서 신뢰가 붙음.';
  } else {
    weapon='밀어붙이는 태도'; weaponWhy='고집·자존심 '+g['비겁']+'개에 월지가 '+d.bowl.txt+'임. 한 번 잡으면 끝까지 가는 게 표정에 나와서 위기·현장 직무에서 그게 무기임.';
    weaponUse='어려운 상황 질문엔 "제가 먼저 하겠습니다"로 시작하고 바로 뒤에 방법을 붙이셈. 태도만 있으면 무모해 보임.';
  }
  if(hp){
    weaponUse += ' 시주가 '+hp.txt+' 자리라 '+(hp.g==='관성'?'마지막 "그래서 제가 맡겠습니다" 한 문장이 특히 세게 들어감.'
      :hp.g==='인성'?'답 끝에 근거를 하나 더 붙이면 그게 결정적임.'
      :hp.g==='식상'?'첫 10초에 인사와 함께 웃으면 그 방 분위기를 잡음.'
      :hp.g==='재성'?'마지막에 구체적 계획 한 줄을 붙이면 신뢰가 남.'
      :'면접관과 눈을 맞추고 이름을 부르면 그게 기억에 남음.');
  }

  /* 함정 1개 */
  var trap, trapWhy, trapFix;
  if(bowlG==='관성' || g['관성']>=Math.max(g['인성'],g['식상'],g['재성'],g['비겁'])){
    trap='체면 때문에 "모른다"를 못 하는 것';
    trapWhy='체면·참을성 '+g['관성']+'개는 모르는 걸 인정하는 순간이 제일 아픈 사주임. 그래서 아는 척으로 메우는데, 면접관은 그 3초를 다 봄.';
    trapFix='"정확히는 모릅니다"를 3초 안에 말하는 연습만 하셈. 그다음 아는 만큼 붙이면 감점이 신뢰로 바뀜.';
  } else if(bowlG==='인성' || g['인성']>=Math.max(g['식상'],g['재성'])){
    trap='답이 길어져서 결론이 안 남는 것';
    trapWhy='생각·멘탈 '+g['인성']+'개는 설명이 정확한 대신 끝이 안 보임. 30초를 넘기면 평가는 끝나 있고 남는 건 "성실한데 답답한 사람"임.';
    trapFix='첫 문장에 결론을 박고 뒤엔 두 문장까지만 붙이셈. 세 번째 문장은 참는 연습이 필요함.';
  } else if(bowlG==='식상' || g['식상']>=Math.max(g['재성'],g['비겁'])){
    trap='말이 근거보다 앞서는 것';
    trapWhy='말빨·끼 '+g['식상']+'개는 분위기를 잡는 대신 확인 안 한 걸 확신 있게 말함. 압박 질문 하나에 그게 드러나면 앞의 좋은 인상이 한 번에 지워짐.';
    trapFix='숫자와 사례가 없는 문장은 빼셈. 말 줄이고 예시 하나. 이 사주한테 제일 어렵고 제일 효과 큼.';
  } else if(bowlG==='재성' || g['재성']>=Math.max(g['비겁'])){
    trap='조건·실리 이야기가 먼저 나오는 것';
    trapWhy='돈 냄새 '+g['재성']+'개는 현실 감각이 좋은 대신 동기 질문에 연봉·안정이 먼저 튀어나옴. 평가자는 그걸 "오래 있을 사람"으로 안 봄.';
    trapFix='동기 질문엔 조건 말고 장면으로 답하셈. "이 일에서 어떤 순간이 좋았는지" 한 문장을 넣으면 조건은 안 물어봐도 됨.';
  } else {
    trap='내 방식이 맞다는 걸 굳이 증명하려는 것';
    trapWhy='고집·자존심 '+g['비겁']+'개는 지는 게 싫어서 면접관과 각을 세움. 토론형 면접에서 이겨도 안 뽑힘.';
    trapFix='"그렇게 볼 수도 있겠네요"로 받고 내 생각을 붙이셈. 받는 문장 하나면 충돌이 대화로 바뀜.';
  }
  var lackTrap = (ctx.pct[ctx.minEl]<=10)
    ? ' 여기에 '+EL_KO[ctx.minEl]+josaI(EL_KO[ctx.minEl])+' '+ctx.pct[ctx.minEl]+'%로 비어 있어서 '+NEED_ACT[ctx.minEl]+'이 특히 약함. 압박 질문이 오면 그 자리에서 먼저 휘둘림.'
    : '';

  return {d:d, dn:dn, now:now, mos:mos, hp:hp, noble:noble, bowlG:bowlG,
          doc:doc, pw:pw, iw:iw, lw:lw, total:total, verdict:verdict, vsub:vsub,
          weak:weak, strong:strong, rows:rows, peak:peak, second:second, peakTxt:peakTxt, peakP:peakP,
          badTxt:badTxt, head:head, headShort:headShort, headSub:headSub, startTxt:startTxt,
          weapon:weapon, weaponWhy:weaponWhy, weaponUse:weaponUse,
          trap:trap, trapWhy:trapWhy, trapFix:trapFix, lackTrap:lackTrap};
}

function punchExam(ctx){
  var e=examCalc(ctx), L=dLayer(ctx);
  return '시험은 실력이 아니라 한 장면에서 갈리는 사주임. '+
    '네 경우 그 장면은 '+e.trap+'. '+
    (e.peakP>=68?e.peakTxt+'에 합격선이 딱 걸리니까 그 달에 면접·발표를 걸어야 함.'
      :e.peakP>=58?'문이 열리는 건 '+e.peakTxt+' 한 달뿐이니까 거기에 다 걸어야 함.'
      :'이번 6개월은 판이 안 열렸으니까 다음 판에 걸어야 함.');
}

function buildExam(ctx){
  var e=examCalc(ctx), g=ctx.gc, R=ctx.R, a=ctx.animal, d=e.d, dn=e.dn, now=e.now, mos=e.mos, L=dLayer(ctx);
  var blocks=[];

  /* 1) 지금부터 6개월 — 가장 먼저 */
  blocks.push({
    h:e.head,
    quote:e.headSub,
    cards:[
      {lb:'6개월 판정', v:e.verdict, s:e.startTxt+'~'+mos[mos.length-1].label},
      {lb:'피크 달', v:e.peakTxt, s:e.peakP+'점'},
      {lb:'2순위 달', v:e.second.label, s:e.second.p+'점'},
      {lb:'조심할 달', v:e.badTxt, s:'여기선 안 움직임'},
      {lb:'최강 단계', v:e.strong[0], s:e.strong[1]+'점'},
      {lb:'최약 단계', v:e.weak[0], s:e.weak[1]+'점'}
    ],
    table:{head:['월','그 달','합격운','판정','한 줄'], rows:e.rows.map(function(r){ return [r.label, r.han, r.p+'점', r.vc, r.line]; })},
    ps:[
      '이 표는 '+e.startTxt+'부터 여섯 달을 그 달 간지로 계산한 거임. 시험에 먹히는 기운(관성·인성·식상)이 들어오는지, 내 자리와 부딪히는지, 지금 대운 자리와 붙는지까지 넣었음.',
      '표에서 볼 건 두 줄임. 승부는 '+e.peakTxt+', 손대지 말아야 할 달은 '+e.badTxt+'임. '+
        (e.badTxt==='없음'?'조심할 달은 따로 없으니, 대신 결과를 추측하거나 서류를 고치는 건 어느 달이든 금지임.':'그 달엔 서류를 고치거나 결과를 추측하지 마셈.'),
      '계획은 이렇게 짜면 됨. 준비는 지금부터, 승부는 '+e.peakTxt+', 결과가 나오면 하루 뒤에 결정하기.'+(e.badTxt==='없음'?'':' '+e.badTxt+'에는 서류를 건드리지 않기.')
    ]
  });

  /* 2) 이번 턴 판정 */
  blocks.push({
    h:'이번 턴 판정 — '+e.verdict,
    kicker:'🎯 단계별 결론',
    cards:[
      {lb:'판정', v:e.verdict, s:'이 사주 기준'},
      {lb:'총점', v:e.total+'점', s:'100점 만점'},
      {lb:'서류', v:e.doc+'점', s:'형식·정리'},
      {lb:'필기', v:e.pw+'점', s:'앉아서 파는 힘'},
      {lb:'면접', v:e.iw+'점', s:'말로 뒤집는 힘'},
      {lb:'최종', v:e.lw+'점', s:'마지막에 안 흔들림'}
    ],
    ps:[
      '이 판정은 단계 총점과 6개월 피크를 같이 본 값임. 총점 '+e.total+'점, 피크 '+e.peakP+'점이라 이 결론이 나옴.',
      '문이 열리는 달은 '+e.peakTxt+' 한 곳임. 지금 단계 점수가 낮아도 그 달까지 한 칸만 올리면 판이 뒤집힘.',
      '총점은 네 원국에서 이렇게 나옴. '+godSummary(g)+'. 여기에 지금 10년 대운 '+dn.curHan+'('+godKo(dn.curGod)+'), 올해 '+godKo(now.god)+' 기운을 얹었음. '+
        (dn.curG==='관성'?'대운이 관성이라 시험·채용 판이 열린 구간임. 이 구간에 넣은 지원서는 판이 붙어줌.'
        :dn.curG==='인성'?'대운이 인성이라 공부가 붙는 구간임. 대신 실전 말하기가 약해져서 소리 내는 연습이 필수임.'
        :dn.curG==='식상'?'대운이 식상이라 말로 뒤집는 구간임. 면접에서 강하고 필기에서 방심함.'
        :dn.curG==='재성'?'대운이 재성이라 현실이 먼저 보이는 구간임. 시험보다 일이 눈에 들어와 집중이 흔들림.'
        :'대운이 비겁이라 사람이 몰리는 구간임. 스터디는 좋은데 비교에 휘둘리면 무너짐.'),
      '강점 단계는 **'+e.strong[0]+'**('+e.strong[1]+'점), 약점 단계는 **'+e.weak[0]+'**('+e.weak[1]+'점)임. '+
        (e.weak[0]==='면접'?'이 사주는 필기로 줄을 세우고 면접에서 지는 쪽임. 준비 시간을 필기와 똑같이 면접에 써야 함.'
        :e.weak[0]==='필기'?'앉아 있는 시간이 제일 약함. 재능이 아니라 환경 문제라서 사람을 붙여야 함.'
        :e.weak[0]==='최종'?'마지막에서 흔들림. 기다리는 동안 손대는 습관 하나가 결과를 바꿈.'
        :'서류에서 먼저 잘림. 경력을 나열하지 말고 결과로 다시 써야 함.'),
      d.climate.txt+' 그래서 시험장에서는 '+
        (d.climate.need!==null
          ? (d.climate.full
              ? d.climate.el+'이 이미 넉넉해서 과열되는 쪽이 문제임. 카페인·늦은 밤·과한 각성을 빼는 게 점수를 바꿈.'
              : d.climate.el+'에 가까운 조건(물·온도·조명)을 챙기는 게 실제로 점수를 바꿈.')
          : '컨디션을 끝까지 균일하게 유지하는 게 실력만큼 중요함.')+
        (e.noble?' 그리고 천을귀인 자리가 있어서 막히는 순간에 누가 손을 잡아주는 일이 실제로 생김. 그 손은 물어보는 사람에게만 옴.':''),
      '일주·계절까지 넣으면 이럼. '+L.ilju.s+' 그래서 이 사주는 '+L.ilju.w+'. 시험장에서 이 약점이 나오는 순간이 바로 '+e.trap+'이고, 그래서 막는 문장을 미리 정해둬야 함.',
      '그리고 이 사주가 필요한 기운은 '+L.yong.emo+' '+L.yong.ko+'인데 지금 '+L.yong.pct+'%라, '+D.YONG[L.yong.el]+' 시험 전날 밤에 새로 공부하는 건 의미 없고, 이 기운을 채우는 쪽에 시간을 쓰셈.'
    ]
  });

  /* 3) 단계별 표 */
  blocks.push({
    h:'단계별로 어디서 갈리나',
    kicker:'📉 네 숫자로 계산',
    table:{head:['단계','점수','판정','한 줄'], rows:[
      ['서류', e.doc+'점', e.doc>=78?'단단함':(e.doc>=64?'충분':(e.doc>=50?'불안정':'약함')),
        e.doc>=78?'스펙보다 정리로 붙는 쪽. 문장 길이와 항목 순서만 맞추면 통과함'
        :e.doc>=64?'형식에서 크게 안 깎임. 남과 똑같이 쓰면 묻히는 게 유일한 위험'
        :e.doc>=50?'항목은 맞는데 순서가 흔들림. 결론부터 쓰는 습관 하나로 올라감'
        :'여기서 먼저 잘림. 경력·자격을 나열하지 말고 "그래서 뭘 할 수 있는데"로 다시 써야 함'],
      ['필기', e.pw+'점', e.pw>=78?'단단함':(e.pw>=64?'충분':(e.pw>=50?'불안정':'약함')),
        e.pw>=78?'앉아서 파는 게 이 사주의 무기. 기출 한 바퀴면 점수가 그대로 붙음'
        :e.pw>=64?'공부량이 그대로 점수가 됨. 새 자료보다 틀린 것만 다시 보는 쪽이 빠름'
        :e.pw>=50?'아는 것과 쓰는 게 따로 놀음. 시간 재고 푸는 연습이 없으면 당일에 무너짐'
        :'혼자 앉는 힘이 제일 약함. 이 단계는 사람을 붙여야 함 — 스터디·과외·학원 중 하나'],
      ['면접', e.iw+'점', e.iw>=78?'단단함':(e.iw>=64?'충분':(e.iw>=50?'불안정':'약함')),
        e.iw>=78?'말로 뒤집는 쪽. 질문을 되받아 대화로 만들면 그 방은 네가 잡음'
        :e.iw>=64?'준비한 답은 잘 나옴. 없는 질문이 나오면 표정이 굳는 게 변수'
        :e.iw>=50?'말이 늦게 나와서 준비한 것도 반만 전달됨. 첫 문장을 외우는 쪽이 맞음'
        :'말로는 못 이김. 태도·성실·경험담 하나로 승부해야 하고, 이 단계가 최대 약점임'],
      ['최종', e.lw+'점', e.lw>=78?'단단함':(e.lw>=64?'충분':(e.lw>=50?'불안정':'약함')),
        e.lw>=78?'마지막에 미끄러지지 않는 사주. 통보 전까진 아무것도 안 바꾸면 됨'
        :e.lw>=64?'최종은 무난한데, 조급해져서 스스로 판을 흔드는 게 유일한 변수'
        :e.lw>=50?'여기서 갈림. 결과 기다리는 동안 지원서 고치면 그게 그대로 티 남'
        :'최종에서 흔들리는 사주. 발표 전까지 아무 연락도 하지 말고 기다리는 게 맞음']
    ]},
    ps:[
      '이 표는 네 십성 개수·월지 그릇·기운 강약·대운·천을귀인을 단계마다 다르게 넣어 계산한 거임. 같은 사주라도 단계마다 점수가 다르게 나옴.',
      '가장 낮은 칸이 '+e.weak[0]+' '+e.weak[1]+'점임. 시험은 평균이 아니라 가장 낮은 칸에서 떨어지니까, 준비 시간의 절반은 여기로 보내셈.',
      e.strong[0]+josaEun(e.strong[0])+' '+e.strong[1]+'점이라 더 안 해도 됨. 잘하는 걸 더 파는 건 안전해 보이지만, 실제로는 떨어지는 칸을 그대로 두는 선택임.'
    ]
  });

  /* 4) 무기 */
  blocks.push({
    h:'평가자 눈에 비치는 네 무기 — '+e.weapon,
    kicker:'🗡️ 이 한 개만',
    quote:'면접은 실력 자랑이 아니라, 이 사람과 일해도 되겠다는 확신을 만드는 자리임.',
    ps:[
      e.weaponWhy,
      e.weaponUse,
      '이 무기는 '+a.name+'의 장점과 같은 뿌리임. '+a.good[0]+' — 이게 서류가 아니라 사람 앞에서 드러나는 순간이 면접임. 그래서 이 사주는 "잘 준비한 사람"보다 "같이 일하고 싶은 사람"으로 뽑히는 쪽임.'
    ]
  });

  /* 5) 함정 */
  blocks.push({
    h:'감점당하는 결정적 함정 — '+e.trap,
    kicker:'💣 여기서 깎임',
    warn:{t:'이 하나만 나와도 앞의 좋은 인상이 지워짐', ps:[
      e.trapWhy+e.lackTrap,
      e.trapFix,
      '이건 성격을 고치는 문제가 아니라 순서를 바꾸는 문제임. '+e.trap+'이 나오려는 순간을 미리 알아두고, 그 순간에 쓸 문장 하나를 정해두셈. 문장이 있으면 성격은 안 고쳐도 됨.'
    ]},
    ps:[
      '면접에서 떨어지는 사람은 실력이 부족해서가 아님. 이 함정이 한 번 나와서임. 그래서 준비는 지식이 아니라 이 한 장면을 막는 쪽으로 해야 함.'
    ]
  });

  /* 6) 상황별 */
  var waitLine = '발표 기다리는 중이면 지금은 아무것도 안 바꾸는 게 정답임. 지원서 수정·결과 검색·지인에게 물어보기, 이 셋은 판을 흔들 뿐임. 대신 다음 턴 서류를 한 장 미리 써두셈.';
  if(e.peakP>=68) waitLine += ' 통보는 '+e.peakTxt+'에 붙을 확률이 제일 높음. 그 달에 연락이 오면 그 자리에서 대답하지 말고 하루 뒤에 답하셈.';
  var nearLine = '시험이 코앞이면 새로 시작하는 건 다 버리고 셋만 하셈. 하나, 답의 첫 문장을 소리 내어 세 번. 둘, 모르는 질문에 쓸 문장 한 개. 셋, 시험장 온도·복장·물 — 이 사주는 '+(d.climate.key==='무난'?'기운이 균형형이라':'컨디션에서 점수가 갈리는 쪽이라')+' 컨디션 관리가 곧 점수임.';
  blocks.push({
    h:'이미 쳤다면 / 코앞이라면',
    kicker:'⏳ 지금 어느 쪽이야',
    steps:[
      {when:'발표 대기 중', t:'아무것도 안 바꾸기', d:waitLine},
      {when:'D-7 이내', t:'셋만 하기', d:nearLine},
      {when:'결과가 나온 날', t:'하루 뒤에 결정', d:'붙었으면 첫 3개월은 조용히 다니셈. 이 사주는 새 자리에서 말이 먼저 나가서 초반에 오해를 삼. 떨어졌으면 그날 결론 내리지 말고 48시간 안에 다음 턴 서류 한 장만 다시 쓰셈. 결과는 판정이지 평가가 아님.'}
    ],
    ps:[
      '이 사주가 제일 많이 하는 실수는 준비 부족이 아니라 타이밍 실수임. 이미 끝난 걸 붙잡거나, 아직 안 온 결과를 미리 결론 내리는 쪽.',
      '그래서 지금 할 일은 하나로 정리됨 — '+(e.peakP>=68?e.peakTxt+'까지 몸과 서류를 그대로 두고, 그 달에 움직이는 것.':'점수 높은 달까지 아무것도 안 바꾸고 기다리는 것.')+' 이게 이 사주한테 제일 어렵고, 제일 확률이 높은 선택임.'
    ]
  });

  /* 7) 마무리 */
  blocks.push({
    h:'한 줄로 정리',
    kicker:'🎬 마무리',
    ps:[
      e.verdict+' — '+(e.peakP>=56?e.peakTxt+' 한 달이 승부처임.':'이번 판은 때가 아님. 다음 판을 준비하는 쪽이 맞음.'),
      '이번 턴에 챙길 건 셋임. **'+e.weak[0]+'에 시간의 절반**, **'+e.weapon+'을 한 문장으로**, **'+e.trap+'을 막는 문장 하나**. 이 셋만 하면 나머지는 사주가 함.',
      '그리고 결과와 상관없이 하나만 기억하셈. 이 사주는 한 번 붙으면 그 자리에서 오래 감. 그래서 이번 턴이 마지막이 아니라, 붙었을 때 버티는 게 진짜 승부임.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchExam(ctx)},
    lead:['판정: **'+e.verdict+'**', '어디서 갈리는지는 아래 표부터 보면 됨.'],
    blocks:blocks
  };
}


var MENUS = [
  {id:'newyear', no:'01', price:2400, carrot:4, tag:'신년사주', emoji:'📅',
   title:'2027년 어떻게 버팀?',
   sub:'새해 인생 난이도: 꿀빨기 vs 불지옥', build:buildNewyear},
  {id:'love', no:'02', price:1200, carrot:2, tag:'썸·연애', emoji:'💘',
   title:'내 썸·연애 패턴 & 탈출각',
   sub:'설렘으로 시작해서 잠수로 끝나는 이유', build:buildLove},
  {id:'habsa', no:'03', price:1800, carrot:3, tag:'궁합', emoji:'🐾',
   title:'나랑 걔, 같은 우리 넣으면 누가 먼저 물어뜯을까?',
   sub:'상대 생년월일 넣으면 바로 판정', build:buildHabsa},
  {id:'escape', no:'04', price:1800, carrot:3, tag:'이직·상사', emoji:'🏃',
   title:'개떡같은 상사랑 이번엔 헤어질 수 있을까?',
   sub:'올해 이직·시험·탈출, 각 나올까?', build:buildEscape},
  {id:'money', no:'05', price:2400, carrot:4, tag:'돈', emoji:'🕵️',
   title:'내 지갑 구멍 낸 범인 & 돈 터지는 달',
   sub:'범인은 대개 이 우리 안에 있음', build:buildMoney},
  {id:'exlove', no:'06', price:1200, carrot:2, tag:'후폭풍·재회', emoji:'🔥',
   title:'전애인 소각장',
   sub:'걔 후폭풍 올까, 나 혼자 흑역사 쓸까?', build:buildExlove},
  {id:'spouse', no:'07', price:600, carrot:1, tag:'배우자', emoji:'💍',
   title:'미래 배우자 사육 설명서',
   sub:'평생 먹여 살릴 인간의 몽타주 & 직업', build:buildSpouse},
  {id:'battery', no:'08', price:1200, carrot:2, tag:'멘탈', emoji:'🔋',
   title:'배터리 1% 방전주의보',
   sub:'내 기력 빨아먹는 주범 & 멘탈 심폐소생', build:buildBattery},
  {id:'exam', no:'09', price:1800, carrot:3, tag:'시험·면접', emoji:'🎯',
   title:'합격자 명단에 내 이름 있을까?',
   sub:'공시·취준·면접 이번 턴에 끝낼 확률', build:buildExam}
];

window.SZOO = {
  ANIMALS:ANIMALS,
  MENUS:MENUS,
  spouseFile:function(br){ return SPOUSE[br%12].file; },
  animalFor:function(stem){ return ANIMALS[stem]; },
  animalsOfEl:animalsOfEl,
  buildJournal:buildJournal,
  punchLine:punchLine,
  deepLayer:function(ctx){ return dLayer(ctx); },
  year2027:year2027,
  godKo:godKo,
  relKo:relKo
};
})();
