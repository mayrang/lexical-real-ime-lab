# more2 장면 여덟 개 (Windows): 조합이 열려 있는 동안 페이지가 문서를 바꾼다. main과 12-22 시제품

2026-12-30 08:58 – 10:11 (현지). 장면 8 × 언어 3 (ko, ja, zh) × main/now × 브라우저 4 = 192칸, REPS=1. 칸마다 한 번만 돌렸다. 해석은 하지 않는다. 비교는 Mac이 한다.

- Record 192개 (폴더 여덟 개에 24개씩: ko 8, ja 8, zh 8). `fatal`, `setupError` 0칸, 다시 돌린 칸 0개. `lexical.errors`가 있는 칸 0개.
- 192칸 모두 `lexical.extra.inject.composing`이 `true`이고, `lexical.extra.events`에 그 장면의 `act` 항목(`chg-<종류>`)이 있다.
- `lexical.extra.inject.ran`은 `more2-none` 24칸에서 `false`, 나머지 168칸에서 `true`다. `none`은 아무것도 하지 않는 장면이라 `more2.mjs`가 `noop: true`, `ran: false`로 적는다.
- 하네스 자체의 판정(pass/fail)은 쓰지 않는다. `report`도 돌리지 않았다.

## 빌드와 환경

- playground: `http://192.168.219.102:8766/win21-playground-dev.zip`, sha256 `bae28cda9d547f9cf736096e247dbafbea8f6277efbb668db44c140437262cec` 일치. `window.__EXP=q.get` = 1. `harness-build.txt`는 바꾸지 않았다:
  `lexical c588f1b54 (main c588f1b54); ?exp=gate,delread,r3,layer,sf,chain,chk,lite,echo turns the 12-22 prototype on, without exp it is main; dev build from Mac 2026-12-28`
- 주소: main = WINDOWS-LOCAL.md의 `LEXICAL_URL` 그대로. now = 그 뒤에 `&exp=gate,delread,r3,layer,sf,chain,chk,lite,echo`. `env.lexicalBuild`는 둘이 같으므로 폴더 이름(`-main` / `-now`)으로 구분한다.
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`.
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난 실행들이 5657fc6으로 적은 폴더). `playground-main-5657fc6`이 없어서 그 이름으로 바꿔 두었다.
- 하네스: `win-more` (`708bec2`)에서 만든 로컬 브랜치 `win-more2` (`310af42`). 더한 것은 `harness/scenarios/more2.mjs` (sha256 `7030eb422185386622ebe3ddb21a08c3c7f258f76eb433e28fb0d6329815e5ab` 일치)와 `scenarios/index.mjs`의 두 곳뿐이다. `env.harnessCommit`은 `310af42`다. 이 결과 브랜치는 `win-more2`에서 만들었으므로 그 커밋이 이력에 들어 있다.
- 단위 테스트: `fsm`, `collect`, `windows` 통과. `scenarios.test.mjs`는 11개, `cells.test.mjs`는 1개 실패. 그중 새 것은 `more2-*: 형식` 8개다: `vocab.mjs`의 `isToken`이 `ACT:[a-z]+`만 받아서 하이픈이 든 `ACT:chg-…`를 모르는 토큰으로 본다. 실행기(`desktop.mjs`)는 `ACT:(.+)`를 받으므로 실행에는 영향이 없고, 고치지 않았다. 나머지 4개는 `win-more`를 꺼낸 사본에서도 실패한다.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.113, Edge 159.0.4402.78, Firefox 155.0. 넷 다 지난번(12-28 `more`)과 같다. 브라우저마다 48칸 모두 버전이 같다.
- Node v24.21.0. Windows 10.0.19045.6466, 화면 배율 100%.
- 입력기: ko, zh-Hans-CN, ja. 새 Microsoft IME, 일본어 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). 지난번과 같다. 시작할 때 언어 목록에 일본어가 없어서 `ja-JP`를 다시 넣었다.

## 사전 확인 (chromium, `more2-rep-milkfocus`, ko)

| 주소 | fatal / setupError | `lexical.after.text` | `control.after.text` | `ran` | `composing` | `act` `chg-rep-milkfocus` |
| --- | --- | --- | --- | --- | --- | --- |
| main | 없음 | `"milk한글 "` | `"ab한글 "` | true | true | 1 |
| now | 없음 | `"milk한글 "` | `"ab한글 "` | true | true | 1 |

## 돌린 방법

- 브라우저마다 main, now 순서로, 각각 `--langs ko,ja` 다음에 `--langs zh`를 다른 폴더에 돌렸다. zh Record를 같은 폴더로 모으고 `planned-more2.json`은 두 계획을 합쳤다 (폴더마다 24칸).
- `handback add`는 `windows-<브라우저>-<main|now>` 이름을 받지 않는다. 그래서 Record 폴더 여덟 개와 콘솔 로그를 **그대로** 넣었다: Record는 `records-windows-<브라우저>-<main|now>/*.json`에 바로 있다 (평소의 `records/` 하위 폴더가 없다). `env.json`의 `browsers`는 Record의 값으로 채웠다.
- `handback`에는 `--suffix`가 없어서, 지난번에 쓴 클론 밖의 사본으로 `init`, `finish`, `push`를 했다.

| 폴더 | 시간 | Records |
| --- | --- | --- |
| records-windows-chromium-main | 08:58:36–09:07:16 | 24 |
| records-windows-chromium-now | 09:07:16–09:15:57 | 24 |
| records-windows-chrome-main | 09:15:57–09:24:38 | 24 |
| records-windows-chrome-now | 09:24:38–09:33:19 | 24 |
| records-windows-msedge-main | 09:33:19–09:42:07 | 24 |
| records-windows-msedge-now | 09:42:07–09:50:54 | 24 |
| records-windows-firefox-main | 09:50:54–10:01:20 | 24 |
| records-windows-firefox-now | 10:01:21–10:11:44 | 24 |

## 192칸

| 브라우저 | main/now | 장면 | 언어 | `lexical.after.text` | `control.after.text` | `inject.ran` | `inject.composing` | fatal/setupError | `lexical.errors` 첫 줄 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | main | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| chromium | main | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| chromium | main | more2-rep-keep | ko | `"ab한"` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-rep-clear | ko | `""` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-peer-remove | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | main | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | main | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| chromium | main | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | main | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| chromium | now | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| chromium | now | more2-rep-keep | ko | `"글 ab한"` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-rep-clear | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-peer-remove | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chromium | now | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chromium | now | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| chromium | now | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| chromium | now | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| chrome | main | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| chrome | main | more2-rep-keep | ko | `"ab한"` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-rep-clear | ko | `""` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-peer-remove | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | main | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | main | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| chrome | main | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | main | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| chrome | now | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| chrome | now | more2-rep-keep | ko | `"글 ab한"` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-rep-clear | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-peer-remove | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| chrome | now | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| chrome | now | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| chrome | now | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| chrome | now | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| msedge | main | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| msedge | main | more2-rep-keep | ko | `"ab한"` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-rep-clear | ko | `""` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-peer-remove | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | main | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | main | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| msedge | main | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | main | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| msedge | now | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| msedge | now | more2-rep-keep | ko | `"글 ab한"` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-rep-clear | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-peer-remove | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| msedge | now | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| msedge | now | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| msedge | now | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| msedge | now | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| firefox | main | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| firefox | main | more2-rep-keep | ko | `"ab한"` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-rep-keepfocus | ko | `"ab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-rep-keepfocus | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-rep-clear | ko | `""` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-rep-milkfocus | ko | `"milk글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-rep-milkfocus | ja | `"milk"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-peer-remove | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | main | more2-peer-remove | ja | `"にほ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | main | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| firefox | main | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-rep-keepfocus | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-rep-milkfocus | zh | `"milk"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | main | more2-peer-remove | zh | `"ni'h"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-none | ko | `"ab한글 "` | `"ab한글 "` | false | true | 없음 | - |
| firefox | now | more2-none | ja | `"abにほｎ"` | `"abにほｎ"` | false | true | 없음 | - |
| firefox | now | more2-rep-keep | ko | `"글 ab한"` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-rep-keep | ja | `"abにｈ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-rep-keepfocus | ko | `"ab한한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-rep-keepfocus | ja | `"abにｈにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-rep-clear | ko | `"글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-rep-clear | ja | `""` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-rep-clearfocus | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-rep-clearfocus | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-rep-milkfocus | ko | `"milk한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-rep-milkfocus | ja | `"milkにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-peer-before | ko | `"Xab한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-peer-before | ja | `"Xabにほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-peer-remove | ko | `"한글 "` | `"ab한글 "` | true | true | 없음 | - |
| firefox | now | more2-peer-remove | ja | `"にほｎ"` | `"abにほｎ"` | true | true | 없음 | - |
| firefox | now | more2-none | zh | `"ab你好"` | `"ab你好"` | false | true | 없음 | - |
| firefox | now | more2-rep-keep | zh | `"abni"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-rep-keepfocus | zh | `"abni你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-rep-clear | zh | `""` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-rep-clearfocus | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-rep-milkfocus | zh | `"milk你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-peer-before | zh | `"Xab你好"` | `"ab你好"` | true | true | 없음 | - |
| firefox | now | more2-peer-remove | zh | `"你好"` | `"ab你好"` | true | true | 없음 | - |

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 받은 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 돌렸다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. |
| Windows 언어 목록 | 일본어(`ja-JP`)를 더했다. 남겨 둔다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 지웠다 (시작 전에는 값이 없었다). |
| 로컬 브랜치 `win-more2` | 새로 만들었다. 남겨 둔다. 브랜치 자체는 푸시하지 않는다. |
| `win-zh-m6`, `win-more` | 바꾸지 않았다. 지우지 않는다. |
| `out/more2/` | 이번 실행의 원본 폴더. 남겨 둔다 (추적 안 됨). |
| 체크아웃된 브랜치 | 푸시 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
