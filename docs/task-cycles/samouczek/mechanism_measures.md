# Measures of the cycle run

- Calls in all: 2211
- Calls of the orchestrator: 244
- Calls of subagents: 1967
- Mean context per call: 328393
- Mean context per call of the orchestrator: 517928
- Share of the context in calls above 200000 tokens: 89.0%
- Context of the orchestrator's first call: 47311
- Context of the orchestrator's middle call: 526408
- Context of the orchestrator's last call: 872815
- Cache written, 5 minutes: 11134437
- Cache written, 1 hour: 848820
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1050664
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 34e83fc7-c707-4620-a3f4-ff706dbe5b77 | Claude Code | 244 | 47311 | 526408 | 872815 | 0 | 848820 | 0 | 0 | 35997 | 25 | 2287 | 1 |
| fix of whole-change findings, samouczek (the-way-stage) | Claude Code | 124 | 25763 | 513193 | 755368 | 755366 | 0 | 0 | 0 | 129392 | 28 | 0 | 0 |
| fix of return-step finding, samouczek (the-way-stage) | Claude Code | 62 | 25760 | 300630 | 478303 | 478301 | 0 | 0 | 0 | 39281 | 10 | 0 | 0 |
| executor of slice 2, samouczek (the-way-stage) | Claude Code | 51 | 25733 | 403254 | 463348 | 452003 | 0 | 0 | 0 | 71256 | 8 | 0 | 0 |
| executor of slice 18, samouczek (the-way-stage) | Claude Code | 56 | 25755 | 241021 | 273840 | 262471 | 0 | 0 | 0 | 33069 | 3 | 0 | 0 |
| executor of slice 19, samouczek (the-way-stage) | Claude Code | 115 | 25733 | 421136 | 495256 | 495254 | 0 | 0 | 0 | 49765 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25589 | 25589 | 25589 | 25587 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor of slice 5, samouczek (the-way-stage) | Claude Code | 29 | 25755 | 183640 | 208583 | 189121 | 0 | 0 | 0 | 27219 | 5 | 0 | 0 |
| executor of slice 4, samouczek (the-way-stage) | Claude Code | 32 | 25755 | 137689 | 161934 | 150565 | 0 | 0 | 0 | 18924 | 3 | 0 | 0 |
| return step for samouczek (the-way-stage) | Claude Code | 65 | 25725 | 272160 | 373277 | 361932 | 0 | 0 | 0 | 25019 | 29 | 0 | 0 |
| planner for task samouczek (the-way-stage) | Claude Code | 130 | 25741 | 363319 | 542666 | 531320 | 0 | 0 | 0 | 221653 | 22 | 17972 | 1 |
| executor of slice 13a, samouczek (the-way-stage) | Claude Code | 43 | 25757 | 160921 | 199924 | 199922 | 0 | 0 | 0 | 38433 | 6 | 0 | 0 |
| review of the return step, samouczek (the-way-stage) | Claude Code | 87 | 25737 | 169414 | 281884 | 697882 | 0 | 416000 | 2 | 55819 | 16 | 0 | 0 |
| foundation entries for samouczek (the-way-stage) | Claude Code | 66 | 25736 | 279299 | 368446 | 368444 | 0 | 0 | 0 | 59442 | 30 | 0 | 0 |
| executor of slice 11, samouczek (the-way-stage) | Claude Code | 53 | 25755 | 191788 | 228591 | 228589 | 0 | 0 | 0 | 7017 | 2 | 0 | 0 |
| executor of slice 13b, samouczek (the-way-stage) | Claude Code | 28 | 25757 | 93234 | 126564 | 115195 | 0 | 0 | 0 | 15560 | 3 | 0 | 0 |
| executor of slice 6, samouczek (the-way-stage) | Claude Code | 46 | 25755 | 131796 | 191575 | 180206 | 0 | 0 | 0 | 20456 | 2 | 0 | 0 |
| executor of slice 8, samouczek (the-way-stage) | Claude Code | 40 | 25733 | 315877 | 359223 | 347878 | 0 | 0 | 0 | 49355 | 6 | 0 | 0 |
| executor of slice 14, samouczek (the-way-stage) | Claude Code | 61 | 25755 | 262569 | 301359 | 289990 | 0 | 0 | 0 | 7510 | 2 | 0 | 0 |
| executor of slice 16, samouczek (the-way-stage) | Claude Code | 73 | 25755 | 245173 | 280945 | 269576 | 0 | 0 | 0 | 5655 | 1 | 0 | 0 |
| review of slice 2, samouczek (the-way-stage) | Claude Code | 36 | 25732 | 173735 | 233694 | 222349 | 0 | 0 | 0 | 44425 | 6 | 0 | 0 |
| correction 1 for samouczek (the-way-stage) | Claude Code | 120 | 25762 | 437794 | 563549 | 563547 | 0 | 0 | 0 | 53670 | 17 | 0 | 0 |
| executor of slice 7, samouczek (the-way-stage) | Claude Code | 35 | 25733 | 307370 | 391533 | 391531 | 0 | 0 | 0 | 31623 | 4 | 0 | 0 |
| executor of slice 1, samouczek (the-way-stage) | Claude Code | 36 | 25733 | 259769 | 328932 | 317587 | 0 | 0 | 0 | 163241 | 14 | 0 | 0 |
| executor of slice 17, samouczek (the-way-stage) | Claude Code | 35 | 25755 | 125523 | 149909 | 138540 | 0 | 0 | 0 | 15937 | 4 | 0 | 0 |
| executor of slice 12, samouczek (the-way-stage) | Claude Code | 180 | 25733 | 507835 | 656118 | 656116 | 0 | 0 | 0 | 47268 | 6 | 0 | 0 |
| review of the whole change, samouczek (the-way-stage) | Claude Code | 146 | 25740 | 352254 | 680776 | 1315438 | 0 | 634664 | 1 | 23681 | 8 | 11971 | 2 |
| executor of slice 15, samouczek (the-way-stage) | Claude Code | 62 | 25755 | 136437 | 178887 | 167518 | 0 | 0 | 0 | 8143 | 3 | 0 | 0 |
| executor of slice 3, samouczek (the-way-stage) | Claude Code | 27 | 25755 | 210277 | 229162 | 229160 | 0 | 0 | 0 | 15647 | 1 | 0 | 0 |
| executor of slice 9, samouczek (the-way-stage) | Claude Code | 39 | 25755 | 146030 | 191943 | 191941 | 0 | 0 | 0 | 12618 | 5 | 0 | 0 |
| executor of slice 10, samouczek (the-way-stage) | Claude Code | 89 | 25733 | 456000 | 541110 | 541108 | 0 | 0 | 0 | 31433 | 3 | 0 | 0 |
