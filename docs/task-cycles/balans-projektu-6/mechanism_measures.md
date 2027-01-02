# Measures of the cycle run

- Calls in all: 426
- Calls of the orchestrator: 88
- Calls of subagents: 338
- Mean context per call: 201822
- Mean context per call of the orchestrator: 243271
- Share of the context in calls above 200000 tokens: 73.3%
- Context of the orchestrator's first call: 49702
- Context of the orchestrator's middle call: 248008
- Context of the orchestrator's last call: 333326
- Cache written, 5 minutes: 6233050
- Cache written, 1 hour: 1002561
- Cache written again by the orchestrator: 691431
- Calls of the orchestrator with a cache write again: 3
- Cache written again by subagents: 3351052
- Calls of subagents with a cache write again: 15

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator d8bae912-7744-4114-a71c-57f697f8df9f | Claude Code | 88 | 49702 | 248008 | 333326 | 0 | 1002561 | 691431 | 3 | 17578 | 9 | 0 | 0 |
| Write foundation entries rows 1-3 (the-way-stage) | Claude Code | 17 | 26685 | 122599 | 165047 | 153425 | 0 | 0 | 0 | 46902 | 20 | 0 | 0 |
| Execute slice 3: correct numbers (the-way-stage) | Claude Code | 88 | 26697 | 348978 | 142517 | 809393 | 0 | 323154 | 3 | 58357 | 6 | 0 | 0 |
| Take the return step (the-way-stage) | Claude Code | 19 | 26671 | 212925 | 243357 | 231735 | 0 | 0 | 0 | 82899 | 9 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26246 | 26246 | 26246 | 26244 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix minor review findings (the-way-stage) | Claude Code | 21 | 26693 | 114211 | 129503 | 129501 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Execute slice 1: move functions (the-way-stage) | Claude Code | 25 | 26695 | 104260 | 116829 | 105926 | 0 | 0 | 0 | 9205 | 3 | 0 | 0 |
| Execute slice 5: exceptions, skill (the-way-stage) | Claude Code | 22 | 26667 | 169032 | 211043 | 211041 | 0 | 0 | 0 | 99510 | 11 | 0 | 0 |
| Execute slice 4: side checks (the-way-stage) | Claude Code | 59 | 26686 | 327543 | 154223 | 3526248 | 0 | 3027898 | 12 | 20499 | 4 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 23 | 26669 | 279328 | 342140 | 342138 | 0 | 0 | 0 | 88267 | 7 | 31992 | 2 |
| Plan the balance task (the-way-stage) | Claude Code | 16 | 26671 | 260694 | 321365 | 309743 | 0 | 0 | 0 | 50789 | 6 | 0 | 0 |
| Review the return step (the-way-stage) | Claude Code | 12 | 26655 | 103304 | 136592 | 124970 | 0 | 0 | 0 | 63660 | 4 | 0 | 0 |
| Execute slice 2: mark and groups (the-way-stage) | Claude Code | 35 | 26663 | 244625 | 274308 | 262686 | 0 | 0 | 0 | 37716 | 6 | 0 | 0 |
