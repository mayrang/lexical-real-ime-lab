> 시작 2026-12-22 12:03 (현지), 예상 끝 2026-12-22 약 17:30 (지난번 line-full 5시간 27분. 12-16 기준 chromium 76분, chrome 77분, msedge 78분, firefox 96분). 실제 끝 17:31.

# Lexical 실험 빌드 (main c588f1b54 + 줄 판 + 화면 규칙 + echo) fsm 전체 실행 (Windows)

실험 빌드(스위치 `gate,delread,r3,layer,sf,chain,chk,lite,echo` 켬)로 fsm 묶음 전체를 네 브라우저 job으로 돌렸다. 기준선은 `...-20261216-1135-main-e9449ac-full`(스위치 없는 main), `...-20261219-1756-line-full`(줄 판), `...-20261220-1850-r3-full`이다. 방법과 조건은 r3-full과 같다. 칸별 비교는 Mac이 한다.

**먼저 볼 것: 세 기준선에 없던 페이지 오류가 27칸에 생겼다 (chromium, chrome, msedge 각 9칸, firefox 0칸).** 최종 글자, 에디터 상태, DOM은 기준선과 같다. 아래 "새 페이지 오류"에 적었다.

## 빌드와 환경

- playground: Mac에서 빌드한 `s1-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `8712005e4381455a5d61d18a7b4998ac7a145bb9da06d6aeb5854db9b3008fef`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + line build + screen rule + echo (gate,delread,r3,layer,sf,chain,chk,lite,echo set in index.html; patch zz-gate-table-2026-12-22d; lab log lines write to __zzlog, not __log), plain dev build from Mac 2026-12-22`. 바꾸지 않았다.
  - `grep -c __EXP playground/index.html` = 1, `grep -c __zzlog playground/index.html` = 1.
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (main 커밋, 기록용. 실험 변경은 커밋되지 않은 상태로 빌드에 들어 있다). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론, 로컬 브랜치 `win-zh-m6` (`9e43063 harness: record the target ranges of beforeinput events (rg)`) 그대로. `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과. `handback init --base win-zh-m6 --suffix s1-full`.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난 실행들이 5657fc6으로 적은 폴더). `playground-main-5657fc6` 폴더는 없었으므로 그 이름으로 바꿔 두었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (기준선과 같음), 배율 100%.
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.110, Edge 159.0.4402.72, Firefox 155.0. 235개 Record 모두 job 안에서 버전이 같다 (실행 중 업데이트 없음).
  - **Edge는 main-e9449ac-full, line-full 때 159.0.4402.55였다.** r3-full은 227칸이 .72, 8칸이 .55였다.
  - **Chrome은 main-e9449ac-full 때 159.0.8154.59였다.** line-full, r3-full과는 같다.
- REPS=1. Node v24.21.0 (nvm, PATH 앞에). 하네스 단위 테스트만 v20.11.1로 돌렸다.
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. ja-JP가 목록에서 빠져 있어서 다시 넣었다 (사용자 허락).
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093 (env.json, 기준선과 같음).
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준선과 같은 조건이다.**

## 사전 확인

chromium, `--scen fsm-empty-plain --langs ko` (`out/sanity-s1/`):
- (a) control·lexical 모두 `"한글 "`, lexical trace가 control과 같음, fatal/setupError 없음, `lexical.errors` 비어 있음.
- (b) `env.lexicalBuild` = 위 첫 줄과 같음.
- (c) `lexical.extra.events`의 `beforeinput` 9개 모두 `rg` 키가 있고 비어 있지 않음.

## 돌린 방법

기준선과 같다. job마다 `run.mjs --group fsm --reps 1 --langs ko,ja`, `--langs zh`(다른 폴더 `out/zh-<job>`), `merge-zh.mjs`(지난번과 같은 파일), `handback add --no-push` 순서다.

| job | 시간 (현지, 12-22) |
| --- | --- |
| chromium | 12:03–13:20 |
| chrome | –14:37 |
| msedge | –15:55 |
| firefox | –17:31 |

run.mjs 종료 코드는 모두 0이다 (console-*.log의 `### exit` 줄).

## job별 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-chrome | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-msedge | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

주입 칸 합계 180, `lexical.extra.inject.composing === false` 0. `harness.fatal`, `harness.setupError`는 모두 0이다. 이것과 별개인 페이지 오류(`lexical.errors`)는 다음과 같다.

| job | `lexical.errors`가 있는 칸 |
| --- | --- |
| windows-chromium | 9 |
| windows-chrome | 9 |
| windows-msedge | 9 |
| windows-firefox | 0 |

## 새 페이지 오류

- 칸: `fsm-after-mid-click`, `fsm-boldin-mid-click`, `fsm-mid-mid-click`의 ko, ja, zh × chromium, chrome, msedge = 27칸. 칸마다 오류 1개. control 쪽 오류는 0개다.
- 내용은 27개 모두 같다: `pageerror: Error: Reconciliation: could not find DOM element for node key 3` (`getElementByKeyOrThrow` ← `$getElementAn…`, Record에 잘려 있음).
- 세 기준선에서는 940칸 모두 `lexical.errors`가 비어 있다.
- 같은 `mid-click`이라도 `empty`, `list`, `newpara` 칸과 firefox의 모든 칸에는 오류가 없다.
- REPS=1이라 칸마다 한 번만 돌렸다. 다만 세 브라우저와 세 언어에서 같은 칸에 똑같이 나왔다.
- 원인은 확인하지 않았다. Record만으로는 어느 스위치 때문인지 알 수 없다.

## 판정 수 (`handback report`, report/report.md)

전체: 실행 940회, 칸 940개. **pass 433, fail 82**, flaky 0, inconclusive 0, harness 425. (세 기준선은 모두 pass 451, fail 64, harness 425.)

| 언어 | 브라우저 | pass | fail | harness |
| --- | --- | --- | --- | --- |
| ja | chromium / chrome / msedge (각각) | 2 | 2 | 77 |
| ja | firefox | 2 | 2 | 77 |
| ko | chromium / chrome / msedge (각각) | **54** | **5** | 18 |
| ko | firefox | 44 | 0 | 33 |
| zh | chromium / chrome / msedge (각각) | **55** | **16** | 6 |
| zh | firefox | 54 | 11 | 12 |

### 기준선과 맞춰 본 것 (참고, 칸별 비교는 Mac이 한다)

- 세 기준선과 각각 940칸을 맞춰 보았다. 판정이 다른 칸은 18개이고 모두 pass → fail이다. 위 27칸 가운데 ko, zh 18칸이고, 이유는 모두 L1(페이지 오류)이다. ja 9칸은 기준선에서도 `harness`라서 판정이 바뀌지 않았다.
- 최종 글자, `lexical.editorStateJSON`, `lexical.domHTML`, control 글자가 다른 칸은 0개다.
- ja는 기준선과 마찬가지로 대부분 `harness`이다. 그 칸의 판정으로는 좋고 나쁨을 말할 수 없다.

## beforeinput 대상 범위 (`rg`)

| job | beforeinput 수 | `rg` 키 있음 | `rg` 비어 있지 않음 | `rg` = [] | `rg` = null | rg 있는 Record |
| --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-chrome | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-msedge | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-firefox | 1710 | 1710 | 1710 | 0 | 0 | 235/235 |

## 알아 둘 것

- 다시 돌린 job 없음.
- 지난 실행의 `out/` 파일은 `out/prev-r3full/`로 옮겼다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `win-zh-m6` 브랜치 | 그대로 썼다. 지우지 않는다. 따로 푸시하지 않았다. `win-zh`, `fsm-scenes`, `harness`에도 푸시하지 않았다. |
| `playground` | 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다. 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (사용자 허락. 시작 전에는 값이 없었다). 백업 `out/imejp-before-s1.reg`. 끝냈다. |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 허락). 이전 목록 `out/languages-before-s1.txt` (`ko`, `zh-Hans-CN`). 그대로 둔다. |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 받은 파일 (zip) | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
