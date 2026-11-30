# Measures of the cycle run

- Calls in all: 3680
- Calls of the orchestrator: 212
- Calls of subagents: 3468
- Mean context per call: 229765
- Mean context per call of the orchestrator: 356476
- Share of the context in calls above 200000 tokens: 77.0%
- Context of the orchestrator's first call: 47023
- Context of the orchestrator's middle call: 357565
- Context of the orchestrator's last call: 577705
- Cache written, 5 minutes: 13662939
- Cache written, 1 hour: 948636
- Cache written again by the orchestrator: 390745
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1346741
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator f20a0183-8983-4b2f-9f8a-90fcbb1d56ee | Claude Code | 212 | 47023 | 357565 | 577705 | 0 | 948636 | 390745 | 1 | 14393 | 13 | 7074 | 2 |
| Fix of the whole review findings (the-way-stage) | Claude Code | 169 | 26005 | 210214 | 410301 | 801159 | 0 | 402203 | 1 | 31520 | 8 | 0 | 0 |
| Reviewer of Slice 5 (the-way-stage) | Claude Code | 54 | 25936 | 149339 | 186999 | 186997 | 0 | 0 | 0 | 22464 | 6 | 0 | 0 |
| Executor of Slice 25 (the-way-stage) | Claude Code | 108 | 26306 | 305156 | 363107 | 351762 | 0 | 0 | 0 | 14245 | 3 | 0 | 0 |
| Executor of Slice 24 (the-way-stage) | Claude Code | 87 | 26139 | 292287 | 332192 | 320847 | 0 | 0 | 0 | 21385 | 2 | 0 | 0 |
| Executor of Slice 17 (the-way-stage) | Claude Code | 76 | 26062 | 249384 | 349480 | 349478 | 0 | 0 | 0 | 24546 | 7 | 0 | 0 |
| Executor of Slice 11 (the-way-stage) | Claude Code | 89 | 25984 | 231410 | 312841 | 312839 | 0 | 0 | 0 | 26607 | 5 | 0 | 0 |
| Executor of Slice 3 (the-way-stage) | Claude Code | 99 | 25904 | 144755 | 246253 | 246251 | 0 | 0 | 0 | 22612 | 2 | 0 | 0 |
| Executor of Slice 16 (the-way-stage) | Claude Code | 123 | 26212 | 348088 | 409053 | 409051 | 0 | 0 | 0 | 25608 | 8 | 0 | 0 |
| Reviewer of Slice 18 (the-way-stage) | Claude Code | 59 | 25983 | 248399 | 290490 | 290488 | 0 | 0 | 0 | 19575 | 3 | 0 | 0 |
| Executor of Slice 18 (the-way-stage) | Claude Code | 120 | 26262 | 236504 | 295668 | 284323 | 0 | 0 | 0 | 10411 | 4 | 0 | 0 |
| Executor of Slice 2 (the-way-stage) | Claude Code | 31 | 25924 | 148672 | 166251 | 166249 | 0 | 0 | 0 | 8444 | 2 | 0 | 0 |
| Screenshots of the changed screens (the-way-stage) | Claude Code | 73 | 25941 | 127928 | 180503 | 180501 | 0 | 0 | 0 | 7216 | 3 | 0 | 0 |
| Executor of Slice 19 (the-way-stage) | Claude Code | 66 | 26165 | 260310 | 310005 | 310003 | 0 | 0 | 0 | 15030 | 4 | 0 | 0 |
| Reviewer of the whole change (the-way-stage) | Claude Code | 112 | 26039 | 370074 | 515594 | 961815 | 0 | 457566 | 1 | 22227 | 7 | 21293 | 2 |
| Executor of Slice 22 (the-way-stage) | Claude Code | 66 | 26239 | 262413 | 314529 | 303184 | 0 | 0 | 0 | 9114 | 2 | 0 | 0 |
| Executor of Slice 26 (the-way-stage) | Claude Code | 50 | 26077 | 246992 | 288012 | 276667 | 0 | 0 | 0 | 34328 | 4 | 0 | 0 |
| Executor of Slice 13 (the-way-stage) | Claude Code | 65 | 26021 | 181493 | 233417 | 222072 | 0 | 0 | 0 | 30672 | 4 | 0 | 0 |
| Return step agent (the-way-stage) | Claude Code | 129 | 25981 | 267796 | 421740 | 410395 | 0 | 0 | 0 | 164387 | 55 | 0 | 0 |
| Executor of Slice 5 (the-way-stage) | Claude Code | 99 | 25936 | 213915 | 269603 | 756573 | 0 | 486972 | 2 | 18482 | 4 | 0 | 0 |
| Executor of Slice 8 (the-way-stage) | Claude Code | 56 | 26023 | 113999 | 238303 | 226935 | 0 | 0 | 0 | 11714 | 6 | 0 | 0 |
| Reviewer of Slice 2 (the-way-stage) | Claude Code | 39 | 25909 | 110267 | 275549 | 275547 | 0 | 0 | 0 | 6771 | 3 | 0 | 0 |
| Executor of Slice 23 (the-way-stage) | Claude Code | 52 | 26253 | 200131 | 238015 | 226670 | 0 | 0 | 0 | 16153 | 4 | 0 | 0 |
| Reviewer of the return step (the-way-stage) | Claude Code | 83 | 25938 | 131814 | 286801 | 275456 | 0 | 0 | 0 | 12602 | 11 | 0 | 0 |
| Reviewer of Slice 12 (the-way-stage) | Claude Code | 46 | 26025 | 165104 | 201261 | 189916 | 0 | 0 | 0 | 42308 | 7 | 0 | 0 |
| Executor of Slice 4 (the-way-stage) | Claude Code | 99 | 25953 | 240470 | 300949 | 289604 | 0 | 0 | 0 | 52457 | 9 | 0 | 0 |
| Executor of Slice 20 (the-way-stage) | Claude Code | 56 | 26194 | 147705 | 188118 | 188116 | 0 | 0 | 0 | 34632 | 9 | 0 | 0 |
| Executor of Slice 6 (the-way-stage) | Claude Code | 56 | 25957 | 145924 | 205931 | 205929 | 0 | 0 | 0 | 24111 | 9 | 0 | 0 |
| Executor of Slice 9 (the-way-stage) | Claude Code | 52 | 26014 | 136783 | 212853 | 201485 | 0 | 0 | 0 | 26148 | 5 | 0 | 0 |
| Executor of Slice 12 (the-way-stage) | Claude Code | 108 | 25958 | 275354 | 335262 | 335260 | 0 | 0 | 0 | 54057 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25690 | 25690 | 25690 | 14345 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor of Slice 29 (the-way-stage) | Claude Code | 47 | 26020 | 138736 | 175579 | 164234 | 0 | 0 | 0 | 24279 | 4 | 0 | 0 |
| Reviewer of Slice 4 (the-way-stage) | Claude Code | 56 | 25936 | 178975 | 225436 | 225434 | 0 | 0 | 0 | 41478 | 6 | 0 | 0 |
| Executor of Slice 14 (the-way-stage) | Claude Code | 101 | 26052 | 254449 | 311568 | 311566 | 0 | 0 | 0 | 44964 | 8 | 0 | 0 |
| Reviewer of Slice 16 (the-way-stage) | Claude Code | 55 | 25983 | 164517 | 197171 | 185826 | 0 | 0 | 0 | 19077 | 4 | 0 | 0 |
| Executor of Slice 27 (the-way-stage) | Claude Code | 81 | 26230 | 233037 | 296579 | 296577 | 0 | 0 | 0 | 29598 | 4 | 0 | 0 |
| Executor of Slice 21 (the-way-stage) | Claude Code | 73 | 26228 | 263510 | 313666 | 302321 | 0 | 0 | 0 | 12665 | 2 | 0 | 0 |
| Planner of the task cycle (the-way-stage) | Claude Code | 125 | 25915 | 426296 | 653993 | 642648 | 0 | 0 | 0 | 149303 | 20 | 7930 | 1 |
| Executor of Slice 15 (the-way-stage) | Claude Code | 117 | 26073 | 282683 | 348844 | 348842 | 0 | 0 | 0 | 57412 | 12 | 0 | 0 |
| Executor of Slice 28 (the-way-stage) | Claude Code | 148 | 26350 | 272416 | 358749 | 347404 | 0 | 0 | 0 | 35771 | 7 | 0 | 0 |
| Executor of Slice 10 (the-way-stage) | Claude Code | 37 | 26008 | 221183 | 244304 | 232936 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix of I-2 by the human's decision (the-way-stage) | Claude Code | 112 | 26008 | 237459 | 316841 | 305496 | 0 | 0 | 0 | 48512 | 14 | 0 | 0 |
| Foundation entries agent (the-way-stage) | Claude Code | 141 | 25901 | 257977 | 346468 | 335123 | 0 | 0 | 0 | 130202 | 75 | 0 | 0 |
| Executor of Slice 1 (the-way-stage) | Claude Code | 19 | 25925 | 216455 | 233563 | 233561 | 0 | 0 | 0 | 198 | 1 | 0 | 0 |
| Executor of Slice 7 (the-way-stage) | Claude Code | 33 | 26016 | 99594 | 172422 | 161054 | 0 | 0 | 0 | 12256 | 5 | 0 | 0 |
