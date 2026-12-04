# Measures of the cycle run

- Calls in all: 2057
- Calls of the orchestrator: 271
- Calls of subagents: 1786
- Mean context per call: 276690
- Mean context per call of the orchestrator: 534528
- Share of the context in calls above 200000 tokens: 79.1%
- Context of the orchestrator's first call: 49648
- Context of the orchestrator's middle call: 530761
- Context of the orchestrator's last call: 911330
- Cache written, 5 minutes: 8143036
- Cache written, 1 hour: 1393772
- Cache written again by the orchestrator: 507425
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1055340
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator c10cd14f-1f58-4cd5-8317-a597adc34572 | Claude Code | 271 | 49648 | 530761 | 911330 | 0 | 1393772 | 507425 | 1 | 16356 | 24 | 56906 | 3 |
| executor of slice 7 (the-way-stage) | Claude Code | 64 | 25733 | 218556 | 273109 | 273107 | 0 | 0 | 0 | 54647 | 10 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 59 | 25692 | 198289 | 250958 | 250956 | 0 | 0 | 0 | 75911 | 11 | 0 | 0 |
| planner of pierwsze-narzedzie (the-way-stage) | Claude Code | 98 | 25691 | 313411 | 461040 | 449694 | 0 | 0 | 0 | 370943 | 41 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 127 | 25698 | 365778 | 485110 | 917137 | 0 | 432029 | 1 | 40116 | 5 | 9565 | 2 |
| review of slice 2 (the-way-stage) | Claude Code | 28 | 25694 | 142201 | 183829 | 183827 | 0 | 0 | 0 | 22427 | 4 | 0 | 0 |
| executor of slice 9 (the-way-stage) | Claude Code | 40 | 25733 | 80848 | 98064 | 86695 | 0 | 0 | 0 | 8473 | 2 | 0 | 0 |
| executor of slice 4 (the-way-stage) | Claude Code | 53 | 25733 | 147227 | 194309 | 182940 | 0 | 0 | 0 | 28878 | 6 | 0 | 0 |
| return step of pierwsze-narzedzie (the-way-stage) | Claude Code | 83 | 25688 | 440370 | 603878 | 592533 | 0 | 0 | 0 | 37294 | 16 | 0 | 0 |
| Read styleguide and browser-module guideline (Explore) | Claude Code | 13 | 21833 | 138432 | 156113 | 145791 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor of slice 8 (the-way-stage) | Claude Code | 92 | 25733 | 188473 | 318762 | 316716 | 0 | 0 | 0 | 59667 | 13 | 0 | 0 |
| review of slice 6 (the-way-stage) | Claude Code | 60 | 25694 | 97150 | 143717 | 143715 | 0 | 0 | 0 | 39618 | 10 | 0 | 0 |
| executor of slice 2 (the-way-stage) | Claude Code | 106 | 25733 | 189664 | 248274 | 236905 | 0 | 0 | 0 | 22093 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25534 | 25534 | 25534 | 25532 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| foundation entries of pierwsze-narzedzie (the-way-stage) | Claude Code | 74 | 25700 | 393798 | 549949 | 549947 | 0 | 0 | 0 | 44760 | 25 | 32548 | 2 |
| Read rest of testing guideline (Explore) | Claude Code | 9 | 21768 | 54857 | 57961 | 57959 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor of slice 11 (the-way-stage) | Claude Code | 59 | 25733 | 176285 | 208245 | 208243 | 0 | 0 | 0 | 24743 | 3 | 0 | 0 |
| executor of slice 10 (the-way-stage) | Claude Code | 134 | 25711 | 364707 | 541609 | 541607 | 0 | 0 | 0 | 82548 | 30 | 13932 | 1 |
| executor of slice 6 (the-way-stage) | Claude Code | 101 | 25733 | 163134 | 216018 | 204649 | 0 | 0 | 0 | 24129 | 6 | 0 | 0 |
| correction 1 after the remarks (the-way-stage) | Claude Code | 91 | 25712 | 263572 | 411903 | 778757 | 0 | 366856 | 1 | 106948 | 22 | 0 | 0 |
| executor of slice 5 (the-way-stage) | Claude Code | 45 | 25733 | 136768 | 156563 | 145194 | 0 | 0 | 0 | 29832 | 5 | 0 | 0 |
| review of correction 1 (the-way-stage) | Claude Code | 42 | 25699 | 163783 | 192892 | 192890 | 0 | 0 | 0 | 17394 | 6 | 0 | 0 |
| executor of slice 1 (the-way-stage) | Claude Code | 35 | 25733 | 125239 | 146334 | 146332 | 0 | 0 | 0 | 6714 | 2 | 0 | 0 |
| executor of slice 12 (the-way-stage) | Claude Code | 54 | 25711 | 128876 | 193789 | 193787 | 0 | 0 | 0 | 36332 | 3 | 0 | 0 |
| executor of slice 3 (the-way-stage) | Claude Code | 93 | 25733 | 217707 | 278044 | 534497 | 0 | 256455 | 1 | 35711 | 9 | 0 | 0 |
| review of slice 3 (the-way-stage) | Claude Code | 67 | 25703 | 176518 | 232835 | 232833 | 0 | 0 | 0 | 44481 | 9 | 0 | 0 |
| fix of the whole-change review (the-way-stage) | Claude Code | 158 | 25726 | 417744 | 550795 | 550793 | 0 | 0 | 0 | 65440 | 13 | 0 | 0 |
