> 시작 2026-12-19 17:56 (현지), 예상 끝 2026-12-19 약 23:23 (기준선 main-e9449ac-full 5시간 27분: chromium 76분, chrome 77분, msedge 78분, firefox 96분). 실제 끝 23:23.

# Lexical 실험 빌드 (main c588f1b54 + 줄 판, gate 켬) fsm 전체 실행 (Windows)

조합 중 입력 처리를 바꾼 실험 빌드("줄 판")로 fsm 묶음 전체를 네 브라우저 job으로 돌렸다. 목적은 실험 코드가 Windows에서 글자·서식을 나쁘게 하는 칸이 있는지 기준선 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`(스위치 없는 main)과 비교하는 것이다. 방법과 조건은 기준선, `...-20261216-1914-m6-on-full`과 같다. 칸별 비교는 Mac이 한다.

## 빌드와 환경

- playground: Mac에서 빌드한 `gate-line-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `3fc6c7d8eab57bb409755fc1379a29e57dd6624507206094569307f17d0fa35d`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + line build (gate; composing line not drawn; apply_line.py a0306a7a2ee06c0e on clean build + caretfold; lab log lines write to __zzlog, not __log), plain dev build from Mac 2026-12-19`. 바꾸지 않았다.
  - `grep -c __EXP playground/index.html` = 1, `grep -c __zzlog playground/index.html` = 1.
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (main 커밋, 기록용. 실험 변경은 커밋되지 않은 상태로 빌드에 들어 있다). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론, 로컬 브랜치 `win-zh-m6` (`9e43063 harness: record the target ranges of beforeinput events (rg)`) 그대로. `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과. `handback init --base win-zh-m6 --suffix line-full`. Record의 `env.harnessCommit` = 9e43063.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 5657fc6). `playground-main-5657fc6` 폴더는 없었으므로 그 이름으로 바꿔 두었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (기준선과 같음), 배율 100%.
- 브라우저: Chromium 153.0.8010.12, **Chrome 159.0.8154.110 (기준선과 m6-on-full은 159.0.8154.59. 자동 업데이트됨)**, Edge 159.0.4402.55, Firefox 155.0. Chrome 말고는 기준선과 같다.
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. ja-JP가 목록에서 빠져 있어서 다시 넣었다 (사용자 허락).
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093 (env.json, 기준선과 같음).
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준선과 같은 조건이다.**

## 사전 확인

chromium, `--scen fsm-empty-plain --langs ko` (`out/sanity-line/`):
- (a) control·lexical 모두 `"한글 "`, lexical trace가 control과 같음 (`k:Process/229 s: u:ㅎ bi:insertCompositionText(ㅎ) …`), fatal/setupError 없음.
- (b) `env.lexicalBuild` = 위 첫 줄과 같음.
- (c) `lexical.extra.events`의 `beforeinput` 9개 모두 `rg` 키가 있고 비어 있지 않음.

## 돌린 방법

기준선과 같다. job마다:
1. `run.mjs --group fsm --reps 1 --langs ko,ja`
2. `--langs zh`를 다른 폴더(`out/zh-<job>`)에 돌린다.
3. 스크래치 스크립트 `merge-zh.mjs`(기준선과 같은 파일, 해시로 확인)로 zh Records와 `planned-fsm.json`을 `records-<job>`에 합친다.
4. `handback add --no-push`.

| job | 시간 (현지, 12-19) |
| --- | --- |
| chromium | 17:56–19:13 |
| chrome | –20:29 |
| msedge | –21:47 |
| firefox | –23:23 |

run.mjs 종료 코드는 모두 0이다 (console-*.log의 `### exit` 줄).

## job별 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-chrome | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-msedge | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

주입 칸 합계 180, `lexical.extra.inject.composing === false` 0. lexical 쪽 페이지 오류(fatal, setupError)는 job마다 0이다.

## 판정 수 (`handback report`, report/report.md)

전체: 실행 940회, 칸 940개. pass 451, fail 64, flaky 0, inconclusive 0, harness 425. (기준선과 같은 수.)

| 언어 | 브라우저 | pass | fail | harness |
| --- | --- | --- | --- | --- |
| ja | chromium / chrome / msedge (각각) | 2 | 2 | 77 |
| ja | firefox | 2 | 2 | 77 |
| ko | chromium / chrome / msedge (각각) | 57 | 2 | 18 |
| ko | firefox | 44 | 0 | 33 |
| zh | chromium / chrome / msedge (각각) | 58 | 13 | 6 |
| zh | firefox | 54 | 11 | 12 |

### 기준선과 맞춰 본 것 (참고, 칸별 비교는 Mac이 한다)

- 기준선(main-e9449ac-full)과 같은 이름의 Record 940개를 맞춰 보았다. 판정, 최종 글자, `lexical.editorStateJSON`, `lexical.domHTML`, control 글자가 다른 칸은 각각 0개다. 이벤트 순서(trace)와 `extra.events`는 비교하지 않았다.
- 어제 gate-full(v4b)과는 판정 14칸, 글자 23칸이 다르다 (판정이 다른 14칸은 글자도 다르다). gate-full에서 pass→fail이던 14칸(`fsm-boldedge-plain`, `fsm-mid-inj-fmt`, `fsm-mid-mid-boldclick`, `fsm-mid-mid-boldkey`의 ko)은 이번에 모두 pass이고 글자가 기준선과 같다.

## beforeinput 대상 범위 (`rg`)

| job | beforeinput 수 | `rg` 키 있음 | `rg` 비어 있지 않음 | `rg` = [] | `rg` = null | rg 있는 Record |
| --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-chrome | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-msedge | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-firefox | 1710 | 1710 | 1710 | 0 | 0 | 235/235 |

## 알아 둘 것

- ja는 기준선과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 다시 돌린 job 없음.
- `handback report`에 `--no-push`를 빠뜨려서, 네 job과 report 커밋이 DONE보다 먼저 푸시됐다 (네 job이 다 끝난 뒤, 사용자가 허락한 이 브랜치). summary와 DONE은 그다음에 푸시한다.
- gate-full 실행의 `out/` 파일은 `out/prev-gatefull/`로 옮겼다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `win-zh-m6` 브랜치 | 그대로 썼다. 지우지 않는다. 따로 푸시하지 않았다. `win-zh`, `fsm-scenes`, `harness`에도 푸시하지 않았다. |
| `playground` | 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다. 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (사용자 허락. 시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-line.reg`. 끝냈다. |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 허락). 이전 목록 `out/languages-before-line.txt` (`ko`, `zh-Hans-CN`). 그대로 둔다. |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 받은 파일 (zip) | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
