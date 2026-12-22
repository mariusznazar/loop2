# Measures of the cycle run

- Calls in all: 1909
- Calls of the orchestrator: 274
- Calls of subagents: 1635
- Mean context per call: 188785
- Mean context per call of the orchestrator: 228075
- Share of the context in calls above 200000 tokens: 60.6%
- Context of the orchestrator's first call: 48445
- Context of the orchestrator's middle call: 142129
- Context of the orchestrator's last call: 141745
- Cache written, 5 minutes: 12201532
- Cache written, 1 hour: 810776
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1638907
- Calls of subagents with a cache write again: 9

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 6ce1960b-0e46-4b00-be24-fab2c4bed7ca | Claude Code | 274 | 48445 | 142129 | 141745 | 0 | 810776 | 0 | 0 | 54955 | 14 | 6817 | 1 |
| executor of slice 1 (the-way-stage) | Claude Code | 18 | 26562 | 217621 | 240452 | 229550 | 0 | 0 | 0 | 14205 | 5 | 0 | 0 |
| spec reviewer (the-way-stage) | Claude Code | 12 | 26488 | 206878 | 244109 | 232571 | 0 | 0 | 0 | 67601 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26381 | 26381 | 26381 | 26379 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of slice 26 (the-way-stage) | Claude Code | 11 | 26399 | 113133 | 135957 | 125055 | 0 | 0 | 0 | 35113 | 3 | 0 | 0 |
| foundation entries writer (the-way-stage) | Claude Code | 35 | 26501 | 209491 | 303144 | 643131 | 0 | 0 | 0 | 185990 | 19 | 0 | 0 |
| executor of slice 15 (the-way-stage) | Claude Code | 64 | 26570 | 224701 | 255249 | 483035 | 0 | 239348 | 1 | 19076 | 3 | 0 | 0 |
| executor of slice 13 (the-way-stage) | Claude Code | 48 | 26577 | 168583 | 201683 | 371419 | 0 | 181298 | 1 | 51545 | 6 | 0 | 0 |
| executor of slice 26 (the-way-stage) | Claude Code | 19 | 26425 | 139522 | 153588 | 153586 | 0 | 0 | 0 | 28935 | 6 | 0 | 0 |
| executor of slice 11 (the-way-stage) | Claude Code | 92 | 26452 | 159819 | 203722 | 387273 | 0 | 183553 | 1 | 16985 | 6 | 0 | 0 |
| fix of whole-change findings (the-way-stage) | Claude Code | 53 | 26525 | 105846 | 139151 | 262555 | 0 | 123406 | 1 | 228 | 1 | 0 | 0 |
| executor of slice 7 (the-way-stage) | Claude Code | 46 | 26444 | 154758 | 181502 | 169940 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor of slice 22 (the-way-stage) | Claude Code | 48 | 26513 | 306238 | 336015 | 336013 | 0 | 0 | 0 | 30308 | 2 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 15 | 26437 | 164596 | 199594 | 380565 | 0 | 180973 | 1 | 66184 | 5 | 0 | 0 |
| fix decision D-464 (the-way-stage) | Claude Code | 12 | 26810 | 78911 | 94328 | 82790 | 0 | 0 | 0 | 72314 | 8 | 0 | 0 |
| executor of slice 23 (the-way-stage) | Claude Code | 44 | 26522 | 254548 | 286917 | 275379 | 0 | 0 | 0 | 79311 | 6 | 0 | 0 |
| spec designer (the-way-stage) | Claude Code | 12 | 26486 | 207211 | 269918 | 258380 | 0 | 0 | 0 | 67271 | 8 | 0 | 0 |
| executor of slice 19 (the-way-stage) | Claude Code | 25 | 26559 | 212027 | 229262 | 217700 | 0 | 0 | 0 | 9950 | 3 | 0 | 0 |
| executor of slice 16 (the-way-stage) | Claude Code | 48 | 26580 | 248141 | 285591 | 274029 | 0 | 0 | 0 | 10374 | 4 | 0 | 0 |
| executor of slice 12 (the-way-stage) | Claude Code | 76 | 26470 | 189840 | 242119 | 460628 | 0 | 230071 | 1 | 31053 | 8 | 0 | 0 |
| executor of slice 21 (the-way-stage) | Claude Code | 79 | 26549 | 207933 | 241262 | 241260 | 0 | 0 | 0 | 9630 | 3 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 30 | 26418 | 125144 | 242466 | 768528 | 0 | 187209 | 1 | 65882 | 4 | 0 | 0 |
| executor of slice 2 (the-way-stage) | Claude Code | 25 | 26611 | 150245 | 174523 | 174521 | 0 | 0 | 0 | 9872 | 2 | 0 | 0 |
| executor of slice 20 (the-way-stage) | Claude Code | 37 | 26519 | 235144 | 262874 | 262872 | 0 | 0 | 0 | 64253 | 5 | 0 | 0 |
| executor of slice 9 (the-way-stage) | Claude Code | 30 | 26435 | 222188 | 238268 | 226706 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor of slice 18 (the-way-stage) | Claude Code | 47 | 26560 | 166848 | 198838 | 187276 | 0 | 0 | 0 | 12049 | 2 | 0 | 0 |
| executor of slice 4 (the-way-stage) | Claude Code | 76 | 26477 | 267217 | 318071 | 617114 | 0 | 310605 | 1 | 26434 | 5 | 0 | 0 |
| executor of slice 3b (the-way-stage) | Claude Code | 23 | 26505 | 69440 | 86349 | 86347 | 0 | 0 | 0 | 230 | 1 | 0 | 0 |
| review of slice 4 (the-way-stage) | Claude Code | 16 | 26410 | 256730 | 272218 | 260680 | 0 | 0 | 0 | 22906 | 5 | 0 | 0 |
| review of slice 10 (the-way-stage) | Claude Code | 23 | 26418 | 195368 | 210491 | 198953 | 0 | 0 | 0 | 71525 | 7 | 0 | 0 |
| executor of slice 17 (the-way-stage) | Claude Code | 42 | 26575 | 222002 | 253122 | 241560 | 0 | 0 | 0 | 34266 | 6 | 0 | 0 |
| return step (the-way-stage) | Claude Code | 43 | 26489 | 205935 | 301415 | 301413 | 0 | 0 | 0 | 95065 | 16 | 0 | 0 |
| review of slice 3 (the-way-stage) | Claude Code | 9 | 26470 | 138882 | 156367 | 144829 | 0 | 0 | 0 | 29787 | 3 | 0 | 0 |
| Review correction 1 (the-way-stage) | Claude Code | 22 | 26457 | 124117 | 137785 | 137783 | 0 | 0 | 0 | 24071 | 2 | 0 | 0 |
| executor of slice 10 (the-way-stage) | Claude Code | 47 | 26421 | 294612 | 340283 | 329381 | 0 | 0 | 0 | 58616 | 5 | 0 | 0 |
| executor of slice 24 (the-way-stage) | Claude Code | 86 | 26557 | 218506 | 257816 | 257814 | 0 | 0 | 0 | 5808 | 3 | 0 | 0 |
| executor of slice 8 (the-way-stage) | Claude Code | 29 | 26437 | 115505 | 127382 | 115820 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| walk of slice 25 (the-way-stage) | Claude Code | 81 | 26524 | 125300 | 177815 | 165734 | 0 | 0 | 0 | 62233 | 10 | 0 | 0 |
| executor of slice 3 (the-way-stage) | Claude Code | 19 | 26490 | 274693 | 312829 | 301291 | 0 | 0 | 0 | 24778 | 1 | 0 | 0 |
| Return step of correction 1 (the-way-stage) | Claude Code | 10 | 26457 | 56336 | 79783 | 79781 | 0 | 0 | 0 | 33239 | 4 | 0 | 0 |
| executor of slice 14 (the-way-stage) | Claude Code | 44 | 26561 | 180557 | 221995 | 210433 | 0 | 0 | 0 | 32200 | 8 | 0 | 0 |
| review of slice 11 (the-way-stage) | Claude Code | 16 | 26430 | 166582 | 191124 | 180222 | 0 | 0 | 0 | 38996 | 4 | 0 | 0 |
| executor of slice 6 (the-way-stage) | Claude Code | 28 | 26441 | 122839 | 144650 | 133088 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| planner (the-way-stage) | Claude Code | 52 | 26488 | 283706 | 278362 | 951196 | 0 | 0 | 0 | 35388 | 5 | 0 | 0 |
| Correction 1: cards and browser cases (the-way-stage) | Claude Code | 42 | 26466 | 169738 | 256954 | 256952 | 0 | 2444 | 1 | 41522 | 3 | 0 | 0 |
