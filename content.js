/* =====================================================================
   사주동물원 v87 · 카피 · 동물 데이터 · 유료 메뉴 콘텐츠
   톤: MZ 반말 구어체. 짧게 끊고, 핵폭탄처럼 한 방. 한자 금지.
   강조: **핑크 볼드** / ==라임 형광==
   계산: 만세력·힘의 세기·용신/기신·표식·달/해 흐름 모두 사주봄과 같은 규칙.
   ===================================================================== */
(function(){
'use strict';
var S = window.SZ;
var D = window.SZDEEP;

/* ------------------------------------------------------------------
   1. 열 마리 개체 (중심 글자 10개에 1:1)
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
/* =====================================================================
   v87 공통 층 · 동물 성질 · 기운 이야기 · 쉬운 말 사전
   ===================================================================== */

/* ------------------------------------------------------------------
   열 마리 개체의 '타고난 성질' · 찰떡/상극 자리에서도 이 성질을 그대로 씀
   scene = 이 동물이 찰떡일 때(걔 기운이 내 기운을 살려줄 때) 왜 찰떡인지
   clash = 이 동물이 상극일 때(걔 기운이 내 기운을 누를 때) 왜 상극인지
   ------------------------------------------------------------------ */
var TRAIT=[
 { /* 0 갑 · 나무늘보 (목) */
   temper:['한번 마음먹으면 3년 걸려도 그 길로 감. 문제는 출발할 때까지가 제일 오래 걸림.',
           '말수가 적고 표정이 잘 안 변함. 옆 사람은 이 애가 화난 건지 졸린 건지 끝까지 모름.',
           '자기 속도가 세상에서 제일 중요함. 재촉하면 말이 아니라 몸부터 굳음.'],
   one:'3년 걸려도 자기 길로 가는 고집왕',
   scene:'나무 기운으로 불인 너를 지켜주는 쪽. 누가 뭐래도 자기 속도로 버티는 애라, 네가 흔들릴 때 옆에서 제일 먼저 진정됨. 대신 걔가 사흘 답장 안 해도 서운해하면 안 됨. 걔는 그 속도가 정상임.',
   clash:'나무 기운으로 흙인 너를 파고드는 쪽. 걔는 자기 페이스로 새 걸 벌리는데, 버티는 게 특기인 너는 그 자리에서 굳음. 네가 "좀 멈춰"라고 하면 걔는 "왜?"라고만 함.'},
 { /* 1 을 · 길냥이 (목) */
   temper:['어디든 눕고 어디든 적응함. 그런데 정작 자기가 어디 있고 싶은지는 본인도 모름.',
           '분위기 온도가 바뀌는 걸 반 박자 먼저 알아챔. 눈치가 아니라 센서임.',
           '싫은 말은 웃으면서 넘김. 넘긴 게 아니라 다 쌓아둔 거임.'],
   one:'어디든 눕는 적응왕, 속으론 다 계산함',
   scene:'나무 기운으로 불인 너에게 불씨를 옮겨주는 쪽. 네 기분이 가라앉은 걸 눈치로 먼저 알아채고, 말없이 와서 옆에 눕고 다리를 네 무릎에 올려놓음. 위로를 말로 안 해서 오히려 편함.',
   clash:'나무 기운으로 흙인 너를 갉아먹는 쪽. 걔는 어디든 눕는 척하면서 결국 자기 좋은 자리만 골라 가고, 너는 그 자리를 지키느라 혼자 남음.'},
 { /* 2 병 · 불여우 (화) */
   temper:['방에 들어가면 공기가 한 번 환해짐. 시작할 때가 제일 밝음.',
           '열정 30초인데 그 30초에 다 해버림. 마무리는 대개 남이 함.',
           '말이 생각보다 빨리 나감. 그래서 웃기고, 그래서 사고 남.'],
   one:'시작 30초에 다 쏟는 불꽃형, 마무리는 남이 함',
   scene:'불 기운으로 흙인 너를 데워주는 쪽. 네가 미루던 일을 "일단 해보자"로 3초 만에 열어줌. 판을 깔아주면 네가 마무리만 하면 되니까 일이 빨리 풀림.',
   clash:'불 기운으로 쇠인 너를 녹이는 쪽. 걔 말과 표정이 30초 만에 바뀌는데, 원칙이 분명한 너는 그 온도차를 못 견딤. 네가 선을 그으려 하면 걔는 더 뜨겁게 밀어붙임.'},
 { /* 3 정 · 너구리 (화) */
   temper:['낮엔 쿨한 척, 밤엔 8년 전 대화를 한 줄씩 복기함. 그게 취미이자 운동임.',
           '조용한데 관찰은 다 함. 누가 어느 자리에서 무슨 말 했는지 다 기억함.',
           '한 번 챙긴 사람은 오래 감. 대신 그 온도를 말로는 절대 안 함.'],
   one:'밤에 혼자 복기하는 관찰자, 온도를 말로 안 함',
   scene:'불 기운으로 흙인 너를 은근히 지펴주는 쪽. 네가 말 안 하고 속으로 정리할 때 굳이 캐묻지 않고 옆에 있어 줌. 걔도 복기하는 애라 밤새 같은 대화를 세 번 하게 됨. 위로가 되는데 잠은 없어짐.',
   clash:'불 기운으로 쇠인 너를 벼리는 쪽. 걔는 조용히 마음을 굴리다가 어느 날 다르게 말함. 깐깐한 너는 그 온도 변화를 하루 종일 해석하고, 걔는 그걸 모름.'},
 { /* 4 무 · 킹콩 (토) */
   temper:['안 움직이는 게 아니라 안 흔들리는 거임. 사람들이 그 둘을 구분 못 함.',
           '말이 느리고 표정이 적어서 첫인상은 무뚝뚝함. 근데 옆에 오래 있는 사람은 이 애 없으면 불안해함.',
           '결정을 맡기는 자리가 어울림. 대신 미루면 산이 아니라 그냥 돌덩이가 됨.'],
   one:'안 흔들리는 척하는 산, 사실 안 움직임',
   scene:'흙 기운으로 쇠인 너를 든든하게 받쳐주는 쪽. 다 흔들릴 때 걔만 제자리에 있어서 네가 기댈 곳이 생김. 대신 걔는 "괜찮아"를 세 번 말하고도 안 움직임. 그때 재촉하면 산이 굳음.',
   clash:'흙 기운으로 물인 너를 막는 쪽. 흘러가야 하는 너를 걔는 자리에 묶어두려 함. 네가 나가려 할수록 걔는 더 버티고, 그러면 네 물이 탁해짐.'},
 { /* 5 기 · 카피바라 (토) */
   temper:['사람 편하게 만드는 재주가 있음. 머리 위에 뭐 올려놔도 화 안 냄.',
           '다 받아주다가 어느 날 조용히 사라짐. 그게 이 애의 가장 조용한 폭력임.',
           '자기 몫을 속으로 세고 있음. 세는 걸 말 안 해서 상대는 끝까지 모름.'],
   one:'다 받아주다가 조용히 사라지는 카피바라',
   scene:'흙 기운으로 쇠인 너를 품어주는 쪽. 네가 실수해도 "그럴 수 있지" 하고 넘어감. 네가 제일 무서운 게 혼나는 건데 걔는 안 혼냄. 대신 걔가 조용해지는 날이 진짜 경고임. 그때 이미 다 받아둔 상태임.',
   clash:'흙 기운으로 물인 너를 가두는 쪽. 네가 할 말을 다 하고, 걔는 참고 참다가 어느 날 한 번에 터짐. 걔는 "그걸 왜 이제 말해?" 하고, 너는 "그걸 왜 매번 말해?" 하고. 그 오해가 오래 감.'},
 { /* 6 경 · 딱따구리 (금) */
   temper:['일단 쪼이고 봄. 부딪혀서 고치면 된다는 신념이 있어서 진짜 뚫고 나옴.',
           '옳고 그름이 분명하고 결정이 빠름. 회의 끝나기 전에 이미 시작함.',
           '그 부리가 가끔 사람한테 감. 본인은 그걸 "지적"이라고 부름.'],
   one:'일단 쪼이고 보는 팩폭왕, 부리가 사람한테 감',
   scene:'쇠 기운으로 물인 너를 키워주는 쪽. 네가 대충 넘기려던 걸 걔가 못 넘겨서 결과물이 깔끔해짐. 대신 걔 기준에 못 미치면 표정이 굳고, 네가 그 표정을 하루 종일 해석함.',
   clash:'쇠 기운으로 나무인 너를 베는 쪽. 걔의 팩폭은 맞는데 날이 너무 날카로워서 너는 말이 아니라 상처로 받음. 과감하게 자란 나무인 너는 그 부리 때문에 자라는 걸 멈추게 됨.'},
 { /* 7 신 · 페르시안 (금) */
   temper:['10원도 못 믿어서 영수증을 째려봄. 근데 그 10원 아껴서 3만원짜리 지름.',
           '눈이 정확해서 남이 못 보는 걸 먼저 봄. 그 정확함이 사람까지 재단할 때가 있음.',
           '싫은 건 바로 티가 남. 애매하게 넘어가는 걸 못 견딤.'],
   one:'영수증 째려보는 정확왕, 애매한 걸 못 견딤',
   scene:'쇠 기운으로 물인 너를 다듬어주는 쪽. 네가 흐지부지 넘기던 걸 걔가 딱 잡아줘서 일이 깔끔하게 정리됨. 대신 걔 기준에 못 미치면 표정이 굳고, 네가 그 표정을 하루 종일 해석하게 됨.',
   clash:'쇠 기운으로 나무인 너를 재단하는 쪽. 걔의 깐깐한 기준이 네 자유를 조이고, 네 즉흥이 걔 눈엔 대충으로 보임. 둘 다 상대가 자기보다 성의 없다고 생각해서 화해가 제일 늦는 조합임.'},
 { /* 8 임 · 수달 (수) */
   temper:['물 흐르듯 삼. 시야가 넓고 흐름 읽는 눈이 있음. 흘러가다 약속도 같이 갈 때가 있음.',
           '가만히 두면 알아서 바다로 감. 가두면 물이 탁해짐.',
           '큰 그림은 잘 보는데 오늘 약속은 자주 잊음.'],
   one:'흐르는 대로 사는 자유인, 오늘 약속은 자주 잊음',
   scene:'물 기운으로 나무인 너를 살려주는 쪽. 네가 갇힌 기분일 때 걔가 판을 넓혀줌. "그거 말고 이것도 있어"가 입버릇이라 네 선택지가 늘어남. 대신 걔는 약속 시간을 흐름이라고 부름. 기다리는 쪽은 늘 너임.',
   clash:'물 기운으로 불인 너를 끄는 쪽. 뜨겁게 타오르는 너는 걔가 "천천히 해" 하고 흘려보낼 때마다 기가 죽음. 네가 속도를 내자고 하면 걔는 더 멀리 흘러감.'},
 { /* 9 계 · 개구리 (수) */
   temper:['비 오면 갑자기 철학자가 됨. 감성은 넘치는데 연락은 안 함.',
           '말 안 한 것까지 읽음. 그래서 혼자 아픈 일이 많음.',
           '머릿속엔 문장이 많은데 꺼내는 데 한 계절 걸림.'],
   one:'비 오면 철학자 되는 감성 관찰자',
   scene:'물 기운으로 나무인 너에게 스며드는 쪽. 네가 말로 못 한 걸 걔가 눈으로 읽어줌. 설명을 안 해도 되는 사람이 생김. 대신 걔는 연락을 안 함. 네가 그 침묵을 해석하기 시작하면 혼자 밤을 새움.',
   clash:'물 기운으로 불인 너를 적시는 쪽. 너는 말로 확정하고 싶어 하고 걔는 말을 아낌. 네가 물어볼수록 걔는 더 조용해지고, 너는 그 조용함을 거절로 읽음. 확인하려는 순간부터 이 관계는 끝나기 시작함.'}
];
var KIND=['나무늘보','길냥이','불여우','너구리','킹콩','카피바라','딱따구리','페르시안','수달','개구리'];
ANIMALS.forEach(function(a,i){ var t=TRAIT[i]; a.temper=t.temper; a.one=t.one; a.scene=t.scene; a.clash=t.clash; a.kind=KIND[i]; });
function animalsOfEl(el){ return ANIMALS.filter(function(a){ return a.el===el; }); }

/* 두 기운 사이 — 내 기운 기준으로 누가 누구를 살리고 누르는지 */
var CHEM={
  same:  {tag:'같은 기운',   line:'같은 기운끼리라 말이 빨리 통함. 대신 둘 다 같은 데서 같이 지치고 같이 눈에 띔.'},
  feed:  {tag:'나를 살려주는 쪽', line:'걔 기운이 네 기운을 계속 살려줌. 걔 옆에서 유난히 편한 이유가 이거임. 대신 걔가 지치면 네 연료도 같이 끊김.'},
  fed:   {tag:'내가 살려주는 쪽', line:'네 기운이 걔 기운을 키움. 네가 다 퍼주고 걔가 크는 구도라, 오래 가면 네가 먼저 마름.'},
  press: {tag:'내가 누르는 쪽',  line:'네 기운이 걔 기운을 누름. 처음엔 네가 위인데, 걔가 익숙해지면 그 위에서 눕.'},
  pressed:{tag:'나를 누르는 쪽', line:'걔 기운이 너를 누름. 같이 있으면 네가 자꾸 참게 되고, 참은 게 차면 어느 날 크게 물어뜯음.'}
};
function chemType(myEl,theirEl){
  if(myEl===theirEl) return 'same';
  if((theirEl+1)%5===myEl) return 'feed';
  if((myEl+1)%5===theirEl) return 'fed';
  if((myEl+2)%5===theirEl) return 'press';
  return 'pressed';
}

/* ------------------------------------------------------------------
   쉬운 말 사전 · 어려운 사주 용어는 여기서 끝낸다
   ------------------------------------------------------------------ */
var EL_KO=S.EL_KO;                       /* 나무 불 흙 쇠 물 */
var EL_EMO=['🌳','🔥','⛰️','⚔️','💧'];
var STEM_READ=['갑','을','병','정','무','기','경','신','임','계'];
var BR_READ=['자','축','인','묘','진','사','오','미','신','유','술','해'];
var STEM_WORD=['큰나무','넝쿨풀','햇살','촛불','큰산','밭','칼','보석','큰물','이슬'];
var STEM_EMO=['🌳','🌿','☀️','🕯️','⛰️','🌾','⚔️','💎','🌊','💧'];
var BR_WORD=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
var BR_EMO=['🐭','🐮','🐯','🐰','🐲','🐍','🐴','🐑','🐵','🐔','🐶','🐷'];
var GOD_LABEL={'비겁':'고집·자존심','식상':'말빨·끼','재성':'돈 냄새','관성':'체면·참을성','인성':'생각·멘탈'};
var GOD_SAY={
  '비겁':'사람을 내 편으로 만드는 쪽',
  '식상':'말과 재주로 판을 띄우는 쪽',
  '재성':'현실 계산이 빠른 쪽',
  '관성':'맡은 자리를 지키는 쪽',
  '인성':'받아들이고 오래 생각하는 쪽'
};
var STR_SHORT={'강':'짱짱한 쪽','중':'반반인 쪽','약':'얇은 쪽'};
var GOD_GOOD={'비겁':'사람을 내 편으로 만드는 힘 있음','식상':'표현이 빠르고 손끝이 좋음','재성':'돈 계산과 현실 판단이 빠름',
  '관성':'맡은 일은 끝까지 해냄','인성':'잘 받아들이고 오래 기억함'};
var GOD_BAD={'비겁':'내 것과 남의 것 경계가 흐려질 때가 있음','식상':'할 말은 잘 하는데 정작 중요한 말은 미룸',
  '재성':'사람도 셈으로 재봐야 직성이 풀림','관성':'남이 정한 기준에 내 하루를 맞출 때가 있음','인성':'생각이 길어져서 첫발이 늦음'};
var EL_LACK={'0':'새로 시작하는 힘','1':'표현하는 힘','2':'버티는 힘','3':'끊는 힘','4':'식히는 힘'};
var EL_FILL={'0':'새 일을 벌이고 첫 삽을 뜨는 것','1':'말로 꺼내고 밝게 드러내는 것','2':'생활을 고정하고 약속을 지키는 것',
  '3':'아니라고 말하고 버릴 걸 버리는 것','4':'혼자 쉬고 감정을 식히는 것'};
var SEASON_WORD=['한겨울','늦겨울','이른 봄','봄','늦봄','초여름','한여름','늦여름','초가을','가을','늦가을','초겨울'];
var SEASON_FEEL=[
  '한겨울 태생이라 겨울잠 자는 쪽. 밖으로 안 나가고 안에서 오래 익힘',
  '늦겨울 태생이라 얼음 밑에서 준비하는 쪽. 시작이 늦은 대신 한 번 걸으면 안 멈춤',
  '이른 봄 태생이라 굳었던 게 막 풀리는 쪽. 첫걸음이 제일 느리고 그다음이 빠름',
  '봄 태생이라 자라나는 쪽. 새 일 벌이는 데 거리낌이 없음',
  '늦봄 태생이라 꽃이 지고 열매를 준비하는 쪽. 겉은 끝물 같고 속은 준비 중',
  '초여름 태생이라 밖으로 뻗는 쪽. 말과 행동이 같이 빨라짐',
  '한여름 태생이라 제일 뜨거운 자리. 존재만으로 판이 밝아지고 그늘이 없음',
  '늦여름 태생이라 열매가 여무는 쪽. 감정이 깊고 결과로 말함',
  '초가을 태생이라 기운이 한 번 바뀌는 자리. 마음이 맑고 사람을 정확히 봄',
  '가을 태생이라 거두고 정리하는 쪽. 기준이 세고 손이 정확함',
  '늦가을 태생이라 안으로 모으는 쪽. 생각이 깊고 말이 적음',
  '초겨울 태생이라 물이 깊어지는 자리. 겉보다 속이 넓음'
];
var STR_SAY={
  '강':'혼자서도 잘 큼. 대신 그 힘이 안으로만 돌면 고집이 됨',
  '중':'그날 컨디션에 따라 다른 애가 됨. 그래서 컨디션 관리가 곧 실력임',
  '약':'혼자 버티기보다 옆에 누구를 두느냐로 하루가 갈림'
};
/* 관계를 쉬운 말로 (사주봄 relType 결과를 그대로 받는다) */
var REL_EASY={
  '육합':'서로 잘 붙는다','삼합':'한 방향으로 묶인다','방합':'같은 편이 된다','충':'정면으로 부딪힌다',
  '형':'일이 얽히고 꼬인다','파':'묶여 있던 게 끊긴다','해':'말이 오해로 번진다','원진':'이유 없이 서운해진다',
  '동일':'같은 글자가 겹쳐 장단점이 같이 커진다','':'특별히 엮이지 않는다'
};
var REL_SHORT={'육합':'잘 붙음','삼합':'한 방향','방합':'같은 편','충':'정면 충돌','형':'서로 자극',
  '파':'중간에 끊김','해':'한쪽 소모','원진':'이유 없이 짜증','동일':'같은 글자','':'특별한 인연 없음'};
function relEasy(x){ return REL_EASY[x]||'특별히 엮이지 않는다'; }
function relShort(x){ return REL_SHORT[x]||'특별한 인연 없음'; }
var REL_ADJ={'육합':'서로 잘 붙는','삼합':'한 방향으로 묶이는','방합':'같은 편이 되는','충':'정면으로 부딪히는',
  '형':'서로 얽히고 자극하는','파':'중간에 끊기는','해':'한쪽이 소모되는','원진':'이유 없이 서운해지는','동일':'같은 글자가 겹치는','':'특별히 엮이지 않는'};
function relAdj(x){ return REL_ADJ[x]||'특별히 엮이지 않는'; }
var REL_GOOD={ '육합':1 };
var REL_BAD={ '충':1,'형':1,'파':1,'해':1,'원진':1 };

function mod(n,m){ return ((n%m)+m)%m; }
function hasJong(s){
  if(!s) return false;
  var c=String(s).charCodeAt(String(s).length-1);
  if(c<0xAC00||c>0xD7A3) return false;
  return (c-0xAC00)%28!==0;
}
function jEun(s){ return hasJong(s)?'은':'는'; }
function jI(s){ return hasJong(s)?'이':'가'; }
function jGwa(s){ return hasJong(s)?'과':'와'; }
function jEul(s){ return hasJong(s)?'을':'를'; }
function jRa(s){ return hasJong(s)?'이라':'라'; }
function pick(n,arr){ return arr[((n%arr.length)+arr.length)%arr.length]; }
function monthList(arr){
  arr=arr||[];
  if(!arr.length) return '없음';
  if(arr.length<=4) return arr.join(' · ');
  return arr.slice(0,4).join(' · ')+' 외 '+(arr.length-4)+'달';
}
function pz(idx){ return STEM_READ[idx%10]+BR_READ[idx%12]; }

/* ------------------------------------------------------------------
   한 사람 계산을 한 번에 (모든 테마가 이걸 씀)
   ------------------------------------------------------------------ */
function climateOf(R){
  var br=R.mIdx%12, el=R.dayEl, p=R.pct;
  var winter=[11,0,1].indexOf(br)>=0, summer=[5,6,7].indexOf(br)>=0;
  var autumn=[8,9,10].indexOf(br)>=0, spring=[2,3,4].indexOf(br)>=0;
  var o;
  if(winter&&(el===0||el===1)) o={name:'얼어 있는 겨울 판', needEl:1,
    base:'태어난 달이 겨울이라 판이 얼어 있음. 불이 없으면 재능은 있는데 시동이 안 걸림.',
    enough:'겨울 태생인데 불이 넉넉해서 얼었던 게 풀린 판. 대신 불이 세서 급해지는 게 흠임.'};
  else if(summer&&(el===3||el===4)) o={name:'마른 여름 판', needEl:4,
    base:'태어난 달이 여름이라 판이 말라 있음. 물이 없으면 버티다가 판단부터 갈라짐.',
    enough:'여름 태생인데 물이 넉넉해서 마르지 않은 판. 대신 물이 많아 결정이 늦어지는 게 흠임.'};
  else if(autumn&&el===0) o={name:'톱날 위의 가을 판', needEl:4,
    base:'가을 판에 나무로 태어나서 톱날 위에 서 있음. 물이 없으면 끊는 말이 먼저 나감.',
    enough:'가을 판인데 물이 있어서 톱날이 무뎌진 판. 대신 결단이 늦어지는 게 흠임.'};
  else if(spring&&el===2) o={name:'젖은 봄 판', needEl:1,
    base:'봄 판에 흙으로 태어나서 땅이 젖어 있음. 불이 없으면 마음이 굳기 전에 무거워짐.',
    enough:'봄 판인데 불이 있어서 땅이 마른 판. 대신 조급해지는 게 흠임.'};
  else o={name:'사계절 다 버티는 판', needEl:null,
    base:'계절과 내 기운이 크게 부딪히지 않아서 극단이 없음. 대신 확실히 편한 계절도 없음.',
    enough:'계절과 내 기운이 크게 부딪히지 않아서 극단이 없음.'};
  o.full=(o.needEl!==null)&&(R.pct[o.needEl]>=22);
  o.line=o.full?o.enough:o.base;
  o.ko=(o.needEl!==null)?EL_KO[o.needEl]:'';
  return o;
}

/* 달·해 하나를 사주봄과 똑같이 읽어 온다 */
function monthOf(R,y,m){
  var info=D.monthInfo(R,y,m);
  return {y:y,m:m,label:m+'월',stem:info.stem,branch:info.branch,god:info.god,grp:info.grp,
          info:info,tone:info.tone,score:info.score,
          code:STEM_READ[info.stem]+BR_READ[info.branch]+' '+BR_EMO[info.branch]};
}
function monthsAhead(R,n){
  var d=new Date(), y=d.getFullYear(), m=d.getMonth()+1, out=[];
  for(var i=0;i<n;i++){
    var mo=monthOf(R,y,m);
    mo.label=(String(y).slice(2))+'.'+(m<10?'0':'')+m;
    out.push(mo);
    m++; if(m>12){ m=1; y++; }
  }
  return out;
}
function yearMonths(R,year){
  var out=[];
  for(var m=1;m<=12;m++) out.push(monthOf(R,year,m));
  return out;
}
function grp(g){
  if(g==='비견'||g==='겁재') return '비겁';
  if(g==='식신'||g==='상관') return '식상';
  if(g==='편재'||g==='정재') return '재성';
  if(g==='편관'||g==='정관') return '관성';
  return '인성';
}
function lay(ctx){
  if(ctx._L) return ctx._L;
  var R=ctx.R, pct=ctx.pct, i;
  var maxEl=0, minEl=0;
  for(i=1;i<5;i++){ if(pct[i]>pct[maxEl]) maxEl=i; if(pct[i]<pct[minEl]) minEl=i; }
  var cl=climateOf(R);
  var yong=D.yongOf(R,pct);
  var cur=R.daeun[R.curDaeun]||R.daeun[0];
  var nxt=R.daeun[R.curDaeun+1]||R.daeun[R.daeun.length-1];
  var cg=S.tenGod(R.dStem,cur.idx%10), ng=S.tenGod(R.dStem,nxt.idx%10);
  var sy=R.seun[0];
  var yInfo=D.yearInfo(R,sy.year);
  var yr={year:sy.year, idx:sy.idx, stem:sy.idx%10, branch:sy.idx%12, god:S.tenGod(R.dStem,sy.idx%10), info:yInfo};
  var gt=D.godTally(R);
  var L={
    ctx:ctx, R:R, pct:pct, g:ctx.gc, name:ctx.name, animal:ctx.animal,
    ilju:STEM_READ[R.dStem]+BR_READ[R.dBranch], iljuEmo:BR_EMO[R.dBranch],
    iljuT:D.ILJU[R.dIdx].t, iljuS:D.ILJU[R.dIdx].s, iljuW:D.ILJU[R.dIdx].w,
    birthMonth:(ctx.input&&ctx.input.m)||0,
    season:D.SEASON[R.mIdx%12], seasonWord:SEASON_WORD[R.mIdx%12],
    climate:cl, str:D.STR[R.strength], strength:R.strength,
    yong:yong, gi:D.GI[yong.gi],
    top:ctx.topGod, topN:ctx.gc[ctx.topGod], topLabel:GOD_LABEL[ctx.topGod],
    topOne:gt.top, topOneN:gt.c[gt.top],
    maxEl:maxEl, minEl:minEl,
    cur:{pillar:cur, god:cg, grp:grp(cg), txt:D.DAEUN_DEEP[cg], from:cur.from, to:cur.to,
         label:GOD_LABEL[grp(cg)]||'',
         han:STEM_READ[cur.idx%10]+BR_READ[cur.idx%12]},
    nxt:{pillar:nxt, god:ng, grp:grp(ng), txt:D.DAEUN_DEEP[ng], from:nxt.from, to:nxt.to},
    yr:yr, yrTxt:D.SEUN_DEEP[yr.god], yrGrp:grp(yr.god), yrLabel:GOD_LABEL[grp(yr.god)],
    mos:monthsAhead(R,12),
    sals:D.salsOf(R),
    bri:D.BRI[R.dBranch], dm:D.DM[R.dStem],
    pillarRows:[
      {k:'해', v:STEM_READ[R.yIdx%10]+BR_READ[R.yIdx%12]+' '+BR_EMO[R.yIdx%12]},
      {k:'달', v:STEM_READ[R.mIdx%10]+BR_READ[R.mIdx%12]+' '+BR_EMO[R.mIdx%12]},
      {k:'나', v:STEM_READ[R.dStem]+BR_READ[R.dBranch]+' '+BR_EMO[R.dBranch]},
      {k:'시간', v:(R.hIdxP!==null&&R.hIdxP!==undefined)?(STEM_READ[R.hIdxP%10]+BR_READ[R.hIdxP%12]+' '+BR_EMO[R.hIdxP%12]):'비어 있음'}
    ],
    energyRows:[
      {k:'고집·자존심', v:ctx.gc['비겁']},{k:'말빨·끼', v:ctx.gc['식상']},{k:'돈 냄새', v:ctx.gc['재성']},
      {k:'체면·참을성', v:ctx.gc['관성']},{k:'생각·멘탈', v:ctx.gc['인성']}
    ]
  };
  ctx._L=L;
  return L;
}

/* 모든 유료 테마가 같이 쓰는 여덟 글자 블록 — 제목·팁은 테마마다 다르게 */
function signBlock(L,opt){
  opt=opt||{};
  var rows=L.pillarRows.slice(0);
  return {
    h:opt.h||'네 타고난 여덟 글자',
    kicker:opt.kicker||'🧬 여덟 글자',
    sign:{
      groups:[
        {h:'네 타고난 여덟 글자는', rows:rows},
        {h:'기운은', bar:true, max:4, rows:L.energyRows}
      ],
      tip:opt.tip||'해는 타고난 환경, 달은 일하는 방식, 나는 성격, 시간은 뒷면. 숫자는 그 성향이 내 판에 몇 개 있는지임.'
    },
    ps:opt.ps||[]
  };
}
function salHas(L,key){ return !!D.salOf(L.sals,key); }
function salFirst(L,key){ return D.salOf(L.sals,key); }
function salPos(pos){ return D.salPosKo(pos); }
/* ------------------------------------------------------------------
   결과카드 한 방 · 동물 기질 + 내 사주 핵심을 한 문장에 박아 넣는다
   ------------------------------------------------------------------ */
var BOMB_A=[
  "'생각해볼게' 해놓고 3년째 그 자리인 척",
  '어디든 눕는 척하지만 제일 좋은 자리만 골라 눕는',
  '3초 만에 판 밝혀놓고 30초 만에 연료 떨어지는',
  '낮엔 쿨한 척, 새벽 3시엔 8년 전 대화 복기하는',
  '안 흔들리는 척하지만 사실 안 움직이는 걸 포장한',
  '다 받아주는 척하다가 어느 날 조용히 사라지는',
  '일단 쪼이고 보는 척, 그 부리가 사람한테 먼저 감',
  '10원도 못 믿는 척하다 3만원은 지르는',
  '물 흐르듯 사는 척하다 약속도 같이 흘려보내는',
  '비 오면 철학자인 척, 연락은 절대 안 하는'
];
var BOMB_B={
  '강':{
    '비겁':'고집 {n}개로 밀어붙여서 다 이기고 옆자리는 빈집 됨 ㅋㅋ',
    '식상':'말빨 {n}개로 판 다 띄워놓고 마무리는 남한테 넘기는 형 ㅋㅋ',
    '재성':'돈 냄새 {n}개로 크게 벌고 씀씀이가 더 커서 통장에 남는 게 없음',
    '관성':'체면 {n}개로 남이 준 자리 다 지키다 정작 내 자리는 놓치는 형',
    '인성':'생각 {n}개로 머릿속은 이미 끝났는데 현실은 아직 1페이지임'
  },
  '중':{
    '비겁':'고집 {n}개에 기운 반반이라 그날 기분에 따라 완전 다른 사람 됨',
    '식상':'말빨 {n}개로 재밌게 떠들다 집에 오면 혼자 시무룩해지는 반반 인생',
    '재성':'돈 냄새 {n}개로 계산기 켜다가 급기야 사람까지 가격표 매기는 형',
    '관성':'체면 {n}개로 남 기준에 내 하루 맞추다가 정작 내 기준을 잃어버림',
    '인성':'생각 {n}개로 머릿속에서 세 번 끝내고 입 밖으론 한 마디도 못 꺼내는 형'
  },
  '약':{
    '비겁':'고집 {n}개로 버티다가 기운 얇아서 사람 잘못 만나면 그대로 끝장',
    '식상':'말빨 {n}개로 판 띄우다가 혼자 다 하고 혼자 지쳐서 꺼지는 형',
    '재성':'돈 냄새는 잘 보는데 기운 얇아서 들어와도 남이 가져가는 형',
    '관성':'체면 {n}개로 참고 참다가 기운 얇아서 어느 날 한 번에 터져버림',
    '인성':'생각 {n}개로 상상은 넘치는데 기운 얇아서 시작 자체를 못 하는 형'
  }
};
function bombLine(ctx){
  var L=lay(ctx), R=L.R;
  var tpl=BOMB_B[R.strength][ctx.topGod]||'';
  var b=tpl.replace('{n}',String(ctx.gc[ctx.topGod]||0));
  return BOMB_A[R.dStem]+', **'+b+'**';
}
function punchLine(ctx){ return bombLine(ctx); }

/* 테마별 첫 한 방 — 테마마다 다른 얘기를 한다 */
function punchNewyear(ctx){
  var L=lay(ctx), R=L.R;
  var y=D.yearInfo(R,2027);
  var t=y.tone;
  return '2027년은 '+(t==='open'?'**문이 열리는 해**임. 시도하면 붙고, 가만히 있으면 남이 가져감. '
    :t==='hold'?'**버티는 해**임. 아무 때나 움직이면 여기서 깨짐. 큰 결정은 반년 미루셈. '
    :'**오르내리는 해**임. 되는 달과 안 되는 달이 반씩이라 달력부터 펴야 함. ')+
    '2027년 아래 글자 '+BR_WORD[y.branch]+jI(BR_WORD[y.branch])+' '+(y.rels.length?'내 사주와 '+relAdj(y.rels[0].type)+' 자리로 만남':'내 사주랑 크게 부딪히는 자리가 없음')+'. '+
    (y.gi?'독이 되는 '+(y.sEl===L.yong.gi?EL_KO[y.sEl]:EL_KO[y.bEl])+' 기운이 같이 들어와서 판단이 급해지는 해라 조심하셈.':'약이 되는 기운이 들어오는 달만 골라서 쓰셈.');
}
function punchLove(ctx){
  var L=lay(ctx), R=L.R, g=L.g;
  return '네 연애는 **마음 정하는 속도와 말 꺼내는 속도가 다름**. '+
    (g['관성']>=2?'상대를 기준으로 심사부터 하는 형이라 마음에 들어도 막상 "우리 뭐야?"는 못 꺼냄.'
      :g['식상']>=2?'말로 분위기 만드는 건 1등인데 정작 진심은 재미 뒤에 숨김. 그래서 상대는 네를 가볍게 봄.'
      :'속으로는 12주차인데 상대는 아직 1주차라, 온도차가 첫 흑역사를 만듦.')+
    ' 이번 달부터 12개월과 2027년 달까지 다 깔아놨으니 그 달만 보셈.';
}
function punchHabsa(ctx,partner){
  if(!partner) return '상대 생년월일만 넣으면 바로 나옴. 누가 먼저 물어뜯는지 3초 안에 판정함 ㅋㅋ';
  var a=ctx.animal, b=partner.animal;
  var c=CHEM[chemType(a.el,b.el)];
  return a.kind+'와 '+b.kind+jEun(b.kind)+' **'+c.tag+'** 사이임. '+b.kind+' 쪽은 '+b.one+' 타입이고, 그래서 이 둘은 '+chemShort(a.el,b.el)+'.';
}
function chemShort(myEl,theirEl){
  var t=chemType(myEl,theirEl);
  return t==='feed'?'같이 있으면 네가 편해지는데 걔가 지치면 같이 꺼짐'
    : t==='fed'?'네가 퍼주고 걔가 크는 구도라 오래 가면 네가 마름'
    : t==='press'?'처음엔 네가 위인데 나중에 걔가 그 위에서 눕'
    : t==='pressed'?'네가 참는 쪽이라 어느 날 크게 물어뜯게 됨'
    : '둘 다 같은 데서 같이 지치고 같이 회복함';
}
function punchEscape(ctx){
  var L=lay(ctx), g=L.g;
  return '회사에서 네 문제는 상사가 아니라 **네가 참는 방식**임. '+
    (g['관성']>g['식상']?'회의실에선 꾹 참고 단톡방에서만 다 쏟아냄. 그래서 위에선 네가 만족하는 줄 알고, 아래에선 네가 무서운 줄 앎.'
      :'말은 잘 하는데 결정을 안 내려서 판이 그대로임. 정리만 하고 끝내면 그 일은 다음 회의에 또 안건으로 올라옴.')+
    ' 이번엔 사표보다 순서가 먼저임.';
}
function punchMoney(ctx){
  var L=lay(ctx), g=L.g;
  return '돈은 버는 쪽이 아니라 **새는 쪽**에서 갈리는 사주임. '+
    (g['식상']>=2?'기분이 오르면 지갑이 먼저 열리고, 기분이 가라앉으면 계산기가 켜짐. 그래서 벌어도 남는 게 없는 달이 반복됨.'
      :g['비겁']>=2?'사람 앞에서 지갑이 열리는 쪽이라 "이번엔 내가 살게"가 통장을 갉아먹음.'
      :'새는 구멍이 한 군데로 안 몰려 있어서, 막으려면 장부부터 펴야 함.')+
    ' 12개월 중 들어오는 달과 새는 달을 갈라놨음.';
}
function punchExlove(ctx){
  var L=lay(ctx), g=L.g;
  return '헤어진 뒤가 더 바쁜 사주임. '+
    (g['인성']>=2?'안 한 말을 지어내서 붙이고, 혼자 그 대화를 다시 하고 또 다시 함. 정작 걔는 그 대화에 초대된 적이 없음.'
      :'잊은 척하다가 밤에 옛 대화를 꺼내서 다시 읽음. 그건 그리움이 아니라 미해결 숙제임.')+
    ' 후폭풍 오는 달이랑 식는 달을 갈라놨음.';
}
function punchSpouse(ctx){
  var L=lay(ctx), R=L.R;
  return '결혼에서 네 장점은 안 흔들리는 거고, 단점은 **그게 서운함으로 읽힌다**는 거임. '+
    '배우자 자리가 '+BR_WORD[R.dBranch]+' 자리라 '+D.SPOUSE_KIND[R.dBranch]+jI(D.SPOUSE_KIND[R.dBranch])+' 붙음.';
}
function punchBattery(ctx){
  var L=lay(ctx), g=L.g;
  return '네 기력은 일이 아니라 **순서**에서 샘. '+
    (g['관성']>=2?'아침에 남의 메시지부터 보면 그날 하루가 통째로 남의 리듬으로 감.'
      :'잔량이 없는데 의지로 버티는 게 이 사주의 제일 흔한 방전임.')+
    ' 배터리 빨아먹는 주범부터 찾았음.';
}
function punchExam(ctx){
  var L=lay(ctx), g=L.g;
  return '합격은 실력보다 **순서**에서 갈리는 사주임. '+
    (g['인성']>=g['식상']?'머릿속에 이미 세 번 끝냈고, 정작 답안엔 두 번 씀. 마지막 10분 검토가 승부처임.'
      :'아는 건 많은데 시험장에서 순서가 꼬임. 쉬운 문제부터 풀고 넘어가셈.')+
    ' 합격 문이 열리는 달을 달력으로 갈라놨음.';
}

/* 무료 관찰 일지 */
function buildJournal(ctx){
  var L=lay(ctx), a=ctx.animal, R=L.R, g=L.g, pct=L.pct;
  var yong=L.yong, gi=L.gi;
  var chor=animalsOfEl((a.el+4)%5), sang=animalsOfEl((a.el+3)%5);

  var graft=[];
  graft.push('네 타고난 날 글자는 **'+L.ilju+' '+L.iljuEmo+'**. 같은 '+a.kind+' 중에서도 =='+L.iljuT+'=='+' 쪽임. '+L.iljuS+' 그래서 이 '+a.kind+'는 '+L.iljuW+'.');
  graft.push('태어난 달은 '+(L.birthMonth?L.birthMonth+'월':'그 달')+', 판에서는 **'+L.seasonWord+'** 자리임. '+SEASON_FEEL[R.mIdx%12]+'. 같은 '+a.kind+'라도 이 계절에 태어나면 '+seasonTail(R.mIdx%12)+'.');
  graft.push('기운 세기는 **'+STR_SHORT[R.strength]+'**. '+STR_SAY[R.strength]+'. 제일 센 성향은 =='+L.topLabel+' '+L.topN+'개==이고, 제일 빈 기운은 **'+EL_KO[L.minEl]+' '+pct[L.minEl]+'%**임. 그래서 이 '+a.kind+'는 '+GOD_SAY[L.top]+'으로 먼저 움직이고, '+EL_LACK[String(L.minEl)]+'이 약해서 '+EL_LACK_TAIL[L.minEl]+'.');
  graft.push('약이 되는 기운은 **'+yong.emo+' '+yong.ko+'**이고 지금 '+yong.pct+'%임. '+EL_FILL[String(yong.el)]+'이 이 '+a.kind+'한테는 제일 센 약임. '+
    (yong.filled?'이미 넉넉해서 그쪽으로는 강한데, 과해지면 반대로 굳음.':'이게 비어 있어서, 안 채우면 같은 자리에서 계속 미끄러짐.')+
    ' 반대로 독이 되는 기운은 '+yong.giEmo+' '+yong.giKo+'이고 지금 '+yong.giPct+'%임.');

  function pairCards2(list){
    return list.map(function(x){
      var t=chemType(a.el,x.el), good=(t==='feed');
      return {name:x.name, one:x.one,
        tag:(good?'찰떡 · ':'상극 · ')+EL_KO[x.el]+' 기운이 '+EL_KO[a.el]+'인 너를 '+(good?'살려줌':'누름'),
        temper:x.temper[0]+' '+x.temper[1],
        why:(good?x.scene:x.clash)};
    });
  }
  var good=[a.good[0], GOD_GOOD[L.top]];
  var bad=[a.bad[0], GOD_BAD[L.top], L.iljuW];

  var keeper;
  if(R.strength==='강') keeper='혼자서도 잘 큼. 문제는 혼자 너무 잘 커서 누가 들어와도 **"내 방식대로"**를 관철한다는 거임. 우리 문 열어두는 연습이 이 개체의 숙제임.';
  else if(R.strength==='약') keeper='기운이 약한 게 아니라 **기운을 나눠 쓰는 개체임**. 옆에 누구를 두느냐로 한 해가 갈림. 사람 고르는 데만 진심을 쓰셈.';
  else keeper='균형형이라 어디에나 맞는 대신 어디에도 완전히 안 맞음. **"이 정도면 됐다"**에서 멈추는 습관만 떼면 판이 커짐.';
  keeper+=' 안 풀릴 때는 '+yong.why+'. 그래서 채워야 하는 건 =='+yong.emo+' '+yong.ko+'=='+'이고, 제일 쉬운 방법은 '+EL_FILL[String(yong.el)]+'임.';

  return {
    bomb:bombLine(ctx),
    oneLine:a.fact,
    temper:a.temper,
    one:a.one,
    graft:graft,
    good:good, bad:bad,
    mate:pairCards2(chor), rival:pairCards2(sang),
    pairNote:'찰떡은 네 기운을 살려주는 쪽, 상극은 네 기운을 누르는 쪽임. 이름만 보고 판단하지 말고 **위에 적힌 성질과 장면**을 보고 "우리가 실제로 이렇구나"를 확인하셈. 잘 맞는 애들은 네가 지칠 때 기운을 대주고, 안 맞는 애들은 네가 참는 쪽으로 만듦.',
    keeper:keeper
  };
}
var EL_LACK_TAIL={
  0:'계획만 세우고 첫 삽을 못 뜸',1:'속은 뜨거운데 말이 안 나와서 손해 봄',2:'끝까지 못 가고 중간에 접음',
  3:'싫은데도 "괜찮아요"가 먼저 나옴',4:'감정이 마르면 판단도 같이 마름'
};
function seasonTail(br){
  return ['밖에 안 나가고 안에서만 익힘','준비만 하다 때를 놓칠 수 있음','첫걸음이 느린 대신 안 멈춤',
    '새 일을 벌이다 마무리가 밀림','끝물처럼 보여도 속은 준비 중','확인을 건너뛰어 일이 두 배가 됨',
    '너무 밝아서 그늘이 없음','다 되고 나서 혼자 남기 쉬움','말이 칼처럼 나감','사람까지 정리함',
    '다 세어보느라 지침','모으기만 해서 아무것도 안 나옴'][br%12];
}

/* ------------------------------------------------------------------
   모든 유료 테마가 같이 쓰는 12개월 표 — 결론은 사주봄 monthRead와 같다
   open(문 열림) = 기운 좋은 달, hold(버팀) = 숨 죽일 달, mixed = 애매한 달
   ------------------------------------------------------------------ */
function monthSum(ms){
  var out={open:[],hold:[],mixed:[]};
  ms.forEach(function(x){ (out[x.tone]||out.mixed).push(x.label); });
  return out;
}
function mkRow(m,i,lines,verdict){
  return {label:m.label, code:m.code, grp:m.grp, tone:m.tone,
          verdict:verdict[m.tone], line:pick(i,lines[m.tone])};
}
function guardLine(m,i,lines,verdict,opt){
  var tone=m.tone, line=pick(i, (opt&&opt.lines&&opt.lines[tone])||lines[tone]);
  if(tone==='open'&&opt&&opt.openTail&&(m.info.yong||m.info.hee)&&opt.openTailExtra) line=opt.openTailExtra;
  return line;
}
function monthBlock(L,ms,opt){
  var sum=monthSum(ms);
  var rows=ms.map(function(x){ return [x.label, x.code, GOD_LABEL[x.grp], x.verdict, x.line]; });
  var ow=opt.openWord||'기운 좋은 달', bw=opt.badWord||'숨 죽일 달';
  return {
    h:opt.h,
    kicker:opt.kicker||'📅 12개월 달력',
    quote:opt.quote,
    table:{head:['월','그 달','기운','판정','한 줄'], rows:rows},
    ps:[
      opt.intro,
      ow+jEun(ow)+' =='+monthList(sum.open)+'==. '+opt.goodAct,
      bw+jEun(bw)+' **'+monthList(sum.hold)+'**. '+opt.badAct,
      opt.giNote
    ]
  };
}
/* 같은 문장이 표 안에서 두 번 나오지 않게 — 겹치면 한 문장으로 이어 붙이고 다른 꼬리를 단다 */
var MON_TAIL={
  open:['이 달 안에 끝내는 게 이득임','미루면 다음 달로 넘어감','작게라도 하나는 챙기셈','눈치 볼 필요 없음','끝까지 밀어붙여도 됨'],
  hold:['한 달만 참으면 넘어감','결정은 다음 달로 미루셈','버티는 것만으로 이득임','큰 지출은 봉인하셈','이 달은 기록만 남기셈'],
  mixed:['하나만 잡고 나머지는 흘리셈','작게 해보고 판단하셈','무리만 안 하면 무난함','루틴만 지키면 평타는 침','서두르면 손해임']
};
function dedupeMonths(ms){
  var seen={}, k={};
  ms.forEach(function(x){
    if(!seen[x.line]){ seen[x.line]=1; return; }
    var arr=MON_TAIL[x.tone]||MON_TAIL.mixed;
    var base=k[x.tone]||0;
    var stem=x.line.replace(/\.\s+/g,', ');
    for(var j=0;j<arr.length;j++){
      var cand=stem+' '+arr[(base+j)%arr.length]+'.';
      if(!seen[cand]){ seen[cand]=1; k[x.tone]=(base+j+1)%arr.length; x.line=cand; return; }
    }
    x.line=x.label+jEun(x.label)+' '+stem+' '+arr[0]+'.'; seen[x.line]=1;
  });
  return ms;
}
function wShort(L){ return String(L.iljuW||'').split('. ')[0]; }
/* 달별 한 줄에 공통으로 끼워 넣는 재료 — 그 달이 약이 되는 기운인지 독이 되는 기운인지 */
function monthHint(L,m,kind){
  var y=m.info.yong, g=m.info.gi;
  if(kind==='good'&&y) return '약이 되는 기운이 들어와 판이 풀리는 달. ';
  if(kind==='bad'&&g) return '독이 되는 기운이 들어와 같은 일도 두 배로 무거움. ';
  if(kind==='bad'&&m.info.isGong) return '비어 있는 자리가 겹쳐 약속이 밀리는 달. ';
  if(kind==='open'&&m.info.isGong) return '문은 열렸는데 약속은 늦어질 수 있음. ';
  return '';
}
/* ------------------------------------------------------------------
   월별 한 줄 도우미
   ------------------------------------------------------------------ */
function relBadOf(m){ var r=m.info.rels||[]; for(var i=0;i<r.length;i++) if(REL_BAD[r[i].type]) return r[i]; return null; }
function relGoodOf(m){ var r=m.info.rels||[]; for(var i=0;i<r.length;i++) if(REL_GOOD[r[i].type]) return r[i]; return null; }
function elHit(m, el){ if(m.info.sEl===el) return m.info.sEl; if(m.info.bEl===el) return m.info.bEl; return null; }
function relWith(rels,posKey){ for(var i=0;i<(rels||[]).length;i++) if(rels[i].pos.indexOf(posKey)>=0) return rels[i]; return null; }
function toneWord3(tone){ return tone==='open'?'꿀빨기':(tone==='hold'?'불지옥':'무난'); }
function halfLabel(ms){
  var h=0,o=0;
  ms.forEach(function(x){ if(x.tone==='hold') h++; if(x.tone==='open') o++; });
  if(h===0) return o>=3?'꿀단지':'무난';
  if(h===1) return '무난';
  if(h<=3) return '험함';
  return '불지옥';
}

/* ==================================================================
   01. 2027년 어떻게 버팀?
   ================================================================== */
function nyLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='hold'){
    var giEl=elHit(m,yong.gi);
    if(giEl!==null) return pick(i,['독이 되는 '+EL_KO[giEl]+' 기운이 같이 들어오는 달. 몸이 먼저 지치고 판단이 급해짐',
      '독이 되는 기운이 겹쳐서 같은 일도 두 배로 무거운 달. 큰 결제·큰 말 금지',
      '독이 되는 '+EL_KO[giEl]+' 기운이 들어와서 급해지는 달. 결정을 다음 달로']);
    var br=relBadOf(m);
    if(br) return pick(i,['아래 글자가 내 사주와 '+relAdj(br.type)+' 달. 결정도 약속도 다음 달로',
      '판이 흔들리는 달이라 이사·계약·이직은 여기서 안 함','내 자리와 부딪히는 달. 몸과 일정을 반으로 줄이셈']);
    return pick(i,['숨 죽이는 달. 새로 벌이지 말고 마무리만','기운이 무거운 달. 무리 안 하면 무사','버티는 달. 큰 결정은 다음 달로']);
  }
  if(t==='open'){
    var yEl=elHit(m,yong.el);
    if(yEl!==null) return pick(i,['약이 되는 '+EL_KO[yEl]+' 기운이 들어오는 달. 미뤄둔 걸 여기서 꺼내면 붙음',
      '힘이 실리는 달. 시작·신청·고백 다 여기서','약이 되는 기운이 들어와 판이 술술 풀리는 달']);
    var gr=relGoodOf(m);
    if(gr) return pick(i,['아래 글자가 내 사주와 '+relAdj(gr.type)+' 달. 사람을 통하면 한 번에 풀림',
      '사람 덕을 보는 달. 혼자 밀지 마셈','이어지는 달. 소개와 인연이 붙음']);
    return pick(i,[
      m.grp==='재성'?'돈 냄새 기운이라 밖으로 나가면 이득인 달':
      m.grp==='관성'?'체면·참을성 기운으로 자리가 잡히는 달. 시험·면접에 좋음':
      m.grp==='인성'?'생각·멘탈 기운이라 공부와 정리에 좋은 달':
      m.grp==='비겁'?'사람이 모이는 달. 내 편을 만들면 이득':'움직이면 이득인 달. 집에 있으면 그냥 지나감',
      '판이 열리는 달. 신청하고 지원하셈','문이 열린 달. 말과 행동을 크게 가져가셈']);
  }
  return pick(i,['크게 안 터지고 평평한 달. 루틴만 지켜도 이득','욕심 안 부리면 안 잃는 달','정리와 청소가 재물이 되는 달']);
}
function buildNewyear(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct, yong=L.yong;
  var list=yearMonths(R,2027);
  var ms=list.map(function(m,i){ return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'꿀빨기',hold:'불지옥',mixed:'무난'}); });
  ms.forEach(function(x,i){ x.line=nyLine(L,list[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var y=D.yearInfo(R,2027);
  var yStem=y.stem, yBr=y.branch, yGod=y.god, yGrp=y.grp;
  var relY=relWith(y.rels,'일주'), relY2=relWith(y.rels,'월주');
  var h1=halfLabel(ms.slice(0,6)), h2=halfLabel(ms.slice(6));
  var scoreTxt=(y.score>0?'+':'')+Math.round(y.score*10)/10;

  var blocks=[];
  blocks.push({
    h:'2027 인생 난이도',
    kicker:'📅 한 해 판정',
    quote:'난이도가 높다는 건 나쁜 해가 아니라, **아무 때나 움직이면 안 되는 해**라는 뜻임.',
    cards:[
      {lb:'2027 판정', v:toneWord3(y.tone), s:'점수 '+scoreTxt},
      {lb:'상반기', v:h1, s:'1~6월'},
      {lb:'하반기', v:h2, s:'7~12월'},
      {lb:'꿀 구간', v:(sum.open.slice(0,2).join('·')||'없음'), s:'여기서 밀어야 함'},
      {lb:'지뢰 구간', v:(sum.hold.slice(0,2).join('·')||'없음'), s:'여기선 숨 죽이고'},
      {lb:'2027 기운', v:GOD_LABEL[yGrp], s:'한 해 성격'}
    ],
    ps:[
      '2027년은 '+STEM_READ[yStem]+BR_READ[yBr]+' '+BR_EMO[yBr]+' **'+GOD_LABEL[yGrp]+'** 기운으로 들어옴. '+
        (yGrp==='관성'?'규칙과 책임이 몸에 걸리는 해임. 재미보다 자리가 중요해지고, 자리를 지키느라 기력이 먼저 나감.'
        :yGrp==='비겁'?'사람이 몰리는 해임. 사람이 늘면 돈도 말도 같이 늘어서 시끄러워짐. 정리가 곧 성과임.'
        :yGrp==='인성'?'공부·자격·정리 쪽으로 판이 열리는 해임. 대신 생각이 길어져 실행이 늦고, 늦은 만큼 조급해짐.'
        :yGrp==='식상'?'말과 재능이 밖으로 나가는 해임. 잘 나가면 사람이 모이고, 삐끗하면 말이 기록으로 남음.'
        :'현실 문제가 제일 크게 다가오는 해임. 감정보다 장부가 먼저고, 장부가 맞으면 마음도 따라옴.')+
        ' 약이 되는 기운은 **'+yong.emo+' '+yong.ko+'**인데, 2027년에는 '+
        (y.yong?'그게 직접 들어와서 힘이 실림.':(y.hee?'도움 기운 '+EL_KO[yong.hee]+'이 대신 받쳐줌.':(y.gi?'독이 되는 '+yong.giKo+' 기운이 먼저 들어와서 조심해야 함.':'약도 독도 직접 안 들어와서 평소 구조 그대로 감.')))+
        ' 그래서 2027년에는 ==약이 되는 기운이 들어오는 달==만 집중해서 쓰셈.',
      '2027년 점수는 '+scoreTxt+'점이고 판정은 **'+toneWord3(y.tone)+'**임. '+
        (y.tone==='open'?'문이 열리는 해라 미뤄둔 걸 꺼내면 붙음. 대신 열려 있다고 아무 달에나 움직이면 안 됨.'
        :y.tone==='hold'?'버티는 해라 새로 벌이는 것보다 지키는 게 이득임. 큰 결정은 반년 미루셈.'
        :'오르내리는 해라 되는 달과 안 되는 달이 반씩임. 달력에 표시해두고 움직여야 함.')+
        ' 2027년 아래 글자 '+BR_WORD[yBr]+jI(BR_WORD[yBr])+' '+(relY?'내 자리와 '+relAdj(relY.type)+' 자리로 만남.':'내 자리랑 크게 부딪히는 자리가 없음.')+
        (y.isGong?' 그리고 이 해 아래 글자는 내 사주의 **비어 있는 자리**라 약속과 문서가 자꾸 늦어짐. 구두 약속은 꼭 기록으로 남기셈.':'')
    ]
  });

  blocks.push(signBlock(L,{
    h:'2027년을 얹을 네 여덟 글자',
    kicker:'🧬 판부터 보기',
    ps:['2027년이 아무리 좋은 해라도 이 판 위에서 벌어지는 일임. 어디서 이득을 보고 어디서 미끄러지는지가 여기서 정해짐.'],
    tip:'해는 환경, 달은 방식, 나는 성격, 시간은 뒷면이고 아래 숫자는 2027년에 그 성향이 몇 번 쓰이는지 센 값임.'
  }));

  blocks.push({
    h:'2027년이 네 여덟 글자에 하는 짓',
    kicker:'🔎 한 글자씩',
    table:{head:['보는 자리','2027년','내 사주','작용'],
      rows:[
        ['위 글자', STEM_WORD[yStem]+' '+STEM_EMO[yStem], '내 중심 글자 '+STEM_WORD[R.dStem], GOD_LABEL[yGrp]+' 기운'],
        ['아래 글자', BR_WORD[yBr]+' '+BR_EMO[yBr], '내 자리 '+BR_WORD[R.dBranch], relY?relShort(relY.type):'특별한 인연 없음'],
        ['약이 되는 기운', EL_KO[yong.el]+' '+yong.pct+'%', '내 판에 '+yong.pct+'%', y.yong?'힘이 실리는 해':(y.hee?'도움 기운이 받쳐줌':'비는 대로 감')],
        ['독이 되는 기운', EL_KO[yong.gi]+' '+yong.giPct+'%', '내 판에 '+yong.giPct+'%', y.gi?'같이 들어와 급해짐':(y.gu?'애써도 남지 않음':'2027년엔 안 들어옴')],
        ['태어난 달 자리', BR_WORD[yBr]+' '+BR_EMO[yBr], L.seasonWord+' '+BR_WORD[R.mIdx%12], relY2?relShort(relY2.type):'특별한 인연 없음']
      ]},
    ps:[
      '표 읽는 법은 간단함. 해마다 오는 기운은 딱 두 글자임. 위 글자 하나, 아래 글자 하나. 그 두 글자가 **네 여덟 글자 중 어디에 걸리느냐**로 한 해가 갈림.',
      '2027년 아래 글자는 '+BR_WORD[yBr]+jI(BR_WORD[yBr])+' '+(relY?'내 자리와 '+relEasy(relY.type)+'. '+
        (REL_BAD[relY.type]?'부딪히는 해라 몸이 먼저 반응함. 잠이 얕아지고 약속이 자꾸 겹침. 이 해는 성과보다 체력 관리가 성과임.'
        :REL_GOOD[relY.type]?'잘 붙는 해라 사람을 통해서 일이 풀림. 혼자 밀면 두 배로 힘들고, 누구 하나 붙이면 한 번에 풀림.'
        :relEasy(relY.type)+'.')
        :'내 자리와 특별히 부딪히지도 붙지도 않는 해라 판이 평평함. 그래서 네가 뭘 하느냐로 결과가 갈림.')+
        (relY2?' 태어난 달 자리와도 '+relAdj(relY2.type)+' 자리로 만나서 '+(REL_BAD[relY2.type]?'달 자리가 흔들리면 일하는 방식이 흔들림. 회사에서 갑자기 판이 바뀌는 일이 생김.':'달 자리가 붙으면 하던 일이 잘 풀림. 이직이나 새 일을 벌이기 좋은 자리임.'):''),
      '그래서 2027년 계획은 이렇게 짜셈. 상반기가 **'+h1+'**이니 '+(h1==='불지옥'||h1==='험함'?'큰 결정은 하반기로 넘기고 상반기는 버티는 데 쓰셈.':(h1==='꿀단지'||h1==='무난'?'상반기에 밀어붙이고 하반기는 거둬들이셈.':'되는 달만 골라서 짧게 움직이고 길게 이어가지 마셈.'))
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'2027년 열두 달',
    kicker:'📅 1월부터 12월',
    quote:'같은 해라도 달마다 내 사주와 붙었다 부딪혔다 함. 그게 인생 난이도의 진짜 정체임.',
    intro:'표는 2027년 1월부터 12월까지임. 점수는 그 달 기운이 내 사주에 붙는지 부딪히는지를 다 계산한 값이고, 결론은 그 값의 부호로 갈렀음.',
    goodAct:'이 달엔 밖으로 나가고, 신청하고, 말 꺼내셈. 집에 있으면 문이 열려도 그냥 지나감.',
    badAct:'이 달엔 새로 벌이지 말고 이미 벌인 걸 마무리하는 데 쓰셈. 큰돈, 큰말, 큰 계약은 다음 달로.',
    openWord:'꿀빨기 달', badWord:'지뢰 달',
    giNote:'표에서 판정보다 세 번째 칸(기운)을 먼저 보셈. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 같은 일도 술술 풀리고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 같은 일이 두 배로 무거워짐.'
  }));

  blocks.push({
    h:'2027년에 지킬 규칙 3개',
    kicker:'📌 이 셋만',
    steps:[
      {when:'규칙 1', t:'아침에 남의 일부터 보지 않기', d:'2027년은 **내 리듬이 먼저 잡혀야** 판이 커지는 해임. 눈 뜨자마자 메시지부터 보면 그날 하루가 남의 리듬으로 감. 이건 내 사주가 제일 쉽게 무너지는 지점임.'},
      {when:'규칙 2', t:'큰 결정은 지뢰 달 피해서', d:'지뢰 달('+monthList(sum.hold)+')에는 **결정을 안 하는 게 결정**임. 이 달에 정한 건 다음 달에 반드시 다시 뜯게 됨.'},
      {when:'규칙 3', t:'약이 되는 기운을 일부러 만들기', d:yong.emo+' '+yong.ko+jI(yong.ko)+' 부족한 사주임. '+EL_FILL[String(yong.el)]+'을 일부러 하나씩 넣으셈. 기분이 아니라 생활로 채워야 함.'}
    ],
    ps:[
      '세 규칙은 2027년 한 해만 쓰는 게 아니라 계속 쓰는 게 맞음. 해마다 오는 기운이 아니라 **내 판 자체의 약점**이라서.',
      '그리고 2027년은 '+D.SEUN_DEEP[yGod]+' 이 문장이 이 해 전체를 요약함. 잘 나가는 달엔 이걸 믿고, 안 나가는 달엔 이걸 탓하지 말고 준비하는 데 쓰셈.'
    ]
  });

  return {
    hook:{tone:'sky', text:punchNewyear(ctx)},
    sum:'2027년은 듣는 해가 아니라 고르는 해임. 약이 되는 기운이 들어오는 달에만 크게 움직이고, 나머지는 버티셈.',
    lead:['**2027년**, 네 사주로 다시 뜯었음.','험한 달과 꿀단지 달을 갈라놨음 ㅋㅋ'],
    blocks:blocks
  };
}

/* ==================================================================
   02. 발정기 주의보 (썸·연애)
   ================================================================== */
function loveLine(L,m,i){
  var t=m.tone;
  if(t==='hold'){
    if(m.info.gi) return pick(i,['독이 되는 기운이 들어오는 달. 고백도 정리도 여기선 금지','마음이 급해지는 달. 연락 한 번이 관계를 접음','감정이 앞서는 달. 말실수 하나로 끝장']);
    return pick(i,['내 자리와 부딪히는 달. 밀면 밀수록 멀어짐','설렘이 식는 달. 억지로 잡지 마셈','확인하고 싶은 마음이 커지는 달. 참으셈']);
  }
  if(t==='open'){
    if(m.info.yong) return pick(i,['약이 되는 기운이 들어와 마음이 풀리는 달. 고백하기 딱 좋음','자연스럽게 이어지는 달. 억지로 밀 필요 없음','두 번째 만남이 세 번째로 이어지는 달']);
    return pick(i,[
      m.grp==='관성'?'자리가 잡히는 달이라 소개와 인연이 붙음':m.grp==='재성'?'현실 조건이 맞아떨어지는 달. 소개 자리가 강함':
      m.grp==='식상'?'표현이 앞서는 달. 먼저 다가가기 좋음':m.grp==='인성'?'생각이 정리되는 달. 마음이 가는 사람이 보임':'사람이 모이는 달. 나가 있으면 만나고 집에 있으면 지나감',
      '잘 붙는 달. 누가 먼저 다가와도 받아줄 수 있음','이어지는 달. 가벼운 안부가 시작점이 됨']);
  }
  return pick(i,['사람은 많은데 결정은 없는 달','친구 구간이라 이 달에 말을 꺼내야 다음이 열림','어중간한 달. 설렘도 식음도 없어서 내가 정해야 함']);
}
function loveMonthTone(m){ return m.tone; }
function buildLove(ctx){
  var L=lay(ctx), R=L.R, g=L.g, a=ctx.animal, pct=L.pct;
  var female=(ctx.input&&ctx.input.gender)==='f';
  var loveG=female?'관성':'재성';
  var sals=L.sals, dohwaN=sals.filter(function(x){return x.key==='dohwa';}).length;
  var hongN=sals.filter(function(x){return x.key==='hongyeom';}).length;
  var score=44+dohwaN*8+(g[loveG])*4+(g['식상']>=2?6:0)+(g['인성']>=2?-3:0)+(hongN?4:0);
  if((L.cur.grp==='재성'&&!female)||(L.cur.grp==='관성'&&female)) score+=7;
  else if(L.cur.grp==='식상') score+=5;
  else if(L.cur.grp==='인성') score-=3;
  if(['정재','편재','정관','편관'].indexOf(L.yr.god)>=0) score+=5;
  else if(L.yr.god==='식신'||L.yr.god==='상관') score+=3;
  if(D.rel2(R.dBranch,L.yr.branch)==='충') score-=4;
  if(score>96) score=96; if(score<31) score=31;

  var patIdx=(g['식상']>=Math.max(g['재성'],g['관성'])?0:(g['재성']>=g['관성']?1:(g['관성']>=g['인성']?2:(g['인성']>=g['비겁']?3:4))));
  var pat=pick(patIdx,['설렘 과다형','조건 먼저 재는 형','책임감에 끌려가는 형','혼자 완성하는 상상 연애형','친구랑 헷갈리는 형']);
  var patWhy=pick(patIdx,[
    '말빨·끼가 제일 세서 **설렘을 말로 잘 만듦**. 문제는 그 설렘을 오래 못 들고 감. 시작이 화려해서 상대가 기대를 크게 잡고, 네가 식으면 그 낙차를 상대가 먼저 느낌.',
    '돈 냄새가 앞에 서서 사람을 볼 때 **"이 사람이랑 있으면 내 삶이 어떻게 바뀌나"**를 먼저 계산함. 계산이 나쁜 게 아닌데 계산기가 너무 빨라서 설렐 틈을 안 줌.',
    '체면·참을성이 세서 **관계를 일처럼** 대함. 좋아서 시작했는데 어느 순간 "내가 이 관계를 책임져야 하나"로 바뀌고, 그때부터 상대가 연인이 아니라 업무가 됨.',
    '생각·멘탈이 세서 **상대를 만나기 전에 머릿속에서 관계를 다 만듦**. 실제 상대는 그 시나리오를 못 따라오고, 너는 그걸 "역시 아무도 나를 모른다"로 정리함.',
    '고집·자존심이 세서 **좋은 사람이 먼저 친구가 됨**. 친구로 3개월 지나면 선을 못 넘고, 넘으려는 순간 관계가 어색해짐. 이 패턴이 제일 아까운 유형임.'
  ]);

  var loveStem=stemFor(R.dStem,female?'정관':'정재');
  var riskStem=stemFor(R.dStem,female?'편관':'편재');
  var friendStem=stemFor(R.dStem,'겁재');
  var loveAn=loveStem!==null?ANIMALS[loveStem]:null;
  var riskAn=riskStem!==null?ANIMALS[riskStem]:null;
  var friendAn=friendStem!==null?ANIMALS[friendStem]:null;

  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'설렘 각',hold:'박살 주의',mixed:'어중간'});
  });
  ms.forEach(function(x,i){ x.line=loveLine(L,L.mos[i],i); });
  dedupeMonths(ms);

  var bowlGod=S.tenGod(R.dStem,BR_MAIN_STEM[R.mIdx%12]);

  var blocks=[];
  blocks.push({
    h:'지금 연애 온도',
    kicker:'💘 총점',
    quote:'점수는 네가 매력 있다 없다가 아니라, **지금 움직일 수 있는 힘이 얼마나 남았냐**임.',
    cards:[
      {lb:'총점', v:score+'점', s:'100점 만점'},
      {lb:'사람 끄는 표식', v:dohwaN+'개', s:'사람을 끄는 힘'},
      {lb:'분위기 표식', v:(hongN?'있음':'없음'), s:'분위기로 끄는 힘'},
      {lb:'이성 자리', v:g[loveG]+'개', s:GOD_LABEL[loveG]},
      {lb:'표현력', v:g['식상']+'개', s:'말빨·끼'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    ps:[
      '점수 기준은 이거임. **사람을 끄는 표식**이 몇 개 있냐, 이성 자리가 몇 개 있냐, 표현이 받쳐주냐, 그리고 지금 10년 흐름이 연애 쪽으로 문을 열어줬냐.',
      '네 날 글자는 '+L.ilju+' '+L.iljuEmo+', 같은 '+a.kind+' 중에서도 =='+L.iljuT+'== 쪽이라 연애 속도도 그대로 나와서 '+wShort(L)+'.',
      '지금은 **'+(L.cur.han+' '+L.cur.label)+'** 기운이 들어와 있는 10년 안이고, 올해는 '+STEM_READ[L.yr.stem]+BR_READ[L.yr.branch]+' '+BR_EMO[L.yr.branch]+' '+L.yrLabel+' 기운임. '+(L.yrGrp==='관성'?'올해는 책임과 자리 기운이라 연애가 "이 사람과 되나" 심사로 바뀌기 쉬움.'
        :L.yrGrp==='재성'?'올해는 현실 기운이라 조건표가 먼저 켜짐. 설렘보다 계산이 빠름.'
        :L.yrGrp==='식상'?'올해는 표현 기운이라 먼저 말하고 먼저 다가가기 좋음. 잘하면 썸, 삐끗하면 사건임.'
        :L.yrGrp==='인성'?'올해는 생각 기운이라 혼자 상상이 커짐. 만나서 확인하기 전에 결론부터 냄.'
        :'올해는 사람 기운이라 연애보다 인간관계 정리가 먼저임. 그 정리에서 남는 사람이 진짜임.')
    ]
  });

  blocks.push(signBlock(L,{
    h:'연애할 때 쓰는 내 여덟 글자',
    kicker:'🧬 연애용 판',
    ps:['같은 사람도 누구랑 있을 때 어떤 얼굴이 나오는지는 판이 정함. 아래 숫자가 네 연애 성향의 재료임.'],
    tip:'해는 환경, 달은 연애 방식, 나는 성격, 시간은 남이 모르는 뒷면이고 아래 숫자는 그 성향이 몇 개인지 센 값임.'
  }));

  blocks.push({
    h:'연애 본판 · 네 모드는 '+pat,
    kicker:'패턴 진단',
    quote:'같은 동물이라도 태어난 계절과 기운에 따라 **연애 속도가 다름**. 여기서 갈림.',
    ps:[
      patWhy,
      '이 모드가 어디서 나왔냐면, 네 중심 기운 **'+STEM_WORD[R.dStem]+' '+STEM_EMO[R.dStem]+'**에 '+godSummary(L)+'가 붙은 구조 때문임. 특히 '+
        (g['식상']>=2?'말빨·끼 '+g['식상']+'개가 말을 앞세우고':'말빨·끼가 약해서 말이 늦고')+', '+
        (g['관성']>=2?'체면·참을성 '+g['관성']+'개가 관계를 계약처럼 봄.':'체면·참을성이 약해서 관계의 형태를 안 정하고 흘려보냄.'),
      '가까워지면 '+L.bri+' 그래서 상대가 네 마음에 들어오는 순간은 고백이 아니라 **네가 그 방 문을 여는 순간**임.',
      '사랑의 언어는 중심 기운이 정함. '+D.LOVE_LANG[R.dayEl]+' 반대로 네가 무너지는 지점은 이거임. **'+D.LOVE_SHADOW[R.dayEl]+'**',
      '한 겹 더 들어가면 이럼. 태어난 달 자리가 **'+GOD_LABEL[grp(bowlGod)]+'** 자리라서 '+bowlSay(bowlGod)+'. 그래서 연애에서 네가 반복해서 하는 짓은 '+
        (grp(bowlGod)==='관성'?'상대를 기준으로 심사하고, 심사에 통과해야 내 사람이라고 느끼는 것임. 그 심사는 상대가 아니라 네 불안이 만든 시험임.'
        :grp(bowlGod)==='인성'?'만나기 전에 머릿속으로 관계를 다 살아보는 것임. 그래서 실제 상대보다 상상 속 상대가 더 익숙해짐.'
        :grp(bowlGod)==='식상'?'말과 재치로 분위기를 만들고, 그 분위기가 식으면 관계도 식었다고 느끼는 것임. 조용한 구간을 못 견딤.'
        :grp(bowlGod)==='재성'?'상대의 생활력과 조건을 먼저 재는 것임. 계산이 틀린 건 아닌데, 계산이 끝나기 전에 마음이 닫힘.'
        :'상대를 내 편으로 만들려고 먼저 퍼주는 것임. 그래서 늘 네가 더 많이 준 관계가 되고, 그게 서운함으로 쌓임.')
    ]
  });

  blocks.push({
    h:'끌리는 사람 vs 위험한 사람',
    kicker:'💣 이건 미리 알아두셈',
    quote:'끌리는데 같이 있으면 계속 긴장된다면, 그건 설렘이 아니라 **경고**임.',
    ps:[
      loveAn?'네가 끌리는 쪽은 **'+loveAn.name+'**임. '+loveAn.temper[2]+' 네 중심 기운 기준으로 '+GOD_LABEL[female?'관성':'재성']+' 자리라 "나를 제대로 다뤄주는 사람" 느낌으로 옴. 첫 만남에 이 사람은 다르다고 느끼는 이유가 여기 있음. 근데 그 느낌은 상대가 특별해서가 아니라 네 사주가 그 자리를 원해서 생김.'
        :'네가 끌리는 쪽은 정해져 있지 않음. 그때그때 편한 사람에게 마음이 감.',
      riskAn?'위험한 쪽은 **'+riskAn.name+'**임. '+riskAn.temper[2]+' 밀어붙이는 쪽이라 처음엔 리드하는 모습이 매력인데, 3개월 지나면 그 리드가 네 생활 전체로 번짐. 네가 "좀 천천히" 말하는 순간 이 사람은 재미없어함.'
        :'위험한 쪽은 한 사람으로 안 정해짐. 대신 네가 급할 때 만난 사람이 대개 위험함.',
      friendAn?'그리고 조심할 쪽은 **'+friendAn.name+'**임. '+friendAn.temper[2]+' 편해서 좋은데, 편한 사람에게 연애 감정이 안 생기는 게 문제가 아니라, 생겼을 때 말을 못 해서 관계를 통째로 잃는 게 문제임.'
        :'그리고 조심할 쪽은 너랑 비슷한 사람임. 편해서 좋은데, 그 편함이 설렘을 대신해버림.',
      '정리하면 이렇게 됨. 설렘은 =='+(loveAn?loveAn.kind:'아무나')+'=='+', 위험은 **'+(riskAn?riskAn.kind:'급할 때 만난 사람')+'**, 후회는 '+(friendAn?friendAn.kind:'편한 사람')+'임. 셋이 동시에 오면 답은 하나임. 위험한 쪽이 제일 먼저 연락함. **그 연락을 하루만 미루셈.**'
    ]
  });

  blocks.push({
    h:'초반 흑역사 vs 중반 흑역사',
    kicker:'반복 패턴',
    ps:[
      '초반에는 상대가 조금만 다정하면 머릿속에서 **6개월치를 만듦**. 그리고 그 시나리오를 상대에게 기대함. 상대는 아직 1주차인데 너는 이미 12주차임. 이 온도차가 첫 흑역사임. '+
        (g['인성']>=2?'생각·멘탈 '+g['인성']+'개가 상상을 오래 굴려서, 검증 없이 확정되는 게 문제임.':'네 사주는 사람을 오래 기억하는 쪽이라, 이미 마음속에서 관계를 다 살아본 상태로 시작함.'),
      '중반에는 관계가 편해지면 갑자기 **심사하기 시작함**. "이 사람이 나랑 10년 갈 수 있나", "이 사람이 나를 얼마나 아나". 그 심사는 상대에게 갑작스러운 냉각으로 보임. '+
        (g['관성']>=2?'체면·참을성 '+g['관성']+'개가 관계를 계약처럼 보게 만듦. 계약서 검토하듯 사람을 보면 상대는 그 눈빛을 바로 느낌.':'네 사주는 관계의 형태를 말로 확인하고 싶어 하는데, 그 확인을 "우리 뭐야?"가 아니라 혼자 속으로 함.'),
      '후반에는 조용히 정리함. 정리하는 방식이 조용해서 상대는 이별을 통보받음. **이 조용함이 네 사주에서 제일 무서운 부분임.** '+a.bad[1]+'. 이게 관계 마지막에 그대로 나옴.',
      '이번엔 한 번 끊어보셈. 초반엔 상상을 3주만 미루고, 중반엔 심사를 말로 하고, 후반엔 정리를 통보가 아니라 대화로. 이 셋만 바뀌어도 결과는 완전히 달라짐.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 연애 달력',
    kicker:'📅 12개월',
    quote:'인연은 실력이 아니라 **달**에서 갈림. 같은 사람이라도 달이 다르면 결과가 다름.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 붙는지 부딪히는지로 설렘 각과 박살 주의를 갈랐음.',
    goodAct:'이 달엔 밖에 나가 있으셈. 집에 있으면 인연이 문을 두드리는 게 아니라 그냥 지나감.',
    badAct:'이 달엔 고백도 정리도 미루는 게 좋음. 감정이 아니라 네 자리가 흔들리는 달이라, 무슨 말을 해도 다르게 들림.',
    openWord:'설렘 각 나는 달', badWord:'박살 주의 달',
    giNote:'연애에서도 기준은 같음. 그 달 기운이 **약이 되는 '+L.yong.emo+' '+L.yong.ko+'**'+jGwa(L.yong.ko)+' 겹치면 용기가 나고, **독이 되는 '+L.yong.giEmo+' '+L.yong.giKo+'**'+jGwa(L.yong.giKo)+' 겹치면 같은 말도 사고가 남.'
  }));

  blocks.push({
    h:'사육사의 연애 루틴',
    kicker:'🏃 실행 순서',
    steps:[
      {when:'1주차', t:'해석하지 않기', d:'상대 연락 패턴을 읽지 말고 그냥 물어보셈. "바빠?" 대신 **"이번 주 언제 시간 돼?"**. 해석은 네 상상이 개입하는 순간부터 틀어짐.'},
      {when:'3주차', t:'한 문장으로 정의하기', d:'"나는 이런 관계 원해"를 말로 꺼내는 시점. 3주가 지나면 상대 머릿속에도 형태가 굳어서 바꾸기 어려움. 이 문장을 못 하겠으면 그 관계는 아직 네 것이 아님.'},
      {when:'3개월', t:'온도 점검', d:'설렘과 편안함의 비율을 봄. 설렘만 있으면 곧 꺼지고, 편안함만 있으면 친구가 됨. **반반이면 오래 감.**'},
      {when:'6개월·12개월', t:'같은 질문 두 번', d:'"이 사람과 있으면 내가 나아지나". 두 번의 답이 같으면 그게 답임. 달라지면 그건 관계가 아니라 기분임.'}
    ],
    ps:[
      '이 루틴은 네 사주가 잘하는 걸로 짠 거임. '+
        (g['식상']>=2?'말빨·끼가 강해서 말로 푸는 힘이 좋음. 그래서 "정의하는 문장"을 제일 잘할 수 있는 사주임. 문제는 그걸 재미로만 쓰고 진심엔 안 쓴다는 거.'
        :g['인성']>=2?'생각·멘탈이 강해서 상대를 깊이 이해하는 쪽임. 그래서 "해석하지 않기"가 제일 어려운 숙제임.'
        :g['관성']>=2?'체면·참을성이 강해서 관계를 오래 유지하는 힘이 좋음. 어려운 건 점검에서 솔직해지는 거임.'
        :'고집·자존심이 강해서 사람 곁에 오래 있는 힘이 좋음. 그래서 3개월 온도 점검이 제일 중요함.')
    ]
  });

  return {
    hook:{tone:'lime', text:punchLove(ctx)},
    sum:'상상은 3주만 참고, 심사는 말로 하고, 정리는 통보 말고 대화로. 이 셋만 바꾸면 연애가 달라짐.',
    lead:['**지금 네 연애**, 이렇게 흘러가고 있음.','썸 타다 우리 탈출. 나가는 쪽이 너가 아닐 수도 있음 ㅋㅋ'],
    blocks:blocks
  };
}
function stemFor(dStem,target){
  for(var s=0;s<10;s++){ if(s===dStem) continue; if(S.tenGod(dStem,s)===target) return s; }
  return null;
}
function godSummary(L){
  return '고집·자존심 '+L.g['비겁']+', 말빨·끼 '+L.g['식상']+', 돈 냄새 '+L.g['재성']+', 체면·참을성 '+L.g['관성']+', 생각·멘탈 '+L.g['인성'];
}
function bowlSay(god){
  var m={'비견':'내 힘으로 서는 그릇','겁재':'판을 키우는 그릇','식신':'만들어서 보여주는 그릇','상관':'말로 뒤집는 그릇',
    '편재':'크게 굴리는 그릇','정재':'차곡차곡 쌓는 그릇','편관':'밀어붙여 뚫는 그릇','정관':'맡은 자리를 지키는 그릇',
    '편인':'혼자 파고드는 그릇','정인':'받아서 오래 쓰는 그릇'};
  return m[god]||'제 그릇';
}
var BR_MAIN_STEM=[9,5,0,1,4,2,3,5,6,7,4,8];

/* ==================================================================
   03. 동물원 합사 테스트 (궁합)
   ================================================================== */
function habLine(L,m,i,verdict){ return habLineByVerdict(verdict,i); }
function habLineByVerdict(v,i){
  if(v==='크게 부딪힘') return pick(i,['둘 다 흔들리는 달. 큰 결정·여행·동거 금지','말이 다르게 들리는 달. 짧게 말하셈','이 달의 싸움은 기억에 남음. 피하셈']);
  if(v==='한쪽만 힘듦') return pick(i,['한 명만 지치는 달. 먼저 말하셈','온도차가 커지는 달. 각자 시간을 두셈','한 명이 참는 달. 그게 제일 위험함']);
  if(v==='둘 다 좋음') return pick(i,['둘 다 편한 달. 같이 결정하셈','잘 붙는 달. 이때 관계가 굳음','여행·소개·약속 잡기 좋은 달']);
  if(v==='한쪽이 편함') return pick(i,['한 명만 신나는 달. 속도를 맞추셈','한쪽이 리드하는 달. 나머지는 지침','호감은 커지는데 온도차도 커짐']);
  if(v==='대화') return pick(i,['말로 풀리는 달. 오해를 여기서 푸셈','대화가 길어지는 달. 결론은 다음 날','서로 설명하는 달. 이게 제일 이득']);
  return pick(i,['평평한 달. 루틴만 유지','특별한 일 없는 달. 그게 좋은 달','일상이 편한 달']);
}
function habVerdict(myTone,ptTone,myGrp){
  if(myTone==='open'&&ptTone==='open') return '둘 다 좋음';
  if(myTone==='open'&&ptTone==='mixed') return '한쪽이 편함';
  if(myTone==='mixed'&&ptTone==='open') return '한쪽이 편함';
  if(myTone==='hold'&&ptTone==='hold') return '크게 부딪힘';
  if((myTone==='open'&&ptTone==='hold')||(myTone==='hold'&&ptTone==='open')) return '한쪽만 힘듦';
  if(myTone==='hold'||ptTone==='hold') return '한쪽만 힘듦';
  return myGrp==='식상'?'대화':'대화';
}
function habScene(t,me,other,dir){
  if(t==='feed') return me.scene;
  if(t==='pressed') return me.clash;
  if(t==='same') return dir
    ? me.kind+' 쪽에서 보면 '+other.kind+'는 자기 얼굴의 다른 판 같음. 같은 자리에서 같이 회복하지만, 같은 실수도 같이 반복하는 게 함정임.'
    : me.kind+'는 '+other.kind+'가 가진 걸 그대로 갖고 있음. 설명이 필요 없을 만큼 편하지만, 단점도 똑같이 나와서 서로를 못 고침.';
  if(t==='fed') return '네 기운이 걔 기운을 키워주는 쪽이라 네가 먼저 다가가고 먼저 퍼줌. 그래서 초반엔 네가 더 좋아 보이고, 시간이 지나면 네가 더 지침.';
  return '네 기운이 걔 기운을 누르는 쪽이라 초반엔 네 말이 다 맞는 것 같음. 근데 걔가 익숙해지면 그 위에서 눕고, 그때 네가 갑갑해짐.';
}
function buildHabsa(ctx,partner){
  var L=lay(ctx), R=L.R, a=ctx.animal, g=L.g;
  if(!partner) return {needsPartner:true,
    lead:['상대 생년월일만 넣으면 바로 나옴.','누가 먼저 물어뜯는지 3초 안에 판정함 ㅋㅋ'], blocks:[]};

  var PL=lay(partner), pR=PL.R, b=partner.animal, pg=PL.g;
  var relX=D.rel2(R.dBranch,pR.dBranch), stemX=D.stemRel(R.dStem,pR.dStem);
  var myE=R.dayEl, yourE=pR.dayEl;
  var chem=CHEM[chemType(myE,yourE)];
  var firstLove=(myE===yourE)?'둘 다':((((yourE+1)%5===myE)?'걔':((((myE+1)%5===yourE)?'너':'정해져 있지 않음'))));
  var biter=((myE+2)%5===yourE)?'너':((((yourE+2)%5===myE)?'걔':'없음'));

  var ms=L.mos.map(function(m,i){
    var pm=monthOf(pR,m.y,m.m);
    var pTone=pm.tone;
    var vv=habVerdict(m.tone,pTone,m.grp);
    return {label:m.label, code:m.code, grp:m.grp, tone:m.tone, verdict:vv, line:habLineByVerdict(vv,i), pTone:pTone};
  });
  dedupeMonths(ms);
  var sum={good:[],bad:[],mid:[]};
  ms.forEach(function(x){ if(x.verdict==='둘 다 좋음'||x.verdict==='한쪽이 편함'||x.verdict==='대화') sum.good.push(x.label); else if(x.verdict==='크게 부딪힘'||x.verdict==='한쪽만 힘듦') sum.bad.push(x.label); else sum.mid.push(x.label); });

  var blocks=[];
  blocks.push({
    h:'나 vs 걔 · 타고난 본판',
    kicker:'📊 나란히',
    quote:'궁합은 잘 맞는다가 아니라 **어느 칸에서 어긋나는지**임.',
    table:{head:['항목','나','걔','판정'],
      rows:[
        ['동물', a.kind, b.kind, a.zoo+' vs '+b.zoo],
        ['타고난 날 글자', L.ilju+' '+L.iljuEmo, PL.ilju+' '+PL.iljuEmo, '타고난 결'],
        ['기운 세기', L.str.ko, PL.str.ko, R.strength===pR.strength?'비슷함':'다름'],
        ['제일 센 성향', L.topLabel+' '+L.topN+'개', PL.topLabel+' '+PL.topN+'개', L.top===PL.top?'같음':'다름'],
        ['제일 빈 기운', EL_KO[L.minEl]+' '+L.pct[L.minEl]+'%', EL_KO[PL.minEl]+' '+PL.pct[PL.minEl]+'%', (L.minEl===PL.minEl)?'같이 빔':'서로 채움'],
        ['판의 온도', L.climate.name, PL.climate.name, (L.climate.name===PL.climate.name)?'같은 온도':'다른 온도'],
        ['나 자리 사이', BR_WORD[R.dBranch], BR_WORD[pR.dBranch], relShort(relX)]
      ]},
    ps:[
      '이 표가 궁합의 뼈대임. 사람 궁합은 좋고 나쁨이 아니라 어느 칸에서 어긋나는지임. 너는 '+a.kind+', 걔는 '+b.kind+'. '+a.one+'. 걔는 '+b.one+'.',
      '기운으로 보면 **'+chem.tag+'**임. '+chem.line+' 이게 궁합의 제일 중요한 한 줄임. 성격이 아니라 기운이 이렇게 작동함.',
      '온도도 봐야 함. 너는 '+L.climate.name+', 걔는 '+PL.climate.name+'임. '+
        (L.climate.name===PL.climate.name?'둘 다 같은 온도라 뜨거울 때 같이 뜨겁고 식을 때 같이 식음. 그래서 싸움도 관계도 길게 감.'
        :'온도가 달라서 한 명이 데우려 할 때 다른 한 명은 이미 지쳐 있음. 그래서 "네가 나를 안 챙긴다"가 반복해서 나옴.'),
      '타고난 날 글자까지 보면 너는 '+L.ilju+', 걔는 '+PL.ilju+'임. '+(L.ilju===PL.ilju?'같은 글자라 같은 실수를 반복함. 그래서 서로의 약점이 거울처럼 보임.':'글자가 달라서 같은 사건을 다르게 기억함. 그래서 "우리 그때 그 얘기였잖아"가 나옴.')
    ]
  });

  blocks.push(signBlock(L,{
    h:'궁합 보기 전에 내 여덟 글자부터',
    kicker:'🧬 내 판부터',
    ps:['궁합은 두 판을 겹쳐 보는 거라, 먼저 네 판이 어떻게 생겼는지부터 봄. 아래 표와 함께 보면 왜 이 사람한테 끌리는지가 설명됨.'],
    tip:'해는 환경, 달은 방식, 나는 성격, 시간은 뒷면이며 궁합에서는 숫자가 클수록 그 성향이 두 사람 사이에서 세게 나옴.'
  }));

  blocks.push({
    h:'두 동물이 만나면',
    kicker:'🐾 실제 장면',
    ps:[
      a.kind+' 입장에서 보면 걔는 **'+b.one+'**. 그래서 '+habScene(chemType(myE,yourE),a,b,0),
      b.kind+' 입장에서 보면 너는 **'+a.one+'**. 그래서 '+habScene(chemType(yourE,myE),b,a,1),
      '한 줄로 정리하면 이거임. 이 관계는 **'+chem.tag+'**이고, '+chemShort(myE,yourE)+'. 이건 노력으로 안 바뀌는 부분임. 바뀌는 건 이걸 알고 대응하는 방식임.'
    ]
  });

  blocks.push({
    h:'어긋나는 지점',
    kicker:'🔧 여기서 깨짐',
    list:[
      '**첫 번째** · '+(g['관성']>=2?'네가 참다가 한 번에 말함. 걔는 그게 갑작스러움.':'네가 말을 아끼는 동안 걔는 이유를 모름.')+' 네 체면·참을성 '+g['관성']+'개, 걔 '+pg['관성']+'개임. 이 숫자 차이가 싸움의 모양을 정함.',
      '**두 번째** · '+(pg['식상']>=2?'걔가 말로 이기려 함. 너는 지면 억울하고 이기면 관계가 상함.':'걔가 말을 아낌. 너는 그 침묵을 거절로 읽음.')+' 말빨·끼가 걔 '+pg['식상']+'개임.',
      '**세 번째** · '+(pg['인성']>=2?'걔가 혼자 해석함. 네 말을 곱씹어 다른 뜻으로 받아들임.':'걔가 즉시 답을 원함. 너는 생각할 시간이 필요함.')+' 생각·멘탈이 걔 '+pg['인성']+'개임.',
      '**네 번째** · '+(L.minEl===PL.minEl?'둘 다 '+EL_KO[L.minEl]+'이 빔. 같은 자리가 비어 있어서 같은 순간에 같이 무너짐.':'서로 다른 자리가 비어 있어서 한 명이 무너질 때 다른 한 명은 왜 그런지 모름.')+' 이건 성격이 아니라 판임.'
    ],
    ps:[
      '어긋나는 지점을 알면 싸움이 줄어듦. 왜냐면 그때 **"또 이 칸이네"**로 볼 수 있으니까. 사람을 미워하는 대신 칸을 맞추게 됨.',
      '그리고 화해 방식도 다름. 너는 '+(g['인성']>=2?'혼자 정리하고 조용히 거리를 둠. 걔는 그 조용함을 이별로 읽음.':'말로 풀어야 직성이 풀리는데 그 말이 화해가 아니라 재판이 됨.')+
        ' 걔는 '+(pg['관성']>=2?'원인과 결론을 원함. "그때 네가 이렇게 말했잖아"로 시작하면 안 끝남.':pg['식상']>=2?'말로 이기고 싶어 함. 이길 기회를 안 주는 게 기술임.':pg['인성']>=2?'혼자 해석하고 혼자 정리함. 걔가 조용해지면 이미 결론을 낸 상태일 수 있음.':'분위기로 푸는 쪽임. 말로 정리하려 들면 어색해짐.'),
      '먼저 반하는 쪽은 '+firstLove+(firstLove==='정해져 있지 않음'?' 대신 서로 끌리는 힘이 약해서, 시작이 한 명의 결심으로만 됨':'')+'. '+(biter==='없음'?'물어뜯는 쪽은 없음. 둘 다 세게 물지 않아서 싸움이 커지진 않는데, 대신 서운함이 오래 감.':'먼저 물어뜯는 쪽은 '+biter+'임.')+' 반하는 건 기운이 당기는 거고, 물어뜯는 건 생활이 부딪히는 거임. 그래서 이 관계는 초반이 화려하고 중반이 아픔.'
    ]
  });

  blocks.push({
    h:'앞으로 12개월 관계 온도',
    kicker:'📅 12개월',
    quote:'관계도 달이 있음. 같은 말도 어떤 달엔 칼이 되고 어떤 달엔 농담이 됨.',
    table:{head:['월','그 달','기운','판정','한 줄'], rows:ms.map(function(x){ return [x.label, x.code, GOD_LABEL[x.grp], x.verdict, x.line]; })},
    ps:[
      '표는 이번 달부터 열두 달임. 두 사람 각자의 달 점수를 따로 계산해서 합쳐봤음. 그래서 "한쪽만 힘듦" 같은 판정이 나옴.',
      '둘 다 좋은 달은 =='+monthList(sum.good)+'==. 이 달에 여행이나 큰 결정을 잡으셈.',
      '부딪히는 달은 **'+monthList(sum.bad)+'**. 이 달엔 결론을 미루고 사실만 말하셈. 이 달에 내린 결정은 두 사람 다 후회함.',
      '그리고 그 달 기운이 '+L.yong.emo+' '+L.yong.ko+jGwa(L.yong.ko)+' 겹치면 네가 편하고, '+L.yong.giEmo+' '+L.yong.giKo+jGwa(L.yong.giKo)+' 겹치면 네가 먼저 지침. 걔도 같은 방식으로 계산됨. 그래서 같은 달에 한 명만 힘든 달이 생김.'
    ]
  });

  blocks.push({
    h:'이 관계 유지 규칙 3개',
    kicker:'💚 이렇게 하면 오래 감',
    list:[
      '**규칙을 첫 달에 말로** · 연락, 돈, 만나는 주기. 이 조합은 규칙이 있으면 안정되고 없으면 한 명이 다 함.',
      '**싸움엔 결론 미루기** · 그날은 사실만, 결론은 다음 날. '+(relX==='충'?'특히 정면으로 부딪히는 조합이라 그날의 결론은 반드시 틀어짐.':'이 조합은 그날의 감정이 결론을 오염시킴.'),
      '**지친 걸 미리 말하기** · 지친 뒤에 말하면 불만이고, 지치기 전에 말하면 정보임. 상대는 정보엔 반응하고 불만엔 반응 안 함.',
      '**절대 금기** · 싸운 김에 "네가 원래 이런 사람이야"라고 정리하기. 이 한마디는 그날의 싸움이 아니라 사람을 건드림. 잊혀도 기억엔 남음.'
    ],
    ps:[
      '규칙은 감정을 줄여주는 장치임. 특히 이 조합은 **'+chem.tag+'**이라 규칙이 없으면 기운이 이기는 쪽으로 흘러감.',
      '마지막으로. 궁합은 점수가 아니라 **지도**임. 지도가 있으면 길을 잃어도 돌아올 수 있음. 이 표를 싸울 때 꺼내 보셈.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchHabsa(ctx,partner)},
    sum:'궁합은 점수가 아니라 지도임. 싸울 때 이 표를 꺼내 "또 이 칸이네"라고 말할 수 있으면 그 관계는 오래 감.',
    lead:['**나랑 걔**, 같은 우리에 넣으면 누가 먼저 물어뜯을까.','판정: '+a.kind+' vs '+b.kind+' 🐾'],
    blocks:blocks
  };
}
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
/* ==================================================================
   04. 야생 방생 타이밍 (이직·퇴사)
   ================================================================== */
function escLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 같이 걸리는 달. 말 한마디가 사표가 됨','위에서 누르는 달. 버티는 게 이기는 것','회의실에서 이기려 하지 마셈. 이 달은 기록으로 남음']);
    if(relBadOf(m)) return pick(i,['내 자리가 부딪히는 달. 이직 서류는 다음 달에','몸이 먼저 아픈 달. 무리한 일정 금지','이사·계약·이직을 겹치지 마셈']);
    return pick(i,['기운이 무거운 달. 새 일 벌이지 말고 버티셈','평가가 남는 달이라 조용히 있는 게 이득','사표 쓰기엔 제일 나쁜 달. 한 달만 더']);
  }
  if(t==='open'){
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어와 판이 열리는 달. 면접·제안이 붙음','네가 먼저 움직이면 판이 열림. 지원하고 소개 받으셈','표현이 살아나는 달. 이력서 한 줄이 세 배로 읽힘']);
    if(relGoodOf(m)) return pick(i,['사람을 통하면 한 번에 풀리는 달. 소개·추천 받으셈','아는 사람이 부르는 달. 연락 한 통이 면접이 됨','잘 붙는 달이라 협상이 이득']);
    return pick(i,['자리 기운이 들어오는 달. 연봉·자리 얘기가 나옴','옮길 자리가 보이는 달. 비교표를 만들어두셈','제안이 오는 달. 결정은 다음 날 해도 됨']);
  }
  return pick(i,['준비하는 달. 공부와 자격에 쓰셈','생각이 길어지는 달. 결정은 다음 달로','머릿속 정리가 곧 실력이 되는 달']);
}
function buildEscape(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct, yong=L.yong;
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'이직각',hold:'사표 금지',mixed:'버팀'});
  });
  ms.forEach(function(x,i){ x.line=escLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var heat=Math.max(28,Math.min(95, 40+g['식상']*7+g['비겁']*4+(R.strength==='강'?10:0)-g['관성']*3));
  var hold=Math.max(28,Math.min(95, 38+g['관성']*8+g['인성']*5));
  var verdict = heat>=hold? '옮기는 쪽이 이득' : '버티면서 준비하는 쪽이 이득';
  var moveMonths=sum.open;

  var blocks=[];
  blocks.push({
    h:'지금 회사, 나갈 각인가',
    kicker:'🏃 판정',
    quote:'이직은 용기가 아니라 **타이밍**임. 사주는 그 타이밍을 보는 거임.',
    cards:[
      {lb:'옮길 힘', v:heat+'점', s:'나갈 추진력'},
      {lb:'버틸 힘', v:hold+'점', s:'자리 지키는 힘'},
      {lb:'판정', v:verdict, s:'둘 중 센 쪽'},
      {lb:'이직 성수기', v:(moveMonths.slice(0,2).join('·')||'없음'), s:'이 달에 움직임'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'},
      {lb:'올해 기운', v:L.yrLabel, s:String(L.yr.year)+'년'}
    ],
    ps:[
      '점수는 이렇게 갈렸음. 말빨·끼와 고집·자존심이 세면 나갈 힘이 세지고, 체면·참을성과 생각·멘탈이 세면 버틸 힘이 세짐. 둘 다 높으면 "언제 나가느냐"만 남고, 둘 다 낮으면 지금은 판을 바꿀 때가 아님.',
      '너는 옮길 힘 '+heat+'점, 버틸 힘 '+hold+'점임. 그래서 이번 판정은 **'+verdict+'**임. '+
        (heat>=hold?'나갈 힘이 더 세니까 준비가 끝난 순간 바로 움직이는 게 맞음. 문제는 "준비가 끝났다"를 네가 못 알아채는 거임. 그래서 **성수기 달**을 달력에 미리 박아두셈.'
        :'버틸 힘이 더 세니까 지금 나가면 오히려 손해임. 대신 버티는 동안 아무것도 안 하면 그냥 늙는 거임. 버티는 기간에 자격 하나를 붙이셈.'),
      '타고난 날 글자를 보면 '+L.ilju+' '+L.iljuEmo+'이고 =='+L.iljuT+'== 쪽이라, 회사에서도 '+wShort(L)+'.',
      '지금은 **'+(L.cur.han+' '+L.cur.label)+'** 기운이 들어와 있는 10년 안임. '+L.cur.txt+' 10년 흐름이 이렇게 잡혀 있으면 한두 달 차이로 결과가 갈리지 않음. 그래서 조급해할 이유도, 미룰 이유도 없음.'
    ]
  });

  blocks.push(signBlock(L,{
    h:'회사에서 쓰는 내 여덟 글자',
    kicker:'🧬 회사용 판',
    ps:['이직 판단은 성격보다 판의 구조로 해야 함. 아래 숫자가 네가 회사에서 어디서 새는지 알려줌.'],
    tip:'해는 회사 환경, 달은 일하는 방식, 나는 성격, 시간은 뒷면이고, 아래 숫자는 그 성향이 회사에서 몇 개로 쓰이는지 센 값임.'
  }));

  blocks.push({
    h:'회사에서 새는 진짜 이유',
    kicker:'🔎 상사가 아니라 구조',
    ps:[
      '네가 회사에서 지치는 지점은 일의 양이 아니라 **역할**임. '+
        (g['관성']>=g['식상']?'불만은 단톡방에서 다 하고 회의실에선 한 마디도 안 함. 그래서 위에서는 네가 만족하는 줄 알고, 아래에서는 네가 무서운 줄 앎.'
        :g['식상']>=g['관성']?'말은 하는데 결정을 안 내려서 판이 안 바뀜. 회의에서 정리만 하고 끝나면 그 일은 다음 회의에 또 올라옴.'
        :g['인성']>=g['비겁']?'혼자 다 이해하고 혼자 다 정리함. 그래서 남들은 네가 이미 끝낸 일을 다시 시킴. 이해가 빠른 게 손해가 되는 자리임.'
        :'사람 좋아서 일을 떠안음. "이번만"이 세 번 반복되면 그게 네 업무가 됨. 거절을 못 하는 게 아니라 미루는 습관이 문제임.')+
        ' 이건 성격이라서 고치기 어려움. 그래서 회사를 바꾸는 게 답일 때가 있음.',
      '표식으로도 봤음. 네 판에는 '+
        (function(){ var t=[]; var yk=salFirst(L,'yeokma'), hw=salFirst(L,'hwagae'), ch=salFirst(L,'cheonul');
          if(yk) t.push('**자리를 옮기는 표식**이 '+salPos(yk.pos));
          if(hw) t.push('**혼자 파고드는 표식**이 '+salPos(hw.pos));
          if(ch) t.push('**막힐 때 손 잡아주는 사람 표식**이 '+salPos(ch.pos));
          return t.length?t.join(', ')+'에 있음.':'눈에 띄는 표식은 없음.'; })()+
        ' 자리를 옮기는 표식이 있으면 이직이 원래 잦은 판이고, 혼자 파고드는 표식이 있으면 조직보다 혼자 하는 일이 맞는 판임.',
      '그리고 지금 10년 흐름이 **'+L.cur.grp+'** 쪽이라 '+
        (L.cur.grp==='관성'?'조직과 자리가 너를 평가하는 구간임. 여기서 버티면 자리가 올라가고, 여기서 나가면 다음 자리에서 또 같은 평가를 받음.'
        :L.cur.grp==='식상'?'네가 밖으로 나가서 말하고 만드는 구간임. 회사 안에 갇혀 있으면 이 흐름이 계속 손해로만 작동함.'
        :L.cur.grp==='재성'?'돈과 조건이 움직이는 구간임. 이직도 결국 조건표임. 지금은 감정보다 숫자로 비교할 때임.'
        :L.cur.grp==='인성'?'배우고 정리하는 구간임. 이직보다 자격과 실력을 쌓는 쪽이 남음. 나가더라도 스펙이 붙은 뒤에 나가야 손해가 없음.'
        :'사람이 판을 키우는 구간임. 이직도 소개로 됨. 지원서보다 사람을 만나는 게 빠름.')
    ]
  });

  blocks.push({
    h:'옮길 때 vs 버틸 때 · 내 판으로 본 답',
    kicker:'⚖️ 조건 비교',
    table:{head:['보는 자리','네 판','뜻'],
      rows:[
        ['나갈 힘', g['식상']+g['비겁']+'개', '말과 추진력. 4개 이상이면 나가는 쪽이 맞음'],
        ['버틸 힘', g['관성']+g['인성']+'개', '참고 정리하는 힘. 4개 이상이면 버티는 쪽이 맞음'],
        ['지금 10년', L.cur.han+' '+L.cur.label, '이 10년이 어느 쪽에 힘을 실어주는지'],
        ['제일 센 성향', L.topLabel+' '+L.topN+'개', GOD_SAY[L.top]],
        ['제일 빈 기운', EL_KO[L.minEl]+' '+pct[L.minEl]+'%', EL_LACK[String(L.minEl)]+'이 약함']
      ]},
    ps:[
      '표를 이렇게 읽으셈. 나갈 힘과 버틸 힘 중에 숫자가 큰 쪽이 네 기본값임. 그런데 그 기본값이 **지금 10년과 반대**면 힘든 거임.',
      '그래서 답은 이렇게 나뉨. 나갈 힘이 세고 성수기 달이 있으면 그 달에 움직이셈. 버틸 힘이 세면 지금 10년이 끝나는 시점까지 자격을 하나 붙이고 나가셈. 둘 다 애매하면 회사 안에서 자리를 바꾸는 게 제일 이득임.',
      '그리고 한 가지만 짚고 넘어감. 네가 회사를 나가고 싶은 이유가 **사람 때문이면 나가도 다음에 같은 사람을 만남**. 일 때문이면 나가면 해결됨. 이 둘을 구분하는 게 이 메뉴의 핵심임.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 이직 달력',
    kicker:'📅 12개월',
    quote:'사표는 감정이 아니라 **달**에 쓰는 거임.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 약으로 들어오는지 독으로 들어오는지로 이직각과 사표 금지를 갈랐음.',
    goodAct:'이 달엔 지원하고 면접 보고 조건을 꺼내셈. 움직이면 붙는 달임.',
    badAct:'이 달엔 사표를 안 쓰는 게 맞음. 써도 다음 달에 후회하고, 그 후회가 다시 1년을 갈 수 있음.',
    openWord:'이직각 서는 달', badWord:'사표 금지 달',
    giNote:'이직 달력의 기준은 하나임. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 면접이 붙고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 사표가 서류로만 남음.'
  }));

  blocks.push({
    h:'나가기 전에 확인할 것',
    kicker:'✅ 체크리스트',
    list:[
      '**돈부터** · 통장에 3개월치 생활비가 있는지. 이 사주는 급할 때 판단이 흐려지는 쪽이라, 돈이 없으면 면접에서도 기가 죽음.',
      '**이유 한 문장** · "사람 때문"인지 "일 때문"인지 한 문장으로. 이 문장이 없으면 이직 후에 같은 자리에서 같은 이유로 또 지침.',
      '**다음 자리 조건표** · 연봉, 거리, 시간, 사람. 네 기운으로 봤을 때 '+EL_LACK[String(L.minEl)]+'이 약해서 그 조건을 안 챙기면 6개월 안에 후회함.',
      '**성수기 달** · '+monthList(moveMonths)+' 중에 하나를 골라 그 달에만 움직임. 이 사주는 마음먹으면 바로 하는 쪽이라, 미리 정해두지 않으면 엉뚱한 달에 나감.'
    ],
    ps:[
      '이 네 개는 사주와 상관없이 이직의 기본임. 근데 네 사주는 여기에 하나가 더 붙음. **결정을 혼자 내리는 습관**임. '+
        (g['인성']>=2?'생각·멘탈이 세서 머릿속에서 다 끝내고 통보함.':'고집이 세서 남 말을 안 듣고 결론부터 냄.')+
        ' 이번엔 결정 전에 딱 한 사람에게만 말해보셈. 그 한 사람이 네 사표를 세 번은 막을 거임.'
    ]
  });

  return {
    hook:{tone:'sky', text:punchEscape(ctx)},
    sum:'사표는 감정이 아니라 달에 쓰는 거임. 이직각 달을 달력에 박아두고, 그 달에만 움직이셈.',
    lead:['**개떡같은 상사**랑 이번에 헤어질 수 있을까.','사표는 용기가 아니라 달에 쓰는 거임 🏃'],
    blocks:blocks
  };
}

/* ==================================================================
   05. 사료값 털이범 추적 (돈)
   ================================================================== */
function moneyLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 들어와 예상 밖 지출이 생기는 달. 큰 결제 금지','독이 되는 기운이 겹쳐서 돈이 새는 달. 현금만 쓰셈','판단이 급해지는 달이라 충동 결제가 나옴']);
    if(relBadOf(m)) return pick(i,['내 자리가 부딪히는 달. 큰 지출은 한 달 미루셈','새는 달. 카드값이 예상보다 두 배','정신없이 나가는 달. 현금만 쓰셈']);
    return pick(i,['묶어두는 달. 고정지출만 나감','조용한 달. 새 구독은 여기서 안 만드셈','신용보다 현금이 이득인 달']);
  }
  if(t==='open'){
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어오는 달. 미뤄둔 정산을 여기서 받으셈','돈 문이 열리는 달. 청구하고 받을 건 받으셈','힘이 실리는 달. 계약과 견적을 여기서 잡으셈']);
    if(relGoodOf(m)) return pick(i,['사람 통해 돈이 도는 달. 소개·소개비가 붙음','거래처가 붙는 달. 장부를 펴고 만나셈','돌아오는 달이라 받을 게 들어옴']);
    return pick(i,['돈이 도는 달. 움직이면 남는 게 있음','들어오는 달. 계약과 견적을 여기서 잡으셈','재물 기운이 들어오는 달. 가격을 올려도 됨']);
  }
  return pick(i,['평평한 달. 새는 구멍만 막아도 이득','들어오지도 나가지도 않는 달. 정산만','장부 정리하기 좋은 달']);
}
function buildMoney(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct, yong=L.yong;
  var jaeN=g['재성']+0;
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'들어옴',hold:'새는 달',mixed:'묶어둠'});
  });
  ms.forEach(function(x,i){ x.line=moneyLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var inMonths=sum.open, leakMonths=sum.hold;
  var score=Math.max(30,Math.min(95, 46+jaeN*8+(R.strength==='강'?8:0)-g['식상']*3-g['비겁']*2));

  var leak=[];
  if(g['식상']>=2) leak.push({who:'입',why:'기분이 지출로 바뀜',detail:'말빨·끼 '+g['식상']+'개. 이 기운은 **"지금 재밌으면 일단 삼"**으로 작동함. 필요한 게 아니라 기분 좋아지는 걸 삼.'});
  if(g['비겁']>=2) leak.push({who:'사람',why:'사람 앞에서 지갑이 열림',detail:'고집·자존심 '+g['비겁']+'개. 사람한테 잘 보이려고 내는 돈이 제일 큼. 그리고 그 돈은 기억되지 않음.'});
  if(g['인성']>=2) leak.push({who:'구독',why:'사놓고 안 씀',detail:'생각·멘탈 '+g['인성']+'개. 살 때는 의욕인데 도착하면 흥미가 식음. 그래서 결제는 많은데 쓴 게 없음.'});
  if(g['관성']>=2) leak.push({who:'체면',why:'있어 보이는 데 씀',detail:'체면·참을성 '+g['관성']+'개. 남이 볼 때 기준으로 지출함. 그 기준은 끝이 없어서 항상 조금 부족함.'});
  if(pct[yong.el]<22) leak.push({who:yong.ko,why:'그 기운이 비어서 채우는 데 씀',detail:'이 사주는 **'+yong.ko+' 기운이 '+yong.pct+'%**밖에 안 됨. 그 부족을 물건으로 채우려는 지출이 반복됨.'});
  if(!leak.length) leak.push({who:'습관',why:'정해진 게 없어서 샘',detail:'새는 성향이 한 군데로 안 몰려 있음. 그래서 이번엔 생활비를 통째로 장부에 적는 게 답임.'});
  leak=leak.slice(0,3);

  var blocks=[];
  blocks.push({
    h:'지금 재물 온도',
    kicker:'🕵️ 점수',
    quote:'돈은 버는 힘보다 **지키는 힘**에서 갈림. 이 사주는 버는 힘은 있는데 지키는 순서가 없음.',
    cards:[
      {lb:'재물 점수', v:score+'점', s:'100점 만점'},
      {lb:'돈 들어오는 문', v:jaeN+'개', s:'돈 냄새'},
      {lb:'새는 구멍', v:g['식상']+'개', s:'말빨·끼'},
      {lb:'들어오는 달', v:(inMonths.slice(0,2).join('·')||'없음'), s:'이 달에 받으셈'},
      {lb:'새는 달', v:(leakMonths.slice(0,2).join('·')||'없음'), s:'이 달엔 현금'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    banner:{sub:'지갑 구멍 낸 범인', big:'너'},
    ps:[
      '점수는 돈을 버는 힘, 지키는 힘, 새는 힘을 같이 본 값임. 돈 냄새가 세면 버는 힘이 좋고, 말빨·끼와 고집·자존심이 세면 새는 힘이 큼. 둘 다 세면 많이 벌고 많이 쓰는 판임.',
      '너는 돈 냄새 **'+jaeN+'개**, 새는 힘 **'+(g['식상']+g['비겁'])+'개**임. 그래서 이 사주는 "벌 때는 잘 버는데 남는 게 없는" 쪽임. '+
        (jaeN>=3?'돈 들어오는 문이 여러 개라 어느 문으로 나가는지 모르는 게 문제임. 문을 다 열어두면 손에 남는 게 없음.'
        :jaeN<=1?'돈 들어오는 문이 하나라 그 문을 넓히는 데 집중하는 게 맞음. 여러 개 벌이를 동시에 하면 어느 것도 안 큼.'
        :'돈 문이 두 개라 하나는 생활, 하나는 남기는 쪽으로 나누면 바로 달라짐.'),
      '지금은 **'+(L.cur.han+' '+L.cur.label)+'** 10년 안임. '+
        (L.cur.grp==='재성'?'돈이 직접 움직이는 10년이라 지금 벌어둔 습관이 그대로 10년 뒤 통장이 됨.'
        :L.cur.grp==='비겁'?'사람한테 쓰는 돈이 제일 큰 10년임. 사람을 고르면 돈이 남고, 사람을 안 고르면 돈이 샘.'
        :L.cur.grp==='식상'?'기분과 재능으로 나가는 10년임. 취미가 수입이 되면 이 흐름이 플러스로 바뀜.'
        :L.cur.grp==='관성'?'자리와 체면에 돈이 드는 10년임. 그 지출은 대개 남이 시킨 것임.'
        :'생각만 하고 안 쓰는 10년임. 아끼는 건 잘하는데 굴리는 걸 못해서 물가에 깎임.'),
      '그래서 이 메뉴는 버는 법을 알려주는 게 아니라 **새는 곳을 막는 거임**. 네 사주는 버는 힘이 이미 있음. 막기만 해도 통장이 달라짐.'
    ]
  });

  blocks.push(signBlock(L,{
    h:'돈 버는 내 여덟 글자',
    kicker:'🧬 지갑용 판',
    ps:['재물운은 점괘가 아니라 판의 구조로 봄. 아래 숫자가 돈이 어디로 드나가는 지도를 만들어 줌.'],
    tip:'해는 돈이 오는 환경, 달은 돈을 쓰는 방식, 나는 성격, 시간은 뒷면이며, 아래 숫자는 그 성향이 지갑에서 몇 개로 나타나는지 센 값임.'
  }));

  blocks.push({
    h:'새는 구멍 추적',
    kicker:'🕵️ 범인은 이 '+leak.length+'개',
    steps:leak.map(function(x,i){ return {when:'용의자 '+(i+1), t:x.who+' · '+x.why, d:x.detail}; }),
    ps:[
      '이 '+leak.length+'개는 네 사주 성향 개수에서 뽑은 거임. 그러니까 "원래 그런 사람"이 아니라 **"그 성향이 몇 개라서 그렇게 되는 것"**임. 숫자를 알면 줄일 수 있음.',
      '막는 방법은 의지가 아니라 순서임. '+
        (g['식상']>=2?'기분 지출은 결제 전에 하루만 미루면 절반이 사라짐. 이 사주는 하루만 지나면 안 사고도 견딤.'
        :g['비겁']>=2?'사람 앞에서 내는 돈은 미리 정해둔 금액만. 그 이상은 "내가 오늘 이만큼만 쓴다"를 말로 꺼내셈.'
        :g['인성']>=2?'구독은 결제일을 다 같은 날로 모으셈. 그날 한 번에 보면 절반은 끊게 됨.'
        :'고정지출을 통장에서 자동으로 빼고 남은 돈만 쓰셈. 네 사주는 남은 돈을 다 쓰는 쪽이라 순서가 답임.'),
      '그리고 이 사주는 **'+yong.ko+' 기운이 '+yong.pct+'%**라서 그 부족을 물건으로 채우려는 습관이 있음. 그 느낌이 오면 사지 말고 '+EL_FILL[String(yong.el)]+'을 하셈. 그게 진짜 약임.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 돈 달력',
    kicker:'📅 12개월',
    quote:'돈은 버는 달보다 **받는 달**이 중요함. 받을 걸 미루면 그 달은 사라짐.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 약으로 들어오는지 독으로 들어오는지로 들어오는 달과 새는 달을 갈랐음.',
    goodAct:'이 달엔 청구하고 정산하고 계약하셈. 미뤄둔 돈은 여기서 받아야 함.',
    badAct:'이 달엔 카드를 안 쓰는 게 제일 큰 수익임. 큰 지출, 큰 계약, 큰 모임은 다음 달로.',
    openWord:'돈이 들어오는 달', badWord:'새는 달',
    giNote:'돈 달력에서 제일 중요한 건 세 번째 칸임. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 들어오고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 새는 달임.'
  }));

  blocks.push({
    h:'통장 규칙 3개',
    kicker:'🏦 이 순서만',
    steps:[
      {when:'1', t:'들어오면 먼저 떼기', d:'월급이 들어온 날 바로 남기는 돈을 다른 통장으로 뺌. 남은 돈으로 살면 이 사주는 반드시 다 씀. 남기는 금액은 작아도 됨. **순서가 중요함.**'},
      {when:'2', t:'새는 구멍 하나만 막기', d:'위에 적힌 용의자 중 제일 큰 것 하나만 3개월 막으셈. 셋 다 막으면 3주 만에 다 풀림. 이 사주는 하나를 오래 하는 쪽이 맞음.'},
      {when:'3', t:'받을 건 달력에 박기', d:'들어오는 달 '+monthList(inMonths)+'을 달력에 미리 적어두셈. 이 사주는 생각만 하고 미루는 쪽이라, 달력에 없으면 안 받음.'}
    ],
    ps:[
      '세 규칙은 네 사주 약점을 정확히 겨냥한 거임. 버는 힘은 이미 있으니까 여기서 더 벌려고 하면 새는 구멍도 같이 커짐. **막는 게 먼저임.**',
      '그리고 마지막으로. 이 사주는 돈이 없을 때보다 있을 때 판단이 흐려짐. 그래서 목돈이 들어오면 그날 결정하지 마셈. 사흘 뒤에 결정해도 늦지 않음.'
    ]
  });

  return {
    hook:{tone:'lime', text:punchMoney(ctx)},
    sum:'버는 힘은 이미 있음. 새는 구멍 하나만 3개월 막고, 들어오는 달에 받을 돈을 다 받으셈.',
    lead:['**내 지갑 구멍 낸 범인**, 찾았음.','놀랍게도 이 우리 안에 있음 🕵️'],
    blocks:blocks
  };
}

/* ==================================================================
   06. 전애인 소각장
   ================================================================== */
function exLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='open'){
    if(relGoodOf(m)) return pick(i,['잘 붙는 달이라 연락이 옴. 답은 다음 날 하셈','먼저 연락 오는 달. 받을지 말지는 네가 정함','다시 이어지는 달. 대신 같은 이유로 또 끝날 수 있음']);
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어와 마음이 정리되는 달. 짐과 사진을 여기서 버리셈','힘이 실리는 달. 미뤄둔 정리를 하기 좋음','마음이 맑아지는 달. 연락보다 정리에 쓰셈']);
    return pick(i,['입이 열리는 달. 하고 싶던 말이 나옴. 문자로 하지 마셈','공통 친구를 통해 소식이 오는 달','분위기가 풀리는 달. 가벼운 안부는 가능']);
  }
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 들어와 옛 기억이 튀어나오는 달. 밤에 폰 내려놓기','감정이 급해지는 달. 연락하면 다음 날 후회함','혼자 상상이 커지는 달. 확인은 안 함']);
    if(relBadOf(m)) return pick(i,['내 자리가 부딪히는 달. 걔 소식에 마음이 흔들림','옛 일이 튀어나오는 달. 대화는 짧게','후폭풍 오는 달. 답장은 다음 날']);
    return pick(i,['기운이 무거운 달. 혼자 회상하는 달','기억이 선명해지는 달. 그건 걔가 아니라 네 기억임','조용히 마음이 가라앉는 달']);
  }
  return pick(i,['조용한 달. 아무 일도 안 일어남','잔잔한 달. 이 조용함이 회복임','기억이 흐려지는 달. 잘 보내고 있음']);
}
function buildExlove(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct;
  var dh=salsCount(L,'dohwa'), hy=salsCount(L,'hongyeom'), yk=salFirst(L,'yeokma'), hw=salFirst(L,'hwagae'), ch=salFirst(L,'cheonul');
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'연락옴',hold:'후폭풍',mixed:'조용'});
  });
  ms.forEach(function(x,i){ x.line=exLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var windMonths=sum.open.slice(0), coolMonths=sum.mixed;
  var heat=Math.max(20,Math.min(96, 34+g['인성']*9+(hy?10:0)+dh*6+(R.strength==='약'?8:0)-g['식상']*3));

  var blocks=[];
  blocks.push({
    h:'미련 온도',
    kicker:'🔥 지금 몇 도',
    quote:'미련은 마음이 아니라 **습관**임. 습관은 달력으로 끊는 거임.',
    cards:[
      {lb:'미련 온도', v:heat+'°', s:'높을수록 오래 감'},
      {lb:'기억력', v:g['인성']+'개', s:'생각·멘탈'},
      {lb:'분위기 표식', v:(hy?'있음':'없음'), s:'분위기로 끄는 힘'},
      {lb:'후폭풍 달', v:(sum.hold.slice(0,2).join('·')||'없음'), s:'이 달 조심'},
      {lb:'식는 달', v:(sum.mixed.slice(0,2).join('·')||'없음'), s:'이 달이 기회'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    ps:[
      '미련 온도는 이렇게 계산했음. 생각·멘탈이 세면 기억이 오래 남고, 사람을 끄는 표식이 있으면 그 사람이 잊히는 속도가 느림. 그리고 기운이 얇은 사주는 감정을 안으로만 삭혀서 온도가 더 오래 감.',
      '너는 **'+heat+'°**임. '+
        (heat>=70?'이 온도는 시간이 지나도 잘 안 내려감. 문제는 걔가 아니라 **네가 그 대화를 계속 이어붙인다**는 거임. 이 사주는 상대가 한 말을 세 번 해석해서 없는 문장을 만들어냄.'
        :heat>=45?'중간 정도임. 계기만 있으면 올라가고, 계기가 없으면 내려감. 그래서 계기를 안 만드는 게 제일 중요함.'
        :'낮은 편임. 이 사주는 미련이 오래 안 가는데, 가끔 그 사실이 이상하게 허전함. 그건 미련이 아니라 습관임.'),
      '날 글자는 '+L.ilju+' '+L.iljuEmo+', =='+L.iljuT+'== 쪽이라 헤어진 뒤에도 '+wShort(L)+'. 이건 성격이라서 고치기 어려움. 그래서 알아두고 미리 막는 쪽이 맞음.'
    ]
  });

  blocks.push(signBlock(L,{
    h:'미련이 붙는 내 여덟 글자',
    kicker:'🧬 미련용 판',
    ps:['왜 유독 그 사람이 오래 남는지는 판이 설명함. 아래 숫자에서 네 미련의 정체가 나옴.'],
    tip:'해는 어린 시절, 달은 관계의 방식, 나는 성격, 시간은 혼자 있을 때의 얼굴이고, 아래 숫자는 그 성향이 미련으로 몇 개 남았는지 센 값임.'
  }));

  blocks.push({
    h:'미련의 정체',
    kicker:'🔍 걔가 아니라 너',
    ps:[
      '네가 아직 붙잡고 있는 건 걔가 아니라 **"그때 내가 하지 못한 말"**임. '+
        (g['인성']>=2?'생각·멘탈 '+g['인성']+'개가 그 말을 계속 다듬어서, 원래 하려던 말보다 훨씬 좋은 문장을 지금 만들고 있음. 그래서 지금 보내면 안 됨. 걔가 알던 너의 말이 아니니까.'
        :g['식상']>=2?'말빨·끼가 세서 그때 하고 싶은 말을 다 못 했다는 게 제일 아픔. 근데 그 말은 지금 해도 그때와 다르게 들림.'
        :'그때 아무 말도 못 한 게 계속 걸림. 이 사주는 말을 아끼는 게 미덕인데, 관계에서는 그게 벽이 됨.'),
      '표식으로 보면 네 판에는 '+
        (function(){ var t=[]; if(dh) t.push('**사람을 끄는 표식**이 '+salPos(salFirst(L,'dohwa').pos)); if(hy) t.push('**분위기로 끄는 표식**이 '+salPos(salFirst(L,'hongyeom').pos)); if(hw) t.push('**혼자 파고드는 표식**이 '+salPos(hw.pos));
          return t.length?t.join(', ')+'에 있음.':'눈에 띄는 표식은 없음.'; })()+
        ' 사람을 끄는 표식이 있는 판은 관계가 끊겨도 새 관계로 자주 채워짐. 그래서 걔를 잊는 방법은 잊는 게 아니라 **새 사람을 만나는 거임**.',
      '그리고 지금 10년 흐름이 **'+L.cur.grp+'** 쪽이라 '+
        (L.cur.grp==='인성'?'기억이 길어지는 10년임. 이 구간엔 과거가 자꾸 소환됨. 그게 네 잘못이 아니라 구간이 그런 거임.'
        :L.cur.grp==='식상'?'새 관계와 새 말이 늘어나는 10년임. 이 구간에 걔를 붙잡고 있으면 새 사람이 들어올 자리가 없음.'
        :L.cur.grp==='관성'?'관계를 이름 붙여 정리하는 10년임. 애매하게 두는 게 제일 안 끝남.'
        :L.cur.grp==='재성'?'현실이 커지는 10년임. 돈과 일이 커지면 미련은 자연히 줄어듦. 그래서 일에 집중하는 게 정답이 됨.'
        :'사람이 바뀌는 10년임. 이 구간엔 옛 사람이 다시 나타나기도 함. 그때 흔들리는 게 사주가 아니라 사람임.')
    ]
  });

  blocks.push({
    h:'후폭풍 타임라인',
    kicker:'⏳ 3일 → 1년',
    steps:[
      {when:'3일', t:'폰부터 내려놓기', d:'헤어지고 3일은 판단력이 제일 나쁨. 이 3일에 보낸 문자는 **100% 후회함**. 네 사주는 특히 이 3일에 상대 말을 세 번 해석함.'},
      {when:'3주', t:'기억 재생', d:'3주쯤 되면 좋았던 장면만 떠오름. 그게 기억의 원래 기능임. 이때 연락하면 그 장면만 다시 보고, 나쁜 장면은 잊은 채로 시작해서 같은 이유로 또 끝남.'},
      {when:'3개월', t:'걔 인생으로 갈라지기', d:'3개월이 지나면 상대는 이미 새 일상이 있음. 이때 연락은 관계가 아니라 소식이 됨. 네가 원하는 답은 여기서 안 나옴.'},
      {when:'1년', t:'온도가 내려감', d:'1년이면 이 사주도 온도가 내려감. 대신 그때쯤 상대가 나타날 수 있음. 그때 이미 네 마음이 식어 있을 거라, 그게 복수보다 세게 작동함.'}
    ],
    ps:[
      '타임라인은 사주가 아니라 사람의 회복 순서임. 근데 네 사주는 이 순서에서 두 번째 단계(3주)가 제일 길게 감. 그래서 **3주에 한 번 관계를 끊어야** 1년을 안 끌고 감.',
      '그리고 미련의 끝은 연락이 아니라 **새 일**임. 이 사주는 '+(yk?'자리를 옮기는 표식이 있는 판이라 이동·여행이 미련을 실제로 줄여줌.':'자리를 옮기는 표식이 없어서 환경이 안 바뀌면 기억도 안 바뀜.')+' 그래서 여행 하나가 상담 열 번보다 빠를 때가 있음.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 전애인 달력',
    kicker:'📅 12개월',
    quote:'연락은 감정이 아니라 **달**에 눌리는 거임. 흔들리는 달을 미리 알면 안 눌림.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 약으로 들어오는지 독으로 들어오는지로 연락옴과 후폭풍을 갈랐음.',
    goodAct:'이 달엔 연락이 와도 다음 날 답하셈. 하루가 이 사주의 전부임.',
    badAct:'이 달엔 폰을 멀리 두셈. 특히 밤엔 답장 대신 메모장에 쓰셈. 그 메모를 사흘 뒤에 읽으면 보내지 않아도 됨.',
    openWord:'연락·정리되는 달', badWord:'후폭풍 달',
    giNote:'그 달 기운이 **약이 되는 '+L.yong.emo+' '+L.yong.ko+'**'+jGwa(L.yong.ko)+' 겹치면 마음이 정리되고, **독이 되는 '+L.yong.giEmo+' '+L.yong.giKo+'**'+jGwa(L.yong.giKo)+' 겹치면 옛 기억이 튀어나와서 연락하게 됨.'
  }));

  blocks.push({
    h:'정리 루틴',
    kicker:'🔥 소각 순서',
    list:[
      '**폰 정리** · 대화방은 지우지 말고 숨기기. 지우면 기억이 더 선명해짐. 이 사주는 지운 것도 기억하기 때문에 지우는 게 손해임.',
      '**물건 정리** · 한 개만 남기셈. 다 버리면 미련이 남고, 다 두면 일상이 됨. 한 개를 정해두면 그게 경계선이 됨.',
      '**말 정리** · 친구에게 같은 얘기를 세 번까지만. 네 번째부터는 회복이 아니라 씹는 거임.',
      '**새 자리** · 이번 달에 한 번은 안 가보던 곳. 이 사주는 환경이 바뀌면 기억 온도가 실제로 내려감.'
    ],
    ps:[
      '이 루틴은 네 사주가 기억을 오래 붙잡는 걸 인정하고 짠 거임. 잊으라는 말은 안 함. **잊으라고 하면 더 붙잡는 게 이 사주임.**',
      '마지막으로 하나만. 걔가 다시 와도 네가 원하는 건 걔가 아니라 그때의 너임. 그건 걔가 줄 수 없음. 이 문장을 소각장 문에 붙여두셈.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchExlove(ctx)},
    sum:'미련은 마음이 아니라 습관임. 후폭풍 달엔 폰을 멀리 두고, 식는 달엔 새 자리로 몸을 옮기셈.',
    lead:['**전애인**, 아직 네 머릿속에서 살아 있음.','걔가 올지, 네가 갈지, 둘 다 아닐지. 지금 판 갈라봄 🔥'],
    blocks:blocks
  };
}
function salsCount(L,key){ return L.sals.filter(function(x){ return x.key===key; }).length; }

/* ==================================================================
   07. 미래 배우자 사육 설명서
   ================================================================== */
function spouseLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='open'){
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어오는 달. 소개 자리가 가장 강함','이어지는 달. 두 번째 만남이 여기서','자연스럽게 가까워지는 달']);
    if(relGoodOf(m)) return pick(i,['잘 붙는 달. 소개 자리가 가장 강함','이어지는 달. 두 번째 만남이 여기서','자연스럽게 가까워지는 달']);
    return pick(i,['조건이 맞는 사람이 소개되는 달','현실적인 자리에서 인연. 직장·모임','집안이나 지인을 통한 소개운']);
  }
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 들어와 마음만 급해지는 달','타이밍이 어긋나는 달. 다음 달로','첫 만남이 어색하게 끝나는 달']);
    if(relBadOf(m)) return pick(i,['마음은 흔들리는데 이어지지 않는 달','타이밍이 어긋나는 달. 다음 달로','첫 만남이 어색하게 끝나는 달']);
    return pick(i,['혼자 있는 게 편한 달. 억지로 나가지 마셈','생각이 길어지는 달. 만나도 판단만','이 달은 정리에 쓰셈']);
  }
  return pick(i,['오래 볼 수 있는 사람을 만나는 달','편안한 사람이 오래 남는 달','선택지가 하나로 좁혀지는 달']);
}
function buildSpouse(ctx){
  var L=lay(ctx), R=L.R, g=L.g, yong=L.yong;
  var br=R.dBranch, sp=SPOUSE[br%12];
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'사람이 옴',hold:'스침',mixed:'오래 감'});
  });
  ms.forEach(function(x,i){ x.line=spouseLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var meetMonths=sum.open;
  var loveG=(ctx.input&&ctx.input.gender==='f')?'관성':'재성';
  var temp=Math.max(30,Math.min(95, 46+g[loveG]*8+g['식상']*4+(R.strength==='강'?6:0)));
  var meetN=2+(g['인성']>=3?1:0)+(g['식상']>=3?1:0);

  var blocks=[];
  blocks.push({
    h:'인연 온도와 만나는 자리',
    kicker:'💍 몽타주 요약',
    quote:'배우자는 이상형 목록에서 오지 않음. **네 자리가 원하는 결**에서 옴.',
    cards:[
      {lb:'인연 온도', v:temp+'점', s:'높을수록 빨리 옴'},
      {lb:'만나는 자리', v:meetN+'곳', s:'네 판 기준'},
      {lb:'상대 기질', v:sp.name, s:'배우자 자리'},
      {lb:'인연 달', v:(meetMonths.slice(0,2).join('·')||'없음'), s:'이 달에 나가셈'},
      {lb:'배우자 자리', v:BR_WORD[br]+' '+BR_EMO[br], s:'같이 사는 자리'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    ps:[
      '배우자는 네 자리 아래 글자가 정함. 그 글자가 어떤 사람을 데려오는지가 이 메뉴의 뼈대임. 너는 **'+BR_WORD[br]+' '+BR_EMO[br]+' 자리**라 '+sp.name+jI(sp.name)+' 붙음. 한마디로 '+(g[loveG]>=3?'네가 사람을 고르는 게 아니라 조건이 맞는 사람이 들어오는 판임.':'네가 편하게 있는 자리에서 자연스럽게 이어지는 판임.'),
      '인연 온도 '+temp+'점은 지금 얼마나 사람이 들어올 수 있는 판이냐임. '+
        (temp>=70?'지금 판이 열려 있음. 문제는 **네가 안 나가는 거임**. 이 사주는 집에 있으면 인연이 문을 두드리는 게 아니라 그냥 지나감.'
        :temp>=50?'중간임. 한 번 나가면 한 명은 만남. 두 번 나가면 두 명 중 하나가 남음.'
        :'지금은 판이 닫힌 쪽임. 억지로 만나면 오래 못 감. 대신 준비하는 동안 네 조건이 정리되면 그때 한 번에 붙음.'),
      '배우자 자리 보기 전에 네 날 글자부터 보면 '+L.ilju+' '+L.iljuEmo+', =='+L.iljuT+'== 쪽임. 결혼에서도 이 결이 그대로 나와서 '+wShort(L)+'. 상대는 이걸 나중에 알게 되는데, 그때 "왜 이제 말해"가 나옴.'
    ]
  });

  blocks.push(signBlock(L,{
    h:'배우자 보기 전 내 여덟 글자',
    kicker:'🧬 배우자궁 보기',
    ps:['배우자 자리는 여덟 글자 중 나 아래 글자임. 그 전에 네 판 전체가 어떤 결인지 먼저 봐야 상대가 왜 그렇게 오는지 이해됨.'],
    tip:'해는 집안 환경, 달은 결혼 생활의 방식, 나는 성격, 시간은 뒷면이며, 아래 숫자는 그 성향이 배우자 자리에서 몇 개로 나오는지 센 값임.'
  }));

  blocks.push({
    h:'배우자 몽타주 · '+sp.name,
    kicker:'🕵️ 이 사람임',
    table:{head:['항목','내용'],
      rows:[
        ['직업', sp.job],
        ['첫인상', sp.first],
        ['만나는 자리', sp.meet],
        ['기본 성질', sp.traits[0]],
        ['두 번째', sp.traits[1]],
        ['세 번째', sp.traits[2]],
        ['돈', sp.money],
        ['집', sp.house],
        ['주말', sp.week],
        ['싸우면', sp.fight]
      ]},
    ps:[
      '이건 네 배우자 자리에서 뽑은 몽타주임. 사람이 정해진 게 아니라 **결이 정해진 거임**. 같은 결 안에서 직업과 얼굴은 달라질 수 있음.',
      '주의할 점도 같이 적었음. '+sp.warn+'. 이 문장이 이 사람의 가장 큰 함정임. 결혼 전에 이게 보이면 그건 경고이고, 결혼 후에 보이면 그건 생활임.'
    ],
    warn:{t:'이 사람한테 네가 지게 되는 것', ps:[
      sp.warn,
      '이 사주는 참는 쪽이 기본값이라, 위 문장이 반복되면 어느 날 조용히 마음이 닫힘. 그때 상대는 이유를 모름.'
    ]}
  });

  blocks.push({
    h:'결혼 후 그림',
    kicker:'🏠 같이 살면',
    list:[
      '**돈** · '+sp.money+'. 네 쪽은 '+(g['재성']>=2?'계산이 빠른 편이라 이 사람과 부딪힐 수 있음. 통장을 나누는 게 답임.':'계산이 느린 편이라 이 사람이 맡는 게 편함. 대신 명세는 매달 보셈.'),
      '**집안일** · 네 사주는 '+(g['관성']>=2?'맡은 걸 끝까지 하는 쪽이라 결국 다 하게 됨. 시작 전에 역할을 말로 정하셈.':'미루는 쪽이라 이 사람이 먼저 치울 가능성이 큼. 그때 고맙다고 말하는 게 유지비임.'),
      '**싸움** · '+sp.fight+'. 그리고 너는 '+(g['식상']>=2?'말로 이기려는 쪽이라 이 조합은 말 싸움이 길어짐. 이기지 말고 멈추는 연습이 필요함.':'말을 아끼는 쪽이라 이 조합은 냉전으로 감. 하루 안에 한 문장은 꺼내셈.'),
      '**아이·가족** · 배우자 자리가 '+BR_WORD[br]+' 자리라 가족 쪽 일이 이 사람한테 많이 몰림. 네가 그걸 당연하게 여기면 이 사람이 조용히 지침.'
    ],
    ps:[
      '결혼 후 그림은 사주보다 습관이 더 크게 작용함. 그래서 여기 적힌 건 예언이 아니라 **미리 정해두면 좋은 순서**임.',
      '그리고 이 사주가 결혼에서 제일 잘하는 건 한 사람을 오래 데우는 거임. 그건 다른 사람이 못 배우는 능력임. 대신 그 온도를 말로 해야 상대가 앎.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 인연 달력',
    kicker:'📅 12개월',
    quote:'인연은 준비된 사람에게 달이 열림. 준비가 없으면 달이 와도 그냥 지나감.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 붙는지 부딪히는지로 사람이 오는 달과 스치는 달을 갈랐음.',
    goodAct:'이 달엔 나가셈. 소개 받고, 모임 가고, 처음 보는 자리에 앉으셈.',
    badAct:'이 달엔 만남을 억지로 만들지 마셈. 스치는 달에 붙잡으면 오래 못 감.',
    openWord:'사람이 움직이는 달', badWord:'스치는 달',
    giNote:'인연 달도 기준은 같음. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 사람이 들어오고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 만나도 마음이 안 열림.'
  }));

  blocks.push({
    h:'한 줄 정리',
    kicker:'🎬 마무리',
    ps:[
      '너는 **'+sp.name+'** 같은 사람과 오래 감. 화려한 사람보다 네 온도를 견디는 사람이 맞음.',
      '그리고 조건 하나만 기억하셈. 이 사람은 '+BR_WORD[br]+' 자리라 '+(br===0||br===11?'말이 통하는 걸 제일 중요하게 봄. 설명이 안 되면 마음이 닫힘.'
        :br===2||br===3||br===4?'다정함과 꾸준함을 봄. 이벤트보다 매일이 중요함.'
        :br===5||br===6?'열정과 솔직함을 봄. 숨기는 걸 제일 싫어함.'
        :br===7||br===8?'정과 챙김을 봄. 밥 챙기고 기억하는 게 사랑임.'
        :'정확함과 의리를 봄. 약속을 지키는 게 애정임.'),
      '결혼은 이 사주한테 판을 바꾸는 일임. 그래서 급하게 하면 안 되고, 늦게 해도 안 됨. 위에 적힌 **인연 달**이 그 속도를 정함.'
    ]
  });

  return {
    hook:{tone:'sky', text:punchSpouse(ctx)},
    sum:'배우자는 이상형이 아니라 네 자리가 데려오는 결임. 인연 달에 나가고, 첫 만남보다 두 번째 만남을 보셈.',
    lead:['**평생 먹여 살릴 인간**의 몽타주 나왔음.','얼굴은 못 맞추지만 결은 맞출 수 있음 💍'],
    blocks:blocks,
    banner:{sub:'배우자 자리에서 나온 사람', big:sp.name}
  };
}
/* ==================================================================
   08. 배터리 1% 방전주의보 (멘탈)
   ================================================================== */
function batLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 들어와 기력이 먼저 꺼지는 달. 일정을 반으로 줄이셈','몸이 먼저 아픈 달. 잠부터 챙기셈. 의지로 안 됨','독이 되는 기운이 겹쳐서 같은 일도 두 배로 피곤한 달']);
    if(relBadOf(m)) return pick(i,['내 자리가 부딪히는 달. 일정을 반으로 줄이셈','아무 일도 안 하는 날을 하나 넣으셈','사람을 줄이면 기력이 돌아오는 달']);
    return pick(i,['기운이 무거운 달. 쉬는 게 일인 달','멍하게 지나가는 달. 큰일은 다음 달로','일정을 비우면 회복되는 달']);
  }
  if(t==='open'){
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어와 기운이 차는 달. 쉬면 진짜 회복됨','잠과 정리가 배터리를 채우는 달','혼자 있는 시간이 약이 되는 달']);
    return pick(i,['기운이 도는 달. 몸을 움직이면 오히려 충전됨','사람을 줄이면 기운이 차는 달','집중이 잘 되는 달. 한 가지에만 쓰셈']);
  }
  return pick(i,['과부하가 걸리기 쉬운 달. 하나는 거절하셈','남의 일이 몰리는 달. 순서를 정하셈','말은 줄이고 할 일만 하셈']);
}
function buildBattery(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct, yong=L.yong;
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'충전',hold:'방전',mixed:'과부하'});
  });
  ms.forEach(function(x,i){ x.line=batLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var lowPct=Math.min(92,Math.max(12, 50 - (R.strength==='약'?18:0) + (g['관성']+g['인성'])*7 - g['식상']*3 + (pct[L.minEl]<=10?12:0)));
  var drainMonths=sum.hold, chargeMonths=sum.open;

  var blocks=[];
  blocks.push({
    h:'지금 배터리',
    kicker:'🔋 잔량',
    quote:'기력은 의지가 아니라 **순서**에서 갈림. 순서가 틀리면 하루 종일 충전해도 1%임.',
    cards:[
      {lb:'배터리', v:lowPct+'%', s:'낮을수록 위험'},
      {lb:'방전 주범', v:(g['관성']>=2?'남의 기준':(g['인성']>=2?'혼자 생각':'사람')), s:'이게 제일 큼'},
      {lb:'회복 약', v:yong.emo+' '+yong.ko, s:'이걸 채우셈'},
      {lb:'위험 달', v:(drainMonths.slice(0,2).join('·')||'없음'), s:'이 달은 쉬셈'},
      {lb:'충전 달', v:(chargeMonths.slice(0,2).join('·')||'없음'), s:'이 달에 회복'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    ps:[
      '잔량은 기운 세기와 성향 개수로 뽑음. 기운이 얇으면 시작 잔량이 적고, 체면·참을성과 생각·멘탈이 세면 쓰는 양이 많음. 그래서 같은 하루를 살아도 이 사주는 두 배로 씀.',
      '너는 **'+lowPct+'%**임. '+
        (lowPct<=35?'지금이 위험 구간임. 이 상태에서 큰일을 벌이면 반드시 중간에 꺼짐. 이 사주는 **꺼질 때까지 안 보이다가 한 번에 꺼지는 쪽**임.'
        :lowPct<=60?'중간임. 하루 잘 보내면 60, 하루 잘못 보내면 20임. 그래서 아침 순서가 전부임.'
        :'괜찮은 편임. 대신 이 사주는 잔량이 많을 때 남의 일까지 떠안아서 스스로 깎음. 그게 제일 흔한 방전임.'),
      '지금 10년 흐름이 **'+L.cur.grp+'** 쪽임. '+
        (L.cur.grp==='관성'?'자리가 기력을 제일 많이 먹는 구간임. 일이 힘든 게 아니라 책임이 힘든 거임.'
        :L.cur.grp==='인성'?'생각이 기력을 먹는 구간임. 안 움직여도 피곤한 이유가 여기 있음.'
        :L.cur.grp==='식상'?'말하고 만드는 데 기력을 씀. 안 쓰면 더 피곤해지는 이상한 구간임.'
        :L.cur.grp==='재성'?'돈 걱정이 기력을 먹음. 숫자를 정리하면 오히려 잔량이 올라감.'
        :'사람이 기력을 먹는 구간임. 좋은 사람은 충전, 나쁜 사람은 방전임. 사람을 고르셈.')
    ]
  });

  blocks.push(signBlock(L,{
    h:'기력 새는 내 여덟 글자',
    kicker:'🧬 멘탈용 판',
    ps:['배터리는 성격이 아니라 판의 구조에서 샘. 어디서 제일 많이 새는지부터 봄.'],
    tip:'해는 어린 시절의 환경, 달은 에너지를 쓰는 방식, 나는 성격, 시간은 뒷면이고, 아래 숫자는 그 성향이 기력을 몇 개나 먹는지 센 값임.'
  }));

  blocks.push({
    h:'방전 순서 · 아침에 이미 정해져 있음',
    kicker:'⚡ 하루 시뮬레이션',
    steps:[
      {when:'아침', t:'남의 메시지부터 보면 끝', d:'눈 뜨자마자 남의 요구를 읽으면 그날 뇌가 남의 리듬으로 맞춰짐. 이 사주는 **하루의 첫 20분**에 그날 잔량이 정해짐. 물 한 잔, 창문, 그리고 내 일 하나가 먼저임.'},
      {when:'오전', t:'제일 무거운 것 하나', d:'오전에 제일 무거운 결정을 하나만 하셈. 이 사주는 오후로 갈수록 판단이 흐려짐. 오후의 결정은 대개 다음 날 취소됨.'},
      {when:'오후', t:'사람이 기력을 먹음', d:'오후엔 '+(g['관성']>=2?'체면 쓰는 자리가 제일 힘듦. 말을 줄이고 자리를 피하셈.':'사람 말에 반응하는 게 제일 힘듦. 이 시간엔 답장을 미루셈.')},
      {when:'저녁', t:'복기 대신 정리', d:'이 사주는 밤에 혼자 복기하면서 기력을 더 씀. 걱정을 정리하는 대신 **내일 할 일 세 개만 적고 덮으셈**. 복기는 회복이 아님.'},
      {when:'주말', t:'아무것도 안 하는 반나절', d:'주말에 반나절은 일정 없이 두셈. 이 사주는 쉬는 걸 죄책감으로 느끼는데, 그 죄책감이 실제로 기력을 더 먹음.'}
    ],
    ps:[
      '이 순서는 네 사주가 제일 쉽게 새는 지점만 모은 거임. 특히 아침과 밤을 잡으면 나머지는 따라옴.',
      '그리고 회복 약은 **'+yong.emo+' '+yong.ko+'**임. '+D.YONG[yong.el]+' 이걸 의지로 하려고 하면 안 되고, 시간표에 넣어야 함.'
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 기력 달력',
    kicker:'📅 12개월',
    quote:'방전 달을 미리 알면 그 달에 큰일을 안 벌임. 그게 반은 회복임.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 약으로 들어오는지 독으로 들어오는지로 충전과 방전을 갈랐음.',
    goodAct:'이 달엔 쉬고 정리하셈. 이 달에 채워두면 다음 달이 가벼움.',
    badAct:'이 달엔 약속을 반으로 줄이셈. 새 프로젝트, 새 사람, 새 자리 전부 다음 달로.',
    openWord:'충전되는 달', badWord:'방전 달',
    giNote:'기력 달력의 기준도 하나임. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 쉬는 만큼 차고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 쉬어도 안 차는 달임.'
  }));

  blocks.push({
    h:'3일 리셋 루틴',
    kicker:'🔌 꺼졌을 때',
    list:[
      '**1일차** · 아무것도 안 함. 진짜로 아무것도. 이 사주는 쉬면서 죄책감을 느끼는데, 그 죄책감을 인정하는 것부터가 회복임.',
      '**2일차** · 몸만 움직임. 30분 걷기. 생각은 안 해도 됨. 이 사주는 머리로 쉬는 걸 못 해서 몸으로 쉬어야 함.',
      '**3일차** · 하나만 정리. 방 하나, 서랍 하나, 통장 하나. 정리하면 잔량이 눈에 보이게 올라감.',
      '**4일차부터** · 원래 하던 걸 절반만. 이 사주는 완전히 멈췄다가 한 번에 복귀하면 다시 꺼짐. 절반으로 들어가셈.'
    ],
    ps:[
      '이 루틴은 방전이 왔을 때 쓰는 거임. 방전 전에 쓰면 더 좋음. 위에 적힌 **위험 달**이 오면 미리 3일을 비워두셈.',
      '마지막으로. 이 사주는 약한 게 아니라 **많이 쓰는 거임**. 그걸 약으로 착각하면 계속 자기를 탓하게 됨. 많이 쓰는 사람은 많이 쉬어야 함.'
    ]
  });

  return {
    hook:{tone:'lime', text:punchBattery(ctx)},
    sum:'기력은 의지가 아니라 순서에서 갈림. 아침 첫 20분을 남에게 안 빼앗기고, 위험 달엔 약속을 반으로 줄이셈.',
    lead:['**배터리 1%**, 지금 그 직전일 수 있음.','내 기력 빨아먹는 주범부터 찾음 🔋'],
    blocks:blocks
  };
}

/* ==================================================================
   09. 합격자 명단에 내 이름 있을까?
   ================================================================== */
function examLine(L,m,i){
  var t=m.tone, yong=L.yong;
  if(t==='open'){
    if(elHit(m,yong.el)!==null) return pick(i,['약이 되는 기운이 들어와 머리가 잘 돌아가는 달. 원서·면접 여기서','집중이 잘 되는 달. 공부량이 그대로 점수가 됨','힘이 실리는 달이라 시험에 유리함']);
    if(relGoodOf(m)) return pick(i,['잘 붙는 달. 자리가 잡히는 기운이라 평가가 좋음','평가가 남는 달. 실력대로 나옴','이어지는 달이라 면접에서 호감을 줌']);
    return pick(i,['자리가 잡히는 달. 원서·면접 여기서','규칙 기운이라 시험에 유리함','평가가 남는 달. 실력대로 나옴']);
  }
  if(t==='hold'){
    if(elHit(m,yong.gi)!==null) return pick(i,['독이 되는 기운이 들어와 아는 걸 틀리는 달. 검토에 시간 배분','말실수 주의. 면접에서 특히','답안 순서를 바꾸지 마셈']);
    if(relBadOf(m)) return pick(i,['내 자리가 부딪히는 달. 큰 시험은 피하셈','컨디션이 먼저 무너지는 달','준비한 게 안 나오는 달']);
    return pick(i,['집중이 안 되는 달. 짧게 여러 번','시험운이 낮은 달. 큰 시험은 다음 달로','컨디션 관리만 해도 성공인 달']);
  }
  return pick(i,['아슬아슬한 달. 한 문제 차이','감으로 푸는 달. 근거를 남기셈','집중이 짧게 끊기는 달. 짧게 여러 번']);
}
function buildExam(ctx){
  var L=lay(ctx), R=L.R, g=L.g, pct=L.pct, yong=L.yong;
  var ms=L.mos.map(function(m,i){
    return mkRow(m,i,{open:[''],hold:[''],mixed:['']},{open:'합격각',hold:'시험운 낮음',mixed:'아슬'});
  });
  ms.forEach(function(x,i){ x.line=examLine(L,L.mos[i],i); });
  dedupeMonths(ms);
  var sum=monthSum(ms);
  var focus=Math.max(25,Math.min(96, 44+g['인성']*8+g['관성']*6+(R.strength==='강'?6:0)-g['식상']*4-(pct[L.minEl]<=10?8:0)));
  var goodMonths=sum.open, badMonths=sum.hold;

  var blocks=[];
  blocks.push({
    h:'지금 합격 온도',
    kicker:'🎯 판정',
    quote:'합격은 재능보다 **순서**임. 아는 걸 그날 꺼내느냐가 전부임.',
    cards:[
      {lb:'집중력', v:focus+'점', s:'높을수록 유리'},
      {lb:'암기 그릇', v:g['인성']+'개', s:'생각·멘탈'},
      {lb:'시험 자리', v:g['관성']+'개', s:'체면·참을성'},
      {lb:'집중 달', v:(goodMonths.slice(0,2).join('·')||'없음'), s:'여기서 밀기'},
      {lb:'조심 달', v:(badMonths.slice(0,2).join('·')||'없음'), s:'큰 시험 피하기'},
      {lb:'지금 10년', v:L.cur.han+' '+L.cur.label, s:L.cur.from+'~'+L.cur.to+'세'}
    ],
    ps:[
      '집중력 점수는 암기 그릇(생각·멘탈)과 시험 자리(체면·참을성)로 뽑았음. 둘 다 세면 오래 앉아 있는 힘이 있고, 말빨·끼가 세면 아는 걸 설명은 잘하는데 답안이 산만해짐.',
      '너는 **'+focus+'점**이고, 암기 그릇 '+g['인성']+'개, 시험 자리 '+g['관성']+'개임. '+
        (focus>=70?'이 사주는 시험에 원래 유리한 판임. 문제는 긴장이 아니라 **방심**임. 아는 문제를 틀리는 게 유일한 변수임.'
        :focus>=50?'중간임. 그래서 공부량보다 순서가 중요함. 약한 과목 하나를 버리고 강한 과목을 확실히 하는 쪽이 점수가 남음.'
        :'지금 판은 시험에 불리한 쪽임. 재능이 없어서가 아니라 앉아 있는 힘이 약해서임. 그래서 30분씩 여러 번이 3시간 한 번보다 훨씬 유리함.'),
      '시험장의 날 글자는 '+L.ilju+' '+L.iljuEmo+', =='+L.iljuT+'== 쪽이라 시험 때도 '+wShort(L)+'. 그래서 **마지막 10분 검토**가 이 사주의 승부처임.'
    ]
  });

  blocks.push(signBlock(L,{
    h:'시험장의 내 여덟 글자',
    kicker:'🧬 시험용 판',
    ps:['시험운은 점괘가 아니라 판의 구조로 봄. 아래 숫자가 어떤 과목에서 이기고 어디서 무너지는지 알려줌.'],
    tip:'해는 배우는 환경, 달은 공부하는 방식, 나는 성격, 시간은 뒷면이며, 아래 숫자는 그 성향이 시험장에서 몇 개로 나오는지 센 값임.'
  }));

  blocks.push({
    h:'어디서 갈리는지',
    kicker:'🔎 승부처',
    table:{head:['보는 자리','내 판','시험에서 이렇게 나옴'],
      rows:[
        ['암기', g['인성']+'개', g['인성']>=2?'외운 게 남는 쪽. 대신 이해 없이 외우면 응용에서 무너짐':'외우는 데 시간이 걸림. 이해부터 하고 외우셈'],
        ['적용', g['식상']+'개', g['식상']>=2?'응용과 설명은 강함. 대신 답안이 산만해짐':'응용이 약함. 기출 유형을 외우는 게 빠름'],
        ['버티기', g['관성']+'개', g['관성']>=2?'오래 앉아 있는 힘이 있음. 대신 번아웃이 옴':'집중 시간이 짧음. 30분 단위로 쪼개셈'],
        ['현실 감각', g['재성']+'개', g['재성']>=2?'시간 배분과 전략이 강함. 시험 운영에서 이김':'시간 관리가 약함. 시계를 눈앞에 두셈'],
        ['제일 빈 기운', EL_KO[L.minEl]+' '+pct[L.minEl]+'%', EL_LACK[String(L.minEl)]+'이 약해서 그 지점에서 흔들림']
      ]},
    ps:[
      '네 판은 암기 '+g['인성']+', 적용 '+g['식상']+', 버티기 '+g['관성']+', 현실 '+g['재성']+'임. 이 네 개 중에 **두 개만 강해도 합격권**임. 다 강한 사람은 거의 없음.',
      '그래서 전략은 하나임. 강한 두 개로 점수를 만들고, 약한 쪽은 버리지 말고 최소한만 하셈. '+
        (g['인성']>=g['식상']?'이 사주는 이해가 강하니 서술형과 심화에서 이김. 대신 객관식 속도가 약해서 시간 훈련이 필요함.':'이 사주는 적용이 강하니 새 문제에서 이김. 대신 기본 암기가 약해서 첫 단원부터 다시 훑어야 함.'),
      '그리고 지금 10년이 **'+L.cur.grp+'** 쪽임. '+
        (L.cur.grp==='관성'?'자리가 걸리는 10년이라 시험 결과가 실제로 자리를 바꿈. 그래서 이 구간의 시험은 인생에서 큰 시험임.'
        :L.cur.grp==='인성'?'배움의 10년이라 공부가 가장 잘 붙는 구간임. 지금 시작한 공부는 오래 남음.'
        :L.cur.grp==='식상'?'표현의 10년이라 면접에서 강함. 대신 필기는 루틴이 필요함.'
        :L.cur.grp==='재성'?'현실의 10년이라 공부보다 돈이 급해 보임. 그래서 시험을 미루게 됨. 미루면 다음 구간에 더 힘들어짐.'
        :'사람의 10년이라 같이 공부하는 사람이 결과를 바꿈. 혼자 하면 흐트러지고, 같이 하면 붙음.')
    ]
  });

  blocks.push(monthBlock(L,ms,{
    h:'앞으로 12개월 시험 달력',
    kicker:'📅 12개월',
    quote:'시험은 준비가 아니라 **날짜**에서 갈림. 같은 실력도 달이 다르면 결과가 다름.',
    intro:'표는 이번 달부터 열두 달임. 그 달 기운이 내 사주에 약으로 들어오는지 독으로 들어오는지로 합격각과 시험운 낮음을 갈랐음.',
    goodAct:'이 달엔 원서 내고, 면접 보고, 시험을 몰아서 치르셈.',
    badAct:'이 달엔 큰 시험을 잡지 마셈. 이미 잡혀 있으면 검토 시간을 두 배로.',
    openWord:'합격각 서는 달', badWord:'시험운 낮은 달',
    giNote:'시험 달력도 똑같이 봄. 그 달 기운이 **약이 되는 '+yong.emo+' '+yong.ko+'**'+jGwa(yong.ko)+' 겹치면 실력대로 나오고, **독이 되는 '+yong.giEmo+' '+yong.giKo+'**'+jGwa(yong.giKo)+' 겹치면 아는 것도 틀리는 달임.'
  }));

  blocks.push({
    h:'시험 전 3주',
    kicker:'📆 이 순서로',
    steps:[
      {when:'3주 전', t:'약한 것 하나만', d:'새 자료는 펴지 마셈. 이 사주는 새 걸 보면 불안해져서 아는 것까지 흔들림. **약한 단원 하나만 세 번 반복**하셈.'},
      {when:'1주 전', t:'시간 맞춰 풀기', d:'실전 시간으로 한 번. 이 사주는 시간 압박에서 판단이 흐려지는 편이라, 몸이 그 시간을 미리 알아야 함.'},
      {when:'3일 전', t:'새벽 금지', d:'이 사주는 벼락치기로 점수를 만드는 판이 아님. **3일 전부터는 잠이 점수임.** 새벽에 외운 건 시험장에서 안 나옴.'},
      {when:'당일', t:'마지막 10분', d:'이 사주는 검토에서 점수가 갈림. 아는 걸 틀리면 그게 유일한 감점임. 마지막 10분은 무조건 검토에 쓰셈.'}
    ],
    ps:[
      '이 순서는 네 사주 약점에 맞춘 거임. '+
        (g['인성']>=2?'생각·멘탈이 세서 자료가 많으면 오히려 흔들림. 자료를 줄이는 게 실력임.':'암기가 약해서 반복이 답임. 세 번 반복이 한 번 완독보다 남음.'),
      '그리고 결과는 발표 달에 나옴. 그때까지 다른 걸 잡고 계셈. 이 사주는 기다리면서 혼자 상상하면 점수보다 감정이 먼저 무너짐.'
    ]
  });

  return {
    hook:{tone:'pink', text:punchExam(ctx)},
    sum:'합격은 실력보다 순서에서 갈림. 합격각 달에 몰아서 치르고, 그 전 3주는 약한 것 하나만 반복하셈.',
    lead:['**합격자 명단**, 네 이름 있을까.','어디서 갈리는지부터 봄 🎯'],
    blocks:blocks
  };
}

/* ------------------------------------------------------------------
   메뉴 정의
   ------------------------------------------------------------------ */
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
  bombLine:bombLine,
  punchLine:punchLine,
  godKo:function(g){ return GOD_LABEL[grp(g)]||''; },
  relKo:function(x){ return relEasy(x); },
  year2027:function(dStem){ return yearMonths({dStem:dStem},2027); },
  deepLayer:function(ctx){ return lay(ctx); }
};
})();
