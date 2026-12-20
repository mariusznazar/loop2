# Measures of the cycle run

- Calls in all: 2136
- Calls of the orchestrator: 175
- Calls of subagents: 1961
- Mean context per call: 228241
- Mean context per call of the orchestrator: 268251
- Share of the context in calls above 200000 tokens: 77.4%
- Context of the orchestrator's first call: 49644
- Context of the orchestrator's middle call: 268576
- Context of the orchestrator's last call: 402202
- Cache written, 5 minutes: 10010765
- Cache written, 1 hour: 379998
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1057738
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 06669d0a-9872-4474-b653-2b46dd22d14a | Claude Code | 175 | 49644 | 268576 | 402202 | 0 | 379998 | 0 | 0 | 7194 | 7 | 0 | 0 |
| Executor slice 23: guidelines (the-way-stage) | Claude Code | 61 | 26644 | 156093 | 209243 | 197769 | 0 | 0 | 0 | 4356 | 4 | 0 | 0 |
| Executor slice 5: kitchen-sink samples move (the-way-stage) | Claude Code | 40 | 26507 | 238587 | 256690 | 245193 | 0 | 0 | 0 | 7793 | 2 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 117 | 26474 | 369967 | 544999 | 1042912 | 0 | 497915 | 1 | 75142 | 10 | 7035 | 2 |
| Executor slice 21: remove old screen leftovers (the-way-stage) | Claude Code | 33 | 26571 | 264805 | 296017 | 284520 | 0 | 0 | 0 | 21145 | 2 | 0 | 0 |
| Executor slice 1: counts and save v24 (the-way-stage) | Claude Code | 65 | 26554 | 136243 | 171180 | 320588 | 0 | 160882 | 1 | 15329 | 3 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 58 | 26461 | 152648 | 200176 | 200174 | 0 | 0 | 0 | 74113 | 17 | 0 | 0 |
| Executor slice 9: look of tile and plaque (the-way-stage) | Claude Code | 42 | 26581 | 270240 | 307219 | 295722 | 0 | 0 | 0 | 25031 | 4 | 0 | 0 |
| Executor slice 3: order test (the-way-stage) | Claude Code | 35 | 26599 | 144388 | 175930 | 175928 | 0 | 0 | 0 | 13474 | 3 | 0 | 0 |
| Executor slice 16: entering of Wiedza (the-way-stage) | Claude Code | 40 | 26542 | 102403 | 141326 | 129829 | 0 | 0 | 0 | 11055 | 4 | 0 | 0 |
| Executor slice 7: dot of a tab (the-way-stage) | Claude Code | 53 | 26537 | 255191 | 288867 | 277370 | 0 | 0 | 0 | 26254 | 3 | 0 | 0 |
| Executor slice 12: trees module (the-way-stage) | Claude Code | 39 | 26534 | 241903 | 273621 | 262124 | 0 | 0 | 0 | 198 | 1 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26213 | 26213 | 26213 | 26211 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 14: card facts (the-way-stage) | Claude Code | 52 | 26534 | 275242 | 351451 | 339954 | 0 | 0 | 0 | 31394 | 9 | 0 | 0 |
| Executor slice 13: tab lines (the-way-stage) | Claude Code | 46 | 26524 | 286002 | 321183 | 309686 | 0 | 0 | 0 | 61951 | 7 | 0 | 0 |
| Executor slice 15: card of a thing (the-way-stage) | Claude Code | 55 | 26544 | 279755 | 315190 | 303693 | 0 | 0 | 0 | 18773 | 9 | 0 | 0 |
| Executor slice 8: tokens (the-way-stage) | Claude Code | 23 | 26582 | 246066 | 260713 | 249216 | 0 | 0 | 0 | 197 | 1 | 0 | 0 |
| Foundation entries for Wiedza (the-way-stage) | Claude Code | 82 | 26472 | 227299 | 311098 | 311096 | 0 | 0 | 0 | 55398 | 16 | 0 | 0 |
| Review slice 1 (trust boundary) (the-way-stage) | Claude Code | 67 | 26568 | 235850 | 276817 | 276815 | 0 | 0 | 0 | 56137 | 6 | 0 | 0 |
| Review slice 2 (trust boundary) (the-way-stage) | Claude Code | 43 | 26582 | 178530 | 201276 | 189802 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 18: wire new Wiedza frame (the-way-stage) | Claude Code | 105 | 26575 | 301195 | 375110 | 363613 | 0 | 0 | 0 | 8836 | 4 | 0 | 0 |
| Executor slice 2: saved-game tests v24 (the-way-stage) | Claude Code | 30 | 26615 | 118773 | 139533 | 139531 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 22: tutorial step scroll (the-way-stage) | Claude Code | 44 | 26595 | 147996 | 163834 | 163832 | 0 | 0 | 0 | 9174 | 1 | 0 | 0 |
| Review slice 4 (the-way-stage) | Claude Code | 59 | 26489 | 186574 | 241459 | 241457 | 0 | 0 | 0 | 18390 | 10 | 0 | 0 |
| Plan Wiedza task slices (the-way-stage) | Claude Code | 102 | 26464 | 411429 | 601583 | 590109 | 0 | 0 | 0 | 142010 | 17 | 0 | 0 |
| Return step for Wiedza (the-way-stage) | Claude Code | 66 | 26471 | 153972 | 206906 | 402457 | 0 | 195553 | 1 | 84552 | 20 | 0 | 0 |
| Executor slice 6: thing tile control (the-way-stage) | Claude Code | 32 | 26505 | 243540 | 268232 | 256735 | 0 | 0 | 0 | 19790 | 4 | 0 | 0 |
| Executor slice 20: trees look (the-way-stage) | Claude Code | 113 | 26645 | 353506 | 430870 | 430868 | 0 | 0 | 0 | 83846 | 6 | 0 | 0 |
| Executor slice 19: card and sheet (the-way-stage) | Claude Code | 64 | 26573 | 234550 | 273912 | 273910 | 0 | 0 | 0 | 2461 | 3 | 0 | 0 |
| Executor slice 4: hints restore fix (the-way-stage) | Claude Code | 83 | 26532 | 174732 | 246484 | 449870 | 0 | 203388 | 1 | 33798 | 12 | 0 | 0 |
| Executor slice 24: plaque word, dead selector (the-way-stage) | Claude Code | 21 | 26540 | 128140 | 145168 | 145166 | 0 | 0 | 0 | 198 | 1 | 0 | 0 |
| Executor slice 11: shared details content (the-way-stage) | Claude Code | 47 | 26576 | 247640 | 281046 | 269549 | 0 | 0 | 0 | 11938 | 4 | 0 | 0 |
| Fix whole-change review findings (the-way-stage) | Claude Code | 118 | 26519 | 169686 | 271569 | 271567 | 0 | 0 | 0 | 31983 | 8 | 0 | 0 |
| Executor slice 10: kitchen-sink samples (the-way-stage) | Claude Code | 75 | 26569 | 271458 | 325480 | 313983 | 0 | 0 | 0 | 22119 | 4 | 0 | 0 |
| Executor slice 17: new view of Wiedza (the-way-stage) | Claude Code | 50 | 26527 | 231734 | 271013 | 259516 | 0 | 0 | 0 | 9194 | 3 | 0 | 0 |
