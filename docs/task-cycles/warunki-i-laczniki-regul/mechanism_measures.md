# Measures of the cycle run

- Calls in all: 2373
- Calls of the orchestrator: 196
- Calls of subagents: 2177
- Mean context per call: 270295
- Mean context per call of the orchestrator: 416754
- Share of the context in calls above 200000 tokens: 85.0%
- Context of the orchestrator's first call: 47172
- Context of the orchestrator's middle call: 414618
- Context of the orchestrator's last call: 630320
- Cache written, 5 minutes: 10123790
- Cache written, 1 hour: 608652
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 2023247
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 7efce0ca-202f-4bd4-b27c-5a3c5e8b8def | Claude Code | 196 | 47172 | 414618 | 630320 | 0 | 608652 | 0 | 0 | 26054 | 13 | 76083 | 2 |
| executor-10 slice 10 (the-way-stage) | Claude Code | 122 | 26148 | 308492 | 387492 | 376106 | 0 | 0 | 0 | 60519 | 8 | 0 | 0 |
| fix of the whole-change review (the-way-stage) | Claude Code | 124 | 26210 | 320622 | 422673 | 411287 | 0 | 0 | 0 | 40432 | 18 | 0 | 0 |
| executor-2 slice 2 (the-way-stage) | Claude Code | 118 | 26204 | 210300 | 290119 | 278710 | 0 | 0 | 0 | 15780 | 4 | 0 | 0 |
| executor-12 slice 12 (the-way-stage) | Claude Code | 124 | 26216 | 306323 | 383760 | 372374 | 0 | 0 | 0 | 45301 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26055 | 26055 | 26055 | 26053 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor-1 slice 1 (the-way-stage) | Claude Code | 36 | 26173 | 146440 | 167798 | 167796 | 0 | 0 | 0 | 9434 | 2 | 0 | 0 |
| executor-4 slice 4 (the-way-stage) | Claude Code | 28 | 26185 | 236796 | 273142 | 262393 | 0 | 0 | 0 | 28206 | 5 | 0 | 0 |
| reading of neighbouring decisions (the-way-stage) | Claude Code | 58 | 26247 | 164971 | 215281 | 215279 | 0 | 0 | 0 | 90004 | 18 | 0 | 0 |
| executor-7 slice 7 (the-way-stage) | Claude Code | 107 | 26187 | 175089 | 254982 | 243573 | 0 | 0 | 0 | 9678 | 3 | 0 | 0 |
| review of correction 1 (the-way-stage) | Claude Code | 91 | 26202 | 179388 | 248091 | 412120 | 0 | 175415 | 1 | 5726 | 4 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 45 | 26248 | 122943 | 174347 | 174345 | 0 | 0 | 0 | 6055 | 4 | 0 | 0 |
| planner (the-way-stage) | Claude Code | 132 | 25829 | 352892 | 572919 | 1081116 | 0 | 519583 | 1 | 69149 | 19 | 0 | 0 |
| executor-3 slice 3 (the-way-stage) | Claude Code | 104 | 26187 | 199224 | 265645 | 254236 | 0 | 0 | 0 | 896 | 3 | 0 | 0 |
| executor-9 slice 9 (the-way-stage) | Claude Code | 127 | 26165 | 361090 | 424704 | 413318 | 0 | 0 | 0 | 42274 | 5 | 0 | 0 |
| correction 1 (the-way-stage) | Claude Code | 174 | 26270 | 296006 | 426633 | 801547 | 0 | 386990 | 1 | 119998 | 25 | 0 | 0 |
| executor-14 slice 14 (the-way-stage) | Claude Code | 57 | 26251 | 315734 | 405639 | 405637 | 0 | 0 | 0 | 19690 | 7 | 0 | 0 |
| executor-8 slice 8 (the-way-stage) | Claude Code | 42 | 26163 | 222796 | 322991 | 312242 | 0 | 0 | 0 | 57049 | 8 | 0 | 0 |
| executor-6 slice 6 (the-way-stage) | Claude Code | 87 | 26193 | 137515 | 176207 | 176205 | 0 | 0 | 0 | 56624 | 20 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 111 | 26267 | 350519 | 593475 | 1128539 | 0 | 535066 | 1 | 14442 | 6 | 10270 | 2 |
| return step (the-way-stage) | Claude Code | 58 | 26196 | 291668 | 425116 | 425114 | 0 | 0 | 0 | 200603 | 34 | 0 | 0 |
| executor-5 slice 5 (the-way-stage) | Claude Code | 86 | 26178 | 343083 | 417902 | 812708 | 0 | 406193 | 1 | 28562 | 8 | 0 | 0 |
| executor-13 slice 13 (the-way-stage) | Claude Code | 100 | 26244 | 304763 | 363056 | 351670 | 0 | 0 | 0 | 79394 | 9 | 0 | 0 |
| foundation entries (the-way-stage) | Claude Code | 28 | 26156 | 226939 | 303421 | 292672 | 0 | 0 | 0 | 106515 | 40 | 36684 | 1 |
| review of slice 7 (the-way-stage) | Claude Code | 81 | 26091 | 188393 | 236228 | 236226 | 0 | 0 | 0 | 22202 | 6 | 0 | 0 |
| executor-11 slice 11 (the-way-stage) | Claude Code | 136 | 26183 | 397027 | 503910 | 492524 | 0 | 0 | 0 | 72625 | 32 | 0 | 0 |
