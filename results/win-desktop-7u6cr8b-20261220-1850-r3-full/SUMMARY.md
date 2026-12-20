> 시작 2026-12-20 18:50 (현지), 예상 끝 2026-12-21 약 00:17 (지난번 line-full 5시간 27분. 12-16 기준 chromium 76분, chrome 77분, msedge 78분, firefox 96분). 실제 끝 2026-12-21 00:16.

# Lexical 실험 빌드 (main c588f1b54 + 줄 판 + delread + r3) fsm 전체 실행 (Windows)

조합 중 입력 처리를 바꾼 실험 빌드(줄 판 + 조합 밖 지우기 읽기 + 조합 중 Undo·커서 넘기기, 스위치 `gate,delread,r3` 켬)로 fsm 묶음 전체를 네 브라우저 job으로 돌렸다. 기준선은 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`(스위치 없는 main)과 `results/win-desktop-7u6cr8b-20261219-1756-line-full`(줄 판)이다. 방법과 조건은 line-full과 같다. 칸별 비교는 Mac이 한다.

## 빌드와 환경

- playground: Mac에서 빌드한 `r3-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `0c47738128efe16ab202156c1a34df03026038c1a5bb9dbcc591e89abfce87a7`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + line build + delread + r3 prototype (gate,delread,r3 set in index.html; apply_line.py a0306a7a2ee06c0e + apply_line_delread.py + apply_line_r3.py; lab log lines write to __zzlog, not __log), plain dev build from Mac 2026-12-20`. 바꾸지 않았다.
  - `grep -c __EXP playground/index.html` = 1, `grep -c __zzlog playground/index.html` = 1 (`window.__EXP = "gate,delread,r3"; window.__zzlog = [];`).
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (main 커밋, 기록용. 실험 변경은 커밋되지 않은 상태로 빌드에 들어 있다). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론, 로컬 브랜치 `win-zh-m6` (`9e43063 harness: record the target ranges of beforeinput events (rg)`) 그대로. `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과. `handback init --base win-zh-m6 --suffix r3-full`. Record의 `env.harnessCommit` = 9e43063.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난 실행들이 5657fc6으로 적은 폴더). `playground-main-5657fc6` 폴더는 없었으므로 그 이름으로 바꿔 두었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (두 기준선과 같음), 배율 100%.
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.110 (line-full과 같음. main-e9449ac-full은 159.0.8154.59), Firefox 155.0.
- **Edge는 msedge job 도중에 159.0.4402.55에서 159.0.4402.72로 자동 업데이트됐다.** 두 기준선은 모두 159.0.4402.55이다. 이번 Record 235개 가운데 8개가 .55, 227개가 .72이다. .55인 8칸: `fsm-empty-plain`, `fsm-after-plain`, `fsm-mid-plain`, `fsm-start-plain`의 ko, ja. `env.json`에는 .72만 적혀 있다 (handback이 Record 하나에서 읽는다). 칸마다의 버전은 Record의 `env.browserVersion`에 있다.
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. ja-JP가 목록에서 빠져 있어서 다시 넣었다 (사용자 허락).
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093 (env.json, 기준선과 같음).
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준선과 같은 조건이다.**

## 사전 확인

chromium, `--scen fsm-empty-plain --langs ko` (`out/sanity-r3/`):
- (a) control·lexical 모두 `"한글 "`, lexical trace가 control과 같음, fatal/setupError 없음.
- (b) `env.lexicalBuild` = 위 첫 줄과 같음.
- (c) `lexical.extra.events`의 `beforeinput` 9개 모두 `rg` 키가 있고 비어 있지 않음.

## 돌린 방법

기준선과 같다. job마다 `run.mjs --group fsm --reps 1 --langs ko,ja`, `--langs zh`(다른 폴더 `out/zh-<job>`), `merge-zh.mjs`(지난번과 같은 파일, 해시로 확인), `handback add --no-push` 순서다.

| job | 시간 (현지) |
| --- | --- |
| chromium | 12-20 18:50–20:06 |
| chrome | –21:23 |
| msedge | –22:41 |
| firefox | –12-21 00:16 |

run.mjs 종료 코드는 모두 0이다 (console-*.log의 `### exit` 줄).

## job별 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-chrome | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-msedge | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

주입 칸 합계 180, `lexical.extra.inject.composing === false` 0. lexical 쪽 페이지 오류(fatal, setupError)는 job마다 0이고, `lexical.errors`도 모두 비어 있다.

## 판정 수 (`handback report`, report/report.md)

전체: 실행 940회, 칸 940개. pass 451, fail 64, flaky 0, inconclusive 0, harness 425. (두 기준선과 같은 수.)

| 언어 | 브라우저 | pass | fail | harness |
| --- | --- | --- | --- | --- |
| ja | chromium / chrome / msedge (각각) | 2 | 2 | 77 |
| ja | firefox | 2 | 2 | 77 |
| ko | chromium / chrome / msedge (각각) | 57 | 2 | 18 |
| ko | firefox | 44 | 0 | 33 |
| zh | chromium / chrome / msedge (각각) | 58 | 13 | 6 |
| zh | firefox | 54 | 11 | 12 |

### 두 기준선과 맞춰 본 것 (참고, 칸별 비교는 Mac이 한다)

- main-e9449ac-full, line-full과 같은 이름의 Record 940개를 각각 맞춰 보았다. 판정, 최종 글자, `lexical.editorStateJSON`, `lexical.domHTML`, control 글자, `trace`(lexical, control)가 다른 칸은 모두 0개다.
- `lexical.extra.events`:
  - main-e9449ac-full과는 `ts`와 `rg`를 빼고 봐도 940칸 모두 다르다. 들여다본 세 칸은 조합 시작 때 기준선의 노드 글자에 있던 폭 없는 문자(U+200B)가 이번에는 없었다.
  - line-full과는 Lexical 업데이트 기록(`lx`)이 940칸 모두 같다. 다른 칸은 176개이고, 주입 시각 값(`sinceLastCompositionMs`)이거나 `selectionchange`가 `keyup`·`focusout`·`mouseup`과 앞뒤로 바뀐 것이다 (순서가 바뀐 칸 18개).
- 그래서 이 Record만으로는 새 두 시제품(`delread`, `r3`)이 실제로 동작한 칸이 있는지 알 수 없다. 진단 줄(`__zzlog`)은 Record에 남지 않는다.
- ja는 기준선과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김). 그 칸의 판정으로는 좋고 나쁨을 말할 수 없다.

## beforeinput 대상 범위 (`rg`)

| job | beforeinput 수 | `rg` 키 있음 | `rg` 비어 있지 않음 | `rg` = [] | `rg` = null | rg 있는 Record |
| --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-chrome | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-msedge | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-firefox | 1710 | 1710 | 1710 | 0 | 0 | 235/235 |

## 알아 둘 것

- 다시 돌린 job 없음.
- line-full 실행의 `out/` 파일은 `out/prev-linefull/`로 옮겼다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `win-zh-m6` 브랜치 | 그대로 썼다. 지우지 않는다. 따로 푸시하지 않았다. `win-zh`, `fsm-scenes`, `harness`에도 푸시하지 않았다. |
| `playground` | 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다. 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (사용자 허락. 시작 전에는 값이 없었다). 백업 `out/imejp-before-r3.reg`. 끝냈다. |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 허락). 이전 목록 `out/languages-before-r3.txt` (`ko`, `zh-Hans-CN`). 그대로 둔다. |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 받은 파일 (zip) | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
