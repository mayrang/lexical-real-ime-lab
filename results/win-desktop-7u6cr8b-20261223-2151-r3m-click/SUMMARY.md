> **사전 확인 칸(chromium, `fsm-after-mid-click`, ko): `lexical.errors`에 `could not find DOM element`가 없다 (`lexical.errors` = `[]`).**
> **본 실행 54칸: `could not find DOM element`가 있는 칸 0개. 12-22에 이 오류가 났던 27칸 모두에서 나지 않았다. 다른 pageerror도 0개다.**

# Lexical 실험 빌드 (12-22 s1 + r3m) 클릭 장면 여섯 실행 (Windows)

2026-12-23 21:51–22:11 (현지). 장면 6 × 언어 3 × job 3 = 54칸, REPS=1. 칸마다 한 번만 돌렸다. 12-22와 칸별 비교는 Mac이 한다.

## 빌드와 환경

- playground: `http://192.168.219.107:8765/r3m-playground-dev.zip`, sha256 `02db46c0ac883ed11ad9b0ac82c870b74dc70c748c219540048e23ad47e34913` 일치. 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + line build + screen rule + echo + r3m (gate,delread,r3,layer,sf,chain,chk,lite,echo,r3m set in index.html; patch zz-gate-table-2026-12-23 r3m; lab log lines write to __zzlog, not __log), plain dev build from Mac 2026-12-23`. 바꾸지 않았다.
  - `grep -c 'echo,r3m' playground/index.html` = 1, `grep -c __zzlog playground/index.html` = 1, `r3m: the selection was set to where it was`가 든 파일은 `LexicalComposerContext.dev-77p_ifan.js` 하나.
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난 실행들이 5657fc6으로 적은 폴더). `playground-main-5657fc6`이 없어서 그 이름으로 바꿔 두었다.
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (기록용). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론, 로컬 브랜치 `win-zh-m6` (`9e43063 harness: record the target ranges of beforeinput events (rg)`). 고치지 않았다. `fsm.test.mjs`, `collect.test.mjs` 36개 통과.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 브라우저: Chromium 153.0.8010.12 (12-22와 같음), **Chrome 159.0.8154.113 (12-22는 159.0.8154.110)**, Edge 159.0.4402.72 (12-22와 같음). job 안에서는 18칸 모두 버전이 같다.
- Node v24.21.0.
- 입력기: 언어 목록에서 ja-JP가 빠져 있어서 다시 넣었다 (사용자 허락). ko, zh-Hans-CN, ja의 입력기 ID는 12-22와 같다.
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`, 사용자 허락). `...-1135-main-e9449ac-full`과 같은 조건이다.

## 사전 확인 (chromium, `fsm-after-mid-click`, ko)

- (a) lexical, control 모두 `"ab한글 "`. trace가 서로 같다. fatal/setupError 없음.
- (b) `env.lexicalBuild` = `harness-build.txt` 첫 줄 (`+ r3m` 있음).
- (c) `lexical.errors` 비어 있음. `could not find DOM element` 없음.
- (d) `window.__zzlog`를 꺼냈다: `zzlog-after-mid-click-ko-chromium.json` (11줄). `r3m: the selection was set to where it was: not moved`가 한 번 있다.
  - 방법: 하네스 파일은 고치지 않고, `node --import <임시 폴더의 훅> harness/run.mjs ...`로 그 장면에 원래 있는 `collect()`를 메모리에서 감쌌다. 원래 `collect()`가 끝난 뒤 `__zzlog`를 읽는다. **이 훅은 사전 확인 한 칸에만 썼다.** 본 실행 54칸은 훅 없이 돌렸으므로 `__zzlog`가 없다.

## 돌린 방법

- `--scen`은 id 하나만 받는다. Record 파일 이름에는 장면 id가 들어 있어 겹치지 않지만, `planned-fsm.json`은 부를 때마다 덮어쓴다. 그래서 장면과 언어 묶음마다 다른 `--out` 폴더에 썼다 (job마다 12번: `--langs ko,ja` 여섯 장면, 그다음 `--langs zh` 여섯 장면).
- 12-22와 같은 `merge-zh.mjs`로 job마다 12개 폴더를 `records-<job>`에 합쳤다. **Record와 함께 계획도 합쳤으므로** `planned-fsm.json`은 18칸짜리 하나다 (`handback report`가 계획을 읽는다).
- run.mjs 36번의 종료 코드는 모두 0이다. 다시 돌린 칸은 없다.
- `handback.mjs`에는 `--suffix`가 없다. 클론의 파일을 고치지 않고, 임시 폴더의 사본에 `--suffix`와 브랜치 이름 규칙을 넣어 썼다 (사본의 import 경로와 저장소 경로도 클론을 가리키게 바꿨다). 12-22에는 클론의 파일을 잠시 고쳐 썼다.

| job | 시간 | Records | FATAL | SETUP |
| --- | --- | --- | --- | --- |
| windows-chromium | 21:51–21:58 | 18 | 0 | 0 |
| windows-chrome | 21:58–22:05 | 18 | 0 | 0 |
| windows-msedge | 22:05–22:11 | 18 | 0 | 0 |

## 54칸

판정은 `handback report` (report/report.md)의 값이다. 합계: pass 24, fail 12, harness 18.

| job | 장면 | 언어 | lexical 끝 글자 | control 끝 글자 | `could not find DOM element` | 다른 pageerror 첫 줄 | 판정 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| chromium | fsm-after-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| chromium | fsm-after-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| chromium | fsm-after-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| chromium | fsm-boldin-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| chromium | fsm-boldin-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| chromium | fsm-boldin-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| chromium | fsm-mid-mid-click | ko | `"ab한글 cd"` | `"ab한글 cd"` | 없음 | - | pass |
| chromium | fsm-mid-mid-click | ja | `"abにほｎcd"` | `"abにほｎcd"` | 없음 | - | harness |
| chromium | fsm-mid-mid-click | zh | `"ab你好cd"` | `"ab你好cd"` | 없음 | - | pass |
| chromium | fsm-newpara-mid-click | ko | `"ab\n한글 "` | `"ab\n한글 "` | 없음 | - | pass |
| chromium | fsm-newpara-mid-click | ja | `"ab\nにほｎ"` | `"ab\nにほｎ"` | 없음 | - | harness |
| chromium | fsm-newpara-mid-click | zh | `"ab\n你好"` | `"ab\n你好"` | 없음 | - | pass |
| chromium | fsm-empty-mid-click | ko | `"한"` | `"한글 "` | 없음 | - | fail |
| chromium | fsm-empty-mid-click | ja | `"にｈ"` | `"にほｎ"` | 없음 | - | harness |
| chromium | fsm-empty-mid-click | zh | `"ni"` | `"你好"` | 없음 | - | fail |
| chromium | fsm-list-mid-click | ko | `"한"` | `"- 한글 "` | 없음 | - | fail |
| chromium | fsm-list-mid-click | ja | `"にｈ"` | `"- にほｎ"` | 없음 | - | harness |
| chromium | fsm-list-mid-click | zh | `"ni"` | `"- 你好"` | 없음 | - | fail |
| chrome | fsm-after-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| chrome | fsm-after-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| chrome | fsm-after-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| chrome | fsm-boldin-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| chrome | fsm-boldin-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| chrome | fsm-boldin-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| chrome | fsm-mid-mid-click | ko | `"ab한글 cd"` | `"ab한글 cd"` | 없음 | - | pass |
| chrome | fsm-mid-mid-click | ja | `"abにほｎcd"` | `"abにほｎcd"` | 없음 | - | harness |
| chrome | fsm-mid-mid-click | zh | `"ab你好cd"` | `"ab你好cd"` | 없음 | - | pass |
| chrome | fsm-newpara-mid-click | ko | `"ab\n한글 "` | `"ab\n한글 "` | 없음 | - | pass |
| chrome | fsm-newpara-mid-click | ja | `"ab\nにほｎ"` | `"ab\nにほｎ"` | 없음 | - | harness |
| chrome | fsm-newpara-mid-click | zh | `"ab\n你好"` | `"ab\n你好"` | 없음 | - | pass |
| chrome | fsm-empty-mid-click | ko | `"한"` | `"한글 "` | 없음 | - | fail |
| chrome | fsm-empty-mid-click | ja | `"にｈ"` | `"にほｎ"` | 없음 | - | harness |
| chrome | fsm-empty-mid-click | zh | `"ni"` | `"你好"` | 없음 | - | fail |
| chrome | fsm-list-mid-click | ko | `"한"` | `"- 한글 "` | 없음 | - | fail |
| chrome | fsm-list-mid-click | ja | `"にｈ"` | `"- にほｎ"` | 없음 | - | harness |
| chrome | fsm-list-mid-click | zh | `"ni"` | `"- 你好"` | 없음 | - | fail |
| msedge | fsm-after-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| msedge | fsm-after-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| msedge | fsm-after-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| msedge | fsm-boldin-mid-click | ko | `"ab한글 "` | `"ab한글 "` | 없음 | - | pass |
| msedge | fsm-boldin-mid-click | ja | `"abにほｎ"` | `"abにほｎ"` | 없음 | - | harness |
| msedge | fsm-boldin-mid-click | zh | `"ab你好"` | `"ab你好"` | 없음 | - | pass |
| msedge | fsm-mid-mid-click | ko | `"ab한글 cd"` | `"ab한글 cd"` | 없음 | - | pass |
| msedge | fsm-mid-mid-click | ja | `"abにほｎcd"` | `"abにほｎcd"` | 없음 | - | harness |
| msedge | fsm-mid-mid-click | zh | `"ab你好cd"` | `"ab你好cd"` | 없음 | - | pass |
| msedge | fsm-newpara-mid-click | ko | `"ab\n한글 "` | `"ab\n한글 "` | 없음 | - | pass |
| msedge | fsm-newpara-mid-click | ja | `"ab\nにほｎ"` | `"ab\nにほｎ"` | 없음 | - | harness |
| msedge | fsm-newpara-mid-click | zh | `"ab\n你好"` | `"ab\n你好"` | 없음 | - | pass |
| msedge | fsm-empty-mid-click | ko | `"한"` | `"한글 "` | 없음 | - | fail |
| msedge | fsm-empty-mid-click | ja | `"にｈ"` | `"にほｎ"` | 없음 | - | harness |
| msedge | fsm-empty-mid-click | zh | `"ni"` | `"你好"` | 없음 | - | fail |
| msedge | fsm-list-mid-click | ko | `"한"` | `"- 한글 "` | 없음 | - | fail |
| msedge | fsm-list-mid-click | ja | `"にｈ"` | `"- にほｎ"` | 없음 | - | harness |
| msedge | fsm-list-mid-click | zh | `"ni"` | `"- 你好"` | 없음 | - | fail |

- fail 12칸은 모두 `empty`, `list` 장면의 ko, zh이고 글자가 빠져 있다 (이유: L1 `caret not in editor`, L2 글자 다름). 페이지 오류 때문이 아니다. 아래처럼 `...-1135-main-e9449ac-full`에서도 똑같이 fail이다.
- ja 18칸은 control 끝 글자가 기대와 달라 모두 `harness`이다. 이 판정으로는 좋고 나쁨을 말할 수 없다.

### 맞춰 본 것 (참고, 정식 비교는 Mac이 한다)

| 같은 54칸 | `...-20261222-1203-s1-full` | `...-20261216-1135-main-e9449ac-full` |
| --- | --- | --- |
| 그쪽에서 `could not find DOM element`가 있던 칸 | 27 | 0 |
| 끝 글자, `editorStateJSON`, `domHTML`, lexical trace가 다른 칸 | 0 | 0 |
| 판정이 다른 칸 | 18 (모두 fail → pass) | 0 |

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 돌렸다. 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 지웠다 (시작 전에는 값이 없었다). 백업 `out/imejp-before-r3m.reg`. 끝냈다. |
| 언어 목록 | ja-JP를 다시 넣었다. 그대로 둔다. 이전 목록 `out/languages-before-r3m.txt` (`ko`, `zh-Hans-CN`). |
| `win-zh-m6` | 그대로 썼다. 지우지 않는다. `win-zh`, `fsm-scenes`, `harness`, `win-zh-m6`에 푸시하지 않았다. |
| `out/r3m-click/` | 이번 실행의 원본 폴더. 남겨 둔다 (추적 안 됨). 지난 실행의 `out/` 파일은 건드리지 않았다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
