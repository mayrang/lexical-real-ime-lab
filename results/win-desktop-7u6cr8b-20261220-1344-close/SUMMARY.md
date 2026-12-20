> 시작 2026-12-20 13:44 (현지), 예상 끝 2026-12-20 14:24 (144장면 × 약 15초 = 약 40분). 실제 끝 14:17.

# 닫기 실험 Windows 실제 IME 측정 (CW)

Lexical이 없는 맨 편집 칸(`close.html`)에서, 조합 중에 페이지가 한 가지 일을 했을 때를 실제 Microsoft 입력기로 기록했다. 글자가 맞는지, 조합이 끝났는지는 판정하지 않았다 (Mac이 한다).

## 받은 것

- `http://192.168.219.104:8765/close-win-20261220.zip`, sha256 `0315c54e59e909e048daab6a874529bd70355e2e84bc8babec0eee1abf5a8d01` (일치 확인). 6066바이트.
- 내용: `close-win/close-run.mjs` (6068), `close-win/pages/close.html` (6972). 이 폴더의 두 파일이 실행에 쓴 사본이다.
- `harness/close-run.mjs`로 복사, `node --check` 통과. `--list` 마지막 줄 `36 scenes`.

## 하네스와 환경

- 클론: `lab-zh`. 시작 전 상태: 브랜치 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`, 마지막 커밋 `7c816b3 results: DONE`, 추적 파일 변경 없음 (추적 안 되는 `playground/`, `harness/native/winkeys.exe`만, 12-18과 같음).
- 실행은 그 체크아웃에서 했다 (`harness/`는 `win-zh`와 같음). 이 결과 브랜치는 `win-zh`에서 만들었다.
- 하네스 기존 파일과 playground는 고치지 않았다. 설치는 되어 있어서 건너뛰었다. Node v24.21.0.
- 기계: DESKTOP-7U6CR8B, Windows 10.0.19045.6466, 화면 1920x1080.
- 브라우저 (Record의 `browserVersion`): Chromium 153.0.8010.12, Chrome 159.0.8154.110, Edge 159.0.4402.55, Firefox 155.0. **Chrome만 12-18(159.0.8154.59)과 다르다.**
- 입력기: ko `0412` (2개), zh-Hans-CN `0804` (Microsoft Pinyin), ja `0411`. IME DLL: ko imkrapi 10.0.19041.5794, ja IMJPAPI 10.0.19041.6093.
- 일본어 IME: 새 Microsoft IME, 예측 입력 끔 (`PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`). 12-18과 같은 조건이다.
- 시작할 때 ja-JP가 언어 목록에서 빠져 있어서 사용자 승인으로 다시 넣었다.

## 확인 장면

`out/close-smoke`, chromium, 13:44:

- `[CW-msime-chromium-ja-none-r1] FINAL ["abにほｎ"] FIRED true STARTS 1 ENDS 1 ERRS 0 SECS 14`
- `[CW-msime-chromium-ja-undo-r1] FINAL ["abにほｎ"] FIRED true STARTS 2 ENDS 1 ERRS 0 SECS 14`

`none`의 끝 글자가 브리프의 `ん`이 아니라 전각 `ｎ`이다. 12-18의 ja 확인 장면도 `abにほｎ`이었다. 멈출 조건(로마자 그대로, `FIRED false`, `NOPLACE`, `ERROR`)이 아니어서 진행했다. 확인 장면 기록은 이 브랜치에 넣지 않았다.

## 돌린 방법

- 12-18과 같다. job마다 `--langs ko,ja` 한 번, 같은 `--out`에 `--langs zh` 한 번. 콘솔 출력은 이어서 `console-<job>.log` 하나에 남겼다 (`### <명령> (pass N)`, `### exit N` 줄을 더함).
- 모든 종료 코드 0. ERROR와 `STOP`이 없어서 다시 돌린 명령은 없다. 실행 중 스크립트와 페이지는 바꾸지 않았다.

| job | 시간 (현지) |
| --- | --- |
| close-chromium | 13:44–13:52 |
| close-chrome | 13:52–14:00 |
| close-msedge | 14:00–14:08 |
| close-firefox | 14:08–14:17 |

## job별 수

`FINAL` / `ERROR` / `NOPLACE` / `FIRED false` / `STOP` 은 `console-<job>.log` 줄 수다. `ERRS > 0`은 페이지 오류가 기록된 FINAL 줄이다.

| job | 장면 (Records) | ko | ja | zh | FINAL | ERROR | NOPLACE | FIRED false | ERRS > 0 | STOP | 브라우저 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| close-chromium | 36 | 12 | 12 | 12 | 36 | 0 | 0 | 0 | 0 | 0 | 153.0.8010.12 |
| close-chrome | 36 | 12 | 12 | 12 | 36 | 0 | 0 | 0 | 0 | 0 | 159.0.8154.110 |
| close-msedge | 36 | 12 | 12 | 12 | 36 | 0 | 0 | 0 | 0 | 0 | 159.0.4402.55 |
| close-firefox | 36 | 12 | 12 | 12 | 36 | 0 | 0 | 0 | 6 | 0 | 155.0 |

합계 144장면, Records 144개. `placed`가 false인 것 0개. `METHOD_SKIPPED` / `M_skip` / `M_error`가 로그에 있는 Record 0개.

## 알아 둘 것: Firefox `node` 장면의 로그에 빠진 줄

- `ERRS > 0` 6줄은 모두 close-firefox의 `node` 장면이다 (ko 1개씩, ja 3개씩, zh 4개씩). 오류는 모두 `TypeError: can't access property "childNodes", n.parentNode is null`.
- r1 세 개의 로그를 보면, 페이지가 노드를 바꾼 뒤 일부 `beforeinput`이 로그에 없고, 그 수가 오류 수와 같다. `close.html`의 `path()`가 문서에서 떨어진 노드를 만나 예외를 내서 그 `beforeinput`을 적지 못한 것으로 보인다 (`getTargetRanges()` 쪽으로 추정, 따로 확인하지 않음).
- 그러니 이 여섯 Record에서 "`beforeinput`이 없다"를 브라우저가 보내지 않았다는 뜻으로 읽으면 안 된다.

## 방법 × 언어별 FINAL

칸마다 `r<n>` / FINAL 값 그대로 / FIRED / STARTS/ENDS. `console-<job>.log`에서 옮겼다.

### close-chromium

| 방법 | ko | ja | zh |
| --- | --- | --- | --- |
| none | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretsame | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretstart | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| blur | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにｈおｎ"]` true 2/2<br>r2 `["abにｈおｎ"]` true 2/2 | r1 `["abni好"]` true 2/2<br>r2 `["abni好"]` true 2/2 |
| node | r1 `["ab한한글 "]` true 2/1<br>r2 `["ab한한글 "]` true 2/1 | r1 `["abにｈにほｎ"]` true 2/1<br>r2 `["abにｈにほｎ"]` true 2/1 | r1 `["abni你好"]` true 2/1<br>r2 `["abni你好"]` true 2/1 |
| undo | r1 `["ab한글 "]` true 2/1<br>r2 `["ab한글 "]` true 2/1 | r1 `["abにほｎ"]` true 2/1<br>r2 `["abにほｎ"]` true 2/1 | r1 `["ab你好"]` true 2/1<br>r2 `["ab你好"]` true 2/1 |

### close-chrome

| 방법 | ko | ja | zh |
| --- | --- | --- | --- |
| none | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretsame | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretstart | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| blur | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにｈおｎ"]` true 2/2<br>r2 `["abにｈおｎ"]` true 2/2 | r1 `["abni好"]` true 2/2<br>r2 `["abni好"]` true 2/2 |
| node | r1 `["ab한한글 "]` true 2/1<br>r2 `["ab한한글 "]` true 2/1 | r1 `["abにｈにほｎ"]` true 2/1<br>r2 `["abにｈにほｎ"]` true 2/1 | r1 `["abni你好"]` true 2/1<br>r2 `["abni你好"]` true 2/1 |
| undo | r1 `["ab한글 "]` true 2/1<br>r2 `["ab한글 "]` true 2/1 | r1 `["abにほｎ"]` true 2/1<br>r2 `["abにほｎ"]` true 2/1 | r1 `["ab你好"]` true 2/1<br>r2 `["ab你好"]` true 2/1 |

### close-msedge

| 방법 | ko | ja | zh |
| --- | --- | --- | --- |
| none | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretsame | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretstart | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| blur | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにｈおｎ"]` true 2/2<br>r2 `["abにｈおｎ"]` true 2/2 | r1 `["abni好"]` true 2/2<br>r2 `["abni好"]` true 2/2 |
| node | r1 `["ab한한글 "]` true 2/1<br>r2 `["ab한한글 "]` true 2/1 | r1 `["abにｈにほｎ"]` true 2/1<br>r2 `["abにｈにほｎ"]` true 2/1 | r1 `["abni你好"]` true 2/1<br>r2 `["abni你好"]` true 2/1 |
| undo | r1 `["ab한글 "]` true 2/1<br>r2 `["ab한글 "]` true 2/1 | r1 `["abにほｎ"]` true 2/1<br>r2 `["abにほｎ"]` true 2/1 | r1 `["ab你好"]` true 2/1<br>r2 `["ab你好"]` true 2/1 |

### close-firefox

| 방법 | ko | ja | zh |
| --- | --- | --- | --- |
| none | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretsame | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| caretstart | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |
| blur | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにｈおｎ"]` true 2/2<br>r2 `["abにｈおｎ"]` true 2/2 | r1 `["abni好"]` true 2/2<br>r2 `["abni好"]` true 2/2 |
| node | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにｈ"]` true 1/1<br>r2 `["abにｈ"]` true 1/1 | r1 `["abni"]` true 1/1<br>r2 `["abni"]` true 1/1 |
| undo | r1 `["ab한글 "]` true 2/2<br>r2 `["ab한글 "]` true 2/2 | r1 `["abにほｎ"]` true 1/1<br>r2 `["abにほｎ"]` true 1/1 | r1 `["ab你好"]` true 1/1<br>r2 `["ab你好"]` true 1/1 |

## 이 일로 바꾼 것

| 무엇 | 상태 |
| --- | --- |
| 언어 목록 | ja-JP를 다시 넣었다 (사용자 승인). 그대로 둔다. 이전 목록 `out/languages-before-close.txt` (`ko`, `zh-Hans-CN`). |
| 일본어 예측 입력 | 두 값을 0으로 넣었다가 실행 뒤 **지웠다** (시작 전에는 값이 없었다 = 켜짐). 백업 `out/imejp-before-close.reg`. 끝냈다. |
| `harness/close-run.mjs`, `close-win/`, `out/close-smoke` | 작업 폴더에 더했다. 푸시 뒤 지운다. |
| `out/`의 실행 파일 | `records-close-*`, `console-close-*.log`, `close-progress.txt`, `winkeys-close.log` 등은 `out/`(gitignore)에 남겨 둔다. |
| 결과 브랜치 | `results/win-desktop-7u6cr8b-20261220-1344-close` (`win-zh`에서). 이 브랜치만 푸시한다 (사용자가 미리 허락). |
| 체크아웃된 브랜치 | 푸시 뒤 시작할 때의 브랜치로 돌려 둔다. |
