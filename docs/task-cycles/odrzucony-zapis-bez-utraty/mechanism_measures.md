# Measures of the cycle run

- Calls in all: 1948
- Calls of the orchestrator: 176
- Calls of subagents: 1772
- Mean context per call: 218534
- Mean context per call of the orchestrator: 249031
- Share of the context in calls above 200000 tokens: 68.3%
- Context of the orchestrator's first call: 47537
- Context of the orchestrator's middle call: 259172
- Context of the orchestrator's last call: 350155
- Cache written, 5 minutes: 10752763
- Cache written, 1 hour: 326623
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 3775234
- Calls of subagents with a cache write again: 10

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 51962370-8bb2-4b40-b6be-0f9fd7275da1 | Claude Code | 176 | 47537 | 259172 | 350155 | 0 | 326623 | 0 | 0 | 2861 | 3 | 0 | 0 |
| Executor slice 7 (the-way-stage) | Claude Code | 68 | 26568 | 146113 | 216710 | 216708 | 0 | 0 | 0 | 7886 | 5 | 0 | 0 |
| Planner of task slices (the-way-stage) | Claude Code | 100 | 26458 | 283694 | 454033 | 442559 | 0 | 0 | 0 | 90365 | 17 | 68163 | 2 |
| Executor slice 18 (the-way-stage) | Claude Code | 32 | 26635 | 146362 | 171248 | 159751 | 0 | 0 | 0 | 11408 | 5 | 0 | 0 |
| Reviewer slice 15 (the-way-stage) | Claude Code | 37 | 26530 | 154798 | 183235 | 183233 | 0 | 0 | 0 | 40568 | 8 | 0 | 0 |
| Foundation entries writer (the-way-stage) | Claude Code | 94 | 26409 | 240451 | 338473 | 326999 | 0 | 0 | 0 | 167104 | 60 | 0 | 0 |
| Reviewer slice 16 (the-way-stage) | Claude Code | 30 | 26546 | 126619 | 156674 | 145200 | 0 | 0 | 0 | 20801 | 6 | 0 | 0 |
| Executor slice 19 (the-way-stage) | Claude Code | 53 | 26613 | 152306 | 185104 | 185102 | 0 | 0 | 0 | 3089 | 3 | 0 | 0 |
| Executor slice 5 (the-way-stage) | Claude Code | 273 | 26482 | 451254 | 652758 | 3069612 | 0 | 2416856 | 5 | 89094 | 42 | 0 | 0 |
| Executor slice 1 (the-way-stage) | Claude Code | 17 | 26428 | 110101 | 118720 | 118718 | 0 | 0 | 0 | 36510 | 3 | 0 | 0 |
| Executor slice 8 (the-way-stage) | Claude Code | 52 | 26573 | 171520 | 215365 | 203868 | 0 | 0 | 0 | 1594 | 2 | 0 | 0 |
| Reviewer slice 19 (the-way-stage) | Claude Code | 31 | 26793 | 142039 | 159804 | 159802 | 0 | 0 | 0 | 13164 | 5 | 0 | 0 |
| Executor slice 17 (the-way-stage) | Claude Code | 44 | 26584 | 219645 | 255302 | 479661 | 0 | 235856 | 1 | 42215 | 11 | 0 | 0 |
| Executor slice 4 (the-way-stage) | Claude Code | 22 | 26511 | 128026 | 151354 | 151352 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 3 (the-way-stage) | Claude Code | 26 | 26476 | 145796 | 169396 | 169394 | 0 | 0 | 0 | 194 | 1 | 0 | 0 |
| Reviewer slice 2 (the-way-stage) | Claude Code | 66 | 26122 | 157242 | 226450 | 226448 | 0 | 0 | 0 | 25389 | 6 | 0 | 0 |
| Reviewer of the return step (the-way-stage) | Claude Code | 37 | 26838 | 126748 | 157087 | 145613 | 0 | 0 | 0 | 8112 | 4 | 0 | 0 |
| Reviewer slice 5 (the-way-stage) | Claude Code | 86 | 26328 | 259040 | 369885 | 917844 | 0 | 559433 | 2 | 65619 | 16 | 0 | 0 |
| Executor slice 16 (the-way-stage) | Claude Code | 37 | 26568 | 110723 | 145766 | 145764 | 0 | 0 | 0 | 16391 | 3 | 0 | 0 |
| Reviewer slice 18 (the-way-stage) | Claude Code | 35 | 26649 | 149862 | 170928 | 159454 | 0 | 0 | 0 | 7727 | 5 | 0 | 0 |
| Reviewer of the whole change (the-way-stage) | Claude Code | 132 | 26556 | 332091 | 468026 | 876906 | 0 | 420354 | 1 | 13824 | 8 | 67331 | 3 |
| Reviewer slice 14 (the-way-stage) | Claude Code | 39 | 26520 | 157196 | 181973 | 181971 | 0 | 0 | 0 | 63457 | 8 | 0 | 0 |
| Executor slice 14 (the-way-stage) | Claude Code | 39 | 26557 | 146106 | 178082 | 166585 | 0 | 0 | 0 | 46597 | 6 | 0 | 0 |
| Executor slice 5a (the-way-stage) | Claude Code | 24 | 26534 | 82302 | 103494 | 103492 | 0 | 0 | 0 | 238 | 1 | 0 | 0 |
| Executor slice 12 (the-way-stage) | Claude Code | 20 | 26576 | 163676 | 183676 | 183674 | 0 | 0 | 0 | 16872 | 2 | 0 | 0 |
| Executor slice 10 (the-way-stage) | Claude Code | 77 | 26550 | 227682 | 290486 | 290484 | 0 | 0 | 0 | 30231 | 6 | 0 | 0 |
| Reviewer slice 17 (the-way-stage) | Claude Code | 45 | 26693 | 169764 | 205535 | 194061 | 0 | 0 | 0 | 38265 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26225 | 26225 | 26225 | 26223 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 11 (the-way-stage) | Claude Code | 10 | 26554 | 52437 | 59972 | 59970 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 13 (the-way-stage) | Claude Code | 34 | 26555 | 161848 | 192426 | 180929 | 0 | 0 | 0 | 8523 | 3 | 0 | 0 |
| Executor slice 2 (the-way-stage) | Claude Code | 45 | 26436 | 120840 | 157877 | 289138 | 0 | 142735 | 1 | 11329 | 3 | 0 | 0 |
| Executor slice 6 (the-way-stage) | Claude Code | 36 | 26548 | 87101 | 126890 | 126888 | 0 | 0 | 0 | 8570 | 3 | 0 | 0 |
| Return step agent (the-way-stage) | Claude Code | 91 | 26563 | 190255 | 297227 | 285753 | 0 | 0 | 0 | 54239 | 21 | 0 | 0 |
| Executor slice 15 (the-way-stage) | Claude Code | 39 | 26558 | 149113 | 179609 | 179607 | 0 | 0 | 0 | 17242 | 4 | 0 | 0 |
