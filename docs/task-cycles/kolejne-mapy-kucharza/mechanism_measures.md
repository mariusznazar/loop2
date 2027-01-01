# Measures of the cycle run

- Calls in all: 1035
- Calls of the orchestrator: 200
- Calls of subagents: 835
- Mean context per call: 213193
- Mean context per call of the orchestrator: 242236
- Share of the context in calls above 200000 tokens: 74.3%
- Context of the orchestrator's first call: 52006
- Context of the orchestrator's middle call: 261398
- Context of the orchestrator's last call: 143089
- Cache written, 5 minutes: 9317197
- Cache written, 1 hour: 463998
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 819342
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator c678e9ba-b114-49d1-acc2-527f4e964804 | Claude Code | 200 | 52006 | 261398 | 143089 | 0 | 463998 | 0 | 0 | 28058 | 9 | 0 | 0 |
| write foundation entries (the-way-stage) | Claude Code | 15 | 26613 | 179457 | 225049 | 213427 | 0 | 0 | 0 | 201632 | 19 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 12 | 26565 | 122832 | 146973 | 135351 | 0 | 0 | 0 | 42393 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26532 | 26532 | 26532 | 15630 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 6 tile of fed (the-way-stage) | Claude Code | 19 | 26625 | 174727 | 197807 | 186185 | 0 | 0 | 0 | 2455 | 2 | 0 | 0 |
| slice 18 saved game tests (the-way-stage) | Claude Code | 15 | 26588 | 159903 | 185432 | 173810 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 11 strip end tests (the-way-stage) | Claude Code | 14 | 26593 | 299257 | 322808 | 311186 | 0 | 0 | 0 | 19372 | 2 | 0 | 0 |
| slice 19 walk and screenshots (the-way-stage) | Claude Code | 64 | 26585 | 356387 | 174226 | 514722 | 0 | 0 | 0 | 14879 | 2 | 0 | 0 |
| slice 5 two dishes (the-way-stage) | Claude Code | 13 | 26621 | 226011 | 251030 | 239408 | 0 | 0 | 0 | 18838 | 3 | 0 | 0 |
| slice 13 editor picks tests (the-way-stage) | Claude Code | 25 | 26597 | 235197 | 258577 | 246955 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 10 page catalog tests (the-way-stage) | Claude Code | 35 | 26593 | 329912 | 96699 | 436710 | 0 | 0 | 0 | 35945 | 6 | 0 | 0 |
| return step foundation (the-way-stage) | Claude Code | 23 | 26605 | 181038 | 232627 | 221005 | 0 | 0 | 0 | 101936 | 27 | 0 | 0 |
| slice 15 reference programs (the-way-stage) | Claude Code | 55 | 26593 | 358281 | 185130 | 527438 | 0 | 0 | 0 | 37683 | 3 | 0 | 0 |
| slice 7 two maps (the-way-stage) | Claude Code | 62 | 26593 | 308731 | 91267 | 489970 | 0 | 56374 | 1 | 32404 | 5 | 0 | 0 |
| slice 1 outfit choices move (the-way-stage) | Claude Code | 19 | 26618 | 265912 | 284623 | 273001 | 0 | 0 | 0 | 33442 | 2 | 0 | 0 |
| slice 17 save version 53 (the-way-stage) | Claude Code | 28 | 26589 | 235800 | 266459 | 500817 | 0 | 245980 | 1 | 0 | 0 | 0 | 0 |
| slice 16 skills name maps (the-way-stage) | Claude Code | 17 | 26594 | 144531 | 162779 | 151157 | 0 | 0 | 0 | 23848 | 2 | 0 | 0 |
| slice 4 drawing files (the-way-stage) | Claude Code | 38 | 26618 | 168799 | 210022 | 198400 | 0 | 0 | 0 | 2178 | 1 | 0 | 0 |
| slice 2 fed backgrounds data (the-way-stage) | Claude Code | 22 | 26621 | 212047 | 247062 | 235440 | 0 | 0 | 0 | 16503 | 4 | 0 | 0 |
| slice 8 dishes on screens (the-way-stage) | Claude Code | 74 | 26583 | 314838 | 358909 | 347287 | 0 | 0 | 0 | 35780 | 5 | 0 | 0 |
| planner for the two maps (the-way-stage) | Claude Code | 32 | 26627 | 324276 | 309742 | 643266 | 0 | 0 | 0 | 120300 | 11 | 0 | 0 |
| slice 20 icons send card tests (the-way-stage) | Claude Code | 19 | 26597 | 235210 | 249734 | 238112 | 0 | 0 | 0 | 13839 | 3 | 0 | 0 |
| review merge with main (the-way-stage) | Claude Code | 17 | 26583 | 153763 | 172360 | 160738 | 0 | 0 | 0 | 48323 | 9 | 0 | 0 |
| slice 12 words scene tests (the-way-stage) | Claude Code | 33 | 26597 | 166239 | 227453 | 215831 | 0 | 0 | 0 | 14728 | 1 | 0 | 0 |
| slice 3 drawings page (the-way-stage) | Claude Code | 32 | 26600 | 288511 | 334625 | 323003 | 0 | 0 | 0 | 4263 | 1 | 0 | 0 |
| slice 14 balance meat stock (the-way-stage) | Claude Code | 67 | 26593 | 321403 | 178531 | 960719 | 0 | 456721 | 2 | 37342 | 9 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 46 | 26582 | 283135 | 136210 | 857658 | 0 | 60267 | 1 | 67501 | 13 | 10519 | 1 |
| slice 9 sim test lists (the-way-stage) | Claude Code | 20 | 26593 | 215777 | 260247 | 248625 | 0 | 0 | 0 | 19332 | 2 | 0 | 0 |
| review slice 4 drawings (the-way-stage) | Claude Code | 18 | 26581 | 230118 | 262968 | 251346 | 0 | 0 | 0 | 24724 | 2 | 0 | 0 |
