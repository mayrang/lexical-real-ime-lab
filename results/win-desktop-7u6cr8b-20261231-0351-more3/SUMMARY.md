# more3 장면 열네 개 (Windows): 조합이 끝난 뒤 페이지가 그 줄을 다시 쓴다. main

2026-12-31 03:51 – 05:51 (현지). 장면 14 (ko 14, ja 11, zh 11) × 두 번 × 브라우저 4 = 288칸. 값은 대조 페이지(control)의 것이다. 해석은 하지 않는다. 비교는 Mac이 한다.

- Record 288개 (폴더 네 개에 72개씩). `fatal`, `setupError` 0칸, 다시 돌린 칸 0개, 페이지 오류가 있는 칸 0개.
- 288칸 모두 대조 쪽에 `RD_READY`가 하나, Lexical 쪽에 `RD_NOOP`이 있다. `RD_ERR`과 `RD_SKIP`은 0개다.
- `RD` 항목은 `more3-none` 24칸에서 0개, 나머지 264칸에서 1개다. 그중 첫 `RD`의 `openAtRun`이 `true`인 칸이 24개, `RD_HOLD`가 있는 칸이 16개다.
- 첫 번째와 두 번째의 `control.after.text`가 다른 칸은 0개다 (144쌍).
- 하네스 자체의 판정(pass/fail)은 쓰지 않는다. `report`도 돌리지 않았다.

## 빌드와 환경

- playground: 시작할 때 `harness-build.txt`가 `build-playground-dev`(main 빌드)였다. 그래서 그 폴더를 `playground-main-5657fc6`으로 바꿔 두고 `win21-playground-dev.zip`(sha256 `bae28cda9d547f9cf736096e247dbafbea8f6277efbb668db44c140437262cec` 일치)을 풀어 썼다. 첫 줄:
  `lexical c588f1b54 (main c588f1b54); ?exp=gate,delread,r3,layer,sf,chain,chk,lite,echo turns the 12-22 prototype on, without exp it is main; dev build from Mac 2026-12-28`
- 주소: WINDOWS-LOCAL.md의 `LEXICAL_URL` 그대로 하나 (`exp` 없음). `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`
- 하네스: 로컬 브랜치 `win-more3`, `fe1f76da06f7607374bed7c37d1bff2ad8b7eb8c` (`win-more2` 위에 커밋 두 개). `more3.mjs` sha256 `13504dc3933d160386749706499cd54b53849eb735c1de159b7ab013e9d6cfce`.
- 브라우저: chromium 153.0.8010.12, chrome 159.0.8154.113, msedge 159.0.4402.78, firefox 155.0. 네 가지 모두 지난번(`-20261230-0858-more2`)과 같은 버전이다.
- 입력기: 한국어, 일본어(새 Microsoft IME), 중국어(Microsoft Pinyin). 일본어 예측 입력은 도는 동안 껐다 (`PredictionUseInputHistory`, `PredictionUseSystemDictionary` = 0). Windows 빌드와 IME 버전은 `env.json`에 있다.

## 지난번과 다르게 된 일

- **Playwright 브라우저를 다시 설치했다.** `%LOCALAPPDATA%\ms-playwright`가 없어져서 사용자 허락을 받고 같은 버전(chromium-1243, firefox-1543)을 받았다. 앱 전용 폴더(`...\Packages\Claude_...\LocalCache\Local\ms-playwright`)에 놓여서, `PLAYWRIGHT_BROWSERS_PATH`로 실제 경로를 주고 chromium을 돌렸다. chrome과 msedge는 설치된 것을 그대로 썼다.
- **firefox는 한 번 멈췄다가 처음부터 다시 돌렸다.** 05:08에 시작한 firefox가 그 폴더에서는 첫 페이지를 열지 못하고 멈췄다 (Record 0개). 작업을 멈추고, 내용이 같은 복사본을 임시 폴더에 두고 05:20부터 72칸을 돌렸다. 멈춘 작업에서 나온 Record는 없다.
- 시험 칸(chromium, `more3-swap-sync-sel`, ja): 처음 `more3.mjs`(sha256 `aaaed23e…`)로는 (b)(c)(f)가 아니어서 멈췄고, 고친 파일로 다시 돌려 (a)~(f)가 모두 맞았다. 시험 칸의 Record는 여기 넣지 않았다.
- `handback add`가 `-more3`이 붙은 폴더 이름을 받지 않아서, 지난번처럼 Record 폴더 네 개와 콘솔 로그를 결과 폴더에 그대로 넣었다. `init`과 `finish`는 `--suffix`를 받게 고친 저장소 밖의 사본으로 했다.
- 중국어는 따로 돌려 같은 폴더로 모았고, `planned-more3.json`도 합쳤다 (25 + 11 = 36, 두 번씩).

## 288칸

`final.html`은 `control.extra.final.html`이다. `<`로 시작하지 않는 값은 따옴표로 감쌌다.

| 브라우저 | 장면 | 언어 | 몇 번째 | final.html | control.after.text | RD | RD_HOLD | RD_ERR | 첫 RD의 openAtRun | fatal/setupError |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | more3-none | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-none | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-none | ja | 1 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-none | ja | 2 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-swap-sync-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-task-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-task-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-task-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-task-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-t20-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-t20-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | ko | 1 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | ko | 2 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | ja | 1 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | ja | 2 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel | ko | 1 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-beforeinput-sel | ko | 2 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chromium | more3-swap-beforeinput-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | ko | 1 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | ko | 2 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | ja | 1 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | ja | 2 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | ko | 1 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | ko | 2 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | ja | 1 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | ja | 2 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-none | zh | 1 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-none | zh | 2 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| chromium | more3-swap-sync-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-micro-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-task-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-task-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-t20-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-hold100-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | zh | 1 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-sync-nosel | zh | 2 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-swap-beforeinput-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | zh | 1 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-shrink1-sync-sel | zh | 2 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | zh | 1 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| chromium | more3-tail-sync-sel | zh | 2 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-none | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-none | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-none | ja | 1 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-none | ja | 2 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-swap-sync-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-task-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-task-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-task-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-task-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-t20-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-t20-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | ko | 1 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | ko | 2 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | ja | 1 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | ja | 2 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel | ko | 1 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-beforeinput-sel | ko | 2 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| chrome | more3-swap-beforeinput-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | ko | 1 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | ko | 2 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | ja | 1 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | ja | 2 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | ko | 1 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | ko | 2 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | ja | 1 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | ja | 2 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-none | zh | 1 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-none | zh | 2 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| chrome | more3-swap-sync-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-micro-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-task-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-task-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-t20-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-hold100-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | zh | 1 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-sync-nosel | zh | 2 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-swap-beforeinput-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | zh | 1 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-shrink1-sync-sel | zh | 2 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | zh | 1 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| chrome | more3-tail-sync-sel | zh | 2 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-none | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-none | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-none | ja | 1 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-none | ja | 2 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-swap-sync-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-task-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-task-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-task-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-task-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-t20-sel | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | `"milk한ㄱ글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-t20-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | ko | 1 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | ko | 2 | `<p>글 나라 milk한</p>` | `"글 나라 milk한"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | ja | 1 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | ja | 2 | `<p>かmilkにほｎ</p>` | `"かmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel | ko | 1 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-beforeinput-sel | ko | 2 | `<p>milk한그글 나라&nbsp;</p>` | `"milk한그글 나라 "` | 1 | 0 | 0 | true | 없음 |
| msedge | more3-swap-beforeinput-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | ko | 1 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | ko | 2 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | ja | 1 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | ja | 2 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | ko | 1 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | ko | 2 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | ja | 1 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | ja | 2 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-none | zh | 1 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-none | zh | 2 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| msedge | more3-swap-sync-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-micro-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-task-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-task-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-t20-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-hold100-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | zh | 1 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-sync-nosel | zh | 2 | `<p>吗milk你好</p>` | `"吗milk你好"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-swap-beforeinput-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | zh | 1 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-shrink1-sync-sel | zh | 2 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | zh | 1 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| msedge | more3-tail-sync-sel | zh | 2 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-none | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-none | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | `"ab한글 나라 "` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-none | ja | 1 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-none | ja | 2 | `<p>abにほｎか</p>` | `"abにほｎか"` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-swap-sync-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-task-sel | ko | 1 | `<p>milk한ㄱ 나라&nbsp;</p>` | `"milk한ㄱ 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-task-sel | ko | 2 | `<p>milk한ㄱ 나라&nbsp;</p>` | `"milk한ㄱ 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-task-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-task-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel | ko | 1 | `<p>milk한ㄱ 나라&nbsp;</p>` | `"milk한ㄱ 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-t20-sel | ko | 2 | `<p>milk한ㄱ 나라&nbsp;</p>` | `"milk한ㄱ 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-t20-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 1 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | ko | 1 | `"글 나라&nbsp;<p>milk한</p>"` | `"글 나라 \nmilk한"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | ko | 2 | `"글 나라&nbsp;<p>milk한</p>"` | `"글 나라 \nmilk한"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | ja | 1 | `"か<p>milkにほｎ</p>"` | `"か\nmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | ja | 2 | `"か<p>milkにほｎ</p>"` | `"か\nmilkにほｎ"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel | ko | 1 | `<p>milk한그 나라&nbsp;</p>` | `"milk한그 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-beforeinput-sel | ko | 2 | `<p>milk한그 나라&nbsp;</p>` | `"milk한그 나라 "` | 1 | 0 | 0 | true | 없음 |
| firefox | more3-swap-beforeinput-sel | ja | 1 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel | ja | 2 | `<p>milkにほｎか</p>` | `"milkにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | ko | 1 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | ko | 2 | `<p>b한글 나라&nbsp;</p>` | `"b한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | ja | 1 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | ja | 2 | `<p>bにほｎか</p>` | `"bにほｎか"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | ko | 1 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | ko | 2 | `<p>ab한글 나라 zz</p>` | `"ab한글 나라 zz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | ja | 1 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | ja | 2 | `<p>abにほｎかzz</p>` | `"abにほｎかzz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel-n2 | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel-n2 | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | `"milk한글 나라 "` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-none | zh | 1 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-none | zh | 2 | `<p>ab你好吗</p>` | `"ab你好吗"` | 0 | 0 | 0 | - | 없음 |
| firefox | more3-swap-sync-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-micro-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-task-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-task-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-t20-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-hold100-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | zh | 1 | `"吗<p>milk你好</p>"` | `"吗\nmilk你好"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-sync-nosel | zh | 2 | `"吗<p>milk你好</p>"` | `"吗\nmilk你好"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel | zh | 1 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-swap-beforeinput-sel | zh | 2 | `<p>milk你好吗</p>` | `"milk你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | zh | 1 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-shrink1-sync-sel | zh | 2 | `<p>b你好吗</p>` | `"b你好吗"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | zh | 1 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |
| firefox | more3-tail-sync-sel | zh | 2 | `<p>ab你好吗zz</p>` | `"ab你好吗zz"` | 1 | 0 | 0 | false | 없음 |

## 이 일로 바꾼 것

- `playground`: 바꿔 두었던 main 빌드(`playground-main-5657fc6`)로 되돌렸다.
- 일본어 예측 입력 값 두 개: 끝난 뒤 지웠다 (시작 전에도 없었다).
- 언어 목록: `ja`가 빠져 있어서 허락을 받고 더했다. 그대로 두었다.
- Playwright 브라우저(chromium-1243, firefox-1543, ffmpeg-1011, winldd-1007): 다시 설치했고 그대로 두었다.
- 로컬 브랜치 `win-more3`: 새로 만들었고 푸시하지 않았다. `win-zh-m6`, `win-more`, `win-more2`는 그대로다.
- 작업 브랜치: 시작할 때의 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full` (`7c816b3`)로 되돌린다.
