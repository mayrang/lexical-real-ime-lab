# WINDOWS-LOCAL: 실제 Windows PC에서 `fsm` 그룹 돌리기

이 문서는 사용자의 Windows 데스크톱에서 일하는 Claude Code 세션이 읽는다. 다른 대화 내용은 몰라도 된다.
각 단계는 `.github/workflows/harness.yml`의 `windows` job과 `build-lexical` job에서 가져왔다. 워크플로에 없고 추론한 내용에는 **(추론)**, 코드로 확인하지 못한 원인에는 **(가능성)** 이라고 적었다.

## 1. 목적

- Lexical 플레이그라운드에 실제 OS IME(한국어, 일본어)로 글자를 넣고, 조합 이벤트와 에디터 최종 상태를 기록한다.
- 핵심 장면은 `fsm-<setup>-inj-*`다. 조합이 열려 있는 동안 페이지 안에서 Lexical 명령(굵게)을 실행한다. 클릭도 키도 없다.
- 이 장면은 Linux와 macOS에서만 측정했다. Windows 자료가 없다.
- CI의 Windows는 가상 머신이고 Playwright에 딸린 Chromium만 쓴다. 이 PC에서는 실제 Chrome과 Edge, 사용자의 IME 설정으로 잰다.
- 다른 회사 IME가 설치되어 있으면 그 사실도 기록한다. 판정은 하지 않는다. 자료를 모아서 돌려주면 끝이다.

## 2. 지켜야 할 규칙 (먼저 읽기)

- 실행 중에는 아무도 키보드와 마우스를 만지지 않는다. 하네스가 실제 OS 키 입력(`SendInput`)을 맨 앞 창에 보낸다. 시작하기 전에 사용자에게 이 점과 예상 시간을 말하고 동의를 받는다.
- 설치는 무엇이든 사용자에게 먼저 묻는다. (Node, git, pnpm, Playwright 브라우저, 언어 추가)
- 시스템 설정은 이 문서에 적힌 것만 바꾼다. 바꾸는 것은 5절 표에 있고 되돌리는 방법도 거기 있다.
- push는 `harness/tools/handback.mjs`로만 한다. 이 도구는 `results/win-...` 브랜치에만 push한다. `fsm-scenes`, `harness`, 태그에는 절대 push하지 않는다. force push와 브랜치 삭제도 하지 않는다.
- GitHub 워크플로를 실행하지 않는다. 이슈, PR, 댓글도 만들지 않는다.
- 단계를 바꿔야 했으면 무엇을 왜 바꿨는지 `SUMMARY.md`에 적는다.

## 3. 준비물과 확인 방법

명령은 두 가지 셸에서 돌린다. `[PS]`는 Windows PowerShell, `[bash]`는 Git for Windows의 Git Bash다. 워크플로도 같은 식으로 나눠 쓴다.

| 준비물 | 워크플로가 쓰는 것 | 확인 |
|---|---|---|
| Windows | `windows-2025` 러너. Windows 10/11 데스크톱은 **(추론)** | `[PS] [System.Environment]::OSVersion.VersionString` |
| PowerShell | Windows PowerShell (`shell: powershell`) | `[PS] $PSVersionTable.PSVersion` |
| git + Git Bash | `shell: bash` | `[bash] git --version` |
| Node | 24 (`setup-node`의 `node-version: 24`). Lexical 빌드는 `lex/.nvmrc` 값(지정 커밋은 24.21.0) | `[bash] node -v` → `v24.x` |
| Lexical 패키지 관리자 | `lex/package.json`의 `packageManager` (지정 커밋은 `pnpm@11.24.0`), `npm i -g`로 설치 | `[bash] pnpm -v` |
| C# 컴파일러 | `%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe` (.NET Framework 4.x, Windows에 들어 있음) | `[PS] Test-Path "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"` |
| 입력기 | `Set-WinUserLanguageList`로 `ko-KR`, `ja-JP` 추가 | `[PS] Get-WinUserLanguageList \| Format-List LanguageTag,InputMethodTips` |
| 실제 브라우저 | 워크플로에는 없음 (이 브랜치에서 추가한 `--channel`) | Chrome, Edge가 설치되어 있는지 사용자에게 확인 |

- `csc.exe`가 그 경로에 없으면 `Framework\v4.0.30319\csc.exe`(32비트)를 찾아본다 **(추론)**. 둘 다 없으면 멈추고 사용자에게 알린다. 다른 컴파일러는 검증하지 않았다 (`winkeys.cs`는 C# 5 문법이다).
- 중국어는 Windows 드라이버가 지원하지 않는다 (`harness/drivers/windows.mjs`의 `LAYOUT`에 `ko`, `ja`만 있다). 그래서 항상 `--langs ko,ja`다.
- 관리자 권한: 워크플로의 어떤 단계도 권한을 올리지 않는다. 일반 사용자 PowerShell로 한다. 언어를 추가할 때 Windows가 언어 기능을 내려받거나 권한을 물을 수 있다 **(가능성)**. 그러면 사용자가 직접 처리한다.
- 드라이버는 키보드 배열 ID로 입력기를 고른다. 한국어는 `00000412`, 일본어는 `00000411`이다. 그 언어의 기본 입력기가 다른 회사 IME이면 어느 IME가 응답할지 확인하지 못했다 **(가능성)**. 설치된 IME 목록을 `SUMMARY.md`에 적는다.

## 4. 코드 받기와 플레이그라운드 빌드

모든 명령은 하네스 저장소의 루트에서 시작한다.

```bash
# [bash] 하네스
git clone -b fsm-scenes https://github.com/mayrang/lexical-real-ime-lab
cd lexical-real-ime-lab
npm ci --no-audit --no-fund          # 워크플로는 PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 을 준다
npx playwright install chromium
npx playwright install firefox
```

```bash
# [bash] Lexical (사용자가 다른 ref를 주면 그 값으로 바꾼다)
export HUSKY=0 PUPPETEER_SKIP_DOWNLOAD=1 PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
SHA=5657fc6203f5b7b3ba183493f1967f95eae938d8
git init -q lex
git -C lex fetch -q --depth 1 https://github.com/facebook/lexical.git "$SHA"
git -C lex checkout -q FETCH_HEAD
cat lex/.nvmrc
node -p 'require("./lex/package.json").packageManager'      # pnpm@11.24.0
npm i -g --no-audit --no-fund pnpm@11.24.0                    # 사용자에게 먼저 묻는다
(cd lex && pnpm install --frozen-lockfile && pnpm run build-playground-dev)
echo build-playground-dev > lex/packages/lexical-playground/build/harness-build.txt
rm -rf playground && cp -r lex/packages/lexical-playground/build playground
test -f playground/index.html && echo OK
```

- 워크플로는 이 빌드를 Ubuntu에서 하고 결과물만 Windows로 넘긴다. Windows에서 직접 빌드하는 것은 **(추론)** 이다. 빌드가 실패하면 고치려 하지 말고 사용자에게 알린다. Mac에서 만든 `playground` 폴더를 받아서 저장소 루트에 두면 된다.
- 개발 모드 빌드여야 한다. `inj-fmt` 장면은 명령 객체의 `type`이 `FORMAT_TEXT_COMMAND`인 것을 찾는데, 이 이름은 개발 빌드에만 남는다.
- `lex/`, `out/`, `node_modules/`는 `.gitignore`에 있다. `playground/`와 `harness/native/winkeys.exe`는 추적되지 않는 파일로 남는다. 커밋하지 않는다 (handback 도구는 `results/<run-id>/`만 커밋한다).

```powershell
# [PS] 키 도구 빌드, 입력기, ctfmon (워크플로 "Build key tool and add Korean and Japanese input methods")
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /out:harness\native\winkeys.exe harness\native\winkeys.cs
(Get-WinUserLanguageList).LanguageTag | Set-Content out-languages-before.txt   # 되돌릴 때 쓴다 (추론)
$l = Get-WinUserLanguageList
if (-not ($l.LanguageTag -match '^ko')) { $l.Add('ko-KR') }
if (-not ($l.LanguageTag -match '^ja')) { $l.Add('ja-JP') }
Set-WinUserLanguageList $l -Force      # 두 언어가 이미 있으면 이 줄은 건너뛴다
Get-WinUserLanguageList | Format-List LanguageTag,InputMethodTips
if (-not (Get-Process ctfmon -ErrorAction SilentlyContinue)) { Start-Process "$env:WINDIR\System32\ctfmon.exe"; Start-Sleep 2 }
.\harness\native\winkeys.exe --info
```

- 워크플로는 무조건 `Add` 한다. 깨끗한 가상 머신이라서다. 이미 있는 언어를 건너뛰는 조건과 목록 저장은 **(추론)** 으로 넣었다. `Set-WinUserLanguageList`가 그 언어의 입력기 설정을 기본값으로 돌릴 수 있다 **(가능성)**. 그래서 두 언어가 이미 있으면 실행하지 않는다.
- `winkeys.exe --info`는 세션, 화면 크기, 키보드 배열 목록(`layouts:`)을 출력한다. `0412`로 끝나는 값(한국어)과 `0411`로 끝나는 값(일본어)이 보여야 한다 **(추론: 드라이버의 배열 ID에서)**.

## 5. 이 문서가 바꾸는 것과 되돌리기

| 바꾸는 것 | 되돌리기 |
|---|---|
| 사용자 언어 목록에 `ko-KR`, `ja-JP` 추가 (없을 때만) | `[PS] Set-WinUserLanguageList (Get-Content out-languages-before.txt) -Force` |
| `ctfmon.exe` 시작 (꺼져 있을 때만) | 그대로 둔다 (Windows 기본 프로세스) |
| `npm i -g pnpm@11.24.0` | `npm rm -g pnpm` (전에 없었을 때만) |
| Playwright 브라우저 (`%LOCALAPPDATA%\ms-playwright`) | `npx playwright uninstall --all` |
| 저장소 폴더 안의 파일 (`node_modules`, `lex`, `playground`, `out`, `winkeys.exe`) | 폴더 삭제 |

실행 중에 드라이버는 브라우저 창의 키보드 배열과 IME 모드를 바꾼다 (`winkeys --layout`, `--hangul`, `--imeon`). 창은 매번 닫힌다. 시스템 기본 입력기는 건드리지 않는다.

## 6. 실행

```bash
# [bash] 저장소 루트. 서버는 이 셸에서 계속 떠 있어야 한다.
mkdir -p out
node harness/serve.mjs playground 3013 > out/serve.log 2>&1 &
for i in $(seq 1 30); do curl -sf -o /dev/null http://127.0.0.1:3013/ && break; sleep 1; done
export LEXICAL_URL='http://127.0.0.1:3013/?isRichText=true&emptyEditor=true&showTreeView=false&selectBlock=false&tableHorizontalScroll=true'
export LEXICAL_COMMIT=5657fc6203f5b7b3ba183493f1967f95eae938d8
export GITHUB_SHA=$(git rev-parse fsm-scenes)     # Record의 env.harnessCommit (CI에서는 자동으로 있다)
export WINKEYS_LOG="$PWD/out/winkeys.log"
REPS=1
```

job 하나를 돌리는 명령이다. 워크플로의 "Run scenarios"와 같고, `--out`과 로그 파일만 job마다 나눴다 **(추론: handback 계약 때문)**.

```bash
# [bash] job = windows-<브라우저 이름>
run_job() {   # run_job <job> <run.mjs 인자...>
  local job=$1; shift
  node harness/run.mjs --os windows "$@" --group fsm --reps "$REPS" --langs ko,ja \
    --lexical-url "$LEXICAL_URL" --lexical-commit "$LEXICAL_COMMIT" \
    --out "out/records-$job" > "out/console-$job.log" 2>&1
  ls "out/records-$job" | wc -l
}
run_job windows-chromium --browser chromium                      # Playwright에 딸린 Chromium
run_job windows-chrome   --browser chromium --channel chrome     # 설치된 Google Chrome
run_job windows-msedge   --browser chromium --channel msedge     # 설치된 Microsoft Edge
run_job windows-firefox  --browser firefox
```

- 한 job을 끝내면 바로 7절의 `add`를 하고 다음 job으로 간다.
- `--channel`은 이 브랜치에서 추가했다. Record의 `cell.browser`와 파일 이름이 `chrome` / `msedge`가 되고, `env.channel`과 `env.browserVersion`에 실제 브라우저와 버전이 남는다. **Windows에서 한 번도 돌려 보지 않았다.** 창이 뜨지 않거나 첫 실행 화면이 가리면 그 job은 `FAILED`가 아니라 "돌리지 못함"으로 `SUMMARY.md`에 적고 다음 job으로 간다.
- macOS에서는 `--channel`을 거부한다. `oskeys --activate`가 찾는 앱 경로 조각(`ms-playwright/<browser>`, `drivers/macos.mjs`의 `appOf`)이 실제 Chrome과 다르기 때문이다. 이 PC와는 상관없다.
- 횟수: 워크플로 기본값은 `reps=3`이다. 지난 CI의 `fsm` 실행은 Windows Chromium job이 128칸에 43분, Firefox가 63분 걸렸다 (1회에 약 20~30초, reps 1로 보인다 **(추론)**). 지금은 158칸이다. `REPS=1`이면 job마다 약 55~80분, 네 job에 약 4~5시간이다. `REPS=3`이면 그 세 배다. 사용자와 정한다. 권장은 `REPS=1`로 네 job을 먼저 끝내는 것이다.
- 시나리오 하나만: `--scen <id>`를 붙인다 (정확한 id 하나, 예: `--scen fsm-empty-inj-fmt`). 여러 개를 고르는 방법은 없다.
- 안전하게 멈추기: 실행 중인 터미널에서 `Ctrl+C`를 누른다. 이때는 키보드를 만져도 된다. 드라이버는 키를 보내기 전에 매번 브라우저 창이 맨 앞인지 확인하고, 아니면 키를 보내지 않고 실패한다 (`winkeys.cs` `Activate`, 종료 코드 3). 남은 브라우저 창은 닫는다. 이미 쓴 Record는 남는다. 같은 job을 다시 돌리려면 `out/records-<job>`을 지우고 처음부터 돌린다.
- 화면 보호기, 절전, 화면 잠금을 실행 시간 동안 끄도록 사용자에게 부탁한다 **(가능성: 잠긴 화면에서는 입력이 닿지 않는다)**. 설정을 대신 바꾸지 않는다.

## 7. 전체 실행 전 확인

```bash
# [bash] 한국어와 일본어 하나씩, Chromium
node harness/run.mjs --os windows --browser chromium --group fsm --scen fsm-empty-plain --reps 1 --langs ko,ja \
  --lexical-url "$LEXICAL_URL" --lexical-commit "$LEXICAL_COMMIT" --out out/sanity
node -e "
const fs=require('fs');for(const f of fs.readdirSync('out/sanity').filter(f=>/-r1\.json$/.test(f))){
const r=JSON.parse(fs.readFileSync('out/sanity/'+f));
console.log(r.cell.lang,JSON.stringify(r.control.after.text),JSON.stringify(r.lexical.after.text),'|',r.control.trace.slice(0,80),'|',r.harness.fatal||r.harness.setupError||'ok')}"
```

- 정상: `ko "한글 " "한글 "`, `ja "にほん" "にほん"`. trace에 `k:Process/229`, `s:`, `u:한` 같은 조합 이벤트가 있다. (Windows 값은 보정하지 않은 명목값이다. 일본어 끝 글자가 다르게 나오면 그대로 기록한다.)
- IME가 안 걸렸을 때: 글자가 `"gksrmf "`, `"nihon"`처럼 라틴 문자이고, trace가 `k:g k:k ...`뿐이며 `s:` / `u:`가 없다. 이러면 전체 실행을 시작하지 않는다.
- 같은 확인을 `--channel chrome`, `--channel msedge`, `--browser firefox`로도 한 번씩 한다 (`--out out/sanity-<이름>`).
- `inj` 장면 하나도 본다: `--scen fsm-empty-inj-fmt`. Record의 `lexical.extra.inject`가 `{"kind":"fmt","composing":true,"ran":true,...}` 여야 한다. `composing:false`이면 주입할 때 조합이 이미 끝난 것이다. 그대로 기록하고 `SUMMARY.md`에 적는다.

자주 나는 실패와 근거:

| 증상 | 원인 | 근거 |
|---|---|---|
| `SETUP ... click did not focus` | 클릭 좌표가 어긋남. 드라이버는 `devicePixelRatio`를 곱하고 빗나간 만큼 보정해 4번까지 다시 누른다. 배율이 다른 모니터 둘 사이에 창이 걸치면 실패할 수 있다 **(가능성)** | `drivers/windows.mjs` `PROBE`, `click` |
| `winkeys exit 3 ... is not in the foreground` | 다른 창이 앞으로 나옴 (알림, 메신저, 업데이트 창). 그 칸은 harness 판정이 된다 | `winkeys.cs` `Activate` |
| 일본어 첫 칸에서 가나가 하나씩 확정됨 (`にほんご　`) | 그 IME를 처음 쓸 때 생긴다. 드라이버가 첫 번째만 예열 키를 두 번 넣는다 | `drivers/windows.mjs` `prepare` 주석 |
| 라틴 문자만 들어감 | IME 모드가 영문. 드라이버가 `--hangul` / `--imeon`으로 모드를 맞추고, 바꾼 내용을 `harness.notes`의 `IMESTATE` 줄에 남긴다. 다른 회사 IME는 이 호출을 따르지 않을 수 있다 **(가능성)** | `winkeys.cs` `State`, `drivers/windows.mjs` `ENFORCED` |
| Firefox가 포커스를 받지 않음 | 드라이버가 `focusmanager.testmode=false`로 띄운다. 그래도 안 되면 기록만 한다 | `drivers/windows.mjs` `launchOpts` |
| UAC 창이 뜬 뒤 전부 실패 | 권한이 올라간 창과 보안 데스크톱에는 `SendInput`이 닿지 않는다 **(가능성)** | 코드에 없음 |
| `winkeys.exe`가 사라지거나 막힘 | 백신이 방금 컴파일한 서명 없는 입력 도구를 막음 **(가능성)**. 사용자에게 알린다. 백신 설정을 대신 바꾸지 않는다 | 코드에 없음 |
| `ACT:injfmt: inject fmt: no command with type FORMAT_TEXT_COMMAND` | 플레이그라운드가 프로덕션 빌드 | `scenarios/fsm.mjs` `inject` |

## 8. 결과 돌려주기 (handback 도구만 쓴다)

Mac 쪽 스크립트가 결과를 자동으로 가져가서 읽는다. 그래서 브랜치 이름과 폴더 구조가 정해져 있다. 손으로 만들지 말고 `harness/tools/handback.mjs`를 쓴다. 다른 방법은 지원하지 않는다.

```
브랜치  results/win-<컴퓨터 이름 소문자>-<YYYYMMDD-HHMM 현지 시각>      (fsm-scenes에서 만든다)
폴더    results/<run-id>/            run-id = 브랜치 이름의 마지막 조각
          env.json                   machine, windowsBuild, displayScale, imeVersions, browsers[{name, channel, version}],
                                     harnessCommit, lexicalCommit, startedAt, finishedAt, reps, groups
          records-<job>/records/*.json   하네스가 쓴 그대로 (Record와 planned-fsm.json)
          console-<job>.log          그 job의 stdout과 stderr
          report/                    report를 돌렸을 때 (report.md, results.json)
          SUMMARY.md                 사람이 읽는 요약 (세션이 쓴다)
          DONE 또는 FAILED.md        마지막 커밋에 혼자 들어가는 표시 파일
커밋    results: <job> (<n> records)  →  results: summary  →  results: DONE  (실패하면 results: FAILED)
```

순서:

```bash
# [bash] 1) 전체 실행을 시작하기 전에 한 번. 브랜치를 만들고 env.json을 쓴다.
node harness/tools/handback.mjs init --reps "$REPS" --groups fsm --lexical-commit "$LEXICAL_COMMIT"

# 2) 첫 job이 끝나면: 커밋만 하고, 사용자에게 파일 목록을 보여 준다.
node harness/tools/handback.mjs add windows-chromium out/records-windows-chromium out/console-windows-chromium.log --no-push
git show --stat --format=%s HEAD
node harness/tools/handback.mjs check        # git ls-remote 와 push --dry-run
#    사용자가 "개인 정보 없음, push 해도 됨"이라고 확인한 뒤에:
node harness/tools/handback.mjs push

# 3) 그 뒤 job은 끝날 때마다 (커밋하고 바로 push한다. Mac에서 진행 상황이 보인다.)
node harness/tools/handback.mjs add windows-chrome  out/records-windows-chrome  out/console-windows-chrome.log
node harness/tools/handback.mjs add windows-msedge  out/records-windows-msedge  out/console-windows-msedge.log
node harness/tools/handback.mjs add windows-firefox out/records-windows-firefox out/console-windows-firefox.log

# 4) 선택: CI의 report 단계와 같은 보고서 (results/<run-id>/report/)
node harness/tools/handback.mjs report

# 5) results/<run-id>/SUMMARY.md 를 쓴 다음:
node harness/tools/handback.mjs finish
#    중간에 그만둘 때는 finish 대신:
node harness/tools/handback.mjs fail "이유 한 줄"
```

- 첫 push 전에 사용자에게 반드시 확인받는다. Record에는 시험용으로 넣은 글자, 브라우저 UA와 버전, Windows 빌드, IME DLL 버전, 컴퓨터 이름(`env.json`의 `machine`, 브랜치 이름)이 들어 있다. 콘솔 로그에는 이 PC의 폴더 경로(사용자 이름 포함)가 들어갈 수 있다. 사용자가 원하지 않는 것이 있으면 push하지 않고 알린다.
- job 이름은 `windows-<Record의 cell.browser>`여야 한다. 도구가 맞는지 검사하고, 다르면 거부한다.
- `add`가 push에서 실패해도 커밋은 남는다. 인증을 고친 뒤 `push`를 다시 한다.
- push가 아예 안 되면: 모든 명령에 `--no-push`를 붙여서 끝까지 간 다음 (`finish --no-push`) `node harness/tools/handback.mjs zip`을 돌린다. 바탕 화면에 `results-<run-id>.zip`이 생긴다 (같은 폴더 구조). 사용자에게 파일 위치를 알려 준다.
- 컴퓨터에 git 사용자 정보가 없으면 도구가 이 커밋들에만 `handback@localhost`를 쓴다. git 설정은 바꾸지 않는다.
- 화면 배율을 도구가 못 읽으면 (`env.json`의 `displayScale`이 `null`) `init --display-scale 125`처럼 직접 준다.

`SUMMARY.md`에 쓸 것:

1. 컴퓨터와 Windows 빌드, 화면 배율, 모니터 수.
2. 설치된 입력기 (`Get-WinUserLanguageList` 출력), 다른 회사 IME가 있는지, 한국어와 일본어의 기본 입력기.
3. 브라우저와 버전 (Chromium, Chrome, Edge, Firefox).
4. job마다: 계획한 칸 수, 쓴 Record 수, `FATAL`과 `SETUP` 줄 수 (`grep -c FATAL out/console-<job>.log`), report를 돌렸으면 pass / fail / harness 칸 수.
5. `inj` 장면에서 `lexical.extra.inject.composing`이 `false`인 Record 수.
6. 이상했던 일 (가린 창, 알림, 멈춤, 다시 돌린 job).
7. 이 문서와 다르게 한 단계와 이유.

## 9. 끝난 뒤

- 서버를 끈다: `[bash] kill %1` (또는 3013 포트의 node 프로세스).
- 사용자가 원하면 5절 표대로 되돌린다. 원하지 않으면 그대로 둔다.
- 사용자에게 알린다: 브랜치 이름, 마지막 표시 파일(`DONE` / `FAILED.md`), job별 Record 수, zip을 만들었으면 그 경로.
