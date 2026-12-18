# gate v4 빌드 사전 확인 실패 기록 (Windows, fsm-empty-plain ko, chromium)

`gate-full` 실행을 시작하기 전의 사전 확인 칸이다. lexical 쪽이 fatal이라서 전체 실행은 하지 않았다. 고치지 않았다. 이 브랜치에는 그 칸의 Record 두 개(첫 실행, 같은 조건으로 한 번 더 돌린 것)만 있다.

## 조건

- playground: `gate-v4-playground-dev.zip` (`http://192.168.219.104:8765/`, sha256 `86fb4beae26c8879d9a201f5967c5ea64c61b545971dd213bc764869408e1bff`, 일치). 압축의 `build/`를 `playground`로 썼다. `grep -c __EXP playground/index.html` = 1.
- `harness-build.txt` 첫 줄 = `env.lexicalBuild` = `lexical c588f1b54 (main c588f1b54) + gate switch tdiff,hold,nosuffix,nostart,gate on (v4: tdiff 151e411f + emptybr 589859e3 + leaves 38006358 + withheld a8db7c59 + focus d697c744 + selfmt), plain dev build from Mac 2026-12-18 v4` (두 값이 같다).
- 하네스 `win-zh-m6` (9e43063). `node --test harness/test/fsm.test.mjs harness/test/collect.test.mjs` 36개 통과. `LEXICAL_COMMIT=c588f1b548b14765bd091bb2e86c70f3537afdb8`, `LEXICAL_URL`은 WINDOWS-LOCAL.md 그대로.
- 명령: `run.mjs --os windows --browser chromium --group fsm --scen fsm-empty-plain --reps 1 --langs ko`.
- 일본어 예측 입력 끔 (기준선과 같은 조건, 이 칸은 ko라 상관없음). Chromium 153.0.8010.12.

## 파일

- `records-windows-chromium/` + `console-windows-chromium.log`: 첫 실행.
- `rerun-windows-chromium/`: 같은 칸을 한 번 더 돌린 것. handback은 job 하나를 한 번만 받아서, 이 폴더는 손으로 넣었다.

## 결과 (두 번 다 같다)

| | control | lexical |
| --- | --- | --- |
| 최종 글자 | `"한글 "` | `""` |
| trace | 아래 | `""` (비어 있음) |
| errors | `[]` | `[]` |

- control trace: `k:Process/229 s: u:ㅎ bi:insertCompositionText(ㅎ) k:Process/229 u:하 bi:insertCompositionText(하) k:Process/229 u:한 bi:insertCompositionText(한) k:Process/229 u:한 bi:insertCompositionText(한) e:한 s: u:ㄱ bi:insertCompositionText(ㄱ) k:Process/229 u:그 bi:insertCompositionText(그) k:Process/229 u:글 bi:insertCompositionText(글) k:Process/229 u:글 bi:insertCompositionText(글) e:글 k:  bi:insertText( )`
- `harness.fatal` = `lexical: page.evaluate: TypeError: Cannot read properties of undefined (reading 'startsWith')`, `setupError` = null. keysSent `g k s r m f SP`. IME 상태는 정상 (`hangul open=1 conv=0x1`).
- lexical 쪽 Record에는 `extra`(events)가 없다. `domHTML` = `""`, `editorStateJSON` = `""`, `after` = `{"text":"","paragraphs":0,"domText":"","compositionKey":null,"hasZWSP":false,"caretInEditor":false,"blocks":[],"imeNode":null}`. 하네스가 따로 남기는 pageerror/console error 항목은 없다 (`lexical.errors` = `[]`).
- 따라서 lexical 쪽 글자가 실제로 비었는지는 이 Record로 알 수 없다. snapshot 자체가 실패해서 빈 값이 들어갔다.

## 원인으로 보이는 것 (확인만, 고치지 않음)

- gate 빌드의 `LexicalComposerContext.dev-*.js`에 있는 `zzLog`, `zzLogS2w` 등이 `window.__log`에 `{data: ..., type: "ZZM"}` / `{data: ..., type: "ZZA1"}`을 넣는다. `t` 키가 없다.
- 하네스 `harness/page/collect.js:64` `snapshot()`은 `__log`의 모든 항목에 `e.t.startsWith('composition')`을 부른다. `t`가 없는 항목에서 TypeError가 나고, lexical 쪽 snapshot 전체가 실패한다.
- main 빌드(`playground-main-5657fc6`)에는 `__log`에 쓰는 코드가 이 형태로 없다.

## 이 일로 바꾼 것 (지금 상태)

| 무엇 | 상태 |
| --- | --- |
| `playground` | gate v4 빌드. main 빌드는 `playground-main-5657fc6`으로 옮겨 두었다 (시작할 때 `playground` = main, `build-playground-dev`, 5657fc6). 아직 되돌리지 않았다. |
| 언어 목록 | ja-JP가 빠져 있어서 다시 넣었다 (사용자 허락). 이전 목록 `out/languages-before-gate.txt`. |
| 일본어 예측 입력 | 두 값을 0으로 넣었다 (사용자 허락). 백업 `out/imejp-before-gate.reg`. 아직 지우지 않았다. |
| `harness/tools/handback.mjs` | `--suffix`용 로컬 수정 (커밋 안 함). |
| 이전 out/ 파일 | m6 것은 `out/prev-m6onfull/`. |
| 체크아웃 | 시작할 때 `results/win-desktop-7u6cr8b-20261216-1135-main-e9449ac-full`. 지금 이 브랜치. |
| 3013 포트 서버 | 떠 있다. |
