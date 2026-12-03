# Measures of the cycle run

- Calls in all: 2372
- Calls of the orchestrator: 273
- Calls of subagents: 2099
- Mean context per call: 284099
- Mean context per call of the orchestrator: 542179
- Share of the context in calls above 200000 tokens: 86.2%
- Context of the orchestrator's first call: 49513
- Context of the orchestrator's middle call: 505364
- Context of the orchestrator's last call: 908078
- Cache written, 5 minutes: 11268906
- Cache written, 1 hour: 2141354
- Cache written again by the orchestrator: 1237280
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 2277765
- Calls of subagents with a cache write again: 6

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 9a010780-7c10-42f4-bb63-e6055551e8a5 | Claude Code | 273 | 49513 | 505364 | 908078 | 0 | 2141354 | 1237280 | 2 | 40798 | 18 | 0 | 0 |
| executor slice 12: holders flag (the-way-stage) | Claude Code | 39 | 25156 | 220006 | 268253 | 256908 | 0 | 0 | 0 | 17432 | 3 | 0 | 0 |
| executor slice 8: card „gasi:” lines (the-way-stage) | Claude Code | 43 | 25140 | 250733 | 304900 | 293555 | 0 | 0 | 0 | 27861 | 4 | 0 | 0 |
| review of the later changes (the-way-stage) | Claude Code | 60 | 25109 | 218281 | 240435 | 229089 | 0 | 0 | 0 | 41498 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 24983 | 24983 | 24983 | 24981 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor slice 6: suppression reason (the-way-stage) | Claude Code | 47 | 25162 | 186254 | 229160 | 229158 | 0 | 0 | 0 | 21229 | 5 | 0 | 0 |
| executor slice 3: solving module (the-way-stage) | Claude Code | 32 | 25162 | 117404 | 140684 | 129315 | 0 | 0 | 0 | 5818 | 1 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 114 | 25123 | 479553 | 646518 | 1217611 | 0 | 571095 | 1 | 59580 | 7 | 8829 | 2 |
| executor slice 7: rule panel greys (the-way-stage) | Claude Code | 81 | 25140 | 340931 | 391724 | 381015 | 0 | 0 | 0 | 15990 | 7 | 0 | 0 |
| return step: foundation vs code (the-way-stage) | Claude Code | 125 | 25107 | 273167 | 351489 | 955784 | 0 | 615641 | 2 | 93899 | 22 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 18 | 25108 | 70841 | 82141 | 70795 | 0 | 0 | 0 | 26863 | 4 | 0 | 0 |
| fix of the red CI run (the-way-stage) | Claude Code | 43 | 25145 | 228939 | 260012 | 249303 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| spec designer: wall comparison stock (the-way-stage) | Claude Code | 56 | 25106 | 196999 | 274641 | 504840 | 0 | 241545 | 1 | 37541 | 6 | 0 | 0 |
| executor slice 10: dead zone program (the-way-stage) | Claude Code | 81 | 25162 | 164755 | 217227 | 217225 | 0 | 0 | 0 | 12120 | 2 | 0 | 0 |
| executor slice 9: saved game load (the-way-stage) | Claude Code | 75 | 25140 | 353121 | 447203 | 847898 | 0 | 412040 | 1 | 66221 | 12 | 0 | 0 |
| executor slice 5: suppressed passives (the-way-stage) | Claude Code | 63 | 25140 | 259945 | 323545 | 312836 | 0 | 0 | 0 | 25289 | 2 | 0 | 0 |
| executor slice 13: balance skill docs (the-way-stage) | Claude Code | 37 | 25158 | 78616 | 96923 | 96921 | 0 | 0 | 0 | 22098 | 2 | 0 | 0 |
| executor slice 16: thing rules order (the-way-stage) | Claude Code | 50 | 25156 | 221223 | 265134 | 254425 | 0 | 0 | 0 | 13996 | 1 | 0 | 0 |
| executor slice 15: map list tests (the-way-stage) | Claude Code | 22 | 25140 | 190584 | 210137 | 198792 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| planner: plan slices for mapy-maga (the-way-stage) | Claude Code | 83 | 25098 | 244863 | 388802 | 377456 | 0 | 0 | 0 | 107341 | 17 | 0 | 0 |
| correction 1: fix the remarks (the-way-stage) | Claude Code | 92 | 25146 | 365508 | 459749 | 449040 | 0 | 0 | 0 | 75292 | 8 | 0 | 0 |
| executor slice 1: overlays (the-way-stage) | Claude Code | 35 | 25142 | 130540 | 157845 | 157843 | 0 | 0 | 0 | 7138 | 3 | 0 | 0 |
| executor slice 4: suppressed repertoire (the-way-stage) | Claude Code | 105 | 25137 | 236597 | 296062 | 296060 | 0 | 0 | 0 | 10583 | 2 | 0 | 0 |
| executor slice 11: fed stock (the-way-stage) | Claude Code | 99 | 25156 | 303484 | 362520 | 351811 | 0 | 0 | 0 | 32315 | 2 | 0 | 0 |
| review of correction 1 (the-way-stage) | Claude Code | 50 | 25139 | 107028 | 302202 | 290856 | 0 | 0 | 0 | 2297 | 2 | 0 | 0 |
| executor slice 14: measurements (the-way-stage) | Claude Code | 236 | 25156 | 367193 | 779494 | 1205593 | 0 | 437444 | 1 | 129333 | 20 | 0 | 0 |
| reading of unread decisions (the-way-stage) | Claude Code | 59 | 25156 | 186656 | 272270 | 272268 | 0 | 0 | 0 | 3939 | 3 | 0 | 0 |
| review slice 9: saved game load (the-way-stage) | Claude Code | 63 | 25126 | 189932 | 226924 | 226922 | 0 | 0 | 0 | 38034 | 8 | 0 | 0 |
| executor slice 17: dead zone order (the-way-stage) | Claude Code | 113 | 25156 | 286440 | 358217 | 346872 | 0 | 0 | 0 | 33809 | 7 | 0 | 0 |
| executor slice 2: two maps data (the-way-stage) | Claude Code | 43 | 25142 | 164501 | 188186 | 176817 | 0 | 0 | 0 | 58648 | 5 | 0 | 0 |
| review of the CI fix (the-way-stage) | Claude Code | 22 | 25138 | 63141 | 123596 | 123594 | 0 | 0 | 0 | 25704 | 4 | 0 | 0 |
| spec review: wall comparison stock (the-way-stage) | Claude Code | 31 | 25115 | 177647 | 235684 | 224338 | 0 | 0 | 0 | 33069 | 5 | 0 | 0 |
| foundation entries for mapy-maga (the-way-stage) | Claude Code | 81 | 25115 | 232231 | 310331 | 298985 | 0 | 0 | 0 | 129257 | 71 | 66389 | 1 |
