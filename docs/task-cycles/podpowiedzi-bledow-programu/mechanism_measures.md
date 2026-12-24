# Measures of the cycle run

- Calls in all: 1112
- Calls of the orchestrator: 156
- Calls of subagents: 956
- Mean context per call: 183614
- Mean context per call of the orchestrator: 238699
- Share of the context in calls above 200000 tokens: 57.6%
- Context of the orchestrator's first call: 51251
- Context of the orchestrator's middle call: 300036
- Context of the orchestrator's last call: 206675
- Cache written, 5 minutes: 5720860
- Cache written, 1 hour: 529077
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1120671
- Calls of subagents with a cache write again: 6

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 0d472cdd-95ca-4bad-8545-662fb219859a | Claude Code | 156 | 51251 | 300036 | 206675 | 0 | 529077 | 0 | 0 | 23752 | 9 | 5813 | 1 |
| slice 5 executor (the-way-stage) | Claude Code | 53 | 26399 | 154406 | 192534 | 180972 | 0 | 0 | 0 | 239 | 1 | 0 | 0 |
| slice 8 executor (the-way-stage) | Claude Code | 26 | 26405 | 135727 | 164689 | 153127 | 0 | 0 | 0 | 72654 | 9 | 0 | 0 |
| foundation entries (the-way-stage) | Claude Code | 17 | 26411 | 200386 | 227150 | 215612 | 0 | 0 | 0 | 220729 | 19 | 9899 | 1 |
| whole change review (the-way-stage) | Claude Code | 34 | 26390 | 335298 | 165965 | 586950 | 0 | 106804 | 1 | 117545 | 9 | 14350 | 2 |
| slice 6 executor (the-way-stage) | Claude Code | 60 | 26375 | 305434 | 352810 | 341272 | 0 | 0 | 0 | 40929 | 5 | 0 | 0 |
| slice 2 executor (the-way-stage) | Claude Code | 27 | 26424 | 196207 | 214883 | 214881 | 0 | 0 | 0 | 6884 | 4 | 0 | 0 |
| slice 14 executor (the-way-stage) | Claude Code | 73 | 26370 | 251336 | 307402 | 295864 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26329 | 26329 | 26329 | 14791 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 9 executor (the-way-stage) | Claude Code | 76 | 26398 | 138095 | 182707 | 171145 | 0 | 0 | 0 | 195 | 1 | 0 | 0 |
| review of slice 5 (the-way-stage) | Claude Code | 15 | 26371 | 159139 | 176712 | 165174 | 0 | 0 | 0 | 24497 | 1 | 0 | 0 |
| slice 4 executor (the-way-stage) | Claude Code | 113 | 26412 | 224712 | 282874 | 804252 | 0 | 521380 | 2 | 21418 | 4 | 0 | 0 |
| review slice 4 (the-way-stage) | Claude Code | 34 | 26375 | 161957 | 195530 | 524737 | 0 | 340745 | 2 | 46603 | 6 | 0 | 0 |
| slice 7 executor (the-way-stage) | Claude Code | 42 | 26412 | 153927 | 182218 | 182216 | 0 | 0 | 0 | 32230 | 4 | 0 | 0 |
| slice 12 executor (the-way-stage) | Claude Code | 32 | 26418 | 97029 | 116229 | 104667 | 0 | 0 | 0 | 9968 | 4 | 0 | 0 |
| slice 11 executor (the-way-stage) | Claude Code | 39 | 26419 | 150121 | 173863 | 162301 | 0 | 0 | 0 | 19379 | 5 | 0 | 0 |
| planner (the-way-stage) | Claude Code | 26 | 26435 | 328457 | 257206 | 590559 | 0 | 0 | 0 | 205873 | 17 | 0 | 0 |
| slice 13 executor (the-way-stage) | Claude Code | 64 | 26395 | 163733 | 230862 | 219300 | 0 | 0 | 0 | 33662 | 3 | 0 | 0 |
| slice 3 executor (the-way-stage) | Claude Code | 46 | 26422 | 242865 | 274922 | 263384 | 0 | 0 | 0 | 31642 | 4 | 0 | 0 |
| slice 10 executor (the-way-stage) | Claude Code | 130 | 26408 | 186634 | 274932 | 415112 | 0 | 151742 | 1 | 19398 | 7 | 0 | 0 |
| slice 1 executor (the-way-stage) | Claude Code | 48 | 26463 | 87817 | 114546 | 114544 | 0 | 0 | 0 | 239 | 1 | 0 | 0 |
