# PR1 빌드 fsm 전체 회귀 실행 (Windows)

PR1 빌드(pr1-format-composition)로 fsm 묶음 전체를 돌린 회귀 확인이다. 12-11 main 결과와 장면별 비교는 Mac이 한다. 이 파일에는 수만 적는다.

## 빌드와 환경

- playground: Mac에서 빌드한 `pr1-playground-dev.zip`.
  - sha256 `b1c85f7d12ff95c8df0e0aa731ad66a8e2d8b005240dc2d44e2fdccb71f587b8` (두 번 확인).
  - `harness-build.txt` = `pr1-format-composition dev build from Mac, base 3cebec5ce`.
- `LEXICAL_COMMIT=3cebec5ce13085ab625409570da2bee8fad0a283`. **이 빌드에는 커밋되지 않은 PR 변경이 들어 있다.** 그래서 이 커밋만으로는 같은 빌드가 나오지 않는다.
- 하니스: `win-zh` (7b4f3db). 0154는 `fsm-scenes` (4e1616b)였다. win-zh는 드라이버에 zh를 더한 것뿐이다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6456, 배율 100%, 모니터 2대.
- 브라우저: Chromium 153.0.8010.12, Chrome 158.0.8127.109, Edge 158.0.4370.61, Firefox 155.0.
- REPS=1. Node v24.21.0 (nvm, PATH 앞에 추가). handback에 `zlib.crc32`가 필요해서다.

## 돌린 방법

job마다 아래 순서로 돌렸다.
1. `run.mjs --group fsm --reps 1 --langs ko,ja`
2. `--langs zh`를 다른 폴더에 돌린다 (1336과 같은 방법).
3. zh Records와 `planned-fsm.json`을 `records-<job>`에 합친다. 스크래치 스크립트 `merge-zh.mjs`가 한다. group/reps가 같은지 확인하고, 있는 파일은 덮어쓰지 않는다.
4. `handback add` (push).

| job | 시간 |
| --- | --- |
| chromium | 03:39–04:56 |
| chrome | –06:12 |
| msedge | –07:30 |
| firefox | –09:06 |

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

참고로 수만 비교했다. 장면별 비교는 Mac이 한다.
- main에서 ko Firefox는 pass 39 / fail 5 (0154, 0954)였다.
- main에서 zh Firefox는 pass 49 / fail 16 (1336)이었다.
- 나머지 칸은 수가 main과 같다.

## 일본어 IME 조건: 0154와 다름 ⚠

- 지시는 0154처럼 "이전 버전" 모드였다. **그날 밤 사용자가 새 Microsoft 일본어 IME를 그대로 두기로 정했다.** IMJPAPI 6093이고, 0154는 1806이었다. 0154가 아니라 **0954**와 같은 조건이다.
- 그 위에 **예측 입력을 껐다.** 값은 `HKCU\Software\Microsoft\IME\15.0\IMEJP\MSIME` 아래 `PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`이다. 사용자가 설정에서 직접 바꿨다.
  - 이유: 새 IME에서는 예측 후보 창이 떠 있을 때 Ctrl+B를 누르면 기본 브라우저에서 Bing 검색을 한다.
  - `*-boldkey` 장면마다 사용자 Chrome에 「にほｎ」 검색 탭이 열렸다. 조합 중인 글자도 페이지에서 지워졌다.
- 결과: ja 수가 0954와 똑같다 (브라우저마다 2/2/77).
  - ja 칸은 대부분 `harness`이고, 이유는 H1 `control "…にほｎ" != expected "…にほん"`이다. 새 IME가 마지막 `n`을 `ｎ`으로 남기기 때문이다.
  - 그래서 **ja는 0954와 비교해야 한다.** Lexical에 대해서는 거의 알려 주는 것이 없다.

## 알아 둘 것

- **중단한 첫 시도**: 03:16에 시작했다 (브랜치 `…-20261212-0316-pr1-full`).
  - 위 Bing 탭 문제로 chromium Records 41개쯤에서 멈췄다.
  - Records는 버렸다. 브랜치는 로컬에서만 지웠고 push한 적 없다.
  - 이 브랜치는 03:39에 다시 시작한 실행이다.
- **앞선 `results/win-desktop-7u6cr8b-20261212-0136-pr1` 브랜치의 `planned-fsm.json`이 덮어써졌다.**
  - 장면마다 run.mjs를 따로 불러서 plan 파일이 매번 덮어써졌다.
  - 그래서 마지막 장면 `fsm-list-inj-none` (3칸)만 들어 있다.
  - Records는 job마다 30개 모두 있다. 그 브랜치는 이미 push했고 고치지 않았다.
- **handback.mjs 로컬 수정 (커밋 안 함)**: 브랜치 이름에 접미사(`-pr1`, `-pr1-full`)가 붙을 수 있게 BRANCH_RE와 `init --suffix`를 고쳤다. 이번 push 뒤에 되돌린다.

## 바꾼 것 (되돌린 것)

| 무엇 | 상태 |
| --- | --- |
| `playground` | PR 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다. `harness-build.txt` = `build-playground-dev`. 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| `harness/tools/handback.mjs` | 이번 push 뒤 `git checkout`으로 로컬 수정을 되돌린다. |
| 일본어 예측 입력 | 이번 push 뒤 위 두 값을 지워 다시 켠다. 백업은 `out/imejp-before-pr1full.reg`. |
| 언어 목록의 ja-JP | 12-12 pr1 실행 때 추가했고 그대로 둔다. 전에는 ko, zh-Hans-CN이었다 (`out/languages-before-pr1.txt`). 빼려면 설정 > 시간 및 언어 > 언어. |
| 일본어 IME 버전 | 바꾸지 않았다 (새 IME). |
| 전에 있던 out/ 파일 | `out/prev-pr1/`로 옮겼다. |
