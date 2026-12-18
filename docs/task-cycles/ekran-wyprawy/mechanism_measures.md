# Measures of the cycle run

- Calls in all: 3461
- Calls of the orchestrator: 244
- Calls of subagents: 3217
- Mean context per call: 309719
- Mean context per call of the orchestrator: 366241
- Share of the context in calls above 200000 tokens: 91.9%
- Context of the orchestrator's first call: 50051
- Context of the orchestrator's middle call: 357316
- Context of the orchestrator's last call: 570894
- Cache written, 5 minutes: 16356885
- Cache written, 1 hour: 996997
- Cache written again by the orchestrator: 446475
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 2398765
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator a9033942-1497-442a-8fc1-8ff850efdc7b | Claude Code | 244 | 50051 | 357316 | 570894 | 0 | 996997 | 446475 | 1 | 2152 | 8 | 0 | 0 |
| Slice 9 executor (the-way-stage) | Claude Code | 61 | 26013 | 277342 | 321477 | 310003 | 0 | 0 | 0 | 24987 | 3 | 0 | 0 |
| Slice 6 executor (the-way-stage) | Claude Code | 54 | 25920 | 226874 | 269781 | 258307 | 0 | 0 | 0 | 52775 | 5 | 0 | 0 |
| Slice 23 executor (the-way-stage) | Claude Code | 146 | 26188 | 303810 | 374608 | 363134 | 0 | 0 | 0 | 41148 | 6 | 0 | 0 |
| Slice 22 executor (the-way-stage) | Claude Code | 115 | 26341 | 335631 | 412362 | 400888 | 0 | 0 | 0 | 36780 | 3 | 0 | 0 |
| Slice 3 executor (the-way-stage) | Claude Code | 50 | 25913 | 271086 | 310733 | 598279 | 0 | 299043 | 1 | 25252 | 6 | 0 | 0 |
| Slice 7 executor (the-way-stage) | Claude Code | 60 | 25899 | 171223 | 211577 | 200103 | 0 | 0 | 0 | 208 | 1 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 71 | 26134 | 235347 | 388060 | 376586 | 0 | 0 | 0 | 71901 | 10 | 0 | 0 |
| Slice 4 executor (the-way-stage) | Claude Code | 48 | 25921 | 243088 | 294507 | 283010 | 0 | 0 | 0 | 44130 | 9 | 0 | 0 |
| Slice 20 executor (the-way-stage) | Claude Code | 146 | 26153 | 353379 | 438431 | 426957 | 0 | 0 | 0 | 30045 | 4 | 0 | 0 |
| Return step agent (the-way-stage) | Claude Code | 133 | 25981 | 387654 | 471770 | 460296 | 0 | 0 | 0 | 145591 | 52 | 0 | 0 |
| Slice 25 executor (the-way-stage) | Claude Code | 54 | 26154 | 290935 | 323105 | 323103 | 0 | 0 | 0 | 16294 | 3 | 0 | 0 |
| Slice 11a executor (the-way-stage) | Claude Code | 61 | 26057 | 273488 | 302589 | 291115 | 0 | 0 | 0 | 25292 | 4 | 0 | 0 |
| Review of whole change (the-way-stage) | Claude Code | 111 | 26143 | 610776 | 839360 | 1579619 | 0 | 751733 | 1 | 4117 | 5 | 140537 | 3 |
| Slice 28 executor (the-way-stage) | Claude Code | 11 | 26493 | 88691 | 97700 | 97698 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 17 executor (the-way-stage) | Claude Code | 139 | 25983 | 374714 | 444569 | 444567 | 0 | 0 | 0 | 91661 | 7 | 0 | 0 |
| Slice 13 executor (the-way-stage) | Claude Code | 72 | 26091 | 285018 | 332303 | 320829 | 0 | 0 | 0 | 35451 | 3 | 0 | 0 |
| Slice 15b executor (the-way-stage) | Claude Code | 24 | 26142 | 243328 | 259348 | 247851 | 0 | 0 | 0 | 4354 | 2 | 0 | 0 |
| Slice 5 executor (the-way-stage) | Claude Code | 75 | 25935 | 228393 | 284688 | 284686 | 0 | 0 | 0 | 32106 | 4 | 0 | 0 |
| Write foundation entries (the-way-stage) | Claude Code | 134 | 25915 | 361511 | 494413 | 482939 | 0 | 0 | 0 | 73451 | 71 | 0 | 0 |
| Fix 2 Minor findings (the-way-stage) | Claude Code | 125 | 26195 | 172729 | 245997 | 489468 | 0 | 243473 | 1 | 17677 | 9 | 0 | 0 |
| Slice 26 executor (the-way-stage) | Claude Code | 46 | 26455 | 179092 | 221371 | 209897 | 0 | 0 | 0 | 64921 | 8 | 0 | 0 |
| Slice 1 tokens executor (the-way-stage) | Claude Code | 27 | 25918 | 273861 | 299456 | 299454 | 0 | 0 | 0 | 14506 | 2 | 0 | 0 |
| Slice 10 executor (the-way-stage) | Claude Code | 93 | 26031 | 287496 | 350507 | 673027 | 0 | 333994 | 1 | 20134 | 3 | 0 | 0 |
| Slice 21 executor (the-way-stage) | Claude Code | 70 | 26092 | 290619 | 334743 | 323269 | 0 | 0 | 0 | 21241 | 1 | 0 | 0 |
| Plan ekran-wyprawy slices (the-way-stage) | Claude Code | 124 | 25888 | 603365 | 897143 | 1656191 | 0 | 770522 | 1 | 12794 | 8 | 0 | 0 |
| Slice 16 executor (the-way-stage) | Claude Code | 31 | 26071 | 227695 | 248845 | 248843 | 0 | 0 | 0 | 23186 | 2 | 0 | 0 |
| Review return step commits (the-way-stage) | Claude Code | 62 | 26069 | 198937 | 258328 | 246854 | 0 | 0 | 0 | 19000 | 9 | 0 | 0 |
| Slice 27 executor (the-way-stage) | Claude Code | 78 | 26581 | 242357 | 313490 | 313488 | 0 | 0 | 0 | 87749 | 18 | 0 | 0 |
| Slice 12 executor (the-way-stage) | Claude Code | 39 | 26024 | 241406 | 272940 | 261466 | 0 | 0 | 0 | 49706 | 7 | 0 | 0 |
| Slice 11b executor (the-way-stage) | Claude Code | 87 | 26062 | 268929 | 321113 | 309639 | 0 | 0 | 0 | 26998 | 8 | 0 | 0 |
| Slice 14 executor (the-way-stage) | Claude Code | 21 | 26050 | 241517 | 254992 | 254990 | 0 | 0 | 0 | 7288 | 2 | 0 | 0 |
| Slice 24 executor (the-way-stage) | Claude Code | 78 | 26235 | 116308 | 211313 | 211311 | 0 | 0 | 0 | 21223 | 2 | 0 | 0 |
| Slice 18 executor (the-way-stage) | Claude Code | 121 | 26269 | 301728 | 364480 | 364478 | 0 | 0 | 0 | 32084 | 3 | 0 | 0 |
| Slice 2 executor (the-way-stage) | Claude Code | 28 | 25889 | 250459 | 281779 | 270471 | 0 | 0 | 0 | 32869 | 6 | 0 | 0 |
| Slice 8b executor (the-way-stage) | Claude Code | 44 | 25971 | 254586 | 290753 | 279279 | 0 | 0 | 0 | 32916 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25710 | 25710 | 25710 | 25708 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix 1 blocking findings (the-way-stage) | Claude Code | 209 | 26188 | 576153 | 689375 | 677901 | 0 | 0 | 0 | 71666 | 18 | 0 | 0 |
| Correction 1 for the remarks (the-way-stage) | Claude Code | 190 | 26098 | 484351 | 625103 | 625101 | 0 | 0 | 0 | 157008 | 10 | 0 | 0 |
| Slice 19 executor (the-way-stage) | Claude Code | 64 | 26068 | 260178 | 306571 | 295097 | 0 | 0 | 0 | 9658 | 3 | 0 | 0 |
| Slice 15a executor (the-way-stage) | Claude Code | 28 | 26101 | 235056 | 252322 | 240825 | 0 | 0 | 0 | 7273 | 1 | 0 | 0 |
| Slice 8a executor (the-way-stage) | Claude Code | 86 | 25928 | 285271 | 341632 | 330158 | 0 | 0 | 0 | 22053 | 5 | 0 | 0 |
