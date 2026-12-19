# Measures of the cycle run

- Calls in all: 3285
- Calls of the orchestrator: 250
- Calls of subagents: 3035
- Mean context per call: 274995
- Mean context per call of the orchestrator: 356151
- Share of the context in calls above 200000 tokens: 86.0%
- Context of the orchestrator's first call: 47688
- Context of the orchestrator's middle call: 345145
- Context of the orchestrator's last call: 577909
- Cache written, 5 minutes: 15255282
- Cache written, 1 hour: 549597
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1530356
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1003e6a1-4ee0-4cd3-9ffe-99d9e38f1aff | Claude Code | 250 | 47688 | 345145 | 577909 | 0 | 549597 | 0 | 0 | 5953 | 8 | 0 | 0 |
| Slice 6 executor (the-way-stage) | Claude Code | 32 | 26592 | 205339 | 231341 | 231339 | 0 | 0 | 0 | 3741 | 3 | 0 | 0 |
| Slice 1 retry executor (the-way-stage) | Claude Code | 10 | 26455 | 55546 | 62591 | 62589 | 0 | 0 | 0 | 8276 | 2 | 0 | 0 |
| Slice 25 executor (the-way-stage) | Claude Code | 23 | 26961 | 197067 | 213439 | 201942 | 0 | 0 | 0 | 6025 | 2 | 0 | 0 |
| Slice 24 executor (the-way-stage) | Claude Code | 44 | 27014 | 249852 | 448626 | 448624 | 0 | 0 | 0 | 12325 | 2 | 0 | 0 |
| Plan task edycja-reguly (the-way-stage) | Claude Code | 80 | 26392 | 323496 | 564263 | 552789 | 0 | 0 | 0 | 9444 | 8 | 3110 | 1 |
| Review return step (the-way-stage) | Claude Code | 57 | 26666 | 230503 | 280395 | 280393 | 0 | 0 | 0 | 26985 | 9 | 0 | 0 |
| Slice 32 executor (the-way-stage) | Claude Code | 55 | 26894 | 214401 | 248896 | 237399 | 0 | 0 | 0 | 5227 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26141 | 26141 | 26141 | 26139 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 29 executor (the-way-stage) | Claude Code | 45 | 26924 | 287055 | 334076 | 322579 | 0 | 0 | 0 | 23773 | 5 | 0 | 0 |
| Slice 18 executor (the-way-stage) | Claude Code | 62 | 26851 | 244434 | 335567 | 335565 | 0 | 0 | 0 | 56734 | 11 | 0 | 0 |
| Slice 13 executor (the-way-stage) | Claude Code | 61 | 26687 | 221283 | 294859 | 283385 | 0 | 0 | 0 | 38006 | 6 | 0 | 0 |
| Slice 2 executor (the-way-stage) | Claude Code | 34 | 26462 | 166841 | 194615 | 183118 | 0 | 0 | 0 | 17362 | 7 | 0 | 0 |
| Slice 33 executor (the-way-stage) | Claude Code | 21 | 26925 | 96819 | 116224 | 104727 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 7 executor (the-way-stage) | Claude Code | 40 | 26586 | 299234 | 332221 | 320724 | 0 | 0 | 0 | 14357 | 3 | 0 | 0 |
| Slice 31 executor (the-way-stage) | Claude Code | 30 | 26894 | 199023 | 219324 | 207827 | 0 | 0 | 0 | 2883 | 2 | 0 | 0 |
| Slice 20 executor (the-way-stage) | Claude Code | 57 | 26952 | 180038 | 253036 | 241562 | 0 | 0 | 0 | 31593 | 4 | 0 | 0 |
| Slice 8 executor (the-way-stage) | Claude Code | 31 | 26592 | 146251 | 176207 | 176205 | 0 | 0 | 0 | 9895 | 3 | 0 | 0 |
| Slice 26 executor (the-way-stage) | Claude Code | 118 | 26858 | 434055 | 509435 | 509433 | 0 | 0 | 0 | 58988 | 4 | 0 | 0 |
| Slice 12 executor (the-way-stage) | Claude Code | 142 | 26622 | 376694 | 490845 | 479371 | 0 | 0 | 0 | 70159 | 7 | 0 | 0 |
| Slice 15 executor (the-way-stage) | Claude Code | 41 | 26796 | 177882 | 234634 | 223160 | 0 | 0 | 0 | 22906 | 8 | 0 | 0 |
| Review slice 10 (the-way-stage) | Claude Code | 5 | 26587 | 49114 | 51782 | 51780 | 0 | 0 | 0 | 1132 | 2 | 0 | 0 |
| Slice 3 executor (the-way-stage) | Claude Code | 25 | 26478 | 268411 | 287762 | 276265 | 0 | 0 | 0 | 33998 | 4 | 0 | 0 |
| Slice 23 executor (the-way-stage) | Claude Code | 34 | 26995 | 194646 | 226981 | 215507 | 0 | 0 | 0 | 13718 | 6 | 0 | 0 |
| Slice 11 executor (the-way-stage) | Claude Code | 73 | 26603 | 335364 | 424533 | 413059 | 0 | 0 | 0 | 53827 | 8 | 0 | 0 |
| Slice 14 executor (the-way-stage) | Claude Code | 113 | 26725 | 258324 | 320127 | 308653 | 0 | 0 | 0 | 212 | 1 | 0 | 0 |
| Slice 5 executor (the-way-stage) | Claude Code | 25 | 26479 | 156501 | 177870 | 177868 | 0 | 0 | 0 | 13342 | 2 | 0 | 0 |
| Slice 16 executor (the-way-stage) | Claude Code | 107 | 26869 | 256141 | 315713 | 304239 | 0 | 0 | 0 | 25609 | 2 | 0 | 0 |
| Fix red CI test (the-way-stage) | Claude Code | 8 | 26663 | 58221 | 64074 | 64072 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review whole change (the-way-stage) | Claude Code | 249 | 26830 | 432743 | 817332 | 2336214 | 0 | 1530356 | 2 | 114095 | 17 | 5408 | 2 |
| Return step (the-way-stage) | Claude Code | 106 | 26760 | 253024 | 369877 | 369875 | 0 | 0 | 0 | 69900 | 28 | 0 | 0 |
| Slice 28 executor (the-way-stage) | Claude Code | 58 | 26945 | 356896 | 445485 | 445483 | 0 | 0 | 0 | 222 | 1 | 0 | 0 |
| Slice 35 executor (the-way-stage) | Claude Code | 81 | 26777 | 276146 | 368135 | 368133 | 0 | 0 | 0 | 37292 | 8 | 0 | 0 |
| Slice 27 executor (the-way-stage) | Claude Code | 113 | 26888 | 375276 | 439254 | 439252 | 0 | 0 | 0 | 47241 | 5 | 0 | 0 |
| Slice 21 executor (the-way-stage) | Claude Code | 108 | 26976 | 199178 | 267966 | 256492 | 0 | 0 | 0 | 20746 | 3 | 0 | 0 |
| Slice 9 executor (the-way-stage) | Claude Code | 63 | 26616 | 248975 | 279773 | 268276 | 0 | 0 | 0 | 211 | 1 | 0 | 0 |
| Slice 34 executor (the-way-stage) | Claude Code | 11 | 26812 | 107285 | 113653 | 102156 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 4 executor (the-way-stage) | Claude Code | 75 | 26491 | 259093 | 370359 | 358862 | 0 | 0 | 0 | 15344 | 8 | 0 | 0 |
| Review correction 1 (the-way-stage) | Claude Code | 97 | 26774 | 193040 | 304603 | 293129 | 0 | 0 | 0 | 178774 | 21 | 30309 | 1 |
| Slice 17 executor (the-way-stage) | Claude Code | 29 | 26936 | 181120 | 209209 | 209207 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 22 executor (the-way-stage) | Claude Code | 57 | 27019 | 271692 | 365827 | 354353 | 0 | 0 | 0 | 69924 | 8 | 0 | 0 |
| Slice 19 executor (the-way-stage) | Claude Code | 63 | 26924 | 220779 | 281818 | 270344 | 0 | 0 | 0 | 52983 | 4 | 0 | 0 |
| Correction 1 (the-way-stage) | Claude Code | 165 | 26664 | 341107 | 434349 | 434347 | 0 | 0 | 0 | 53892 | 13 | 0 | 0 |
| Slice 1 executor (the-way-stage) | Claude Code | 42 | 26465 | 175107 | 261333 | 261331 | 0 | 0 | 0 | 23354 | 6 | 0 | 0 |
| Write foundation entries (the-way-stage) | Claude Code | 145 | 26406 | 315788 | 448714 | 437240 | 0 | 0 | 0 | 195037 | 80 | 2109 | 1 |
| Slice 30 executor (the-way-stage) | Claude Code | 43 | 26967 | 265416 | 301368 | 289871 | 0 | 0 | 0 | 17061 | 4 | 0 | 0 |
| Fix review findings (the-way-stage) | Claude Code | 138 | 26873 | 232591 | 320447 | 320445 | 0 | 0 | 0 | 41750 | 8 | 0 | 0 |
| Slice 10 executor (the-way-stage) | Claude Code | 18 | 26614 | 200760 | 211456 | 199959 | 0 | 0 | 0 | 7413 | 2 | 0 | 0 |
