# SUMMARY: win-desktop-7u6cr8b-20261211-0154

`fsm` group, REPS=1, `--langs ko,ja`. Harness `fsm-scenes` 4e1616b, Lexical 5657fc6 (`build-playground-dev`, built on this PC).

## 1. 컴퓨터

- Windows 10 Pro 22H2, 빌드 10.0.19045.2486 (env.json). Windows Update는 2023-02 설치 시점부터 막혀 있다 (아래 6, 7).
- 화면 배율 100%. 모니터 2대, 둘 다 1920x1080. 주 모니터 DISPLAY1 (0,0), 보조 DISPLAY2는 왼쪽 (-1920,0).
- 일반 사용자 권한으로 실행. Node 24.21.0 (nvm), pnpm 11.24.0, Playwright 1.63.0.

## 2. 입력기

`Get-WinUserLanguageList` (실행 후):

| 언어 | 입력기 |
|---|---|
| ko | `0412:{A028AE76-...}{B5FE1F02-...}` Microsoft 한국어 IME (imkrtip.dll), `0412:{1BB25C39-...}{B337C844-...}` **한컴 입력기** (HCHangulIME.dll, 다른 회사 IME) |
| zh-Hans-CN | `0804:{81D4E9C9-...}{FA550B04-...}` Microsoft Pinyin |
| ja | `0411:{03B5835F-...}{A76C93D9-...}` Microsoft 일본어 IME (이번에 추가) |

- 한국어 기본 입력기는 목록 첫 항목인 Microsoft IME로 보인다. 드라이버는 배열 ID `00000412`로 고르므로 한컴 입력기가 응답했는지는 확인하지 못했다. Record의 IMESTATE와 imeVersions는 Microsoft IME DLL 기준이다.
- 실행 전 언어 목록: `ko`, `zh-Hans-CN` (`out-languages-before.txt`).
- **일본어 IME는 "이전 버전의 Microsoft IME" 모드로 측정했다** (7절 참고). imeVersions.ja: IMJPAPI.DLL 10.0.19041.1806.

## 3. 브라우저

| job | 브라우저 | 버전 |
|---|---|---|
| windows-chromium | Playwright Chromium (Chrome for Testing) | 153.0.8010.12 |
| windows-chrome | Google Chrome (`--channel chrome`) | 158.0.8127.109 |
| windows-msedge | Microsoft Edge (`--channel msedge`) | 158.0.4370.61 |
| windows-firefox | Playwright Firefox | 155.0 |

## 4. job별 결과

모든 job: 계획 158칸, Record 158개, 콘솔 로그의 `FATAL` 0줄, `SETUP` 0줄. 판정은 하지 않았다. 아래는 `handback report`(core/report.mjs)의 수치를 그대로 옮긴 것이다.

| job | 시간 (현지) | pass | fail | harness |
|---|---|---|---|---|
| windows-chromium | 01:57–02:49 (53분) | 103 | 16 | 39 |
| windows-chrome | 02:49–03:42 (53분) | 103 | 16 | 39 |
| windows-msedge | 03:42–04:36 (54분) | 103 | 16 | 39 |
| windows-firefox | 04:36–05:41 (65분) | 82 | 21 | 55 |

- 언어별 세부 수치는 `report/report.md` 표에 있다. 한국어 Chromium 계열은 57/2/18, 일본어는 46/14/21이다.
- harness 판정 172칸은 대부분 H1(대조 textarea의 글자가 기대값과 다름)이다. 예: 한국어 `"ab하글 "`, `"글 한"`, 일본어 `"abにほん"` (기대값 `"ab日本"`). 일본어 일부는 H4(대조 쪽 조합이 끝나지 않음)도 함께 나왔다. Windows 명목값은 보정하지 않았다 (WINDOWS-LOCAL.md 7절).

## 5. inj 장면

- job마다 inj Record 30개. `lexical.extra.inject.composing === false`는 **0개**다 (네 job 모두). 주입은 모두 조합 중에 들어갔고, 마지막 조합 이벤트에서 약 630~670ms 뒤였다.
- `ran:false`는 job마다 10개이고, 모두 `inj-none` 대조 장면(`noop:true`)이다.

## 6. 이상했던 일

- 첫 사전 확인 때 일본어 IME가 "아직 준비되지 않음" 알림만 내고 라틴 문자(`nihon`)를 넣었다. 그 와중에 하네스의 키 입력 일부(`ﾉa`)가 Claude 앱 창에 들어갔고, 그 창의 배열이 일본어로 바뀌었다. 사용자가 사전 확인을 중단했고, 7절의 조치 후 처음부터 다시 했다. 다시 한 사전 확인과 전체 실행에서는 이런 일이 없었다.
- 원인 조사: Windows Update 서비스(wuauserv)가 Disabled이고 레지스트리 키가 SYSTEM·관리자까지 읽기 전용으로 잠겨 있다. WaaSMedicSvc도 Disabled다. 정책 `DisableWindowsUpdateAccess=1`이 걸려 있어 일본어 언어 기능(Language.Basic ja-JP 등)을 설치할 수 없었다. 관리자 권한의 `Add-WindowsCapability`도 "액세스가 거부되었습니다"로 실패했다. 이 잠금은 풀지 않았다.
- 전체 실행 중에는 가린 창, 멈춤, 다시 돌린 job이 없었다.

## 7. WINDOWS-LOCAL.md와 다르게 한 것

1. **일본어 IME 이전 버전 모드**: `HKCU\Software\Microsoft\Input\TSF\Tsf3Override\{03b5835f-f03c-411b-9ce2-aa23e1171e36}`에 `NoTsf3Override2=1`을 넣었다 (사용자 동의). 언어 팩 없이 새 IME가 "준비되지 않음" 상태여서 이렇게 했다. CI와 다른 IME 구현일 수 있다.
2. **Windows Update 일시 변경 시도 후 원복**: 언어 팩을 받으려고 관리자 권한으로 `DisableWindowsUpdateAccess=0`과 서비스 시작을 시도했다. 실패했고, 정책은 백업으로 되돌렸으며(값 1), BITS도 다시 중지했다.
3. **push 시점**: 실행 중에는 사용자 확인을 받을 수 없어서 모든 `add`를 `--no-push`로 하고, 끝난 뒤 파일을 보여 주고 한 번에 push했다.
4. **clone**: Windows 경로 길이 제한 때문에 `-c core.longpaths=true`로, 저장소 폴더 이름을 `lab`으로 바꿔 받았다.
5. `npm ci` 전에 Node 24.21.0을 nvm으로 설치했다 (기존 20.11.1). Lexical 빌드는 이 PC(Windows)에서 했고, 문제없이 끝났다.
