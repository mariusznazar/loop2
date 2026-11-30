# Measures of the cycle run

- Calls in all: 3280
- Calls of the orchestrator: 347
- Calls of subagents: 2933
- Mean context per call: 261603
- Mean context per call of the orchestrator: 435119
- Share of the context in calls above 200000 tokens: 79.7%
- Context of the orchestrator's first call: 49448
- Context of the orchestrator's middle call: 435441
- Context of the orchestrator's last call: 719845
- Cache written, 5 minutes: 15387074
- Cache written, 1 hour: 698813
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 3914030
- Calls of subagents with a cache write again: 10

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator acaa6d6d-9ff3-4cf2-89d8-84f17278152b | Claude Code | 347 | 49448 | 435441 | 719845 | 0 | 698813 | 0 | 0 | 6823 | 14 | 6340 | 1 |
| Slice 13 executor (the-way-stage) | Claude Code | 38 | 25873 | 85860 | 126677 | 115309 | 0 | 0 | 0 | 12251 | 3 | 0 | 0 |
| Slice 19 executor (the-way-stage) | Claude Code | 48 | 25873 | 175171 | 209087 | 197719 | 0 | 0 | 0 | 10231 | 3 | 0 | 0 |
| Designer of spec for czary-maga (the-way-stage) | Claude Code | 59 | 25859 | 252964 | 307742 | 565723 | 0 | 269326 | 1 | 88592 | 29 | 0 | 0 |
| Fix of the whole-change review (the-way-stage) | Claude Code | 165 | 25931 | 506940 | 626361 | 615016 | 0 | 0 | 0 | 70649 | 10 | 0 | 0 |
| Slice 1 executor (the-way-stage) | Claude Code | 80 | 25873 | 222869 | 298990 | 285438 | 0 | 0 | 0 | 42899 | 7 | 0 | 0 |
| Slice 24 reviewer (the-way-stage) | Claude Code | 57 | 26060 | 194094 | 243826 | 232481 | 0 | 21117 | 1 | 56105 | 3 | 0 | 0 |
| Return step reviewer (the-way-stage) | Claude Code | 75 | 25866 | 248551 | 346569 | 636820 | 0 | 290253 | 1 | 5822 | 13 | 0 | 0 |
| Slice 24 executor (the-way-stage) | Claude Code | 105 | 25848 | 334959 | 485647 | 922876 | 0 | 448574 | 1 | 55914 | 2 | 0 | 0 |
| Return step agent (the-way-stage) | Claude Code | 119 | 25844 | 248607 | 372894 | 1027510 | 0 | 654618 | 2 | 181684 | 61 | 0 | 0 |
| Correction 1c: source kind and tests (the-way-stage) | Claude Code | 38 | 25949 | 109562 | 142411 | 131066 | 0 | 0 | 0 | 50650 | 7 | 0 | 0 |
| Slice 12 executor (the-way-stage) | Claude Code | 28 | 25873 | 181225 | 204408 | 193040 | 0 | 0 | 0 | 4945 | 2 | 0 | 0 |
| Slice 7 reviewer (the-way-stage) | Claude Code | 81 | 25964 | 211851 | 259886 | 259884 | 0 | 0 | 0 | 88095 | 5 | 0 | 0 |
| Slice 5 executor (the-way-stage) | Claude Code | 102 | 25848 | 299123 | 366861 | 714570 | 0 | 347711 | 1 | 43979 | 10 | 0 | 0 |
| Slice 2 reviewer (the-way-stage) | Claude Code | 12 | 25860 | 66649 | 90849 | 90847 | 0 | 0 | 0 | 7304 | 2 | 0 | 0 |
| Diagnose possible load defect (the-way-stage) | Claude Code | 31 | 25795 | 54711 | 73594 | 73592 | 0 | 0 | 0 | 19527 | 6 | 0 | 0 |
| Fix of the red CI run (the-way-stage) | Claude Code | 73 | 25943 | 128145 | 151510 | 151508 | 0 | 0 | 0 | 188 | 1 | 0 | 0 |
| Slice 3 executor (the-way-stage) | Claude Code | 38 | 25873 | 145387 | 168736 | 157368 | 0 | 0 | 0 | 4757 | 2 | 0 | 0 |
| Slice 6 reviewer (the-way-stage) | Claude Code | 7 | 25875 | 47696 | 51861 | 51859 | 0 | 0 | 0 | 190 | 1 | 0 | 0 |
| Slice 15 executor (the-way-stage) | Claude Code | 111 | 25873 | 173829 | 312857 | 301489 | 0 | 0 | 0 | 22656 | 3 | 0 | 0 |
| Review spec for czary-maga (the-way-stage) | Claude Code | 41 | 25839 | 162495 | 217538 | 206193 | 0 | 0 | 0 | 123322 | 28 | 0 | 0 |
| Slice 14 executor (the-way-stage) | Claude Code | 29 | 25873 | 149330 | 176587 | 165219 | 0 | 0 | 0 | 3771 | 2 | 0 | 0 |
| Slice 23 executor (the-way-stage) | Claude Code | 153 | 25867 | 253161 | 341004 | 329659 | 0 | 0 | 0 | 39044 | 4 | 0 | 0 |
| Slice 6 executor (the-way-stage) | Claude Code | 22 | 25873 | 103518 | 179304 | 179302 | 0 | 0 | 0 | 15556 | 1 | 0 | 0 |
| Slice 11 executor (the-way-stage) | Claude Code | 38 | 25873 | 174039 | 204460 | 204458 | 0 | 0 | 0 | 18453 | 3 | 0 | 0 |
| Slice 2 executor (the-way-stage) | Claude Code | 34 | 25873 | 198054 | 226842 | 215474 | 0 | 0 | 0 | 7771 | 3 | 0 | 0 |
| Slice 16 executor (the-way-stage) | Claude Code | 29 | 25873 | 174516 | 194039 | 182671 | 0 | 0 | 0 | 30207 | 3 | 0 | 0 |
| Slice 22 executor (the-way-stage) | Claude Code | 21 | 25852 | 126489 | 144325 | 132980 | 0 | 0 | 0 | 4895 | 2 | 0 | 0 |
| Planner for czary-maga (the-way-stage) | Claude Code | 58 | 25879 | 379886 | 482327 | 470982 | 0 | 0 | 0 | 186279 | 19 | 39395 | 1 |
| Slice 21 executor (the-way-stage) | Claude Code | 24 | 25852 | 114899 | 136639 | 125294 | 0 | 0 | 0 | 50502 | 7 | 0 | 0 |
| Slice 9 executor (the-way-stage) | Claude Code | 92 | 25848 | 233150 | 290559 | 279214 | 0 | 0 | 0 | 44142 | 8 | 0 | 0 |
| Slice 18 executor (the-way-stage) | Claude Code | 20 | 25873 | 178587 | 205533 | 205531 | 0 | 0 | 0 | 26881 | 3 | 0 | 0 |
| Slice 20 executor (the-way-stage) | Claude Code | 76 | 25852 | 162469 | 200517 | 200515 | 0 | 0 | 0 | 25189 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25639 | 25639 | 25639 | 25637 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Foundation entries for czary-maga (the-way-stage) | Claude Code | 138 | 25870 | 316934 | 457181 | 457179 | 0 | 0 | 0 | 155408 | 83 | 2709 | 1 |
| Correction 1a: Polish plural of units (the-way-stage) | Claude Code | 59 | 25949 | 170132 | 216739 | 216737 | 0 | 0 | 0 | 31679 | 5 | 0 | 0 |
| Second planner for czary-maga (the-way-stage) | Claude Code | 114 | 25897 | 460488 | 637483 | 626138 | 0 | 0 | 0 | 160252 | 22 | 17455 | 1 |
| Slice 5 reviewer (the-way-stage) | Claude Code | 82 | 25869 | 188133 | 233021 | 221676 | 0 | 0 | 0 | 36936 | 6 | 0 | 0 |
| Slice 7 executor (the-way-stage) | Claude Code | 108 | 25852 | 303645 | 374202 | 362857 | 0 | 0 | 0 | 39231 | 6 | 0 | 0 |
| Slice 10 executor (the-way-stage) | Claude Code | 97 | 25848 | 249649 | 320879 | 309534 | 0 | 0 | 0 | 75688 | 5 | 0 | 0 |
| Slice 17 executor (the-way-stage) | Claude Code | 115 | 25852 | 231302 | 316898 | 316896 | 0 | 0 | 0 | 45129 | 7 | 0 | 0 |
| Slice 4 executor (the-way-stage) | Claude Code | 33 | 25873 | 206369 | 232556 | 221188 | 0 | 0 | 0 | 16340 | 4 | 0 | 0 |
| Slice 8 executor (the-way-stage) | Claude Code | 99 | 25848 | 281455 | 377222 | 365877 | 0 | 0 | 0 | 49100 | 8 | 0 | 0 |
| Whole-change reviewer (the-way-stage) | Claude Code | 160 | 25869 | 470095 | 685231 | 2567660 | 0 | 1882431 | 3 | 32946 | 15 | 9320 | 2 |
| Correction 1b: Załóż reason and the chest (the-way-stage) | Claude Code | 23 | 25949 | 72100 | 85433 | 74088 | 0 | 0 | 0 | 77381 | 8 | 0 | 0 |
