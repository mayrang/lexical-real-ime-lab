# SUMMARY: win-desktop-7u6cr8b-20261211-0954

`fsm` group, REPS=1, `--langs ko,ja`. Harness `fsm-scenes` 4e1616b, Lexical 5657fc6 (the same build as `win-desktop-7u6cr8b-20261211-0154`).

This is a **rerun on the same PC** as `results/win-desktop-7u6cr8b-20261211-0154`, after Windows was updated. That branch's SUMMARY.md describes the computer, the browsers and the setup. This file covers only what is different.

## 1. 바뀐 것

| | 0154 실행 | 이번 (0954) |
|---|---|---|
| Windows 빌드 | 10.0.19045.2486 | **10.0.19045.6456** |
| 한국어 IME (imkrapi.dll) | 10.0.19041.844 | **10.0.19041.5794** |
| 일본어 IME (IMJPAPI.DLL) | 10.0.19041.1806 | **10.0.19041.6093** |
| 브라우저 | Chromium 153.0.8010.12, Chrome 158.0.8127.109, Edge 158.0.4370.61, Firefox 155.0 | 같음 |

- 일본어는 정리 단계에서 지웠다가 이번에 다시 추가했다. 그래서 일본어 IME 설정은 기본값으로 돌아갔을 수 있다. 이전 버전 모드(`NoTsf3Override2=1`)는 다시 넣었다.

## 2. job별 결과

모든 job: 계획 158칸, Record 158개, `FATAL` 0줄, `SETUP` 0줄. 수치는 `handback report` 그대로다.

| job | 시간 (현지) | pass | fail | harness |
|---|---|---|---|---|
| windows-chromium | 09:54–10:46 (52분) | 59 | 4 | 95 |
| windows-chrome | 10:46–11:38 (52분) | 59 | 4 | 95 |
| windows-msedge | 11:38–12:31 (53분) | 59 | 4 | 95 |
| windows-firefox | 12:31–13:36 (65분) | 41 | 7 | 110 |

0154 실행과 칸별로 비교한 결과:

- **한국어 308칸: 모두 같은 판정이다.**
- **일본어 324칸: 69칸만 같고, 255칸이 바뀌었다.** 일본어는 브라우저마다 pass 2, fail 2, harness 77이다 (0154: Chromium 계열 46/14/21, Firefox 43/16/22).

## 3. 일본어가 달라진 이유 (관찰만)

- 사전 확인부터 대조 textarea와 Lexical 모두 `nihon` 입력이 `にほん`이 아니라 **`にほｎ`**(끝의 n이 전각 `ｎ`)으로 남았다. 0154 실행에서는 `にほん`이었다.
- 그래서 변환해도 `日本`이 되지 않는다. 예: `fsm-after-end-boldclick-conv`의 Lexical 글자 `"abにほｎ　\n"` (기대값 `"ab日本"`). 대조 쪽 글자가 기대값과 달라 대부분 harness(H1) 판정이 됐다.
- 원인은 확인하지 못했다. 후보는 (1) 업데이트로 바뀐 일본어 IME DLL, (2) 일본어를 다시 추가하면서 초기화된 IME 설정이다.
- 그러므로 **이번 일본어 결과는 Lexical 동작보다 IME 입력 차이를 보여 준다.** 일본어는 0154 실행을 기준으로 보는 것이 맞다.

## 4. inj 장면

- job마다 inj Record 30개. `lexical.extra.inject.composing === false`는 **0개** (네 job 모두). `ran:false` 10개는 모두 `inj-none`(`noop:true`)이다. 0154 실행과 같다.

## 5. WINDOWS-LOCAL.md와 다르게 한 것

0154 SUMMARY.md 7절과 같다 (일본어 이전 버전 모드, push 시점, longpaths 등). 이번에는 Windows 업데이트 뒤에 같은 절차로 다시 돌렸다.
