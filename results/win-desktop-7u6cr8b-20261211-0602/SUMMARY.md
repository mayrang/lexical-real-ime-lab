# SUMMARY: win-desktop-7u6cr8b-20261211-0602

`fsm` group, REPS=1, `--langs zh`. Harness branch `win-zh` 7b4f3db (`fsm-scenes` 4e1616b + one commit that adds Chinese to the Windows driver). Lexical 5657fc6 (`build-playground-dev`, the same build as `win-desktop-7u6cr8b-20261211-0154`).

Same PC as `results/win-desktop-7u6cr8b-20261211-0154` (ko, ja). Its SUMMARY.md describes the computer, the browsers and the Japanese IME setting. This file covers only what is different.

## 1. 하네스 변경 (win-zh 7b4f3db)

`fsm-scenes`의 Windows 드라이버에는 zh가 없어서 다음을 더했다.

- `harness/drivers/windows.mjs`: `LAYOUT.zh = '00000804'`, `MODE.zh = '--zhon'`, `WARM.zh = n i SP BS`, IME DLL 경로 `System32\InputMethod\CHS`, `ENFORCED.zh = 'open,conv|=0x1'`.
- `harness/native/winkeys.cs`: `--zhon` (IME를 열고 conversion에 NATIVE 비트를 켬. 한국어 `--hangul`과 같은 방식).
- `harness/test/windows.test.mjs`: zh 기대값. `node --test harness/test/*.test.mjs`에서 Windows 드라이버 테스트는 모두 통과. 실패 3개는 수정 전 코드에서도 나는 Windows 경로 문제(`C:\C:\...`)다.

그래서 env.json의 `harnessCommit`이 ko/ja 실행과 다르다.

## 2. 입력기

- zh-Hans-CN `0804:{81D4E9C9-...}{FA550B04-...}` Microsoft Pinyin. 이 PC에 원래 있던 입력기다.
- **새 버전 IME 그대로** 측정했다 (Pinyin의 `Tsf3Override` 값 `NoTsf3Override2=0`, 바꾸지 않음). 일본어만 이전 버전 모드다.
- imeVersion (Record): `ChsAdvancedDS.dll=10.0.19041.746`, `ChsEM.dll=10.0.19041.844`, `ChsIFEComp.dll=10.0.19041.1`. env.json의 `imeVersions`에는 zh가 없다 (env 수집 코드는 ko, ja만 본다).
- 사전 확인: 네 브라우저 모두 control·lexical에 `你好`, composition 이벤트 있음. IMESTATE `zhon setopen,setconv`, conv `0x401`.

## 3. job별 결과

모든 job: 계획 77칸, Record 77개, `FATAL` 0줄, `SETUP` 0줄. 수치는 `handback report` 그대로다. 판정은 하지 않았다.

| job | 시간 (현지) | pass | fail | harness |
|---|---|---|---|---|
| windows-chromium | 06:02–06:26 (24분) | 58 | 13 | 6 |
| windows-chrome | 06:26–06:50 (24분) | 58 | 13 | 6 |
| windows-msedge | 06:50–07:14 (24분) | 58 | 13 | 6 |
| windows-firefox | 07:14–07:44 (30분) | 49 | 16 | 12 |

(콘솔 출력의 "records=78"은 계획 파일 `planned-fsm.json`까지 센 수다.)

눈에 띈 것 (해석 없이 옮김):

- harness 판정은 대부분 `*-mid-left` 장면이다. 네 브라우저 모두 대조 textarea가 `"ab你好i"`처럼 끝에 `i`가 남는다. Pinyin에서 조합 중 ←는 조합 문자열 안에서 커서를 옮기는 것으로 보인다.
- Firefox는 `*-mid-click` 장면에서도 대조 쪽이 `"好abni"`처럼 나와 harness가 6칸 더 많다.
- `*-boldclick` 장면은 네 브라우저 모두 fail. Lexical 쪽 글자가 `"abni'hao "`(Firefox `"abnihao "`) 또는 `"abni好"`로 남는다.
- Chromium 계열은 `fsm-empty-mid-click`, `fsm-list-mid-click`에서 L1 "caret not in editor"가 나왔다.
- Firefox `fsm-after-inj-fmt`: `"ab你好你好"` (기대값 `"ab你好"`). 한국어 Firefox의 `"한한글 "`과 비슷한 중복이다.

## 4. inj 장면

- job마다 inj Record 15개. `lexical.extra.inject.composing === false`는 **0개** (네 job 모두).
- `inj-dirty`, `inj-fmt`: `ran:true`, `noop:false` 각 5개. `inj-none`: `ran:false`, `noop:true` 5개.

## 5. WINDOWS-LOCAL.md와 다르게 한 것

1. **zh 추가**: 런북 범위(ko, ja) 밖이다. 사용자 요청으로 1절의 하네스 변경을 로컬 브랜치 `win-zh`에 커밋하고, 그 위에서 `handback init --base win-zh`로 실행했다. 이 결과 브랜치를 push하면 `win-zh` 커밋도 함께 올라간다.
2. **작업 폴더**: `git worktree`로 `lab-zh` 폴더를 따로 만들어 실행했다. 서버(포트 3013)와 Lexical 빌드는 ko/ja 실행의 것을 그대로 썼다.
3. push 시점, Node 24, longpaths는 ko/ja 실행과 같다 (그쪽 SUMMARY.md 7절).
