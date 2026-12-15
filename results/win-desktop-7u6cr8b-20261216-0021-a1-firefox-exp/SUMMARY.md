# A1 Firefox 실험 빌드 fsm 전체 실행 (Windows, Firefox만)

Lexical 실험 빌드(Firefox에서 조합 중 ZWSP 접미어를 빼고, Firefox가 바꾼 조합 글자 노드를 지우지 않음)로 fsm 묶음 전체를 Firefox job 하나로 돌렸다. Chrome·Edge·Chromium은 main과 코드가 같아 돌리지 않았다. 비교 기준(main)은 `results/win-desktop-7u6cr8b-20261212-1252-pr1s6-full`의 windows-firefox이다. 장면별 비교는 Mac이 한다. 이 파일에는 수만 적는다.

## 빌드와 환경

- playground: Mac에서 빌드한 `a1-firefox-exp-playground-dev.zip` (sha256 `0194c8884a94bddeff13549cd9b316ad19813eaa08a579caacdcd66dd77ac49f`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical 7f9e67367 (main) + A1 widening experiment (uncommitted): no COMPOSITION_SUFFIX in Firefox + keep Firefox-replaced text node of the composing TextNode (LexicalMutations). Not for commit. Built 2026-12-16 build-dev.` (바꾸지 않음)
- `LEXICAL_COMMIT=7f9e67367896a0df4b2674a3cb5106452ec78287` (main 커밋, 기록용. 실험 변경은 커밋되지 않은 상태로 빌드에 들어 있다).
- 하네스: `win-zh` (7b4f3db). `handback init --base win-zh --suffix a1-firefox-exp`. 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261214-1438-linkedge-s6-full`, 마지막 커밋 `d96f343 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (기준 실행은 .6456: 그 사이 Windows 업데이트), 배율 100%.
- 브라우저: Firefox 155.0 (기준과 같음).
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 일본어 IME: 새 Microsoft IME (IMJPAPI 10.0.19041.6093), 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준 실행(pr1s6-full)과 같은 조건이다.**
- 사전 확인: firefox `fsm-empty-plain` ko → control·lexical 모두 `"한글 "`, trace `k:Process/229 s: u:ㅎ …` (정상 조합).

## 돌린 방법

pr1s6-full과 같다 (firefox job만):
1. `run.mjs --browser firefox --group fsm --reps 1 --langs ko,ja` (12-16 00:21–01:26)
2. `--langs zh`를 다른 폴더에 (01:26–01:55)
3. 스크래치 스크립트 `merge-zh.mjs`(지난번과 같은 파일)로 zh Records와 `planned-fsm.json`을 `records-windows-firefox`에 합쳤다.
4. `handback add`, `handback report`.

run.mjs 종료 코드는 둘 다 0이다 (console 로그의 `### exit` 줄).

## 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

## 판정 수 (`handback report`, report/report.md)

전체: 실행 235회, 칸 235개. pass 98, fail 15, flaky 0, inconclusive 0, harness 122.

| 언어 | pass | fail | harness | 기준(pr1s6-full firefox) pass / fail / harness |
| --- | --- | --- | --- | --- |
| ja | 2 | 2 | 77 | 2 / 2 / 77 |
| ko | 43 | 1 | 33 | 44 / 0 / 33 |
| zh | 53 | 12 | 12 | 54 / 11 / 12 |

칸 키별 verdict를 기준의 firefox 235칸과 맞춰 보았다: 다른 칸은 2개다.

- `fsm-linebreak-plain` ko: pass → fail (L2 text `"ab하글 \n "` != expected `"ab\n한글 "`)
- `fsm-linebreak-plain` zh: pass → fail (L2 text `"abni\n "` != expected `"ab\n你好"`)

나머지 233칸은 verdict가 같다. 글자 단위 비교는 Mac이 한다.

## 알아 둘 것

- ja는 기준과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
- 이 실행 전에 있던 `out/` 파일(linkedge-s6-full 것)은 `out/prev-linkedges6full/`로 옮겼다. 사전 확인은 `out/sanity-a1ff/`.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 시작할 때 main 빌드였다 (`harness-build.txt` = `build-playground-dev`). `playground-main-5657fc6`으로 이름을 바꾸고 실험 빌드를 넣었다. **끝나고 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다.** 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-a1ff.reg`. 끝냈다. |
| 언어 목록의 ja-JP | 시작 때 또 빠져 있어서 사용자 승인으로 다시 넣었다. 그대로 두었다. 이전 목록은 `out/languages-before-a1ff.txt` (`ko`, `zh-Hans-CN`). |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 받은 zip | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | 이 브랜치로 남는다 (전에는 `…-1438-linkedge-s6-full`). |
