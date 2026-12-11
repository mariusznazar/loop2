# Measures of the cycle run

- Calls in all: 2419
- Calls of the orchestrator: 285
- Calls of subagents: 2134
- Mean context per call: 247957
- Mean context per call of the orchestrator: 448659
- Share of the context in calls above 200000 tokens: 75.7%
- Context of the orchestrator's first call: 47163
- Context of the orchestrator's middle call: 456142
- Context of the orchestrator's last call: 740748
- Cache written, 5 minutes: 11049158
- Cache written, 1 hour: 719467
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1912243
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator e57b88cc-cc36-4e52-bd21-1ea965678981 | Claude Code | 285 | 47163 | 456142 | 740748 | 0 | 719467 | 0 | 0 | 31917 | 21 | 0 | 0 |
| Review of slice 7 (the-way-stage) | Claude Code | 28 | 26109 | 196687 | 220206 | 220204 | 0 | 0 | 0 | 8781 | 2 | 0 | 0 |
| Executor of slice 3 (the-way-stage) | Claude Code | 111 | 26244 | 182199 | 280977 | 269568 | 0 | 0 | 0 | 30425 | 5 | 0 | 0 |
| Executor of slice 16 (the-way-stage) | Claude Code | 38 | 26127 | 99589 | 129025 | 117616 | 0 | 0 | 0 | 51740 | 5 | 0 | 0 |
| Correction for the remarks (the-way-stage) | Claude Code | 98 | 26150 | 390829 | 479743 | 479741 | 0 | 0 | 0 | 80175 | 14 | 0 | 0 |
| Executor of slice 8 (the-way-stage) | Claude Code | 65 | 26129 | 162818 | 215461 | 215459 | 0 | 0 | 0 | 1934 | 3 | 0 | 0 |
| Executor of slice 11 (the-way-stage) | Claude Code | 123 | 26132 | 179474 | 255292 | 243883 | 0 | 0 | 0 | 30091 | 7 | 0 | 0 |
| Executor of slice 15 (the-way-stage) | Claude Code | 71 | 26123 | 172977 | 232314 | 232312 | 0 | 0 | 0 | 13108 | 2 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 56 | 26113 | 240111 | 272491 | 272489 | 0 | 0 | 0 | 51946 | 13 | 0 | 0 |
| Executor of slice 2 (the-way-stage) | Claude Code | 76 | 26247 | 182802 | 245859 | 234450 | 0 | 0 | 0 | 22924 | 2 | 0 | 0 |
| Executor of slice 14 (the-way-stage) | Claude Code | 77 | 26097 | 323233 | 413994 | 413992 | 0 | 0 | 0 | 29803 | 5 | 0 | 0 |
| Executor of slice 13 (the-way-stage) | Claude Code | 35 | 26130 | 146896 | 171815 | 160406 | 0 | 0 | 0 | 24947 | 4 | 0 | 0 |
| Planner of the change (the-way-stage) | Claude Code | 77 | 26155 | 323076 | 685632 | 674247 | 0 | 0 | 0 | 252092 | 28 | 0 | 0 |
| Executor of slice 12 (the-way-stage) | Claude Code | 65 | 26128 | 168660 | 207010 | 195601 | 0 | 0 | 0 | 6860 | 2 | 0 | 0 |
| Executor of slice 6 (the-way-stage) | Claude Code | 52 | 26142 | 101004 | 140828 | 140826 | 0 | 0 | 0 | 23168 | 3 | 0 | 0 |
| Executor of slice 10 (the-way-stage) | Claude Code | 90 | 26119 | 163962 | 228471 | 435551 | 0 | 218489 | 1 | 28161 | 4 | 0 | 0 |
| Executor of slice 7 (the-way-stage) | Claude Code | 48 | 26138 | 92432 | 123097 | 111688 | 0 | 0 | 0 | 8557 | 4 | 0 | 0 |
| Review of slice 10 (the-way-stage) | Claude Code | 41 | 26109 | 224167 | 259736 | 511065 | 0 | 251331 | 1 | 42424 | 8 | 0 | 0 |
| Review of slice 9 (the-way-stage) | Claude Code | 47 | 26107 | 233217 | 277894 | 277892 | 0 | 0 | 0 | 45892 | 6 | 0 | 0 |
| Review of the correction (the-way-stage) | Claude Code | 65 | 26152 | 176144 | 262260 | 262258 | 0 | 0 | 0 | 170031 | 17 | 0 | 0 |
| Return step (the-way-stage) | Claude Code | 107 | 26108 | 319726 | 532873 | 521488 | 0 | 0 | 0 | 77868 | 34 | 0 | 0 |
| Executor of slice 9 (the-way-stage) | Claude Code | 85 | 26131 | 148360 | 200800 | 373027 | 0 | 183636 | 1 | 28690 | 4 | 0 | 0 |
| Executor of slice 1 (the-way-stage) | Claude Code | 104 | 26259 | 198596 | 262784 | 262782 | 0 | 0 | 0 | 34374 | 5 | 0 | 0 |
| Review of the spec (the-way-stage) | Claude Code | 25 | 26157 | 189845 | 228104 | 216719 | 0 | 0 | 0 | 62047 | 10 | 0 | 0 |
| Reader of eleven decisions (the-way-stage) | Claude Code | 42 | 26146 | 165869 | 236277 | 236275 | 0 | 0 | 0 | 85236 | 12 | 0 | 0 |
| Executor of slice 4 (the-way-stage) | Claude Code | 111 | 26166 | 209049 | 291116 | 279707 | 0 | 0 | 0 | 41230 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26027 | 26027 | 26027 | 26025 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor of slice 5 (the-way-stage) | Claude Code | 83 | 26116 | 311805 | 399923 | 399921 | 0 | 0 | 0 | 97341 | 7 | 0 | 0 |
| Fix of whole-change findings (the-way-stage) | Claude Code | 66 | 26127 | 322280 | 454247 | 454245 | 0 | 0 | 0 | 138498 | 15 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 141 | 26099 | 515600 | 708531 | 1967316 | 0 | 1258787 | 2 | 119923 | 18 | 11080 | 2 |
| Writer of the foundation entries (the-way-stage) | Claude Code | 51 | 26156 | 283871 | 356750 | 345365 | 0 | 0 | 0 | 150323 | 32 | 0 | 0 |
| Designer of the spec (the-way-stage) | Claude Code | 30 | 26155 | 189500 | 259441 | 259439 | 0 | 0 | 0 | 108902 | 9 | 0 | 0 |
| Return step of the correction (the-way-stage) | Claude Code | 25 | 26151 | 205964 | 248986 | 237601 | 0 | 0 | 0 | 92375 | 9 | 0 | 0 |
