# SUMMARY: win-desktop-7u6cr8b-20261211-1336

`fsm` group, REPS=1, `--langs zh`. Harness branch `win-zh` 7b4f3db, Lexical 5657fc6 (the same build as before).

This is a **rerun on the same PC** as `results/win-desktop-7u6cr8b-20261211-0602`, after Windows was updated. That branch's SUMMARY.md describes the harness change and the setup. This file covers only what is different.

## 1. 바뀐 것

| | 0602 실행 | 이번 (1336) |
|---|---|---|
| Windows 빌드 | 10.0.19045.2486 | **10.0.19045.6456** |
| ChsAdvancedDS.dll | 10.0.19041.746 | **10.0.19041.6456** |
| ChsEM.dll | 10.0.19041.844 | **10.0.19041.6456** |
| ChsIFEComp.dll | 10.0.19041.1 | **10.0.19041.5794** |
| 브라우저 | 같음 | 같음 |

## 2. job별 결과

모든 job: 계획 77칸, Record 77개, `FATAL` 0줄, `SETUP` 0줄.

| job | 시간 (현지) | pass | fail | harness |
|---|---|---|---|---|
| windows-chromium | 13:36–14:00 (24분) | 58 | 13 | 6 |
| windows-chrome | 14:00–14:23 (23분) | 58 | 13 | 6 |
| windows-msedge | 14:23–14:47 (24분) | 58 | 13 | 6 |
| windows-firefox | 14:47–15:17 (30분) | 49 | 16 | 12 |

- **0602 실행과 308칸 모두 같은 판정이다.** IME DLL이 바뀌었지만 결과는 달라지지 않았다.
- inj: job마다 15개, `composing === false` **0개**.
