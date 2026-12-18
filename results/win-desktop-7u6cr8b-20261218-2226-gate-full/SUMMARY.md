> 시작 2026-12-18 22:26 (현지), 예상 끝 2026-12-19 약 03:53 (기준선 main-e9449ac-full 5시간 27분: chromium 76분, chrome 77분, msedge 78분, firefox 96분). 실제 끝 03:52.

# Lexical 실험 빌드 (main c588f1b54 + gate 스위치 tdiff,hold,nosuffix,nostart,gate 켬, v4b) fsm 전체 실행 (Windows)

조합 중 입력 처리를 바꾼 실험 빌드로 fsm 묶음 전체를 네 브라우저 job으로 돌렸다. 목적은 실험 코드가 Windows에서 글자·서식을 나쁘게 하는 칸이 있는지 기준선 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`(스위치 없는 main)과 비교하는 것이다. 방법과 조건은 기준선, `...-20261216-1914-m6-on-full`과 같다. 칸별 비교는 Mac이 한다.

## 빌드와 환경

- **playground = gate-v4b.** Mac에서 빌드한 `gate-v4b-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `48c76e1c6d27c40ed8ef811c8d3da7cb75252e97be0f57ba7b20d5d6210399d3`, 일치 확인). 압축의 `build/`를 `playground`로 썼다.
  - `harness-build.txt` 첫 줄 = `lexical c588f1b54 (main c588f1b54) + gate switch tdiff,hold,nosuffix,nostart,gate on (v4: tdiff 151e411f + emptybr 589859e3 + leaves 38006358 + withheld a8db7c59 + focus d697c744 + selfmt; lab log lines write to __zzlog, not __log), plain dev build from Mac 2026-12-18 v4b`. 바꾸지 않았다.
  - `grep -c __EXP playground/index.html` = 1 (스위치가 켜진 빌드).
- `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8` (main 커밋, 기록용. 실험 변경은 커밋되지 않은 상태로 빌드에 들어 있다). `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 하네스: `lab-zh` 클론, 로컬 브랜치 `win-zh-m6` (`9e43063 harness: record the target ranges of beforeinput events (rg)`) 그대로. `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과. `handback init --base win-zh-m6 --suffix gate-full`. Record의 `env.harnessCommit` = 9e43063.
- 시작 전 클론 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 시작할 때 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 5657fc6). `playground-main-5657fc6` 폴더는 없었으므로 그 이름으로 바꿔 두었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466 (기준선과 같음), 배율 100%, 모니터 2대.
- 브라우저: Chromium 153.0.8010.12, Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 155.0. **기준선과 모두 같다.**
- REPS=1. Node v24.21.0 (nvm, PATH 앞에).
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. ja-JP가 목록에서 빠져 있어서 다시 넣었다 (사용자 허락).
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093 (env.json, 기준선과 같음).
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). **기준선과 같은 조건이다.**

## 사전 확인 경위

1. 처음 받은 `gate-v4-playground-dev.zip` (sha256 `86fb4bea…08e1bff`)으로 chromium `fsm-empty-plain` ko 한 칸을 돌렸다. lexical 쪽이 `FATAL lexical: page.evaluate: TypeError: Cannot read properties of undefined (reading 'startsWith')`, 글자 `""`였다 (control `"한글 "`). 두 번 돌려 같았다. 원인은 빌드의 진단 기록 줄(`zzLog` 등)이 `window.__log`에 `t` 키 없는 항목을 넣어 하네스 `collect.js`의 `snapshot()`이 실패한 것이다. 고치지 않고 그 Record를 `results/win-desktop-7u6cr8b-20261218-2146-gate-precheck`로 올렸다.
2. Mac이 그 기록을 `__zzlog`로 옮긴 v4b를 만들었다 (스위치 논리는 v4와 같음). v4 `playground`를 지우고 v4b로 바꿨다.
3. v4b로 같은 칸 (`out/sanity-gate4b/`):
   - (a) control·lexical 모두 `"한글 "`, lexical trace `k:Process/229 s: u:ㅎ bi:insertCompositionText(ㅎ) …` (control과 같음), fatal/setupError 없음.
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
| chromium | 12-18 22:26–23:43 |
| chrome | –12-19 00:59 |
| msedge | –02:17 |
| firefox | –03:52 |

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

전체: 실행 940회, 칸 940개. pass 437, fail 78, flaky 0, inconclusive 0, harness 425. (기준선: pass 451, fail 64, harness 425.)

| 언어 | 브라우저 | pass | fail | harness |
| --- | --- | --- | --- | --- |
| ja | chromium / chrome / msedge (각각) | 2 | 2 | 77 |
| ja | firefox | 2 | 2 | 77 |
| ko | chromium / chrome / msedge (각각) | **53** | **6** | 18 |
| ko | firefox | **42** | **2** | 33 |
| zh | chromium / chrome / msedge (각각) | 58 | 13 | 6 |
| zh | firefox | 54 | 11 | 12 |

굵게 = 기준선과 다른 수 (기준선 ko chromium 계열 57/2/18, firefox 44/0/33).

### 기준선과 판정이 다른 칸 (참고, 글자 단위 비교는 Mac이 한다)

report의 칸 키별 verdict를 기준선(main-e9449ac-full)과 맞춰 보았다. 940칸 중 926칸 같음, 14칸 다름. 모두 ko이고 모두 pass→fail이다 (fail→pass 없음). 공통 모양: 두 번째 음절 `글`이 뒤 글자들 뒤로 밀린다.

| 장면 | 브라우저 | 기준선 글자 | 이번 글자 |
| --- | --- | --- | --- |
| fsm-boldedge-plain | chromium, chrome, msedge | `"abcd한글 ef"` | `"abcd한e f글"` |
| fsm-mid-inj-fmt | chromium, chrome, msedge, firefox | `"ab한글 cd"` | `"ab한c d글"` |
| fsm-mid-mid-boldclick | chromium, chrome, msedge, firefox | `"ab한글 cd"` | `"ab한c d글"` |
| fsm-mid-mid-boldkey | chromium, chrome, msedge | `"ab한글 cd"` | `"ab한c d글"` |

## beforeinput 대상 범위 (`rg`)

| job | beforeinput 수 | `rg` 키 있음 | `rg` 비어 있지 않음 | `rg` = [] | `rg` = null | rg 있는 Record |
| --- | --- | --- | --- | --- | --- | --- |
| windows-chromium | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-chrome | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-msedge | 1650 | 1650 | 1650 | 0 | 0 | 235/235 |
| windows-firefox | 1710 | 1710 | 1710 | 0 | 0 | 235/235 |

## 알아 둘 것

- ja는 기준선과 마찬가지로 대부분 `harness`이다 (새 IME가 마지막 `n`을 `ｎ`으로 남김).
- 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
- m6 실행의 `out/` 파일(console, records, zh, sanity)은 `out/prev-m6onfull/`로 옮겼다. 이번 사전 확인은 `out/sanity-gate/`, `out/sanity-gate2/` (v4), `out/sanity-gate4b/` (v4b).

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| `win-zh-m6` 브랜치 | 그대로 썼다. 지우지 않는다. 따로 푸시하지 않았다. `win-zh`, `fsm-scenes`, `harness`에는 푸시하지 않았다. |
| `results/...-20261218-2146-gate-precheck` | v4 사전 확인 실패 Record를 올린 브랜치 (사용자 허락으로 푸시). |
| `playground` | 시작할 때 main 빌드(5657fc6). `playground-main-5657fc6`으로 이름을 바꾸고 v4, 그다음 v4b를 넣었다. **이 커밋 직후 v4b를 지우고 `playground-main-5657fc6`을 다시 `playground`로 바꾼다.** |
| 3013 포트 서버 | 내가 띄운 서버. 이 커밋 직후 끈다. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다 (사용자 허락). 시작 전 상태 백업 `out/imejp-before-gate.reg`. **이 커밋 직후 두 값을 지운다** (전처럼). |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 허락). 이전 목록 `out/languages-before-gate.txt`. 그대로 둔다. |
| `harness/tools/handback.mjs` | 접미사(`--suffix`)를 쓰려고 로컬에서 고쳤다 (`init`의 run id, `BRANCH_RE`. 커밋 안 함). 이 push 뒤 `git checkout`으로 되돌린다. |
| 받은 파일 (zip) | 세션 임시 폴더에만 있다. |
| 체크아웃된 브랜치 | push 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
