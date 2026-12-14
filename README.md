# 🦁 사주동물원 (sajuzoo)

생년월일만 넣으면 사육사가 개체를 분류해주는 병맛 사주 웹앱. 무료 본캐(`free`)는 로그인 없이 바로,
유료 9종은 🥕 당근을 사서 연다.

- 라이브: https://with-hj.github.io/sajuzoo/
- 만세력·원국 계산: 사주봄(`with-hj/sajubom`)의 `engine.js` 계산부를 그대로 발췌 (`engine.js`)
- 콘텐츠: `content.js` (동물 10종 정의 + 무료 관찰 일지 + 유료 메뉴 9종 빌더)
- 화면: `index.html` · `style.css` · `app.js`
- 계정·지갑: `config.js`(키 설정) · `account.js`(4종 로그인·당근·발도장·포트원)
- 백엔드: `supabase/schema.sql` · `supabase/functions/verify-payment` · `supabase/functions/naver-auth`

## v2 (MZ 리뉴얼)

- **색**: 배경 순백(`#FFFFFF`) + 글씨 블랙(`#111111`), 포인트는 핫핑크 `#FF2E93` / 형광초록 `#B8FF2E`·`#22E55D` / 코랄블루 `#2E7BFF` + 연핑크·연하늘.
- **첫 화면**: `?` 원형 히어로 → 테마 10개 그리드(FREE 1 + 유료 9, 배우자 설명서 500원) → 입력창. 테마를 누르면 선택 표시 후 입력창으로 스크롤·포커스되고, 결과가 나오면 그 테마의 유료 시트가 바로 열린다.
- **결과**: 사주 4주는 오행별 컬러 칩, 오행 비율은 컬러 원형 + 막대로 표시. 섹션 헤더는 `✨ 본캐 바이브` / `🔥 갓생력` / `💣 킹받는 포인트` / `💞 찰떡 vs 상극`.
- **톤**: 무료·유료 문장 전부 MZ 반말 구어체(`~함 / ~임 / ~셈 / ㅋㅋ`). 제작자/내부 설명 문구는 쓰지 않는다.
- **유지**: 킹콩 mp4 자동재생, 결과 카드 저장/공유, 유료 5종(잠금 + `?preview=1` 전체 공개), `범인: 너` 배너, 스앤빅 사업자 정보, 사주봄 배너.

## 구조

| 파일 | 역할 |
|---|---|
| `engine.js` | 년주(입춘)·월주(절기)·일주·시주(오자둔), 음력 변환, 오행/십성 계산 |
| `deep.js` | 사주봄 v9의 정밀 해석(60일주·12계절·일간심층·일지속마음·신강약·용신·십성심층)을 사주동물원 톤으로 번안한 데이터 |
| `content.js` | 일간 10천간 → 동물 10종, 문장 데이터, 유료 메뉴 데이터(`MENUS`)와 빌더 |
| `app.js` | 입력 폼, 테마 그리드 연결, 결과 렌더, 유료 메뉴 시트, 합사 테스트, 결과 카드 저장/공유 |
| `assets/` | 실사 밈 이미지(동물 10종 + 테마 티켓) + 테마별 짧은 루프 영상 |

## 유료 메뉴 추가/수정

`content.js`의 `window.SZOO.MENUS` 배열에 항목을 추가하고, `build(ctx, partner)` 함수가
`{ lead:[...], blocks:[{h, ps:[...]}], banner? }`를 반환하면 화면·잠금·미리보기가 자동으로 붙는다.
테마 그리드에 노출하려면 `index.html`의 `.theme` 버튼에 `data-menu="{id}"`를 같은 id로 달면 된다.

## 🥕 당근 경제 (v67)

당근 1개 = **600원**. 유료 9종 합계 **당근 24개(14,400원어치)**, 동물원 대주주 패키지 1개면 전체 올클리어.

| 메뉴 | id | 당근 | 정가 상당 |
|---|---|---|---|
| 2027년 어떻게 버팀? | `newyear` | 4 | 2,400원 |
| 발정기 주의보 | `love` | 2 | 1,200원 |
| 동물원 합사 테스트 | `habsa` | 3 | 1,800원 |
| 야생 방생 타이밍 | `escape` | 3 | 1,800원 |
| 사료값 털이범 추적 | `money` | 4 | 2,400원 |
| 전애인 소각장 | `exlove` | 2 | 1,200원 |
| 미래 배우자 사육 설명서 | `spouse` | 1 | 600원 |
| 배터리 1% 방전주의보 | `battery` | 2 | 1,200원 |
| 합격자 명단에 내 이름 있을까? | `exam` | 3 | 1,800원 |

충전 패키지 4종(`config.js` 의 `PACKAGES`)

| 이름 | 당근 | 금액 | 개당 |
|---|---|---|---|
| 맛보기 | 2 | 1,200원 | 600원 |
| 찍먹 | 5+1 = 6 | 3,000원 | 500원 |
| 단골 사육사 (BEST) | 10+3 = 13 | 6,000원 | 462원 |
| 동물원 대주주 | 16+8 = 24 | 9,600원 | 400원 (유료 9종 전체 올클리어 · 14,400원어치) |

> `v69`: 충전소 아래 따로 있던 `유료 메뉴 9종 = 총 당근 24개(14,400원어치)` 문단은 지우고, 대주주 카드 안 뱃지(`pkg-tag`, `config.js`의 `packages[3].tag`)로 합쳤다. 서브텍스트는 `16+8 덤 · 개당 400원`, 뱃지는 카드 폭 가득한 라임 바 한 줄(`white-space:nowrap`, 320px까지 한 줄 확인).

🐾 **발도장 추천제도** — 내 초대 링크(`?ref=내코드`)로 친구가 가입하면 발도장 +1(한도 없음),
3개 모으면 🥕 당근 1개로 교환, 초대한 친구가 **처음 충전**하면 🥕 1당근 보너스.

## 상단 재화 칩 · 우측 사이드 메뉴 (v68)

- **헤더**: 왼쪽 `🦁 사주동물원`(누르면 홈) / 오른쪽 `🥕 0 │ 🐾 0` 칩(`#szWalletChip`) + `☰` 버튼(`#szMenuBtn`).
  - 비로그인도 `0`으로 표시하고, 칩을 누르면 로그인 모달(로그인 상태면 지갑)이 열린다. 잔액이 바뀌면 `account.js`의 `renderHeader()`가 숫자만 갱신.
  - 디자인은 `style.css` 맨 아래 `v68` 블록: 1.5px 다크 테두리 + 하드 섀도(네오팝). 사주아이식 연회색 알약과 구분하려고 테두리·그림자를 넣었다.
- **아이콘**: 당근·발도장은 이모지 대신 젤리 렌더 `assets/icon-carrot.png` · `assets/icon-paw.png`(128×128 투명 PNG)를 `<img class="sz-ico">`로 인라인. 여백 크롭·배경 제거는 `work/sz_icons.py`(테두리에서 BFS로 흰 배경·그림자 제거 → 프리멀티플라이 리사이즈)로 다시 만들 수 있다.
- **드로어**: `index.html`의 `#szDrawer`(오른쪽에서 슬라이드). 메뉴는 `[data-dr]` 값으로 분기하는 `app.js`의 `drGo()`.
  - `wallet` 지갑·충전소 / `paw` 지갑 열고 발도장 카드로 스크롤 / `themes` 테마 그리드 / `form` 입소 신청서 / `talk` 문의 토스트 / `login`·`logout` 프로필 영역.
  - 메뉴를 추가하려면 `#szDrawer` 안에 `<button class="dr-i" data-dr="새값">`을 넣고 `drGo()`에 분기를 추가한다.
  - 닫기는 배경 탭·`✕`·ESC. 아이폰 인앱 브라우저에서 `✕`가 가리지 않게 패널 `padding-top`에 `env(safe-area-inset-top)`을 준다.

## 동작 모드 (키 연결 전/후)

| 모드 | 조건 | 동작 |
|---|---|---|
| **데모** (지금) | `config.js` 의 `SUPABASE_URL` 이 빈 문자열 | localStorage(`sz.db.v66`)에만 저장. 4종 로그인·충전·발도장 교환·해금 전부 클릭으로 시연 가능. 충전은 "모의 적립" 토스트만 뜨고 실제 결제창 없음. 지갑 하단 🧪 데모 박스로 친구 가입(+1🐾)·첫 충전(+1🥕)을 흉내 낼 수 있음 |
| **운영** | `SUPABASE_URL`·`SUPABASE_ANON_KEY` 입력 | Supabase Auth(카카오·구글 OAuth, 이메일 비번, 네이버 = `naver-auth` 함수) 로그인, `profiles`/`carrot_transactions`/`referrals`/`unlocked_menus` + RLS, 해금·교환은 RPC만 |
| **결제** | `PORTONE_STORE_ID`·`PORTONE_CHANNEL_KEY` 입력 | PortOne v2 `requestPayment` → `verify-payment` Edge Function이 결제 조회→금액 대조→당근 지급(중복 방지) |

### 운영 전환 순서

1. Supabase 프로젝트 생성 → `supabase/schema.sql` 실행(트리거·RPC·RLS 포함)
2. Auth > Providers 에서 Kakao / Google 사용 설정(리다이렉트: `https://with-hj.github.io/sajuzoo/`)
3. `supabase functions deploy verify-payment naver-auth --no-verify-jwt` 후
   `supabase secrets set PORTONE_API_SECRET=...`
4. 네이버 개발자센터 앱 등록(Callback URL = 사이트 URL) → `NAVER_CLIENT_ID` 입력
5. `config.js` 의 `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `PORTONE_STORE_ID`, `PORTONE_CHANNEL_KEY` 채우기
   → 새로고침하면 자동으로 운영 모드(코드 수정 불필요)

## 검수용 미리보기

`?preview=1` — 로그인·당근 없이 모든 유료 메뉴가 전체 공개된다. (톤 검수용)
정적 자산은 `index.html`에서 `?v=` 쿼리로 캐시를 무효화한다. 배포 후 화면이 안 바뀌면 이 번호를 올린다.

`?ref=CODE` — 친구 초대 링크. 코드는 localStorage에 기억됐다가 가입 시 추천인에게 발도장 +1.

## 🛠 관리자 모드 · 회원 DB (v70)

- **진입**: 푸터 맨 아래 아주 작은 `관리자` 링크 → 비밀번호 `0000`.
  주소로 바로 들어올 땐 `?admin=0000` 또는 `?preview=1`.
- **켜지면**: 상단 지갑 칩에 `ADMIN` 뱃지, 당근 999개, 유료 9종 전체 무료 해금(결제·로그인 없이 열람).
  `localStorage`(`sz.admin.v70`, `sz.adminpass.v70`)에 저장돼 새로고침해도 유지된다.
- **관리자 패널**(관리자 ON 상태에서 푸터 `관리자`를 다시 누르면 열림):
  - `유료 9종 전체 무료 해금` 토글 ON/OFF (무료 패스만 끄고 잠금 화면을 테스트할 수 있음)
  - `Supabase DB 열기 ↗` → `supabase.com/dashboard/project/llmheszmnqzvyteufafy/editor`
  - 브라우저 데모 DB 회원 요약 / 운영 모드에선 `admin-users` Edge Function 호출 슬롯(미배포면 안내)
  - 회원 DB(`profiles` 테이블) 준비 상태 점검 + `schema.sql` 실행 안내
- **Supabase**: `config.js`의 `SUPABASE_URL`·`SUPABASE_ANON_KEY`가 채워져 운영 모드로 동작한다.
  카카오·구글 OAuth는 `auth/v1/settings`로 provider 활성 여부를 먼저 확인해, 미연동이면 에러 페이지 대신
  이메일 가입으로 안내한다. 네이버는 `NAVER_CLIENT_ID`가 비어 있으면 같은 방식으로 안내.
