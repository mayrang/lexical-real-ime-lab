# SUMMARY: win-desktop-7u6cr8b-20261212-0136-pr1

**PR1 (`pr1-format-composition`) 빌드 시험.** `fsm` 그룹의 주입 장면 10개만, REPS=1, `--langs ko,ja,zh`, 브라우저 job 4개.
같은 PC에서 main(5657fc6)으로 돌린 `results/win-desktop-7u6cr8b-20261211-0954`(ko, ja), `-1336`(zh)과 비교한다.

- 플레이그라운드: Mac에서 만든 개발 빌드 `pr1-playground-dev.zip` (sha256 `b1c85f7d12ff95c8df0e0aa731ad66a8e2d8b005240dc2d44e2fdccb71f587b8`, 일치 확인). Windows에서 Lexical을 빌드하지 않았다.
- `LEXICAL_COMMIT=3cebec5ce13085ab625409570da2bee8fad0a283`은 PR 브랜치의 **기준 커밋**이다. 빌드에는 **커밋되지 않은 PR 변경이 들어 있다.** Record의 `lexicalCommit`만 보고 이 빌드를 upstream 3cebec5ce와 같다고 보면 안 된다. `playground/harness-build.txt`: `pr1-format-composition dev build from Mac, base 3cebec5ce`.
- 하네스: 브랜치 `win-zh` 7b4f3db (중국어 드라이버 포함). `env.harnessCommit`도 7b4f3db.

## 1. 결과 요약

- **Firefox에서 글자가 두 번 들어가는 현상이 사라졌다.** main에서는 `inj-fmt` Firefox 15칸이 모두 두 번 들어갔다 (`한한글 `, `にほｎにほｎ`, `你好你好`). PR1에서는 15칸 모두 한 번만 들어간다.
- Chromium, Chrome, Edge는 main과 PR1이 똑같다 (모든 칸 정상).
- `inj-fmt`와 `inj-none`의 최종 글자가 120칸 전부에서 같다.
- 120 Record 모두 `lexical.extra.inject.composing` = `true`. `false`는 0개.
- `inj-fmt` 60개: `ran:true, handled:true, noop:false`. `inj-none` 60개: `ran:false, noop:true`.

## 2. 표: PR1 (각 칸 = `inj-fmt` 최종 글자 / `inj-none` 최종 글자, `lexical.after.text`)

| 장면 | 언어 | chromium | chrome | msedge | firefox |
|---|---|---|---|---|---|
| empty | ko | `한글 ` / `한글 ` | `한글 ` / `한글 ` | `한글 ` / `한글 ` | `한글 ` / `한글 ` |
| empty | ja | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` |
| empty | zh | `你好` / `你好` | `你好` / `你好` | `你好` / `你好` | `你好` / `你好` |
| after | ko | `ab한글 ` / `ab한글 ` | `ab한글 ` / `ab한글 ` | `ab한글 ` / `ab한글 ` | `ab한글 ` / `ab한글 ` |
| after | ja | `abにほｎ` / `abにほｎ` | `abにほｎ` / `abにほｎ` | `abにほｎ` / `abにほｎ` | `abにほｎ` / `abにほｎ` |
| after | zh | `ab你好` / `ab你好` | `ab你好` / `ab你好` | `ab你好` / `ab你好` | `ab你好` / `ab你好` |
| mid | ko | `ab한글 cd` / `ab한글 cd` | `ab한글 cd` / `ab한글 cd` | `ab한글 cd` / `ab한글 cd` | `ab한글 cd` / `ab한글 cd` |
| mid | ja | `abにほｎcd` / `abにほｎcd` | `abにほｎcd` / `abにほｎcd` | `abにほｎcd` / `abにほｎcd` | `abにほｎcd` / `abにほｎcd` |
| mid | zh | `ab你好cd` / `ab你好cd` | `ab你好cd` / `ab你好cd` | `ab你好cd` / `ab你好cd` | `ab你好cd` / `ab你好cd` |
| newpara | ko | `ab\n한글 ` / `ab\n한글 ` | `ab\n한글 ` / `ab\n한글 ` | `ab\n한글 ` / `ab\n한글 ` | `ab\n한글 ` / `ab\n한글 ` |
| newpara | ja | `ab\nにほｎ` / `ab\nにほｎ` | `ab\nにほｎ` / `ab\nにほｎ` | `ab\nにほｎ` / `ab\nにほｎ` | `ab\nにほｎ` / `ab\nにほｎ` |
| newpara | zh | `ab\n你好` / `ab\n你好` | `ab\n你好` / `ab\n你好` | `ab\n你好` / `ab\n你好` | `ab\n你好` / `ab\n你好` |
| list | ko | `한글 ` / `한글 ` | `한글 ` / `한글 ` | `한글 ` / `한글 ` | `한글 ` / `한글 ` |
| list | ja | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` | `にほｎ` / `にほｎ` |
| list | zh | `你好` / `你好` | `你好` / `你好` | `你好` / `你好` | `你好` / `你好` |

일본어 끝 글자 `ｎ`(전각)은 main에서도 같다. 하네스 명목값이며 보정하지 않았다.

## 3. 비교: main 5657fc6 (같은 PC, 같은 장면, 0954 / 1336 브랜치의 Record)

chromium, chrome, msedge 열은 위 표와 한 글자도 다르지 않다. Firefox 열만 다르다:

| 장면 | 언어 | firefox main (fmt / none) | firefox PR1 (fmt / none) |
|---|---|---|---|
| empty | ko | `한한글 ` / `한글 ` | `한글 ` / `한글 ` |
| empty | ja | `にほｎにほｎ` / `にほｎ` | `にほｎ` / `にほｎ` |
| empty | zh | `你好你好` / `你好` | `你好` / `你好` |
| after | ko | `ab한한글 ` / `ab한글 ` | `ab한글 ` / `ab한글 ` |
| after | ja | `abにほｎにほｎ` / `abにほｎ` | `abにほｎ` / `abにほｎ` |
| after | zh | `ab你好你好` / `ab你好` | `ab你好` / `ab你好` |
| mid | ko | `ab한한글 cd` / `ab한글 cd` | `ab한글 cd` / `ab한글 cd` |
| mid | ja | `abにほｎにほｎcd` / `abにほｎcd` | `abにほｎcd` / `abにほｎcd` |
| mid | zh | `ab你好你好cd` / `ab你好cd` | `ab你好cd` / `ab你好cd` |
| newpara | ko | `ab\n한한글 ` / `ab\n한글 ` | `ab\n한글 ` / `ab\n한글 ` |
| newpara | ja | `ab\nにほｎにほｎ` / `ab\nにほｎ` | `ab\nにほｎ` / `ab\nにほｎ` |
| newpara | zh | `ab\n你好你好` / `ab\n你好` | `ab\n你好` / `ab\n你好` |
| list | ko | `한한글 ` / `한글 ` | `한글 ` / `한글 ` |
| list | ja | `にほｎにほｎ` / `にほｎ` | `にほｎ` / `にほｎ` |
| list | zh | `你好你好` / `你好` | `你好` / `你好` |

REPS=1이라 칸마다 한 번씩만 쟀다. 굵게 서식이 실제로 적용됐는지는 이 표에서 보지 않았다 (Record의 `lexical.after`에 있다).

## 4. 컴퓨터와 환경

- `DESKTOP-7U6CR8B`, Windows 10 Pro 10.0.19045.6456, 화면 배율 100%, 모니터 2개 (주 화면 1920x1080).
- 입력기 (`Get-WinUserLanguageList`, 실행 시점): `ko` (0412, TIP 2개: `{A028AE76-…}`, `{1BB25C39-…}`), `zh-Hans-CN` (0804 `{81D4E9C9-…}` Microsoft Pinyin), `ja` (0411 `{03B5835F-…}` Microsoft IME). 목록에 다른 회사 IME는 보이지 않는다.
- `env.json`의 `imeVersions`에는 ko, ja만 있다 (도구가 zh DLL 버전을 모으지 않는다). Windows 빌드는 1336 실행과 같다 (10.0.19045.6456).
- 브라우저: Chromium (Playwright) 153.0.8010.12, Chrome 158.0.8127.109, Edge 158.0.4370.61, Firefox (Playwright) 155.0.
- Node: 실행과 handback은 nvm의 v24.21.0 (PATH 앞에 넣음). §7 확인은 PATH 기본값 v20.11.1로 돌렸다.

## 5. job별

모든 job: 계획 30칸 (10장면 x 3언어), Record 30개, `FATAL` 0줄, `SETUP` 0줄, run.mjs 종료 코드 모두 0. 한 job 안에서 장면마다 `run.mjs --scen <id>`를 따로 불렀고 콘솔 로그에 `### --scen <id>` / `### exit <code>` 줄로 구분했다.

| job | 시간 (현지, 12-12) |
|---|---|
| windows-chromium | 01:37–01:48 (11분) |
| windows-chrome | 01:48–01:59 (11분) |
| windows-msedge | 01:59–02:10 (11분) |
| windows-firefox | 02:10–02:24 (13분) |

`report`는 돌리지 않았다 (장면 10개만 골라 돌린 것이라 `fsm` 전체 계획과 맞지 않는다).

## 6. 이상했던 일

- **§7 첫 확인에서 일본어가 안 걸렸다.** 사용자 언어 목록에 `ja-JP`가 빠져 있었다 (`ko`, `zh-Hans-CN`만). 일본어 칸에 `ㅜㅑㅙㅜ`(한글 자모)나 `nihon`이 들어갔다. 사용자 확인을 받고 `ja-JP`를 추가한 뒤 다시 확인해서 `にほｎ`, `composing:true`를 봤다. 이 실패한 확인 Record는 결과에 넣지 않았다 (`out/sanity-pr1`).
- 그 밖에 가린 창, 알림, 멈춤, 다시 돌린 job 없음.

## 7. 문서(WINDOWS-LOCAL.md)와 다르게 한 것

- Lexical을 빌드하지 않고 Mac 빌드를 받았다 (§4 대신).
- 전체 `fsm` 대신 주입 장면 10개를 `--scen`으로 하나씩. 언어는 `ko,ja,zh` (`win-zh` 하네스).
- §7은 chromium `fsm-empty-plain`, `fsm-empty-inj-fmt` 두 개만 했다 (chrome, msedge, firefox 확인은 생략).
- `handback init --base win-zh` (기본값 fsm-scenes에는 중국어 드라이버가 없다).
- **브랜치 이름에 `-pr1`을 붙이려고 `harness/tools/handback.mjs`를 로컬에서 고쳤다** (사용자 승인). `BRANCH_RE` 끝에 `(?:-[a-z0-9]+)?`를 허용하고, `init --suffix pr1`이 run id 뒤에 붙인다. 이 수정은 커밋하지 않았다. push가 끝나면 되돌린다.
- 이번 결과 브랜치를 만들기 전 `out/`의 지난 실행 파일들은 `out/prev-20261211/`로 옮겼다.

## 8. 이 일로 바꾼 것

| 바꾼 것 | 상태 |
|---|---|
| `playground` → `playground-main-5657fc6`로 이름 변경, PR1 빌드를 `playground`로 | **되돌림**: PR1 빌드를 지우고 `playground-main-5657fc6`을 다시 `playground`로 (`harness-build.txt` = `build-playground-dev`) |
| 사용자 언어 목록에 `ja-JP` 추가 | 그대로 둠. 이전 목록은 `out/languages-before-pr1.txt` (`ko`, `zh-Hans-CN`). 되돌리기: `[PS] Set-WinUserLanguageList (Get-Content out\languages-before-pr1.txt) -Force` |
| `harness/tools/handback.mjs` 로컬 수정 (위 7절) | push 뒤 `git checkout -- harness/tools/handback.mjs`로 되돌림 |
| 포트 3013 서버 | 끔 |
| `out/prev-20261211/`, `out/sanity-pr1*`, `out/records-windows-*`, `out/console-windows-*` | 남겨 둠 (`out/`은 .gitignore) |
| 받은 zip과 압축 해제본 | 세션 임시 폴더에만 있음 |
| 체크아웃된 브랜치 | `results/win-desktop-7u6cr8b-20261212-0136-pr1` (전에는 `results/win-desktop-7u6cr8b-20261211-1336`) |
