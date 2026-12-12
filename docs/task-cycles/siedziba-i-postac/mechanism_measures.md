# Measures of the cycle run

- Calls in all: 3128
- Calls of the orchestrator: 253
- Calls of subagents: 2875
- Mean context per call: 299278
- Mean context per call of the orchestrator: 471825
- Share of the context in calls above 200000 tokens: 88.5%
- Context of the orchestrator's first call: 47579
- Context of the orchestrator's middle call: 470857
- Context of the orchestrator's last call: 774197
- Cache written, 5 minutes: 13330626
- Cache written, 1 hour: 755132
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 3616673
- Calls of subagents with a cache write again: 9

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 31b32aa9-059d-4eb0-91b1-51165ec71646 | Claude Code | 253 | 47579 | 470857 | 774197 | 0 | 755132 | 0 | 0 | 7984 | 23 | 5894 | 1 |
| executor slice 10 (the-way-stage) | Claude Code | 174 | 26468 | 320868 | 419055 | 407611 | 0 | 0 | 0 | 51014 | 13 | 0 | 0 |
| executor slice 1 (the-way-stage) | Claude Code | 51 | 26599 | 237684 | 317208 | 317206 | 0 | 0 | 0 | 190434 | 26 | 0 | 0 |
| executor slice 2 (the-way-stage) | Claude Code | 67 | 26577 | 230047 | 298121 | 551858 | 0 | 265181 | 1 | 101662 | 14 | 0 | 0 |
| executor slice 13 (the-way-stage) | Claude Code | 143 | 26522 | 364337 | 455999 | 444555 | 0 | 0 | 0 | 98143 | 14 | 0 | 0 |
| fix of the whole-change review (the-way-stage) | Claude Code | 90 | 26480 | 153199 | 230425 | 230423 | 0 | 0 | 0 | 21661 | 6 | 0 | 0 |
| correction 1 (the-way-stage) | Claude Code | 177 | 26463 | 265545 | 383513 | 383511 | 0 | 0 | 0 | 43197 | 17 | 0 | 0 |
| foundation entries part A (the-way-stage) | Claude Code | 85 | 26400 | 264063 | 346776 | 335332 | 0 | 0 | 0 | 133336 | 67 | 10027 | 2 |
| executor slice 9 (the-way-stage) | Claude Code | 154 | 26381 | 400183 | 504151 | 504149 | 0 | 0 | 0 | 65151 | 13 | 0 | 0 |
| executor slice 18 (the-way-stage) | Claude Code | 48 | 26645 | 158398 | 192979 | 181535 | 0 | 0 | 0 | 35696 | 4 | 0 | 0 |
| executor slice 19 (the-way-stage) | Claude Code | 143 | 26591 | 364524 | 479703 | 468259 | 0 | 0 | 0 | 65270 | 9 | 0 | 0 |
| executor slice 8 (the-way-stage) | Claude Code | 78 | 26493 | 198754 | 265908 | 507345 | 0 | 241439 | 1 | 21268 | 9 | 0 | 0 |
| planner siedziba-i-postac (the-way-stage) | Claude Code | 90 | 26040 | 305113 | 463783 | 877001 | 0 | 424662 | 1 | 19729 | 12 | 3306 | 1 |
| executor slice 11 (the-way-stage) | Claude Code | 76 | 26543 | 226824 | 297961 | 297959 | 0 | 0 | 0 | 63550 | 9 | 0 | 0 |
| reading of the unread decisions (the-way-stage) | Claude Code | 116 | 26555 | 405887 | 611444 | 1150597 | 0 | 539155 | 1 | 8157 | 7 | 131869 | 3 |
| executor slice 15 (the-way-stage) | Claude Code | 128 | 26618 | 169395 | 301586 | 290119 | 0 | 0 | 0 | 41068 | 6 | 0 | 0 |
| foundation entries part B (the-way-stage) | Claude Code | 144 | 26710 | 386660 | 501648 | 1227534 | 0 | 737330 | 2 | 211765 | 106 | 197 | 1 |
| executor slice 14 (the-way-stage) | Claude Code | 117 | 26712 | 279213 | 348527 | 348525 | 0 | 0 | 0 | 89705 | 4 | 0 | 0 |
| executor slice 7 (the-way-stage) | Claude Code | 66 | 26411 | 277433 | 353093 | 353091 | 0 | 0 | 0 | 63962 | 12 | 0 | 0 |
| executor slice 12 (the-way-stage) | Claude Code | 153 | 26478 | 374706 | 485326 | 485324 | 0 | 0 | 0 | 26080 | 6 | 0 | 0 |
| executor slice 17 (the-way-stage) | Claude Code | 159 | 26421 | 284390 | 412692 | 412690 | 0 | 0 | 0 | 16109 | 4 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 66 | 26428 | 176009 | 229420 | 217976 | 0 | 0 | 0 | 12833 | 13 | 0 | 0 |
| return step (the-way-stage) | Claude Code | 199 | 26327 | 469285 | 616209 | 1191375 | 0 | 586610 | 1 | 60257 | 67 | 0 | 0 |
| executor slice 4 (the-way-stage) | Claude Code | 36 | 26532 | 87043 | 124803 | 113334 | 0 | 0 | 0 | 22929 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26164 | 26164 | 26164 | 26162 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor slice 3 (the-way-stage) | Claude Code | 23 | 26603 | 124314 | 150563 | 150561 | 0 | 0 | 0 | 12154 | 2 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 120 | 26469 | 347507 | 522588 | 1008727 | 0 | 486141 | 1 | 27296 | 13 | 1553 | 1 |
| executor slice 6 (the-way-stage) | Claude Code | 133 | 26500 | 266754 | 352900 | 677588 | 0 | 336155 | 1 | 50638 | 3 | 0 | 0 |
| executor slice 5 (the-way-stage) | Claude Code | 22 | 26528 | 68557 | 84262 | 72795 | 0 | 0 | 0 | 21212 | 3 | 0 | 0 |
| executor slice 16 (the-way-stage) | Claude Code | 16 | 26444 | 97116 | 108951 | 97484 | 0 | 0 | 0 | 220 | 1 | 0 | 0 |
