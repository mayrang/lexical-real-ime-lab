> 시작 2026-12-18 12:35 (현지, 확인 장면), 본 실행 12:35:54 시작, 예상 끝 12:56 (72장면 × 약 15초 = 약 20분). 실제 끝 12:51.

# zone toy `pages-k` (Ctrl+B 키 처리 고친 판) Windows 실제 IME 측정 (WK)

`pages-k`는 아침의 `pages-t`에서 Ctrl+B 키 처리만 고친 판이다. `--only boldkey` 장면(대조 9 + 편집기 9)만 네 브라우저로 돌렸다. 글자와 굵게가 맞는지는 판정하지 않았다 (Mac이 한다).

## 받은 것

- `http://192.168.219.104:8765/zone-toy-win-k-20261218.zip`, sha256 `7113e82513908744598b518f84356da95c687284121428805df3365e7aab2b71` (일치 확인). 13247바이트.
- 내용: `toy-win/toy-run.mjs` (7802), `toy-win/pages-k/zone.html` (511), `toy-win/pages-k/zone.js` (28623).
  - `toy-run.mjs`는 아침(`zone-toy-win-20261218.zip`) 것과 바이트까지 같다. `zone.html`도 아침 `pages-t`와 같다. `zone.js`는 `pages-t`와 6줄 더함 / 2줄 뺌만 다르다.
- `toy-win/toy-run.mjs` → `harness/toy-run.mjs` 복사, `node --check` 통과. 이 폴더의 `toy-run.mjs`가 실행에 쓴 사본이다.
- `--only boldkey --list`: 18 scenes.

## 하네스와 환경

- 클론: `lab-zh` (아침과 같음). 시작 전 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만).
- 실행은 그 체크아웃에서 했다 (`harness/`는 `win-zh` 7b4f3db와 같음). 이 결과 브랜치는 `win-zh`(7b4f3db)에서 만들었다.
- 하네스 기존 파일은 고치지 않았다. 더한 파일은 `harness/toy-run.mjs` 하나 (커밋하지 않음).
- Node v24.21.0 (nvm, PATH 앞에). 설치는 모두 되어 있어서 건너뛰었다.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466, 화면 1920x1080.
- 브라우저 (Record의 `browserVersion`): Chromium 153.0.8010.12, Chrome 159.0.8154.59, Edge 159.0.4402.55, Firefox 155.0. 아침과 같다.
- 입력기: ko `0412` (2개), zh-Hans-CN `0804` (Microsoft Pinyin), ja `0411`. ja-JP는 아침에 다시 넣은 그대로 있었다. IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093.
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). 아침과 같은 조건이다 (사용자 승인으로 넣었다가 끝나고 지움).

## 확인 장면

`--langs ko --only ko-after-mid-boldkey --out out/toy-smoke-k`, chromium:

- `[WK-msime-chromium-ko-after-mid-boldkey-ctl-r1] FINAL ["ab한글 "] ERRS 0 SECS 14`
- `[WK-msime-chromium-ko-after-mid-boldkey-toy-r1] FINAL ["ab한:0|글 :1"] R1 0/0 ERRS 0 SECS 12`

toy 줄 FINAL = **`["ab한:0|글 :1"]`** (브리프에서 "고친 대로 된" 쪽으로 적은 값). ERROR, NOPLACE, 자모 분리 없음. 확인 장면 기록은 이 브랜치에 넣지 않았다.

## 돌린 방법

- 아침과 같다. job마다 `--langs ko,ja` 한 번, 같은 `--out`에 `--langs zh` 한 번.
- 콘솔 출력은 두 번을 이어서 `console-<job>.log` 하나에 남겼다. 각 실행 앞에 `### <명령> (pass N)`, 뒤에 `### exit N` 줄이 있다.
- ERROR가 없어서 다시 돈 명령은 없다. `STOP` 줄도 없다. 실행 중 스크립트와 페이지는 바꾸지 않았다.

| job | 명령 (+ `--langs ko,ja` / `--langs zh`) | 시간 (현지) |
| --- | --- | --- |
| toy-chromium-WK | `--browser chromium --pages toy-win/pages-k --tag WK --only boldkey` | 12:35–12:39 |
| toy-chrome-WK | `--browser chromium --channel chrome --pages toy-win/pages-k --tag WK --only boldkey` | –12:43 |
| toy-msedge-WK | `--browser chromium --channel msedge --pages toy-win/pages-k --tag WK --only boldkey` | –12:47 |
| toy-firefox-WK | `--browser firefox --pages toy-win/pages-k --tag WK --only boldkey` | –12:51 |

모든 실행의 종료 코드는 0이다.

## job별 수

`FINAL` / `ERROR` / `NOPLACE` / `R1` 수는 `console-<job>.log` 줄 수다. `R1 ≠ 0/0`은 `R1`이 붙은 줄(toy 장면) 가운데 `R1 0/0`이 아닌 줄이다.

| job | 장면 (Records) | ko | ja | zh | FINAL | ERROR | NOPLACE | R1 줄 | R1 ≠ 0/0 | ERRS > 0 | 브라우저 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| toy-chromium-WK | 18 | 6 | 6 | 6 | 18 | 0 | 0 | 9 | 0 | 0 | Chromium 153.0.8010.12 |
| toy-chrome-WK | 18 | 6 | 6 | 6 | 18 | 0 | 0 | 9 | 0 | 0 | Chrome 159.0.8154.59 |
| toy-msedge-WK | 18 | 6 | 6 | 6 | 18 | 0 | 0 | 9 | 0 | 0 | Edge 159.0.4402.55 |
| toy-firefox-WK | 18 | 6 | 6 | 6 | 18 | 0 | 0 | 9 | 0 | 0 | Firefox 155.0 |

합계 72장면, Records 72개. Record의 `placed`가 false인 것 0개.

참고 (판정 아님): 네 브라우저의 FINAL 줄 72개는 브라우저 이름을 빼면 모두 같은 값이다.

## 알아 둘 것

- 가린 창, 알림, 멈춤 없음. 다시 돌린 장면 없음.

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 실행 뒤 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-zonetoy-k.reg`. 끝냈다. |
| 언어 목록 | 바꾸지 않았다 (ko, zh-Hans-CN, ja). |
| `harness/toy-run.mjs`, `toy-win/` | 작업 폴더에 더했다. 이 커밋 뒤 지운다 (사본은 이 폴더에 있음). |
| `out/toy-smoke-k` | 확인 장면 기록. 이 커밋 뒤 지운다. |
| `out/` 의 실행 파일 | `records-toy-*-WK`, `console-toy-*-WK.log`, `toy-k-progress.txt`, `winkeys-toy-k.log`는 `out/`(gitignore)에 남겨 둔다. |
| 결과 브랜치 | `results/win-desktop-7u6cr8b-20261218-1235-zone-toy-k` (`win-zh`에서). 이 브랜치만 푸시한다 (사용자가 미리 허락). |
| 체크아웃된 브랜치 | 푸시 뒤 시작할 때의 브랜치(`results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`)로 돌려 둔다. |
| 받은 zip | 세션 임시 폴더에만 있다. |
