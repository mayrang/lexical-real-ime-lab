# Real IME report

실행 54회, 칸 54개. pass 24, fail 12, flaky 0, inconclusive 0, harness 18.

시나리오의 skip(cell)으로 돌리지 않은 칸: 0개 (칸 수에 들지 않음).

## windows

| ime | browser | pass | fail | flaky | inconclusive | harness |
| --- | --- | --- | --- | --- | --- | --- |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | chrome | 0 | 0 | 0 | 0 | 6 |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | chromium | 0 | 0 | 0 | 0 | 6 |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | msedge | 0 | 0 | 0 | 0 | 6 |
| 00000412+hangul(conv\|=0x1) | chrome | 4 | 2 | 0 | 0 | 0 |
| 00000412+hangul(conv\|=0x1) | chromium | 4 | 2 | 0 | 0 | 0 |
| 00000412+hangul(conv\|=0x1) | msedge | 4 | 2 | 0 | 0 | 0 |
| 00000804+zhon(open,conv\|=0x1) | chrome | 4 | 2 | 0 | 0 | 0 |
| 00000804+zhon(open,conv\|=0x1) | chromium | 4 | 2 | 0 | 0 | 0 |
| 00000804+zhon(open,conv\|=0x1) | msedge | 4 | 2 | 0 | 0 | 0 |

### windows 층별 실패, 칸 수 (흔들림 포함)

| ime | browser | L1 | L2 | L5 |
| --- | --- | --- | --- | --- |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | chrome | 0 | 0 | 0 |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | chromium | 0 | 0 | 0 |
| 00000411+imeon(open,conv\|=0x19,smode0>0x8) | msedge | 0 | 0 | 0 |
| 00000412+hangul(conv\|=0x1) | chrome | 2 | 2 | 0 |
| 00000412+hangul(conv\|=0x1) | chromium | 2 | 2 | 0 |
| 00000412+hangul(conv\|=0x1) | msedge | 2 | 2 | 0 |
| 00000804+zhon(open,conv\|=0x1) | chrome | 2 | 2 | 0 |
| 00000804+zhon(open,conv\|=0x1) | chromium | 2 | 2 | 0 |
| 00000804+zhon(open,conv\|=0x1) | msedge | 2 | 2 | 0 |

## 통과하지 못한 칸

- fsm-after-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-chrome-fsm-after-mid-click-ja-chrome-r1.json (harness)
- fsm-after-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-chromium-fsm-after-mid-click-ja-chromium-r1.json (harness)
- fsm-after-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-msedge-fsm-after-mid-click-ja-msedge-r1.json (harness)
- fsm-boldin-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-chrome-fsm-boldin-mid-click-ja-chrome-r1.json (harness)
- fsm-boldin-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-chromium-fsm-boldin-mid-click-ja-chromium-r1.json (harness)
- fsm-boldin-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎ" != expected "abにほん"
  - 기록: windows-msedge-fsm-boldin-mid-click-ja-msedge-r1.json (harness)
- fsm-empty-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "にほｎ" != expected "にほん"
  - 기록: windows-chrome-fsm-empty-mid-click-ja-chrome-r1.json (harness)
- fsm-empty-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "にほｎ" != expected "にほん"
  - 기록: windows-chromium-fsm-empty-mid-click-ja-chromium-r1.json (harness)
- fsm-empty-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "にほｎ" != expected "にほん"
  - 기록: windows-msedge-fsm-empty-mid-click-ja-msedge-r1.json (harness)
- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chrome: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-chrome-fsm-empty-mid-click-ko-chrome-r1.json (fail)
- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chromium: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-chromium-fsm-empty-mid-click-ko-chromium-r1.json (fail)
- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|msedge: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-msedge-fsm-empty-mid-click-ko-msedge-r1.json (fail)
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chrome: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-chrome-fsm-empty-mid-click-zh-chrome-r1.json (fail)
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chromium: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-chromium-fsm-empty-mid-click-zh-chromium-r1.json (fail)
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|msedge: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-msedge-fsm-empty-mid-click-zh-msedge-r1.json (fail)
- fsm-list-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "- にほｎ" != expected "- にほん"
  - 기록: windows-chrome-fsm-list-mid-click-ja-chrome-r1.json (harness)
- fsm-list-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "- にほｎ" != expected "- にほん"
  - 기록: windows-chromium-fsm-list-mid-click-ja-chromium-r1.json (harness)
- fsm-list-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "- にほｎ" != expected "- にほん"
  - 기록: windows-msedge-fsm-list-mid-click-ja-msedge-r1.json (harness)
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chrome: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-chrome-fsm-list-mid-click-ko-chrome-r1.json (fail)
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chromium: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-chromium-fsm-list-mid-click-ko-chromium-r1.json (fail)
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|msedge: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "한" != expected "한글 "
  - firstDiff: at 1: expected "글" actual ""
  - 기록: windows-msedge-fsm-list-mid-click-ko-msedge-r1.json (fail)
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chrome: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-chrome-fsm-list-mid-click-zh-chrome-r1.json (fail)
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chromium: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-chromium-fsm-list-mid-click-zh-chromium-r1.json (fail)
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|msedge: fail (층 1,2)
  - 이유: 1 of 1 runs fail [1,2]; L1 caret not in editor; L2 text "ni" != expected "你好"
  - firstDiff: at 0: expected "你" actual "n"
  - 기록: windows-msedge-fsm-list-mid-click-zh-msedge-r1.json (fail)
- fsm-mid-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎcd" != expected "abにほんcd"
  - 기록: windows-chrome-fsm-mid-mid-click-ja-chrome-r1.json (harness)
- fsm-mid-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎcd" != expected "abにほんcd"
  - 기록: windows-chromium-fsm-mid-mid-click-ja-chromium-r1.json (harness)
- fsm-mid-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "abにほｎcd" != expected "abにほんcd"
  - 기록: windows-msedge-fsm-mid-mid-click-ja-msedge-r1.json (harness)
- fsm-newpara-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chrome: harness
  - 이유: 1 of 1 runs harness; H1 control "ab\nにほｎ" != expected "ab\nにほん"
  - 기록: windows-chrome-fsm-newpara-mid-click-ja-chrome-r1.json (harness)
- fsm-newpara-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|chromium: harness
  - 이유: 1 of 1 runs harness; H1 control "ab\nにほｎ" != expected "ab\nにほん"
  - 기록: windows-chromium-fsm-newpara-mid-click-ja-chromium-r1.json (harness)
- fsm-newpara-mid-click|ja|windows|00000411+imeon(open,conv|=0x19,smode0>0x8)|msedge: harness
  - 이유: 1 of 1 runs harness; H1 control "ab\nにほｎ" != expected "ab\nにほん"
  - 기록: windows-msedge-fsm-newpara-mid-click-ja-msedge-r1.json (harness)

## 차이 (진단용, 판정에 쓰지 않음)

### 3층 control과 Lexical

- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chrome: control!=lexical at 1: "글" vs ""
- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chromium: control!=lexical at 1: "글" vs ""
- fsm-empty-mid-click|ko|windows|00000412+hangul(conv|=0x1)|msedge: control!=lexical at 1: "글" vs ""
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chrome: control!=lexical at 0: "你" vs "n"
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chromium: control!=lexical at 0: "你" vs "n"
- fsm-empty-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|msedge: control!=lexical at 0: "你" vs "n"
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chrome: control!=lexical at 0: "-" vs "한"
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|chromium: control!=lexical at 0: "-" vs "한"
- fsm-list-mid-click|ko|windows|00000412+hangul(conv|=0x1)|msedge: control!=lexical at 0: "-" vs "한"
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chrome: control!=lexical at 0: "-" vs "n"
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|chromium: control!=lexical at 0: "-" vs "n"
- fsm-list-mid-click|zh|windows|00000804+zhon(open,conv|=0x1)|msedge: control!=lexical at 0: "-" vs "n"

### 4층 칸 사이

없음.
