# 링크 가장자리 IME 조합 PR 빌드 fsm 전체 실행 (Windows)

새 Lexical PR("링크 가장자리에서 IME 조합") 빌드로 fsm 묶음 전체를 돌렸다. 12-12 `results/win-desktop-7u6cr8b-20261212-1252-pr1s6-full`과 같은 방법과 같은 조건이다. 비교 기준(main)은 그 실행이다. main은 다시 돌리지 않았다. 장면별 비교는 Mac이 한다.

## 빌드와 환경

- playground: Mac에서 빌드한 `pr-linkedge-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `ed84e8ab4957bb85f78baa2c79be27bccba8dca95e72c40e8149c5b1c85462ff`, 일치 확인). 압축 속 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical 7f9e67367 (main 7f9e67367) + uncommitted fix: IME composition at a link edge (branch fix/ime-link-edge-composition), dev build from Mac`. 바꾸지 않았다.
- `LEXICAL_COMMIT=7f9e67367896a0df4b2674a3cb5106452ec78287` (main 커밋. 기록용이다. PR 변경은 커밋되지 않은 상태로 빌드에 들어 있다).
- 하네스: `lab-zh` 클론, `win-zh` (7b4f3db). 시작할 때 체크아웃은 `results/win-desktop-7u6cr8b-20261212-1252-pr1s6-full` (ac0cc94 `results: DONE`)였고, 추적 파일 변경은 없었다. `handback init --base win-zh --suffix linkedge-full`.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6456, 배율 100%, 모니터 2대.
- 브라우저: Chromium 153.0.8010.12, Chrome 158.0.8127.109, **Edge 159.0.4402.55** (pr1s6-full 때는 158.0.4370.61. 그 사이 자동 업데이트됨), Firefox 155.0.
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 일본어 IME: 새 Microsoft IME (IMJPAPI 10.0.19041.6093, `Tsf3Override\{03b5835f…}`에 이전 버전 설정 없음), 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **pr1s6-full과 같은 조건이다.**

## 사전 확인

chromium, `--scen fsm-link-plain --langs ko`: Record 정상. control·lexical 모두 `"ablink한글 "`, trace에 `k:Process/229 s: u:ㅎ …` 조합 이벤트 있음, fatal/setupError 없음. 이 PR 빌드의 결과가 pr1s6-full(main)의 같은 칸과 같다.

## 돌린 방법

pr1s6-full과 같다. job마다:
1. `run.mjs --group fsm --reps 1 --langs ko,ja`
2. `--langs zh`를 다른 폴더(`out/zh-<job>`)에 돌린다.
3. 스크래치 스크립트 `merge-zh.mjs`(지난번과 같은 파일)로 zh Records와 `planned-fsm.json`을 `records-<job>`에 합친다.
4. `handback add` (push).

| job | 시간 (현지, 12-13~14) |
| --- | --- |
| chromium | 23:58–01:15 |
| chrome | –02:31 |
| msedge | –03:49 |
| firefox | –05:25 |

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

참고로 report의 칸 키별 verdict를 pr1s6-full과 맞춰 보았다: 940칸 모두 같다 (다른 칸 0개). 글자 단위 비교는 Mac이 한다.

## fsm-link-* 장면의 최종 글자

fsm 묶음에서 링크 장면은 `fsm-link-plain` 하나뿐이다 (`harness/scenarios/fsm.mjs`의 setup `link`: "ab" + 링크 "link", 캐럿은 링크 글자 끝).

**fsm-link-plain** (`lexical.after.text`, 괄호는 `lexical.after.imeNode.anc`에 `link`가 있는지)

| 언어 | chromium | chrome | msedge | firefox |
| --- | --- | --- | --- | --- |
| ko | `ablink한글 ` (링크 밖) | `ablink한글 ` (링크 밖) | `ablink한글 ` (링크 밖) | `ablink한글 ` (링크 밖) |
| ja | `ablinkにほｎ` (링크 밖) | `ablinkにほｎ` (링크 밖) | `ablinkにほｎ` (링크 밖) | `ablinkにほｎ` (링크 밖) |
| zh | `ablink你好` (링크 밖) | `ablink你好` (링크 밖) | `ablink你好` (링크 밖) | `ablink你好` (링크 밖) |

pr1s6-full(main)의 같은 표도 12칸 모두 위와 같다.

## 알아 둘 것

- ja는 pr1s6-full과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
- 이 실행 전에 있던 `out/` 파일(pr1s6-full 것)은 `out/prev-pr1s6full/`로 옮겼다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `playground` | 시작할 때 main 빌드였다 (`harness-build.txt` = `build-playground-dev`). `playground-main-5657fc6`으로 이름을 바꾸고 PR 빌드를 넣었다. **끝나고 PR 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다.** 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-linkedge.reg`. 끝냈다. |
| 언어 목록의 ja-JP | 시작 때 또 빠져 있어서 사용자 승인으로 다시 넣었다. 그대로 두었다. 이전 목록은 `out/languages-before-linkedge.txt` (`ko`, `zh-Hans-CN`). |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 전에 있던 out/ 파일 | pr1s6-full 것은 `out/prev-pr1s6full/`. 이번 사전 확인은 `out/sanity-linkedge/`. |
| 받은 zip | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | 이 브랜치로 남는다 (전에는 `…-1252-pr1s6-full`). |
