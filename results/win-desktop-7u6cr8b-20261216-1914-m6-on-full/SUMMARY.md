> 시작 2026-12-16 19:15 (현지), 예상 끝 2026-12-17 약 00:42 (지난번 main-e9449ac-full 기준 5시간 27분: chromium 76분, chrome 77분, msedge 78분, firefox 96분). 실제 끝 00:43.

# Lexical 실험 빌드 (main c588f1b54 + M6 스위치 u,us,a7 켬) fsm 전체 실행 (Windows)

조합 시작 조건을 바꾼 실험 빌드로 fsm 묶음 전체를 네 브라우저 job으로 돌렸다. 목적은 (1) 실험 코드가 다른 칸을 나쁘게 하는지 기준선 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`과 비교, (2) `beforeinput`의 `getTargetRanges()`를 Windows에서 기록하는 것이다. 방법과 조건은 기준선과 같다. 칸별 비교는 Mac이 한다.

## 빌드와 환경

- playground: Mac에서 빌드한 `m6-u-us-a7-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `1dfd28decb50f0e0c89a26b66dce97ca1ba49d56562177f028dac791b681190d`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + M6 switch u,us,a7 on, plain dev build from Mac 2026-12-16`. 바꾸지 않았다.
  - `grep -c __SMAP playground/index.html` = 1 (스위치가 켜진 빌드).
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (main 커밋, 기록용). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론. 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 하네스 패치: `m6-harness-trace.patch` (sha256 `2afaa3ec919422c993e4feade8676a2b23dd75a1417844ecae2e2157526367be`, 일치 확인). `win-zh`(7b4f3db)에서 새 로컬 브랜치 `win-zh-m6`을 만들고 (전에 없었음) `git apply --check` 통과 후 `git am`으로 얹었다 → `9e43063 harness: record the target ranges of beforeinput events (rg)`. 바뀐 파일은 `harness/page/collect.js`, `harness/test/fsm.test.mjs` 둘뿐이다. `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과.
  - `handback init --base win-zh-m6 --suffix m6-on-full`. Record의 `env.harnessCommit` = 9e43063.
- 시작할 때 `playground`는 main 빌드였다 (`harness-build.txt` = `build-playground-dev`, 5657fc6). `playground-main-5657fc6`이라는 폴더는 없었으므로 그 이름으로 바꿔 두었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (기준선과 같음), 배율 100%, 모니터 2대.
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 155.0. **기준선과 모두 같다.**
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. 이번에는 ja-JP가 이미 목록에 있었다.
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093 (env.json).
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준선과 같은 조건이다.**

## 사전 확인

chromium, `--scen fsm-empty-plain --langs ko` (`out/sanity-m6on/`):
- (a) control·lexical 모두 `"한글 "`, trace `k:Process/229 s: u:ㅎ bi:insertCompositionText(ㅎ) …` (정상 조합), fatal/setupError 없음.
- (b) `env.lexicalBuild` = 위 첫 줄과 같음.
- (c) `lexical.extra.events`의 `beforeinput` 9개 모두 `rg` 키가 있고 비어 있지 않음.

## 돌린 방법

기준선과 같다. job마다:
1. `run.mjs --group fsm --reps 1 --langs ko,ja`
2. `--langs zh`를 다른 폴더(`out/zh-<job>`)에 돌린다.
3. 스크래치 스크립트 `merge-zh.mjs`(기준선과 같은 파일)로 zh Records와 `planned-fsm.json`을 `records-<job>`에 합친다.
4. `handback add --no-push`. 끝에 한 번 push했다.

| job | 시간 (현지) |
| --- | --- |
| chromium | 12-16 19:14–20:31 |
| chrome | –21:49 |
| msedge | –23:07 |
| firefox | –12-17 00:43 |

run.mjs 종료 코드는 모두 0이다 (console-*.log의 `### exit` 줄).

## job별 칸 수

| job | 계획 | skip | Records | ko | ja | zh | FATAL | SETUP | 주입 칸 | 주입 composing:false |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-chrome | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-msedge | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |
| windows-firefox | 235 | 0 | 235 | 77 | 81 | 77 | 0 | 0 | 45 | 0 |

주입 칸 합계 180, `lexical.extra.inject.composing === false` 0.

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

참고: report의 칸 키별 verdict를 기준선(main-e9449ac-full)과 맞춰 보았다. 940칸 모두 같다 (다른 칸 0개). 글자 단위 비교는 Mac이 한다.

## beforeinput 대상 범위 (`rg`)

`lexical.extra.events` 중 `t === 'beforeinput'` 항목.

| job | beforeinput 수 | `rg` 키 있음 | `rg` 비어 있지 않음 | `rg` = [] | `rg` = null | rg 있는 Record |
| --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-chrome | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-msedge | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-firefox | 1710 | 1710 | 1710 | 0 | 0 | 235/235 |

## 알아 둘 것

- ja는 기준선과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
- 기준선 실행의 `out/` 파일(console, records, zh)은 `out/prev-main9449full/`로 옮겼다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `win-zh-m6` 브랜치 | 새로 만들었다 (win-zh + 패치 9e43063). 지우지 않는다. 따로 푸시하지 않았다 (이 결과 브랜치의 조상으로만 올라감). `win-zh`, `fsm-scenes`, `harness`에는 푸시하지 않았다. |
| `playground` | 시작할 때 main 빌드(5657fc6, `build-playground-dev`)였다. `playground-main-5657fc6`으로 이름을 바꾸고 실험 빌드를 넣었다. **끝나고 실험 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꿨다.** 이 커밋 전에 끝냈다. |
| 3013 포트 서버 | 내가 띄운 서버를 껐다. 끝냈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-m6on.reg`. 끝냈다. |
| 언어 목록 | 바꾸지 않았다 (ko, zh-Hans-CN, ja 그대로). 기록 `out/languages-before-m6on.txt`. |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 전에 있던 out/ 파일 | 기준선 것은 `out/prev-main9449full/`. 이번 사전 확인은 `out/sanity-m6on/`. |
| 받은 파일 (패치, zip) | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
