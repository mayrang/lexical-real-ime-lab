# p8 장면 다섯 개 (Windows): 조합이 끝나고 100 ms 뒤에 페이지가 그 줄을 다시 쓴다. main

## 확인 세 칸 (chromium, `check-p8`)

| 칸 | (a) | (b) | (c) | (d) | (e) | (f) | (g) | (h) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `p8-swap-hold100-slow` ja | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 (`ko: false, rdn: 1`) | - |
| `p8-swap-hold100-slow` ko | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 (`ko: true, rdn: 2`) | - |
| `p8-swap-hold100-mid` ko | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 | 맞음 (`ko: true, rdn: 1`) | `RD_HOLD` 1개 |

**(h)**: 지시문은 "하나 넘게"다. 실제로는 정확히 1개다. 실행 전에 사용자에게 물어 "1개 이상이면 통과"로 정했다. (지난번 `p7-swap-hold-mid` ko도 chromium, chrome, msedge에서 1개였다.)

## 결과 요약

2027-01-03 00:01 – 00:34 (현지). 장면 5 (ko 5, ja 3, zh 3) × 두 번 × 브라우저 4 = 88칸. 값은 대조 페이지(control)의 것이다. 해석은 하지 않는다. 비교는 Mac이 한다.

- Record 88개 (폴더 네 개에 22개씩). `fatal`, `setupError` 0칸, 다시 돌린 칸 0개, 페이지 오류가 있는 칸 0개.
- 88칸 모두 대조 쪽에 `RD_READY`가 하나, Lexical 쪽에 `RD_NOOP`이 있다. `RD_ERR`과 `RD_SKIP`은 0개다.
- `RD` 항목은 `p8-none-*` 32칸에서 0개, 나머지 56칸에서 1개이고 `openAtRun`은 모두 `false`다. `RD_HOLD`는 `p8-swap-hold100-mid` 8칸에서 1개씩, 나머지에서 0개다.
- 첫 번째와 두 번째의 `control.after.text`는 44쌍 모두 같다.
- 마지막 데이터 있는 `RD_CE`에서 `RD`까지: 56칸에서 100.0–316.0 ms. 가장 긴 것은 firefox `p8-swap-hold100-slow` ko 첫 번째(316.0)이고, 그 칸을 빼면 가장 긴 것이 185.7이다. 그 칸은 다시 돌리지 않았다. `RD`는 다음 낱말의 첫 keydown보다 214 ms 앞이다.
- 하네스 자체의 판정(pass/fail)은 쓰지 않는다. `report`도 돌리지 않았다.

| 폴더 | 시간 | Records |
| --- | --- | --- |
| records-windows-chromium-p8 | 00:01:20–00:09:15 | 22 |
| records-windows-chrome-p8 | 00:09:15–00:17:10 | 22 |
| records-windows-msedge-p8 | 00:17:10–00:25:11 | 22 |
| records-windows-firefox-p8 | 00:25:11–00:34:51 | 22 |

## 빌드와 환경

- playground: 시작할 때 `harness-build.txt`가 `build-playground-dev`(main 빌드)여서 **바꿨다**. 그 폴더를 `playground-main-5657fc6`으로 바꿔 두고 `win21-playground-dev.zip`(sha256 `bae28cda9d547f9cf736096e247dbafbea8f6277efbb668db44c140437262cec` 일치)을 풀어 썼다. 첫 줄:
  `lexical c588f1b54 (main c588f1b54); ?exp=gate,delread,r3,layer,sf,chain,chk,lite,echo turns the 12-22 prototype on, without exp it is main; dev build from Mac 2026-12-28`
- 주소: WINDOWS-LOCAL.md의 `LEXICAL_URL` 그대로 하나 (`exp` 없음). `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`
- 하네스: `win-p7` (`362f499`)에서 만든 로컬 브랜치 `win-p8`, `d066982e1f732e877b19e833d987c0f96af604e8`. 더한 것은 `p8.mjs`(sha256 `0ca86a19efb6d932233577f8fb8ce613a5c7ad51cbe8c3153fd8afa8cd4b3fdb` 일치)와 `scenarios/index.mjs` 두 곳뿐이다. `p8.mjs`의 `installRd`는 `p7.mjs`의 것과 같다 (diff로 확인).
- 시작 전 클론: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음.
- 브라우저: chromium 153.0.8010.12, chrome 159.0.8154.113, msedge 159.0.4402.78, firefox 155.0. 네 가지 모두 지난번(`-20270102-0724-p7`)과 같은 버전이다.
- 입력기: 한국어, 일본어(새 Microsoft IME), 중국어(Microsoft Pinyin). 일본어 예측 입력은 도는 동안 껐다 (`PredictionUseInputHistory`, `PredictionUseSystemDictionary` = 0). Windows 빌드와 한국어, 일본어 IME 버전은 `env.json`에 있다.

## 알아 둘 일

- `p8.mjs`는 처음 몇 번 연결 시간 초과가 난 뒤 받아졌다 (Mac 쪽 응답이 늦었다). 해시는 일치한다.
- 결과 폴더 이름: 지난번처럼 `handback add`를 쓰지 않고 Record 폴더 네 개, `check-p8`, 콘솔 로그를 그대로 넣었다 (`records/` 하위 폴더가 없다). `init`과 `finish`는 `--suffix`를 받게 고친 저장소 밖의 사본으로 했다. `env.json`의 `browsers`는 Record의 값으로 채웠다.
- 중국어는 따로 돌려 같은 폴더로 모았고, `planned-p8.json`은 두 계획을 합쳤다 (8 + 3 = 11, 두 번씩). `check-p8/planned-p8.json`은 마지막에 돌린 mid ko의 것이다.
- 본 실행 직전에 firefox가 뜨는지만 창 없이 한 번 확인했다 (키 입력 없음, Record 없음).
- firefox는 임시 폴더에 둔 같은 버전(firefox-1543)의 복사본으로 돌렸다. 지난번과 같다.

## 88칸

`final.html`은 `control.extra.final.html`이다. `CE→RD`는 `RD` 앞의 마지막 데이터 있는 `RD_CE`에서 `RD`까지의 ms다 (`RD`가 없으면 `-`).

| 브라우저 | 장면 | 언어 | 몇 번째 | final.html | RD | RD_HOLD | RD_ERR | 첫 RD의 openAtRun | rdn | CE→RD (ms) | fatal/setupError |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | p8-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| chromium | p8-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| chromium | p8-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-shrink1-hold100-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 178.9 | 없음 |
| chromium | p8-shrink1-hold100-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 170.8 | 없음 |
| chromium | p8-shrink1-hold100-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 102.6 | 없음 |
| chromium | p8-shrink1-hold100-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 102.9 | 없음 |
| chromium | p8-swap-hold100-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 173.8 | 없음 |
| chromium | p8-swap-hold100-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 174.1 | 없음 |
| chromium | p8-swap-hold100-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 175.3 | 없음 |
| chromium | p8-swap-hold100-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 173.4 | 없음 |
| chromium | p8-swap-hold100-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 103.7 | 없음 |
| chromium | p8-swap-hold100-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.0 | 없음 |
| chromium | p8-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chromium | p8-shrink1-hold100-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.4 | 없음 |
| chromium | p8-shrink1-hold100-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 103.0 | 없음 |
| chromium | p8-swap-hold100-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.8 | 없음 |
| chromium | p8-swap-hold100-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 103.6 | 없음 |
| chrome | p8-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| chrome | p8-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| chrome | p8-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-shrink1-hold100-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 174.6 | 없음 |
| chrome | p8-shrink1-hold100-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 177.6 | 없음 |
| chrome | p8-shrink1-hold100-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.4 | 없음 |
| chrome | p8-shrink1-hold100-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 103.6 | 없음 |
| chrome | p8-swap-hold100-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 178.8 | 없음 |
| chrome | p8-swap-hold100-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 185.7 | 없음 |
| chrome | p8-swap-hold100-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 180.5 | 없음 |
| chrome | p8-swap-hold100-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 185.1 | 없음 |
| chrome | p8-swap-hold100-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.2 | 없음 |
| chrome | p8-swap-hold100-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.5 | 없음 |
| chrome | p8-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| chrome | p8-shrink1-hold100-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.7 | 없음 |
| chrome | p8-shrink1-hold100-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.8 | 없음 |
| chrome | p8-swap-hold100-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.7 | 없음 |
| chrome | p8-swap-hold100-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.8 | 없음 |
| msedge | p8-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| msedge | p8-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| msedge | p8-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-shrink1-hold100-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 178.4 | 없음 |
| msedge | p8-shrink1-hold100-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 183.5 | 없음 |
| msedge | p8-shrink1-hold100-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 103.5 | 없음 |
| msedge | p8-shrink1-hold100-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 103.1 | 없음 |
| msedge | p8-swap-hold100-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 178.1 | 없음 |
| msedge | p8-swap-hold100-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 180.1 | 없음 |
| msedge | p8-swap-hold100-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 181.1 | 없음 |
| msedge | p8-swap-hold100-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 181.9 | 없음 |
| msedge | p8-swap-hold100-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.7 | 없음 |
| msedge | p8-swap-hold100-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 104.0 | 없음 |
| msedge | p8-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| msedge | p8-shrink1-hold100-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.5 | 없음 |
| msedge | p8-shrink1-hold100-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 104.1 | 없음 |
| msedge | p8-swap-hold100-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.6 | 없음 |
| msedge | p8-swap-hold100-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 103.5 | 없음 |
| firefox | p8-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| firefox | p8-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | - | 없음 |
| firefox | p8-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-shrink1-hold100-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 101.0 | 없음 |
| firefox | p8-shrink1-hold100-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 101.0 | 없음 |
| firefox | p8-shrink1-hold100-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 101.0 | 없음 |
| firefox | p8-shrink1-hold100-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 102.0 | 없음 |
| firefox | p8-swap-hold100-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 102.0 | 없음 |
| firefox | p8-swap-hold100-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 101.0 | 없음 |
| firefox | p8-swap-hold100-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 316.0 | 없음 |
| firefox | p8-swap-hold100-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 101.0 | 없음 |
| firefox | p8-swap-hold100-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 100.0 | 없음 |
| firefox | p8-swap-hold100-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 100.0 | 없음 |
| firefox | p8-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | - | 없음 |
| firefox | p8-shrink1-hold100-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.0 | 없음 |
| firefox | p8-shrink1-hold100-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.0 | 없음 |
| firefox | p8-swap-hold100-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 101.0 | 없음 |
| firefox | p8-swap-hold100-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 102.0 | 없음 |

## 이 일로 바꾼 것

- `playground`: 받은 빌드를 지우고, 바꿔 두었던 main 빌드(`playground-main-5657fc6`)로 되돌렸다.
- 일본어 예측 입력 값 두 개: 끝난 뒤 지웠다 (시작 전에도 없었다).
- 언어 목록: `ja`가 빠져 있어서 허락을 받고 더했다. 그대로 두었다.
- 3013 포트 서버: 이번에 띄운 것을 껐다.
- 로컬 브랜치 `win-p8`: 새로 만들었고 푸시하지 않았다. `win-p7`을 포함한 다른 로컬 브랜치는 그대로다.
- `out/p8/`, `out/check-p8/`: 이번 실행의 원본 폴더. 남겨 두었다 (추적 안 됨).
- 작업 브랜치: 푸시 뒤 시작할 때의 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full` (`7c816b3`)로 되돌린다.
