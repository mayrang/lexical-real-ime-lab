# PR1 Stage 6 빌드 fsm 전체 실행 (Windows)

PR1 Stage 6 리뷰 뒤 빌드로 fsm 묶음 전체를 돌렸다. 12-12 `results/win-desktop-7u6cr8b-20261212-0339-pr1-full`과 같은 방법이다. 장면별 비교는 Mac이 한다. 이 파일에는 수만 적는다.

## 빌드와 환경

- playground: Mac에서 빌드한 `pr1s6-playground-dev.zip` (sha256 `7ae981f9768857ac8166d68e74fbcad4978e772015f15808b0cee305d9a8baf5`, 일치 확인).
  - `harness-build.txt` = `pr1 after Stage 6 review, dev build from Mac, commit 967f9990b on main 9a732a815`.
  - 실행 A(`…-1205-pr1s6`)와 같은 압축 해제본이다.
- `LEXICAL_COMMIT=967f9990b3fc6909040bb9dd0fcc97feb8862b0e` (Mac에만 있는 로컬 커밋. 기록용).
- 하네스: `win-zh` (7b4f3db). `handback init --base win-zh --suffix pr1s6-full`.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6456, 배율 100%, 모니터 2대.
- 브라우저: Chromium 153.0.8010.12, Chrome 158.0.8127.109, Edge 158.0.4370.61, Firefox 155.0 (지난번과 같음).
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 일본어 IME: 새 Microsoft IME (IMJPAPI 10.0.19041.6093), 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **pr1-full과 같은 조건이다.** 지시 문구는 "이전 버전 모드"였지만, pr1-full의 실제 조건이 이것이라 사용자가 이쪽으로 정했다.

## 돌린 방법

pr1-full과 같다. job마다:
1. `run.mjs --group fsm --reps 1 --langs ko,ja`
2. `--langs zh`를 다른 폴더에 돌린다.
3. 스크래치 스크립트 `merge-zh.mjs`로 zh Records와 `planned-fsm.json`을 `records-<job>`에 합친다 (지난번과 같은 스크립트).
4. `handback add` (push).

| job | 시간 (현지, 12-12) |
| --- | --- |
| chromium | 12:52–14:09 |
| chrome | –15:26 |
| msedge | –16:44 |
| firefox | –18:19 |

run.mjs 종료 코드는 모두 0이다 (console-*.log의 `### exit` 줄).

## job별 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-chrome | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-msedge | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

## 판정 수 (`handback report`, report/report.md)

전체: 실행 940회, 칸 940개. pass 451, fail 64, flaky 0, inconclusive 0, harness 425.

| 언어 | 브라우저 | pass | fail | harness |
| --- | --- | --- | --- | --- |
| ja | chromium / chrome / msedge (각각) | 2 | 2 | 77 |
| ja | firefox | 2 | 2 | 77 |
| ko | chromium / chrome / msedge (각각) | 57 | 2 | 18 |
| ko | firefox | 44 | 0 | 33 |
| zh | chromium / chrome / msedge (각각) | 58 | 13 | 6 |
| zh | firefox | 54 | 11 | 12 |

수만 보면 pr1-full(0339)과 모든 줄이 같다. 장면별 비교는 Mac이 한다.

## 알아 둘 것

- ja는 pr1-full과 마찬가지로 대부분 `harness`이다 (H1 `control "…にほｎ" != expected "…にほん"`, 새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 예측 입력을 꺼 두어서 Bing 검색 탭 문제는 없었다. 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
- 실행 A의 `out/` 파일은 이 실행 전에 `out/prev-pr1s6/`로 옮겼다.

## 이 일(실행 A와 B)로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 시작할 때 main 빌드였다 (`build-playground-dev`). `playground-main-5657fc6`으로 이름을 바꾸고 PR 빌드를 넣었다. **끝나고 PR 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다.** 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-pr1s6.reg`. 끝냈다. |
| 언어 목록의 ja-JP | 시작 때 빠져 있어서 사용자 승인으로 다시 넣었다. 그대로 두었다. 이전 목록은 `out/languages-before-pr1s6.txt` (`ko`, `zh-Hans-CN`). 빼려면 설정 > 시간 및 언어 > 언어. |
| `harness/tools/handback.mjs` | 접미사를 쓰려고 로컬에서 고쳤다 (커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 전에 있던 out/ 파일 | pr1-full 것은 `out/prev-pr1full/`, 실행 A 것은 `out/prev-pr1s6/`. |
| 받은 zip | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | 이 브랜치로 남는다 (전에는 `…-0339-pr1-full`). |
