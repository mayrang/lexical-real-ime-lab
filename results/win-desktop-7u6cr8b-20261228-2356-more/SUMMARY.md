# more 장면 열 개 (Windows): main과 12-22 시제품

2026-12-28 23:56 – 12-29 00:27 (현지). 장면 10 (장면마다 언어 하나) × main/now × 브라우저 4 = 80칸, REPS=1. 칸마다 한 번만 돌렸다. 해석은 하지 않는다. 비교는 Mac이 한다.

- Record 80개 (폴더 여덟 개에 10개씩: ko 8, ja 1, zh 1). `fatal`, `setupError` 0칸, 다시 돌린 칸 0개. `lexical.errors`가 있는 칸 0개. 80칸 모두 `lexical.extra.events`에 `t`가 `lx`인 항목이 있다.
- 하네스 자체의 판정(pass/fail)은 쓰지 않는다. `report`도 돌리지 않았다.

## 빌드와 환경

- playground: `http://192.168.219.109:8766/win21-playground-dev.zip`, sha256 `bae28cda9d547f9cf736096e247dbafbea8f6277efbb668db44c140437262cec` 일치. `window.__EXP=q.get` = 1. `harness-build.txt`는 바꾸지 않았다:
  `lexical c588f1b54 (main c588f1b54); ?exp=gate,delread,r3,layer,sf,chain,chk,lite,echo turns the 12-22 prototype on, without exp it is main; dev build from Mac 2026-12-28`
- 주소: main = WINDOWS-LOCAL.md의 `LEXICAL_URL` 그대로. now = 그 뒤에 `&exp=gate,delread,r3,layer,sf,chain,chk,lite,echo`. `env.lexicalBuild`는 둘이 같으므로 폴더 이름(`-main` / `-now`)으로 구분한다.
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`.
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난 실행들이 5657fc6으로 적은 폴더). `playground-main-5657fc6`이 없어서 그 이름으로 바꿔 두었다.
- 하네스: `win-zh-m6` (`9e43063`)에서 만든 로컬 브랜치 `win-more` (`708bec2`). 더한 것은 `harness/scenarios/more.mjs` (sha256 `c70049bc43aa1ce36225a945b36d338e1132adbc5d9f9d57c474128ff0f363c0` 일치)와 `scenarios/index.mjs`의 두 곳뿐이다. `env.harnessCommit`은 `708bec2`이다. 이 결과 브랜치는 `win-more`에서 만들었으므로 그 커밋이 이력에 들어 있다. `fsm.test.mjs`, `collect.test.mjs` 통과.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.113 (둘 다 12-23 `r3m-click`과 같음), **Edge 159.0.4402.78 (12-23은 159.0.4402.72)**, Firefox 155.0 (12-23에는 돌리지 않았고 12-22 `s1-full`과 같음). 브라우저마다 20칸 모두 버전이 같다.
- Node v24.21.0. Windows 10.0.19045.6466, 화면 배율 100%.
- 입력기: ko, zh-Hans-CN, ja. 새 Microsoft IME, 일본어 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). 12-23과 같다.

## 사전 확인 (chromium, `more-edge-ko`, ko)

| 주소 | fatal / setupError | `lexical.after.text` | `lx` 항목 |
| --- | --- | --- | --- |
| main | 없음 | `"abcd한글 ef"` | 11 |
| now | 없음 | `"abcd한글 ef"` | 13 |

## 돌린 방법

- 브라우저마다 main, now 순서로, 각각 `--langs ko,ja` 다음에 `--langs zh`를 다른 폴더에 돌렸다. zh Record를 같은 폴더로 모으고 `planned-more.json`은 두 계획을 합쳤다 (폴더마다 10칸).
- `handback add`는 `windows-<브라우저>-<main|now>` 이름을 받지 않는다. 그래서 Record 폴더 여덟 개와 콘솔 로그를 **그대로** 넣었다: Record는 `records-windows-<브라우저>-<main|now>/*.json`에 바로 있다 (평소의 `records/` 하위 폴더가 없다). `env.json`의 `browsers`는 Record의 값으로 채웠다.
- `handback`에는 `--suffix`가 없어서, 클론 밖의 사본에 넣어 `init`, `finish`, `push`에 썼다.

| 폴더 | 시간 | Records |
| --- | --- | --- |
| records-windows-chromium-main | 23:56:35–00:00:18 | 10 |
| records-windows-chromium-now | 00:00:18–00:04:02 | 10 |
| records-windows-chrome-main | 00:04:02–00:07:45 | 10 |
| records-windows-chrome-now | 00:07:45–00:11:28 | 10 |
| records-windows-msedge-main | 00:11:28–00:15:14 | 10 |
| records-windows-msedge-now | 00:15:14–00:19:00 | 10 |
| records-windows-firefox-main | 00:19:00–00:23:27 | 10 |
| records-windows-firefox-now | 00:23:27–00:27:54 | 10 |

## 80칸

| 브라우저 | main/now | 장면 | 언어 | `lexical.after.text` | `control.after.text` | fatal/setupError | `lexical.errors` 첫 줄 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | main | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| chromium | main | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| chromium | main | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| chromium | main | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| chromium | main | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| chromium | main | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| chromium | main | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| chromium | main | more-undo-space-after | ko | `""` | `""` | 없음 | - |
| chromium | main | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| chromium | main | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| chromium | now | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| chromium | now | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| chromium | now | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| chromium | now | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| chromium | now | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| chromium | now | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| chromium | now | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| chromium | now | more-undo-space-after | ko | `"ab"` | `""` | 없음 | - |
| chromium | now | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| chromium | now | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| chrome | main | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| chrome | main | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| chrome | main | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| chrome | main | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| chrome | main | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| chrome | main | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| chrome | main | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| chrome | main | more-undo-space-after | ko | `""` | `""` | 없음 | - |
| chrome | main | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| chrome | main | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| chrome | now | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| chrome | now | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| chrome | now | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| chrome | now | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| chrome | now | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| chrome | now | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| chrome | now | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| chrome | now | more-undo-space-after | ko | `"ab"` | `""` | 없음 | - |
| chrome | now | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| chrome | now | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| msedge | main | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| msedge | main | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| msedge | main | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| msedge | main | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| msedge | main | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| msedge | main | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| msedge | main | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| msedge | main | more-undo-space-after | ko | `""` | `""` | 없음 | - |
| msedge | main | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| msedge | main | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| msedge | now | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| msedge | now | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| msedge | now | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| msedge | now | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| msedge | now | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| msedge | now | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| msedge | now | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| msedge | now | more-undo-space-after | ko | `"ab"` | `""` | 없음 | - |
| msedge | now | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| msedge | now | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| firefox | main | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| firefox | main | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| firefox | main | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| firefox | main | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| firefox | main | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| firefox | main | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| firefox | main | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| firefox | main | more-undo-space-after | ko | `""` | `"ab"` | 없음 | - |
| firefox | main | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| firefox | main | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |
| firefox | now | more-edge-en | ko | `"abcdxy ef"` | `"abcdxy ef"` | 없음 | - |
| firefox | now | more-edge-ko | ko | `"abcd한글 ef"` | `"abcd한글 ef"` | 없음 | - |
| firefox | now | more-edge-ja | ja | `"abcdにほｎef"` | `"abcdにほｎef"` | 없음 | - |
| firefox | now | more-undo-open-empty | ko | `""` | `""` | 없음 | - |
| firefox | now | more-undo-space-empty | ko | `""` | `""` | 없음 | - |
| firefox | now | more-undo-on-empty | ko | `"한글 "` | `"한글 "` | 없음 | - |
| firefox | now | more-undo-open-after | ko | `""` | `""` | 없음 | - |
| firefox | now | more-undo-space-after | ko | `"ab"` | `"ab"` | 없음 | - |
| firefox | now | more-undo-on-after | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - |
| firefox | now | more-edge-zh | zh | `"abcd你好ef"` | `"abcd你好ef"` | 없음 | - |

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 받은 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 돌렸다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 지웠다 (시작 전에는 값이 없었다). |
| 로컬 브랜치 `win-more` | 새로 만들었다. 남겨 둔다. 브랜치 자체는 푸시하지 않는다. |
| `win-zh-m6` | 바꾸지 않았다. 지우지 않는다. |
| `out/more/` | 이번 실행의 원본 폴더. 남겨 둔다 (추적 안 됨). |
| 체크아웃된 브랜치 | 푸시 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
