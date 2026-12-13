# 🦁 사주동물원 (sajuzoo)

생년월일만 넣으면 사육사가 개체를 분류해주는 병맛 사주 웹앱. 로그인 없음, 무료.

- 라이브: https://with-hj.github.io/sajuzoo/
- 만세력·원국 계산: 사주봄(`with-hj/sajubom`)의 `engine.js` 계산부를 그대로 발췌 (`engine.js`)
- 콘텐츠: `content.js` (동물 10종 정의 + 무료 관찰 일지 + 유료 메뉴 5종 빌더)
- 화면: `index.html` · `style.css` · `app.js`

## 구조

| 파일 | 역할 |
|---|---|
| `engine.js` | 년주(입춘)·월주(절기)·일주·시주(오자둔), 음력 변환, 오행/십성 계산 |
| `content.js` | 일간 10천간 → 동물 10종, 문장 데이터, 유료 메뉴 데이터(`MENUS`)와 빌더 |
| `app.js` | 입력 폼, 결과 렌더, 유료 메뉴 시트, 합사 테스트, 결과 카드 저장/공유 |
| `assets/` | 실사 밈 이미지 10장 + 무토(戊) 킹콩 영상 |

## 유료 메뉴 추가/수정

`content.js`의 `window.SZOO.MENUS` 배열에 항목을 추가하고, `build(ctx, partner)` 함수가
`{ lead:[...], blocks:[{h, ps:[...]}], banner? }`를 반환하면 화면·잠금·미리보기가 자동으로 붙는다.

## 검수용 미리보기

`?preview=1` — 모든 유료 메뉴가 잠금 없이 전체 공개된다. (톤 검수용, PG 연동 전)
