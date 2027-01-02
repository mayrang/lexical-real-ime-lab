# p7 장면 서른두 개 (Windows): 조합이 끝난 뒤 페이지가 그 줄을 다시 쓴다. main

## 확인 두 칸의 키 사이 간격 (chromium, `p7-swap-sync-fast`, 대조 페이지)

`control.extra.events`에서 `t`가 `keydown`, `RD_CE`, `RD`인 항목을 기록된 차례대로 적었다. `ts`는 소수 첫째 자리로 반올림했다. 이 `keydown` 항목들의 `key`는 `Process`(조합 중)이거나 빈칸 키(`" "`)다. 두 칸 모두 (a)~(g) 일곱 가지가 맞았다.

### ja

| t | ts (ms) | 앞 줄과의 차이 (ms) | key | data |
| --- | --- | --- | --- | --- |
| keydown | 7348.7 | - | Process | - |
| keydown | 7565.7 | 217.0 | Process | - |
| keydown | 7791.5 | 225.8 | Process | - |
| keydown | 8017.3 | 225.8 | Process | - |
| keydown | 8242.3 | 225.0 | Process | - |
| keydown | 8467.2 | 224.9 | Process | - |
| RD_CE | 8469.9 | 2.7 | - | "にほｎ" |
| RD | 8470.7 | 0.8 | - | - |
| keydown | 8544.9 | 74.2 | Process | - |
| keydown | 8767.6 | 222.7 | Process | - |
| keydown | 8993.2 | 225.6 | Process | - |
| RD_CE | 8995.3 | 2.1 | - | "か" |

### ko

| t | ts (ms) | 앞 줄과의 차이 (ms) | key | data |
| --- | --- | --- | --- | --- |
| keydown | 7625.7 | - | Process | - |
| keydown | 7844.3 | 218.6 | Process | - |
| keydown | 8070.1 | 225.8 | Process | - |
| keydown | 8296.0 | 225.9 | Process | - |
| RD_CE | 8296.8 | 0.8 | - | "한" |
| keydown | 8521.1 | 224.3 | Process | - |
| keydown | 8745.7 | 224.6 | Process | - |
| keydown | 8973.2 | 227.5 | Process | - |
| RD_CE | 8973.9 | 0.7 | - | "글" |
| RD | 8974.6 | 0.7 | - | - |
| keydown | 8973.6 | -1.0 | `" "` | - |
| keydown | 9048.2 | 74.6 | Process | - |
| keydown | 9273.5 | 225.3 | Process | - |
| keydown | 9498.4 | 224.9 | Process | - |
| keydown | 9724.8 | 226.4 | Process | - |
| RD_CE | 9725.8 | 1.0 | - | "나" |
| keydown | 9950.9 | 225.1 | Process | - |
| RD_CE | 9951.5 | 0.6 | - | "라" |
| keydown | 9951.3 | -0.2 | `" "` | - |

## 결과 요약

2027-01-02 07:24 – 11:21 (현지). 장면 32 (ko 32, ja 24, zh 24) × 두 번 × 브라우저 4 = 640칸. 값은 대조 페이지(control)의 것이다. 해석은 하지 않는다. 비교는 Mac이 한다.

- Record 640개 (폴더 네 개에 160개씩). `fatal`, `setupError` 0칸, 다시 돌린 칸 0개, 페이지 오류가 있는 칸 0개.
- 640칸 모두 대조 쪽에 `RD_READY`가 하나, Lexical 쪽에 `RD_NOOP`이 있다. `RD_ERR`과 `RD_SKIP`은 0개다.
- `RD` 항목은 `p7-none-*` 64칸에서 0개, 나머지 576칸에서 1개다. 그중 첫 `RD`의 `openAtRun`이 `true`인 칸이 42개, `RD_HOLD`가 있는 칸이 54개다 (1개 24칸, 2개 14칸, 3개 2칸, 4개 14칸).
- 첫 번째와 두 번째의 `control.after.text`가 다른 것은 320쌍 중 3쌍이고, 모두 `p7-swap-beforeinput-fast` ja다:
  - chromium: `milkにほｎかか` / `milkにほｎｋか`
  - chrome: `milkにほｎかか` / `milkにほｎｋか`
  - firefox: `milkにほｎか` / `milkにほｎｋ`
- 하네스 자체의 판정(pass/fail)은 쓰지 않는다. `report`도 돌리지 않았다.

| 폴더 | 시간 | Records |
| --- | --- | --- |
| records-windows-chromium-p7 | 07:24:07–08:20:11 | 160 |
| records-windows-chrome-p7 | 08:20:11–09:16:10 | 160 |
| records-windows-msedge-p7 | 09:16:11–10:12:57 | 160 |
| records-windows-firefox-p7 | 10:12:57–11:21:05 | 160 |

## 빌드와 환경

- playground: 시작할 때 `harness-build.txt`가 `build-playground-dev`(main 빌드)여서 **바꿨다**. 그 폴더를 `playground-main-5657fc6`으로 바꿔 두고 `win21-playground-dev.zip`(sha256 `bae28cda9d547f9cf736096e247dbafbea8f6277efbb668db44c140437262cec` 일치)을 풀어 썼다. 첫 줄:
  `lexical c588f1b54 (main c588f1b54); ?exp=gate,delread,r3,layer,sf,chain,chk,lite,echo turns the 12-22 prototype on, without exp it is main; dev build from Mac 2026-12-28`
- 주소: WINDOWS-LOCAL.md의 `LEXICAL_URL` 그대로 하나 (`exp` 없음). `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`
- 하네스: `win-more2` (`310af42`)에서 만든 로컬 브랜치 `win-p7`, `362f4990d992be69ea94502b260bea5cc75d5608`. 더한 것은 `p7.mjs`(sha256 `2882f46748af02709ede3eaa273bc07dcf5e7ce562b5927e9ca0f034ab66ed3b` 일치)와 `scenarios/index.mjs` 두 곳뿐이다.
- 시작 전 클론: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음.
- 브라우저: chromium 153.0.8010.12, chrome 159.0.8154.113, msedge 159.0.4402.78, firefox 155.0. 네 가지 모두 지난번(`-20261230-0858-more2`)과 같은 버전이고, 도는 동안 바뀌지 않았다.
- 입력기: 한국어, 일본어(새 Microsoft IME), 중국어(Microsoft Pinyin). 일본어 예측 입력은 도는 동안 껐다 (`PredictionUseInputHistory`, `PredictionUseSystemDictionary` = 0). Windows 빌드와 IME 버전은 `env.json`에 있다.

## 지난번과 다르게 된 일

- 요청에 없던 확인을 세 칸 더 했다: 본 실행 직전에 chrome, msedge, firefox로 `p7-swap-sync-fast` ko를 한 번씩 돌렸다 (셋 다 오류 없음). 그 Record는 여기 넣지 않았다.
- 결과 폴더 이름: `handback add`는 브라우저 이름 뒤에 `-p7`이 붙은 이름을 받지 않는다. 그래서 Record 폴더 네 개, `check-p7`, 콘솔 로그를 그대로 넣었다 (`records/` 하위 폴더가 없다). `init`과 `finish`는 `--suffix`를 받게 고친 저장소 밖의 사본으로 했다. `env.json`의 `browsers`는 Record의 값으로 채웠고, `finishedAt`은 정리를 마친 시각이다.
- 중국어는 따로 돌려 같은 폴더로 모았고, `planned-p7.json`은 두 계획을 합쳤다 (56 + 24 = 80, 두 번씩). `check-p7/planned-p7.json`은 나중에 돌린 ko의 것이다.
- firefox는 임시 폴더에 둔 같은 버전(firefox-1543)의 복사본으로 돌렸다. 앱 전용 폴더에서는 첫 페이지를 열지 못하기 때문이다 (12-31에 확인).

## 640칸

`final.html`은 `control.extra.final.html`이다.

| 브라우저 | 장면 | 언어 | 몇 번째 | final.html | RD | RD_HOLD | RD_ERR | 첫 RD의 openAtRun | rdn | fatal/setupError |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | p7-keep-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-keep-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-keep-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-keep-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-keep-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-none-fast | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chromium | p7-none-fast | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chromium | p7-none-fast | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-fast | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-long | ko | 1 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-long | ko | 2 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chromium | p7-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chromium | p7-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-same-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-same-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-same-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-same-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-same-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-hold-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-shrink1-hold-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-shrink1-hold-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-hold-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-sync-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-shrink1-sync-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-shrink1-sync-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-sync-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-beforeinput-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-beforeinput-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-beforeinput-fast | ja | 1 | `<p>milkにほｎかか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-beforeinput-fast | ja | 2 | `<p>milkにほｎｋか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-beforeinput-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-beforeinput-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-beforeinput-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-beforeinput-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold100-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chromium | p7-swap-hold100-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-nocaret | ko | 1 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-nocaret | ko | 2 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-nocaret | ja | 1 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-nocaret | ja | 2 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-sync-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-fast | ko | 1 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chromium | p7-swap-t20-fast | ko | 2 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chromium | p7-swap-t20-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-t20-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-t20-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-t20-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-t20-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-fast | ko | 1 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chromium | p7-swap-t5-fast | ko | 2 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chromium | p7-swap-t5-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-t5-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-t5-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-task-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-task-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-task-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-task-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-task-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-swap-task-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-hold-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-tail-hold-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-tail-hold-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-hold-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-sync-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-tail-sync-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chromium | p7-tail-sync-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-sync-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-keep-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-none-fast | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-fast | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chromium | p7-same-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-same-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-hold-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-hold-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-sync-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-shrink1-sync-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-beforeinput-fast | zh | 1 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-beforeinput-fast | zh | 2 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chromium | p7-swap-beforeinput-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-beforeinput-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-hold100-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-nocaret | zh | 1 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-nocaret | zh | 2 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-sync-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t20-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-t5-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-swap-task-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-hold-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-hold-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-sync-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chromium | p7-tail-sync-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-keep-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-keep-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-keep-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-keep-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-none-fast | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chrome | p7-none-fast | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chrome | p7-none-fast | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-fast | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-long | ko | 1 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-long | ko | 2 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chrome | p7-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| chrome | p7-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-same-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-same-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-same-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-same-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-same-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-hold-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-shrink1-hold-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-shrink1-hold-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-hold-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-sync-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-shrink1-sync-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-shrink1-sync-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-sync-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-beforeinput-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-beforeinput-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-beforeinput-fast | ja | 1 | `<p>milkにほｎかか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-beforeinput-fast | ja | 2 | `<p>milkにほｎｋか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-beforeinput-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-beforeinput-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-beforeinput-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-beforeinput-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold100-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| chrome | p7-swap-hold100-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-nocaret | ko | 1 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-nocaret | ko | 2 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-nocaret | ja | 1 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-nocaret | ja | 2 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-sync-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-fast | ko | 1 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chrome | p7-swap-t20-fast | ko | 2 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chrome | p7-swap-t20-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-t20-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-t20-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-t20-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-t20-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-fast | ko | 1 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chrome | p7-swap-t5-fast | ko | 2 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| chrome | p7-swap-t5-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-t5-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-t5-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-task-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-task-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-task-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-task-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-task-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-swap-task-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-hold-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-tail-hold-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-tail-hold-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-hold-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-sync-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-tail-sync-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| chrome | p7-tail-sync-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-sync-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-keep-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-none-fast | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-fast | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| chrome | p7-same-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-same-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-hold-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-hold-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-sync-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-shrink1-sync-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-beforeinput-fast | zh | 1 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-beforeinput-fast | zh | 2 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| chrome | p7-swap-beforeinput-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-beforeinput-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-hold100-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-nocaret | zh | 1 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-nocaret | zh | 2 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-sync-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t20-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-t5-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-swap-task-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-hold-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-hold-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-sync-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| chrome | p7-tail-sync-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-keep-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-keep-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-keep-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-keep-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-none-fast | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| msedge | p7-none-fast | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| msedge | p7-none-fast | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-fast | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-long | ko | 1 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-long | ko | 2 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| msedge | p7-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| msedge | p7-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-same-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-same-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-same-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-same-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-same-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-hold-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-shrink1-hold-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-shrink1-hold-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-hold-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-sync-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-shrink1-sync-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-shrink1-sync-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-sync-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-beforeinput-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-beforeinput-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-beforeinput-fast | ja | 1 | `<p>milkにほｎかか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-beforeinput-fast | ja | 2 | `<p>milkにほｎかか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-beforeinput-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-beforeinput-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-beforeinput-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-beforeinput-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold100-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| msedge | p7-swap-hold100-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-nocaret | ko | 1 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-nocaret | ko | 2 | `<p>&nbsp;나라 milk한글</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-nocaret | ja | 1 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-nocaret | ja | 2 | `<p>かmilkにほｎ</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-sync-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-fast | ko | 1 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| msedge | p7-swap-t20-fast | ko | 2 | `<p>milk한글 ㄴ나라&nbsp;</p>` | 1 | 0 | 0 | true | 2 | 없음 |
| msedge | p7-swap-t20-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-t20-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-t20-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t20-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t20-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t5-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t5-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t5-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-t5-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-task-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-task-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-mid | ko | 1 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-task-mid | ko | 2 | `<p>milk한ㄱ글 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-task-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-task-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-swap-task-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-hold-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-tail-hold-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-tail-hold-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-hold-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-sync-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-tail-sync-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| msedge | p7-tail-sync-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-sync-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-keep-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-none-fast | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-fast | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| msedge | p7-same-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-same-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-hold-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-hold-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-sync-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-shrink1-sync-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-beforeinput-fast | zh | 1 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-beforeinput-fast | zh | 2 | `<p>milk你好ma吗</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| msedge | p7-swap-beforeinput-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-beforeinput-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-hold100-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-nocaret | zh | 1 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-nocaret | zh | 2 | `<p>吗milk你好</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-sync-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t20-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-t5-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-swap-task-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-hold-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-hold-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-sync-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| msedge | p7-tail-sync-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-keep-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-keep-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-keep-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-keep-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-none-fast | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| firefox | p7-none-fast | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| firefox | p7-none-fast | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-fast | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-long | ko | 1 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-long | ko | 2 | `<p>ab한글나라 안&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-mid | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-mid | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| firefox | p7-none-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 0 | 0 | 0 | - | 2 | 없음 |
| firefox | p7-none-slow | ja | 1 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-slow | ja | 2 | `<p>abにほｎか</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-same-hold-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-same-hold-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-same-hold-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-hold-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-sync-slow | ko | 1 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-same-sync-slow | ko | 2 | `<p>ab한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-same-sync-slow | ja | 1 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-sync-slow | ja | 2 | `<p>abにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-hold-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-shrink1-hold-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-shrink1-hold-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-hold-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-sync-slow | ko | 1 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-shrink1-sync-slow | ko | 2 | `<p>b한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-shrink1-sync-slow | ja | 1 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-sync-slow | ja | 2 | `<p>bにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-beforeinput-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-beforeinput-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-beforeinput-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-beforeinput-fast | ja | 2 | `<p>milkにほｎｋ</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-beforeinput-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-beforeinput-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-beforeinput-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-beforeinput-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 3 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 3 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold100-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 2 | 0 | false | 2 | 없음 |
| firefox | p7-swap-hold100-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-long | ko | 1 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-long | ko | 2 | `<p>milk한글나라 안&nbsp;</p>` | 1 | 4 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-mid | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-mid | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-nocaret | ko | 1 | `"&nbsp;나라&nbsp;<p>milk한글</p>"` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-nocaret | ko | 2 | `"&nbsp;나라&nbsp;<p>milk한글</p>"` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-nocaret | ja | 1 | `"か<p>milkにほｎ</p>"` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-nocaret | ja | 2 | `"か<p>milkにほｎ</p>"` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-sync-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t20-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t20-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-mid | ko | 1 | `<p>milk한ㄱ 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-t20-mid | ko | 2 | `<p>milk한ㄱ 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-t20-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t20-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t20-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t5-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t5-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t5-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-t5-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-fast | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-task-fast | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-task-fast | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-fast | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-mid | ko | 1 | `<p>milk한ㄱ 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-task-mid | ko | 2 | `<p>milk한ㄱ 나라&nbsp;</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-task-slow | ko | 1 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-task-slow | ko | 2 | `<p>milk한글 나라&nbsp;</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-swap-task-slow | ja | 1 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-slow | ja | 2 | `<p>milkにほｎか</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-hold-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-tail-hold-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-tail-hold-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-hold-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-sync-slow | ko | 1 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-tail-sync-slow | ko | 2 | `<p>ab한글 나라 zz</p>` | 1 | 0 | 0 | false | 2 | 없음 |
| firefox | p7-tail-sync-slow | ja | 1 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-sync-slow | ja | 2 | `<p>abにほｎかzz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-keep-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-none-fast | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-fast | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-slow | zh | 1 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-none-slow | zh | 2 | `<p>ab你好吗</p>` | 0 | 0 | 0 | - | 1 | 없음 |
| firefox | p7-same-hold-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-hold-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-sync-slow | zh | 1 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-same-sync-slow | zh | 2 | `<p>ab你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-hold-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-hold-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-sync-slow | zh | 1 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-shrink1-sync-slow | zh | 2 | `<p>b你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-beforeinput-fast | zh | 1 | `<p>milk你好ma</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-beforeinput-fast | zh | 2 | `<p>milk你好ma</p>` | 1 | 0 | 0 | true | 1 | 없음 |
| firefox | p7-swap-beforeinput-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-beforeinput-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-hold100-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 1 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-nocaret | zh | 1 | `"吗<p>milk你好</p>"` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-nocaret | zh | 2 | `"吗<p>milk你好</p>"` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-sync-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t20-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-t5-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-fast | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-fast | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-slow | zh | 1 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-swap-task-slow | zh | 2 | `<p>milk你好吗</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-hold-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-hold-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-sync-slow | zh | 1 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |
| firefox | p7-tail-sync-slow | zh | 2 | `<p>ab你好吗zz</p>` | 1 | 0 | 0 | false | 1 | 없음 |

## 이 일로 바꾼 것

- `playground`: 받은 빌드를 지우고, 바꿔 두었던 main 빌드(`playground-main-5657fc6`)로 되돌렸다.
- 일본어 예측 입력 값 두 개: 끝난 뒤 지웠다 (시작 전에도 없었다).
- 언어 목록: `ja`가 빠져 있어서 허락을 받고 더했다. 그대로 두었다.
- 3013 포트 서버: 내가 띄운 것을 껐다.
- 로컬 브랜치 `win-p7`: 새로 만들었고 푸시하지 않았다. `win-zh-m6`, `win-more`, `win-more2`, `win-more3`은 그대로다.
- `out/p7/`, `out/check-p7/`: 이번 실행의 원본 폴더. 남겨 두었다 (추적 안 됨).
- 작업 브랜치: 푸시 뒤 시작할 때의 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full` (`7c816b3`)로 되돌린다.
