# Measures of the cycle run

- Calls in all: 3765
- Calls of the orchestrator: 260
- Calls of subagents: 3505
- Mean context per call: 276477
- Mean context per call of the orchestrator: 418596
- Share of the context in calls above 200000 tokens: 86.6%
- Context of the orchestrator's first call: 49452
- Context of the orchestrator's middle call: 411783
- Context of the orchestrator's last call: 666559
- Cache written, 5 minutes: 15798027
- Cache written, 1 hour: 1095150
- Cache written again by the orchestrator: 449780
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 2787942
- Calls of subagents with a cache write again: 7

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 3ea40d8f-0a9a-4666-9361-4d3196122b9f | Claude Code | 260 | 49452 | 411783 | 666559 | 0 | 1095150 | 449780 | 1 | 15405 | 9 | 3045 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26098 | 26098 | 26098 | 26096 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Plan task mapy (the-way-stage) | Claude Code | 113 | 26367 | 311490 | 531866 | 967892 | 0 | 447470 | 1 | 24338 | 18 | 15523 | 1 |
| Slice 12 screen top and tabs (the-way-stage) | Claude Code | 151 | 26685 | 422616 | 530523 | 519079 | 0 | 0 | 0 | 24534 | 6 | 0 | 0 |
| Slice 26 record of a creature (the-way-stage) | Claude Code | 42 | 26651 | 172703 | 219889 | 219887 | 0 | 0 | 0 | 41669 | 6 | 0 | 0 |
| Slice 16 page of a map (the-way-stage) | Claude Code | 156 | 26707 | 396263 | 501199 | 489755 | 0 | 0 | 0 | 49001 | 7 | 0 | 0 |
| Review whole change mapy (the-way-stage) | Claude Code | 115 | 26606 | 330571 | 481685 | 1306750 | 0 | 825067 | 2 | 95724 | 21 | 7549 | 2 |
| Slice 4 quotations (the-way-stage) | Claude Code | 41 | 26675 | 159273 | 183107 | 171640 | 0 | 0 | 0 | 30634 | 9 | 0 | 0 |
| Slice 17 send lines (the-way-stage) | Claude Code | 54 | 26631 | 199153 | 242785 | 231318 | 0 | 0 | 0 | 43778 | 8 | 0 | 0 |
| Slice 11 region strips (the-way-stage) | Claude Code | 112 | 26590 | 288099 | 383011 | 371567 | 0 | 0 | 0 | 68412 | 8 | 0 | 0 |
| Foundation entries D (the-way-stage) | Claude Code | 77 | 26502 | 285825 | 336236 | 324792 | 0 | 0 | 0 | 155382 | 42 | 0 | 0 |
| Slice 9 strip lines (the-way-stage) | Claude Code | 47 | 26497 | 229077 | 260727 | 249260 | 0 | 0 | 0 | 26959 | 9 | 0 | 0 |
| Slice 14 lists Co daje Postep (the-way-stage) | Claude Code | 87 | 26660 | 290434 | 336006 | 324562 | 0 | 0 | 0 | 31797 | 8 | 0 | 0 |
| Review slice 7 (the-way-stage) | Claude Code | 20 | 26368 | 70730 | 84037 | 72593 | 0 | 0 | 0 | 12737 | 2 | 0 | 0 |
| Slice 10 tile in pick cell (the-way-stage) | Claude Code | 116 | 26496 | 301276 | 373193 | 734132 | 0 | 360943 | 1 | 80567 | 12 | 0 | 0 |
| Foundation entries A (the-way-stage) | Claude Code | 89 | 26318 | 268859 | 338417 | 326973 | 0 | 0 | 0 | 116087 | 38 | 0 | 0 |
| Slice 23 other page tests (the-way-stage) | Claude Code | 40 | 26727 | 153996 | 176719 | 176717 | 0 | 0 | 0 | 14972 | 5 | 0 | 0 |
| Slice 15 retry map lines (the-way-stage) | Claude Code | 68 | 26711 | 246080 | 307471 | 296027 | 0 | 0 | 0 | 37692 | 10 | 0 | 0 |
| Return step mapy (the-way-stage) | Claude Code | 88 | 26594 | 244048 | 302654 | 291210 | 0 | 0 | 0 | 42954 | 21 | 0 | 0 |
| Foundation entries B (the-way-stage) | Claude Code | 110 | 26448 | 238650 | 326131 | 314687 | 0 | 0 | 0 | 102685 | 60 | 0 | 0 |
| Slice 8 tokens and contrast (the-way-stage) | Claude Code | 41 | 26509 | 178467 | 215000 | 203533 | 0 | 0 | 0 | 38270 | 3 | 0 | 0 |
| Slice 7 pictures and padlock (the-way-stage) | Claude Code | 74 | 26630 | 192020 | 243620 | 232153 | 0 | 0 | 0 | 24856 | 4 | 0 | 0 |
| Review return step (the-way-stage) | Claude Code | 56 | 26769 | 131441 | 162937 | 151493 | 0 | 0 | 0 | 20247 | 9 | 0 | 0 |
| Slice 15 map page lines (the-way-stage) | Claude Code | 23 | 26689 | 130679 | 161936 | 161934 | 0 | 0 | 0 | 33707 | 5 | 0 | 0 |
| Slice 22 account screen tests (the-way-stage) | Claude Code | 52 | 26829 | 301075 | 368207 | 356764 | 0 | 0 | 0 | 94138 | 9 | 0 | 0 |
| Slice 6 quotations (the-way-stage) | Claude Code | 44 | 26661 | 95436 | 151159 | 139692 | 0 | 0 | 0 | 45131 | 8 | 0 | 0 |
| Slice 13 strip scroll (the-way-stage) | Claude Code | 121 | 26774 | 360443 | 452927 | 441483 | 0 | 0 | 0 | 24122 | 6 | 0 | 0 |
| Foundation entries C (the-way-stage) | Claude Code | 70 | 26499 | 182894 | 223060 | 211616 | 0 | 0 | 0 | 99952 | 66 | 0 | 0 |
| Slice 1 styleguide Mapy (the-way-stage) | Claude Code | 54 | 26683 | 262470 | 318382 | 318380 | 0 | 0 | 0 | 212045 | 21 | 0 | 0 |
| Slice 2 styleguide other rules (the-way-stage) | Claude Code | 95 | 26689 | 261738 | 332705 | 321261 | 0 | 0 | 0 | 161673 | 17 | 0 | 0 |
| Review slice 19 (the-way-stage) | Claude Code | 53 | 26608 | 119460 | 152728 | 141284 | 0 | 0 | 0 | 11456 | 3 | 0 | 0 |
| Fix whole review findings (the-way-stage) | Claude Code | 156 | 26602 | 275299 | 376532 | 365088 | 0 | 0 | 0 | 97997 | 41 | 0 | 0 |
| Read unread decisions (the-way-stage) | Claude Code | 93 | 26636 | 287625 | 421418 | 768622 | 0 | 347206 | 1 | 510699 | 46 | 7704 | 1 |
| Correction 1 fixes (the-way-stage) | Claude Code | 133 | 26627 | 285490 | 365983 | 354539 | 0 | 0 | 0 | 111496 | 27 | 0 | 0 |
| Slice 19 card judging (the-way-stage) | Claude Code | 128 | 26706 | 411992 | 501231 | 962584 | 0 | 472797 | 1 | 84230 | 13 | 0 | 0 |
| Slice 21 sticky card phone bar (the-way-stage) | Claude Code | 119 | 26928 | 339735 | 427884 | 750899 | 0 | 334459 | 1 | 55971 | 10 | 0 | 0 |
| Write D-504 human decision (the-way-stage) | Claude Code | 37 | 26589 | 108773 | 134451 | 134449 | 0 | 0 | 0 | 37631 | 16 | 0 | 0 |
| Slice 18 send card tiles (the-way-stage) | Claude Code | 158 | 26577 | 448956 | 557584 | 557582 | 0 | 0 | 0 | 101427 | 19 | 0 | 0 |
| Read unread tests (the-way-stage) | Claude Code | 95 | 26630 | 320365 | 497344 | 485900 | 0 | 0 | 0 | 15004 | 5 | 0 | 0 |
| Slice 25 last walk skill (the-way-stage) | Claude Code | 134 | 26646 | 383408 | 500233 | 488790 | 0 | 0 | 0 | 26004 | 4 | 0 | 0 |
| Slice 24 coding guideline (the-way-stage) | Claude Code | 13 | 26596 | 81209 | 92013 | 80546 | 0 | 0 | 0 | 6953 | 2 | 0 | 0 |
| Slice 20 loop focus hint (the-way-stage) | Claude Code | 152 | 26744 | 381971 | 477696 | 466252 | 0 | 0 | 0 | 49835 | 8 | 0 | 0 |
| Slice 5 quotations (the-way-stage) | Claude Code | 22 | 26682 | 115710 | 133162 | 121695 | 0 | 0 | 0 | 4434 | 3 | 0 | 0 |
| Slice 3 quotations (the-way-stage) | Claude Code | 41 | 26710 | 76065 | 99064 | 99062 | 0 | 0 | 0 | 18093 | 7 | 0 | 0 |
| Foundation entries E (the-way-stage) | Claude Code | 14 | 26417 | 57544 | 67491 | 67489 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
