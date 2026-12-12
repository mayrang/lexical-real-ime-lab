# SUMMARY: win-desktop-7u6cr8b-20261212-1205-pr1s6

**PR1 Stage 6 리뷰 뒤 빌드 시험.** `fsm` 그룹의 주입 장면 10개, REPS=1, `--langs ko,ja,zh`, 브라우저 job 4개.
12-12 `results/win-desktop-7u6cr8b-20261212-0136-pr1`(지난 PR1 빌드)과 같은 방법이다.

- 플레이그라운드: Mac에서 만든 개발 빌드 `pr1s6-playground-dev.zip` (http://192.168.219.101:8765/, sha256 `7ae981f9768857ac8166d68e74fbcad4978e772015f15808b0cee305d9a8baf5`, 일치 확인). Windows에서 Lexical을 빌드하지 않았다.
- `playground/harness-build.txt`: `pr1 after Stage 6 review, dev build from Mac, commit 967f9990b on main 9a732a815`.
- `LEXICAL_COMMIT=967f9990b3fc6909040bb9dd0fcc97feb8862b0e` (Mac에만 있는 로컬 커밋. 기록용).
- 하네스: `win-zh` 7b4f3db (`env.harnessCommit`도 같음). `handback init --base win-zh --suffix pr1s6`.
- 교체 전 `playground`는 **main 빌드**였다 (`harness-build.txt` = `build-playground-dev`, 지난번 끝에 되돌려 둔 그대로). `playground-main-5657fc6`으로 이름을 바꿔 두었다. 지난 PR 빌드는 남아 있지 않았다.

## 1. 결과 요약

- **Firefox에서 글자가 두 번 들어가는 칸: 0/15.** (main에서는 `inj-fmt` Firefox 15칸 모두 `한한글 `, `にほｎにほｎ`, `你好你好` 식으로 두 번.)
- 표는 지난 PR1 빌드(0136-pr1)의 표와 **120칸 모두 같다.**
- `inj-fmt`와 `inj-none`의 최종 글자가 60쌍 모두 같다.
- 120 Record 모두 `lexical.extra.inject.composing` = `true`. `false`는 0개.
- `inj-fmt` 60개: `ran:true, handled:true, noop:false`. `inj-none` 60개: `ran:false, noop:true`.

## 2. 표 (각 칸 = `inj-fmt` 최종 글자 / `inj-none` 최종 글자, `lexical.after.text`)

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

일본어 끝 글자 `ｎ`(전각)은 main과 지난 PR1에서도 같다. 하네스 명목값이며 보정하지 않았다. 굵게가 실제로 적용됐는지는 이 표에서 보지 않았다 (Record의 `lexical.after`에 있다).

## 3. 환경

- `DESKTOP-7U6CR8B`, Windows 10 Pro 10.0.19045.6456, 화면 배율 100%, 모니터 2개.
- 입력기: `ko` (0412, TIP 2개), `zh-Hans-CN` (0804 Microsoft Pinyin), `ja` (0411 Microsoft IME). 다른 회사 IME 없음.
- 일본어 IME: 새 Microsoft IME (IMJPAPI 10.0.19041.6093), **예측 입력 끔** (`HKCU\Software\Microsoft\IME\15.0\IMEJP\MSIME`의 `PredictionUseInputHistory=0`, `PredictionUseSystemDictionary=0`).
  - 지시는 "이전 버전 모드 그대로"였지만, 지난번 pr1-full의 실제 조건(새 IME + 예측 끔)에 맞추기로 사용자가 정했다.
  - 0136-pr1은 예측 입력을 끄기 전에 돌렸다. 주입 장면은 Ctrl+B를 쓰지 않으므로 결과에 차이는 없었다 (표가 같다).
- 브라우저: Chromium 153.0.8010.12, Chrome 158.0.8127.109, Edge 158.0.4370.61, Firefox 155.0. 지난번과 같다.
- Node v24.21.0 (nvm, PATH 앞에).

## 4. job별

모든 job: 계획 30칸, Record 30개, `FATAL` 0줄, `SETUP` 0줄, run.mjs 종료 코드 10번 모두 0. 장면마다 `run.mjs --scen <id>`를 따로 불렀고 콘솔 로그에 `### --scen` / `### exit` 줄로 구분했다.

| job | 시간 (현지, 12-12) |
|---|---|
| windows-chromium | 12:05–12:16 |
| windows-chrome | 12:16–12:27 |
| windows-msedge | 12:27–12:38 |
| windows-firefox | 12:38–12:52 |

- `planned-fsm.json`은 지난번처럼 장면마다 덮어써져서 마지막 장면(`fsm-list-inj-none`, 3칸)만 들어 있다. Records는 job마다 30개 모두 있다.
- `report`는 돌리지 않았다 (장면 10개만 골라 돌린 것이라).

## 5. 사전 확인

chromium으로 `fsm-empty-plain`, `fsm-empty-inj-fmt` (`--langs ko,ja,zh`): `한글 `, `にほｎ`, `你好`, trace에 조합 이벤트, `inject.composing:true`. 결과에는 넣지 않았다 (`out/sanity-pr1s6`).

## 6. 이상했던 일과 문서와 다르게 한 것

- 시작 전 언어 목록에 `ja-JP`가 빠져 있었다 (`ko`, `zh-Hans-CN`만). 사용자 승인으로 다시 넣었다.
- `harness/tools/handback.mjs`를 로컬에서 고쳤다 (사용자 승인, 커밋 안 함): `BRANCH_RE`가 접미사를 허용하고 `init --suffix`. 다 끝나면 되돌린다.
- 지난 실행의 `out/` 파일은 `out/prev-pr1full/`로 옮겼다.
- 가린 창, 알림, 멈춤, 다시 돌린 job 없음.
