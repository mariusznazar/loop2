# Measures of the cycle run

- Calls in all: 2400
- Calls of the orchestrator: 241
- Calls of subagents: 2159
- Mean context per call: 289388
- Mean context per call of the orchestrator: 501373
- Share of the context in calls above 200000 tokens: 88.4%
- Context of the orchestrator's first call: 47299
- Context of the orchestrator's middle call: 500413
- Context of the orchestrator's last call: 796729
- Cache written, 5 minutes: 13475713
- Cache written, 1 hour: 1302423
- Cache written again by the orchestrator: 525087
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 2476847
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 2729b940-b632-4840-a59c-4dc531f82675 | Claude Code | 241 | 47299 | 500413 | 796729 | 0 | 1302423 | 525087 | 1 | 18508 | 14 | 73807 | 2 |
| executor of slice 18 (the-way-stage) | Claude Code | 78 | 26406 | 254631 | 294910 | 283524 | 0 | 0 | 0 | 5979 | 2 | 0 | 0 |
| executor of slice 14 (the-way-stage) | Claude Code | 81 | 26349 | 253747 | 303916 | 292530 | 0 | 0 | 0 | 16147 | 5 | 0 | 0 |
| executor of slice 15 (the-way-stage) | Claude Code | 79 | 26362 | 253221 | 320548 | 309162 | 0 | 0 | 0 | 35118 | 5 | 0 | 0 |
| executor of slice 9 (the-way-stage) | Claude Code | 62 | 26207 | 349156 | 403206 | 391821 | 0 | 0 | 0 | 32511 | 5 | 0 | 0 |
| executor of slice 8 (the-way-stage) | Claude Code | 10 | 26201 | 94234 | 130283 | 130281 | 0 | 0 | 0 | 213 | 1 | 0 | 0 |
| executor of slice 1 (the-way-stage) | Claude Code | 26 | 26149 | 228656 | 340387 | 329002 | 0 | 0 | 0 | 104946 | 2 | 0 | 0 |
| executor of slice 21 (the-way-stage) | Claude Code | 47 | 26200 | 272899 | 345046 | 333661 | 0 | 0 | 0 | 3843 | 3 | 0 | 0 |
| executor of slice 7 (the-way-stage) | Claude Code | 60 | 26195 | 331502 | 384956 | 373571 | 0 | 0 | 0 | 51996 | 6 | 0 | 0 |
| executor of slice 22 (the-way-stage) | Claude Code | 41 | 26276 | 259905 | 289830 | 278445 | 0 | 0 | 0 | 20964 | 3 | 0 | 0 |
| executor of slice 5 (the-way-stage) | Claude Code | 61 | 26190 | 356921 | 416170 | 404785 | 0 | 0 | 0 | 12106 | 3 | 0 | 0 |
| plan: planner (the-way-stage) | Claude Code | 96 | 26160 | 612316 | 778803 | 2129254 | 0 | 1350453 | 2 | 235476 | 21 | 79550 | 2 |
| executor of slice 17 (the-way-stage) | Claude Code | 132 | 26477 | 254880 | 339961 | 328575 | 0 | 0 | 0 | 61632 | 4 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 75 | 26336 | 188304 | 254274 | 254272 | 0 | 0 | 0 | 42570 | 19 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 117 | 26355 | 399193 | 529771 | 1031051 | 0 | 502912 | 1 | 4412 | 4 | 3924 | 1 |
| executor of slice 13 (the-way-stage) | Claude Code | 56 | 26267 | 292576 | 337592 | 645166 | 0 | 318959 | 1 | 30792 | 6 | 0 | 0 |
| executor of slice 16 (the-way-stage) | Claude Code | 12 | 26434 | 95172 | 107348 | 107346 | 0 | 0 | 0 | 20962 | 3 | 0 | 0 |
| correction 1 for the human's remarks (the-way-stage) | Claude Code | 108 | 26318 | 221545 | 301909 | 301907 | 0 | 0 | 0 | 66971 | 7 | 0 | 0 |
| review of correction 1 (the-way-stage) | Claude Code | 48 | 26328 | 86127 | 115763 | 115761 | 0 | 0 | 0 | 12051 | 5 | 0 | 0 |
| executor of slice 2 (the-way-stage) | Claude Code | 35 | 26168 | 240862 | 323327 | 311942 | 0 | 0 | 0 | 48057 | 7 | 0 | 0 |
| executor of slice 24 (the-way-stage) | Claude Code | 35 | 26343 | 96693 | 107331 | 95945 | 0 | 0 | 0 | 214 | 1 | 0 | 0 |
| executor of slice 19 (the-way-stage) | Claude Code | 41 | 26235 | 270088 | 302284 | 290899 | 0 | 0 | 0 | 24668 | 3 | 0 | 0 |
| return step (the-way-stage) | Claude Code | 108 | 26304 | 225336 | 311407 | 604544 | 0 | 304523 | 1 | 90632 | 57 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26067 | 26067 | 26067 | 26065 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| foundation entries writer (the-way-stage) | Claude Code | 48 | 26156 | 309843 | 416716 | 405331 | 0 | 0 | 0 | 129511 | 28 | 0 | 0 |
| executor of slice 11 (the-way-stage) | Claude Code | 71 | 26273 | 406404 | 479936 | 468551 | 0 | 0 | 0 | 66615 | 8 | 0 | 0 |
| executor of slice 6 (the-way-stage) | Claude Code | 67 | 26189 | 387994 | 432859 | 421474 | 0 | 0 | 0 | 25189 | 2 | 0 | 0 |
| executor of slice 12 (the-way-stage) | Claude Code | 45 | 26263 | 242571 | 309829 | 298444 | 0 | 0 | 0 | 30903 | 8 | 0 | 0 |
| executor of slice 8 (the-way-stage) | Claude Code | 53 | 26179 | 289829 | 332578 | 321193 | 0 | 0 | 0 | 8580 | 3 | 0 | 0 |
| fix of the whole-change findings (the-way-stage) | Claude Code | 72 | 26382 | 173868 | 245562 | 245560 | 0 | 0 | 0 | 44120 | 10 | 0 | 0 |
| executor of slice 20 (the-way-stage) | Claude Code | 49 | 26171 | 288917 | 323704 | 312319 | 0 | 0 | 0 | 21330 | 3 | 0 | 0 |
| executor of slice 10 (the-way-stage) | Claude Code | 68 | 26222 | 380288 | 451079 | 439694 | 0 | 0 | 0 | 55635 | 8 | 0 | 0 |
| executor of slice 23 (the-way-stage) | Claude Code | 79 | 26304 | 222736 | 273766 | 262380 | 0 | 0 | 0 | 27366 | 2 | 0 | 0 |
| executor of slice 25 (the-way-stage) | Claude Code | 50 | 26381 | 194340 | 220068 | 208682 | 0 | 0 | 0 | 9281 | 1 | 0 | 0 |
| executor of slice 4 (the-way-stage) | Claude Code | 69 | 26186 | 412648 | 499741 | 499739 | 0 | 0 | 0 | 83145 | 5 | 0 | 0 |
| executor of slice 3 (the-way-stage) | Claude Code | 79 | 26211 | 178943 | 222839 | 222837 | 0 | 0 | 0 | 93048 | 4 | 0 | 0 |
