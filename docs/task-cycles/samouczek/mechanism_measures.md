# Measures of the cycle run

- Calls in all: 3761
- Calls of the orchestrator: 308
- Calls of subagents: 3453
- Mean context per call: 285165
- Mean context per call of the orchestrator: 443920
- Share of the context in calls above 200000 tokens: 88.5%
- Context of the orchestrator's first call: 47681
- Context of the orchestrator's middle call: 435848
- Context of the orchestrator's last call: 708793
- Cache written, 5 minutes: 18974200
- Cache written, 1 hour: 685890
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 3462627
- Calls of subagents with a cache write again: 9

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 422dbab1-b687-40de-8646-4d90f9d667c6 | Claude Code | 308 | 47681 | 435848 | 708793 | 0 | 685890 | 0 | 0 | 3922 | 10 | 6650 | 1 |
| Slice 7 executor (the-way-stage) | Claude Code | 28 | 26442 | 230307 | 255361 | 243864 | 0 | 0 | 0 | 203 | 1 | 0 | 0 |
| Slice 1 executor (the-way-stage) | Claude Code | 47 | 26732 | 247841 | 276830 | 276828 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 31 executor (the-way-stage) | Claude Code | 64 | 26685 | 220776 | 256365 | 244891 | 0 | 0 | 0 | 32322 | 4 | 0 | 0 |
| Plan task samouczek (the-way-stage) | Claude Code | 98 | 26505 | 384733 | 556950 | 545476 | 0 | 0 | 0 | 18877 | 8 | 0 | 0 |
| Slice 29 executor (the-way-stage) | Claude Code | 149 | 26616 | 342019 | 413856 | 413854 | 0 | 0 | 0 | 15409 | 4 | 0 | 0 |
| Slice 26 executor (the-way-stage) | Claude Code | 120 | 26678 | 303085 | 366708 | 355234 | 0 | 0 | 0 | 21497 | 7 | 0 | 0 |
| Slice 28 executor (the-way-stage) | Claude Code | 39 | 26603 | 127735 | 166892 | 155418 | 0 | 0 | 0 | 12251 | 2 | 0 | 0 |
| Correction K3 Programy walk (the-way-stage) | Claude Code | 42 | 26696 | 90349 | 108147 | 108145 | 0 | 0 | 0 | 4739 | 1 | 0 | 0 |
| Slice 37 executor (the-way-stage) | Claude Code | 97 | 26682 | 276767 | 325589 | 314115 | 0 | 0 | 0 | 17766 | 5 | 0 | 0 |
| Slice 21 executor (the-way-stage) | Claude Code | 112 | 26478 | 398770 | 500464 | 959221 | 0 | 458759 | 1 | 93778 | 12 | 0 | 0 |
| Slice 19 executor (the-way-stage) | Claude Code | 51 | 26508 | 289550 | 339988 | 328491 | 0 | 0 | 0 | 50359 | 4 | 0 | 0 |
| Slice 8 executor (the-way-stage) | Claude Code | 25 | 26441 | 84294 | 252997 | 241500 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 3 executor (the-way-stage) | Claude Code | 25 | 26612 | 212124 | 231068 | 219571 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 9 executor (the-way-stage) | Claude Code | 15 | 26437 | 209822 | 220129 | 208630 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 11 executor (the-way-stage) | Claude Code | 34 | 26455 | 242853 | 267592 | 256095 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review slice 14 (the-way-stage) | Claude Code | 5 | 26485 | 49150 | 50851 | 50849 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 32 executor (the-way-stage) | Claude Code | 83 | 26674 | 189823 | 226179 | 214705 | 0 | 0 | 0 | 5963 | 3 | 0 | 0 |
| Correction K2 saved game and test (the-way-stage) | Claude Code | 139 | 26654 | 375979 | 481854 | 897034 | 0 | 426654 | 1 | 27499 | 7 | 0 | 0 |
| Slice 24 executor (the-way-stage) | Claude Code | 116 | 26735 | 320445 | 384475 | 373001 | 0 | 0 | 0 | 29386 | 3 | 0 | 0 |
| Slice 15 executor (the-way-stage) | Claude Code | 40 | 26471 | 231301 | 264609 | 253135 | 0 | 0 | 0 | 41024 | 8 | 0 | 0 |
| Slice 2 executor (the-way-stage) | Claude Code | 20 | 26715 | 191681 | 208939 | 197442 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 30 executor (the-way-stage) | Claude Code | 88 | 26638 | 311572 | 375367 | 363893 | 0 | 0 | 0 | 13501 | 2 | 0 | 0 |
| Slice 23 executor (the-way-stage) | Claude Code | 57 | 26640 | 380893 | 447445 | 447443 | 0 | 0 | 0 | 43873 | 9 | 0 | 0 |
| Slice 6 executor (the-way-stage) | Claude Code | 30 | 26445 | 271033 | 295489 | 283992 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix A of whole-change review (the-way-stage) | Claude Code | 180 | 26790 | 426130 | 585751 | 574277 | 0 | 0 | 0 | 53914 | 7 | 0 | 0 |
| Slice 18 executor (the-way-stage) | Claude Code | 133 | 26481 | 413574 | 530700 | 1371280 | 0 | 852054 | 2 | 56542 | 5 | 0 | 0 |
| Slice 12 executor (the-way-stage) | Claude Code | 32 | 26444 | 185905 | 214781 | 214779 | 0 | 0 | 0 | 58777 | 6 | 0 | 0 |
| Slice 33 executor (the-way-stage) | Claude Code | 59 | 26722 | 195707 | 236764 | 225290 | 0 | 0 | 0 | 1007 | 2 | 0 | 0 |
| Foundation entries part A (the-way-stage) | Claude Code | 49 | 26425 | 191668 | 264651 | 253177 | 0 | 0 | 0 | 74401 | 19 | 0 | 0 |
| Foundation entries part C (the-way-stage) | Claude Code | 37 | 26697 | 112148 | 144185 | 144183 | 0 | 0 | 0 | 67858 | 12 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 103 | 26763 | 287332 | 390162 | 732451 | 0 | 353763 | 1 | 105156 | 16 | 0 | 0 |
| Slice 38 executor (the-way-stage) | Claude Code | 89 | 26657 | 256211 | 312996 | 301522 | 0 | 0 | 0 | 24122 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26235 | 26235 | 26235 | 26233 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Correction K1 step control (the-way-stage) | Claude Code | 154 | 26647 | 422975 | 514093 | 514091 | 0 | 0 | 0 | 55020 | 4 | 0 | 0 |
| Foundation entries part B (the-way-stage) | Claude Code | 69 | 26528 | 263591 | 338131 | 326657 | 0 | 0 | 0 | 178570 | 65 | 0 | 0 |
| Slice 20 executor (the-way-stage) | Claude Code | 76 | 26518 | 322962 | 360393 | 684979 | 0 | 336083 | 1 | 3102 | 3 | 0 | 0 |
| Slice 36 executor (the-way-stage) | Claude Code | 51 | 26726 | 246501 | 276038 | 264564 | 0 | 0 | 0 | 21655 | 3 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 114 | 26771 | 387369 | 523747 | 979504 | 0 | 455759 | 1 | 20263 | 6 | 8944 | 2 |
| Slice 22 executor (the-way-stage) | Claude Code | 84 | 26490 | 381351 | 453095 | 441621 | 0 | 0 | 0 | 62550 | 6 | 0 | 0 |
| Slice 25 executor (the-way-stage) | Claude Code | 39 | 26667 | 115619 | 149154 | 149152 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 27 executor (the-way-stage) | Claude Code | 60 | 26610 | 242398 | 283075 | 271601 | 0 | 0 | 0 | 19001 | 5 | 0 | 0 |
| Slice 14 executor (the-way-stage) | Claude Code | 32 | 26477 | 124409 | 160812 | 160810 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 34 executor (the-way-stage) | Claude Code | 82 | 26763 | 325350 | 368024 | 356550 | 0 | 0 | 0 | 25777 | 4 | 0 | 0 |
| Slice 5 executor (the-way-stage) | Claude Code | 19 | 26454 | 152499 | 163147 | 151650 | 0 | 0 | 0 | 203 | 1 | 0 | 0 |
| Slice 10 executor (the-way-stage) | Claude Code | 17 | 26420 | 181024 | 193393 | 181896 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 16 executor (the-way-stage) | Claude Code | 47 | 26503 | 281043 | 319300 | 624585 | 0 | 305287 | 1 | 27390 | 6 | 0 | 0 |
| Slice 13 executor (the-way-stage) | Claude Code | 39 | 26476 | 198501 | 235104 | 235102 | 0 | 0 | 0 | 4969 | 2 | 0 | 0 |
| Return step after correction 1 (the-way-stage) | Claude Code | 79 | 26678 | 213264 | 294362 | 568628 | 0 | 274268 | 1 | 167200 | 39 | 0 | 0 |
| Slice 39 executor (the-way-stage) | Claude Code | 33 | 26729 | 134708 | 164746 | 153272 | 0 | 0 | 0 | 57746 | 6 | 0 | 0 |
| Slice 35 executor (the-way-stage) | Claude Code | 57 | 26778 | 108046 | 126261 | 114787 | 0 | 0 | 0 | 3929 | 3 | 0 | 0 |
| Fix B of whole-change review (the-way-stage) | Claude Code | 19 | 26729 | 72190 | 80266 | 80264 | 0 | 0 | 0 | 25768 | 8 | 0 | 0 |
| Slice 17 executor (the-way-stage) | Claude Code | 95 | 26479 | 446165 | 510871 | 510869 | 0 | 0 | 0 | 44536 | 9 | 0 | 0 |
| Slice 4 executor (the-way-stage) | Claude Code | 44 | 26544 | 222970 | 247636 | 236139 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review slice 13 (the-way-stage) | Claude Code | 36 | 26466 | 142757 | 171462 | 171460 | 0 | 0 | 0 | 5183 | 3 | 0 | 0 |
