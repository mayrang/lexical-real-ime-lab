> 시작 2026-12-18 09:57 (현지), 예상 끝 2026-12-18 12:37 (646장면 × 약 15초 = 약 2시간 40분). 실제 끝 12:14.

# zone toy 편집기 Windows 실제 IME 측정 (WT / WO)

작은 편집기 페이지(zone toy)를 실제 Microsoft 입력기로 쟀다. 하네스의 Windows 키 입력 부분(`drivers/windows.mjs` + `native/winkeys.exe`, `serve.mjs`)만 썼다. Lexical 플레이그라운드는 쓰지 않았다. `pages-t` = 새 읽기 함수(태그 WT), `pages-o` = 12-17 읽기 함수(태그 WO). 글자가 맞는지는 판정하지 않았다 (Mac이 한다).

## 받은 것

- `http://192.168.219.104:8765/zone-toy-win-20261218.zip`, sha256 `482b47b169831d80350bb492e015b3833bd3acf94788b4b307f2068edb6c65f6` (일치 확인). 22411바이트.
- 내용: `toy-win/toy-run.mjs` (7802), `toy-win/pages-t/zone.html` (511), `toy-win/pages-t/zone.js` (27685), `toy-win/pages-o/zone.html` (511), `toy-win/pages-o/zone.js` (25471).
- `toy-win/toy-run.mjs` → `harness/toy-run.mjs` 복사. 두 파일 해시 같음. `node --check` 통과. 이 폴더의 `toy-run.mjs`가 실행에 쓴 사본이다.
- `--list`: WT 128 scenes, WO(`--modes toy`) 67 scenes.

## 하네스와 환경

- 클론: `lab-zh`. 시작 전 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만. WINDOWS-LOCAL.md에 적힌 대로).
- 실행은 그 체크아웃에서 했다. 그 브랜치의 `harness/`는 `win-zh`(7b4f3db)와 같다 (`win-zh`가 조상이고, 그 뒤 커밋은 `results/`만 더함). 이 결과 브랜치는 `win-zh`(7b4f3db)에서 만들었다.
- 하네스 기존 파일은 고치지 않았다. 더한 파일은 `harness/toy-run.mjs` 하나 (커밋하지 않음, 사본만 여기에).
- Node v24.21.0 (nvm, PATH 앞에). `npm ci`, `winkeys.exe`는 이미 있어서 건너뛰었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466, 화면 1920x1080 (`winkeys --info`).
- 브라우저 (Record의 `browserVersion`): Chromium 153.0.8010.12, Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 155.0. 지난 실행(12-16)과 같다.
- 입력기 (`Get-WinUserLanguageList`): ko `0412:{A028AE76…}{B5FE1F02…}`, `0412:{1BB25C39…}{B337C844…}` / zh-Hans-CN `0804:{81D4E9C9…}{FA550B04…}` / ja `0411:{03B5835F…}{A76C93D9…}`. `winkeys --info` 배열: `0x04120412 0x08040804 0x04110411`.
- IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093.
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). 지난번 SUMMARY와 같은 조건이다.
- 시작할 때 ja-JP가 또 언어 목록에서 빠져 있었다 (ko, zh-Hans-CN만). 사용자 승인으로 다시 넣었다.

## 확인 장면

- ko (`--langs ko --only ko-after-plain`, `out/toy-smoke`):
  - `[WT-msime-chromium-ko-after-plain-ctl-r1] FINAL ["ab한글 "] ERRS 0 SECS 13`
  - `[WT-msime-chromium-ko-after-plain-toy-r1] FINAL ["ab한글 :0"] R1 0/0 ERRS 0 SECS 11`
- ja (`--langs ja --only ja-after-plain`):
  - `[WT-msime-chromium-ja-after-plain-ctl-r1] FINAL ["abにほｎ"] ERRS 0 SECS 12`
  - `[WT-msime-chromium-ja-after-plain-toy-r1] FINAL ["abにほｎ:0"] R1 0/0 ERRS 0 SECS 11`
  - 끝 글자가 `ん`이 아니라 전각 `ｎ`이다. 지난 fsm 실행에서도 본 것 ("새 IME가 마지막 `n`을 `ｎ`으로 남김"). 멈출 조건(자모 분리, NOPLACE, ERROR)이 아니어서 그대로 진행했다. 판정은 하지 않는다.
- 확인 장면 기록은 이 브랜치에 넣지 않았다.

## 돌린 방법

- 지난 fsm 실행들처럼 zh를 따로 돌렸다. job마다 `--langs ko,ja` 한 번, 같은 `--out`에 `--langs zh` 한 번. 합치는 스크립트는 필요 없었다 (기록 이름이 겹치지 않음).
- 콘솔 출력은 두 번을 이어서 `console-<job>.log` 하나에 남겼다. 각 실행 앞에 `### <명령> (pass N)`, 뒤에 `### exit N` 줄이 있다.
- ERROR가 있으면 그 명령만 한 번 더 돌리게 했지만, ERROR가 없어서 다시 돈 명령은 없다. `STOP` 줄도 없다.
- 실행 중 스크립트와 페이지는 바꾸지 않았다.

| job | 명령 (+ `--langs ko,ja` / `--langs zh`) | 시간 (현지) |
| --- | --- | --- |
| toy-chromium-WT | `--browser chromium --pages toy-win/pages-t --tag WT` | 09:57–10:23 |
| toy-chrome-WT | `--browser chromium --channel chrome --pages toy-win/pages-t --tag WT` | –10:48 |
| toy-msedge-WT | `--browser chromium --channel msedge --pages toy-win/pages-t --tag WT` | –11:14 |
| toy-firefox-WT | `--browser firefox --pages toy-win/pages-t --tag WT` | –11:45 |
| toy-chromium-WO | `--browser chromium --pages toy-win/pages-o --tag WO --modes toy` | –11:58 |
| toy-firefox-WO | `--browser firefox --pages toy-win/pages-o --tag WO --modes toy` | –12:14 |

모든 실행의 종료 코드는 0이다.

## job별 수

`FINAL` / `ERROR` / `NOPLACE` / `R1` 수는 `console-<job>.log` 줄 수다. `R1 ≠ 0/0`은 `R1`이 붙은 줄(toy 장면) 가운데 `R1 0/0`이 아닌 줄이다. `ERRS > 0`은 페이지 오류가 기록된 줄이다.

| job | 장면 (Records) | ko | ja | zh | FINAL | ERROR | NOPLACE | R1 줄 | R1 ≠ 0/0 | ERRS > 0 | 브라우저 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| toy-chromium-WT | 128 | 45 | 45 | 38 | 128 | 0 | 0 | 67 | 0 | 0 | Chromium 153.0.8010.12 |
| toy-chrome-WT | 128 | 45 | 45 | 38 | 128 | 0 | 0 | 67 | 0 | 0 | Chrome 159.0.8154.59 |
| toy-msedge-WT | 128 | 45 | 45 | 38 | 128 | 0 | 0 | 67 | 0 | 0 | Edge 159.0.4402.55 |
| toy-firefox-WT | 128 | 45 | 45 | 38 | 128 | 0 | 0 | 67 | 0 | 0 | Firefox 155.0 |
| toy-chromium-WO | 67 | 24 | 24 | 19 | 67 | 0 | 0 | 67 | 0 | 0 | Chromium 153.0.8010.12 |
| toy-firefox-WO | 67 | 24 | 24 | 19 | 67 | 0 | 0 | 67 | 0 | 0 | Firefox 155.0 |

합계 646장면, Records 646개. Record의 `placed`가 false인 것 0개.

## 알아 둘 것

- 가린 창, 알림, 멈춤 없음. 다시 돌린 장면 없음.
- 실행 시간은 장면당 약 11–13초라서 예상보다 23분 일찍 끝났다.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 승인). 그대로 둔다. 이전 목록 `out/languages-before-zonetoy.txt` (`ko`, `zh-Hans-CN`). |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 실행 뒤 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-zonetoy.reg`. 끝냈다. |
| `harness/toy-run.mjs`, `toy-win/` | 작업 폴더에 더했다. 이 커밋 뒤 지운다 (사본은 이 폴더에 있음). |
| `out/toy-smoke` | 확인 장면 기록. 이 커밋 뒤 지운다. |
| `out/` 의 실행 파일 | `records-toy-*`, `console-toy-*.log`, `toy-progress.txt`, `winkeys-toy.log`는 `out/`(gitignore)에 남겨 둔다. |
| 결과 브랜치 | `results/win-desktop-7u6cr8b-20261218-0957-zone-toy` (`win-zh`에서). 이 브랜치만 푸시한다 (사용자가 미리 허락). |
| 체크아웃된 브랜치 | 푸시 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
| 받은 zip | 세션 임시 폴더에만 있다. |
