# Measures of the cycle run

- Calls in all: 4180
- Calls of the orchestrator: 392
- Calls of subagents: 3788
- Mean context per call: 311522
- Mean context per call of the orchestrator: 549999
- Share of the context in calls above 200000 tokens: 86.4%
- Context of the orchestrator's first call: 47492
- Context of the orchestrator's middle call: 693910
- Context of the orchestrator's last call: 217039
- Cache written, 5 minutes: 20377476
- Cache written, 1 hour: 2343604
- Cache written again by the orchestrator: 1206610
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 5397604
- Calls of subagents with a cache write again: 11

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 12c5622d-2e25-4043-b43d-8c8eca413ff8 | Claude Code | 392 | 47492 | 693910 | 217039 | 0 | 2343604 | 1206610 | 2 | 44530 | 25 | 10311 | 2 |
| slice 15 tune Zbocze walls (the-way-stage) | Claude Code | 170 | 25613 | 523885 | 668957 | 657612 | 0 | 0 | 0 | 36932 | 5 | 0 | 0 |
| slice 30 closing places (the-way-stage) | Claude Code | 42 | 25635 | 144631 | 210305 | 198936 | 0 | 0 | 0 | 27013 | 7 | 0 | 0 |
| return step of correction 1 (the-way-stage) | Claude Code | 78 | 25635 | 219702 | 314418 | 314416 | 0 | 0 | 0 | 105128 | 24 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25493 | 25493 | 25493 | 14783 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 25 scene USES_BACKPACK (the-way-stage) | Claude Code | 39 | 25635 | 216889 | 246651 | 235282 | 0 | 0 | 0 | 21638 | 7 | 0 | 0 |
| slice 14 tune two walls (the-way-stage) | Claude Code | 121 | 25613 | 434802 | 539704 | 539702 | 0 | 0 | 0 | 51864 | 2 | 0 | 0 |
| slice 31 judging cache comment (the-way-stage) | Claude Code | 16 | 25635 | 111133 | 160497 | 149128 | 0 | 0 | 0 | 201 | 1 | 0 | 0 |
| slice 27a bear record tests (the-way-stage) | Claude Code | 23 | 25636 | 178128 | 223378 | 212009 | 0 | 0 | 0 | 18678 | 3 | 0 | 0 |
| slice 1 icon tests (the-way-stage) | Claude Code | 33 | 25650 | 131422 | 163004 | 163002 | 0 | 0 | 0 | 15938 | 3 | 0 | 0 |
| slice 13 three walls data (the-way-stage) | Claude Code | 90 | 25635 | 199362 | 270066 | 270064 | 0 | 0 | 0 | 26658 | 8 | 0 | 0 |
| slice 19c editor Puste Plecy (the-way-stage) | Claude Code | 26 | 25636 | 94609 | 112209 | 100840 | 0 | 0 | 0 | 8979 | 2 | 0 | 0 |
| slice 17 whole ladder (the-way-stage) | Claude Code | 306 | 25610 | 494734 | 684630 | 684628 | 0 | 0 | 0 | 44351 | 8 | 0 | 0 |
| fix of the red CI (the-way-stage) | Claude Code | 49 | 25630 | 113159 | 137129 | 137127 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 10 gear fixtures (the-way-stage) | Claude Code | 37 | 25635 | 102585 | 130331 | 118960 | 0 | 0 | 0 | 9151 | 2 | 0 | 0 |
| slice 22 rule panel tests (the-way-stage) | Claude Code | 54 | 25635 | 160431 | 290317 | 278948 | 0 | 0 | 0 | 30265 | 4 | 0 | 0 |
| review of slice 2 (the-way-stage) | Claude Code | 33 | 25626 | 192981 | 228678 | 217968 | 0 | 0 | 0 | 4887 | 2 | 0 | 0 |
| slice 8 version pin tests (the-way-stage) | Claude Code | 53 | 25635 | 117884 | 170391 | 170389 | 0 | 0 | 0 | 27310 | 6 | 0 | 0 |
| slice 19 tile tests (the-way-stage) | Claude Code | 40 | 25635 | 189472 | 223283 | 211914 | 0 | 0 | 0 | 15344 | 5 | 0 | 0 |
| slice 23 program editor tests (the-way-stage) | Claude Code | 32 | 25635 | 150973 | 176404 | 165035 | 0 | 0 | 0 | 15378 | 3 | 0 | 0 |
| slice 5 back slot tests (the-way-stage) | Claude Code | 88 | 25650 | 205122 | 294726 | 294724 | 0 | 0 | 0 | 48927 | 5 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 50 | 25608 | 107597 | 191238 | 191236 | 0 | 0 | 0 | 70336 | 12 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 122 | 25610 | 310151 | 424632 | 1600943 | 0 | 1176313 | 3 | 38114 | 9 | 3647 | 2 |
| review of slice 7 (the-way-stage) | Claude Code | 65 | 25690 | 208334 | 266383 | 266381 | 0 | 0 | 0 | 29132 | 9 | 0 | 0 |
| fix of whole-change minors (the-way-stage) | Claude Code | 77 | 25641 | 115012 | 169297 | 169295 | 0 | 0 | 0 | 13087 | 9 | 0 | 0 |
| slice 11 instrument ladder (the-way-stage) | Claude Code | 45 | 25613 | 264975 | 316412 | 316410 | 0 | 0 | 0 | 42513 | 7 | 0 | 0 |
| slice 26b catalog lines tests (the-way-stage) | Claude Code | 47 | 25636 | 95517 | 172195 | 160826 | 0 | 0 | 0 | 20619 | 2 | 0 | 0 |
| review of correction 1 (the-way-stage) | Claude Code | 122 | 25646 | 325349 | 434355 | 1190106 | 0 | 767097 | 2 | 25200 | 17 | 6980 | 2 |
| slice 27b map lines tests (the-way-stage) | Claude Code | 27 | 25636 | 80339 | 121758 | 110389 | 0 | 0 | 0 | 21303 | 3 | 0 | 0 |
| screenshots of completion texts (the-way-stage) | Claude Code | 56 | 25636 | 97959 | 131612 | 131610 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 21 view height reads (the-way-stage) | Claude Code | 75 | 25635 | 178126 | 231115 | 219746 | 0 | 0 | 0 | 27242 | 3 | 0 | 0 |
| slice 28 end window and maps screen tests (the-way-stage) | Claude Code | 33 | 25635 | 114270 | 135788 | 124419 | 0 | 0 | 0 | 18449 | 4 | 0 | 0 |
| slice 4 drop action (the-way-stage) | Claude Code | 131 | 25628 | 338743 | 489295 | 489293 | 0 | 0 | 0 | 169004 | 31 | 0 | 0 |
| slice 9 hand-built gears (the-way-stage) | Claude Code | 32 | 25635 | 139714 | 163736 | 152367 | 0 | 0 | 0 | 7060 | 2 | 0 | 0 |
| slice 21c run-header quotation (the-way-stage) | Claude Code | 13 | 25636 | 174089 | 185638 | 174269 | 0 | 0 | 0 | 5772 | 2 | 0 | 0 |
| slice 26a catalog tests (the-way-stage) | Claude Code | 45 | 25636 | 115805 | 161767 | 150398 | 0 | 0 | 0 | 17394 | 5 | 0 | 0 |
| foundation entries of sciany-drabiny (the-way-stage) | Claude Code | 96 | 25631 | 379679 | 568344 | 568342 | 0 | 0 | 0 | 242515 | 54 | 73787 | 1 |
| slice 29 view gears (the-way-stage) | Claude Code | 32 | 25635 | 68730 | 88643 | 77274 | 0 | 0 | 0 | 8982 | 2 | 0 | 0 |
| return step of sciany-drabiny (the-way-stage) | Claude Code | 138 | 25604 | 244744 | 371794 | 360448 | 0 | 0 | 0 | 131379 | 44 | 0 | 0 |
| slice 2 icon files (the-way-stage) | Claude Code | 27 | 25650 | 205518 | 238209 | 226840 | 0 | 0 | 0 | 4889 | 2 | 0 | 0 |
| slice 18 styleguide (the-way-stage) | Claude Code | 18 | 25635 | 106286 | 124178 | 124176 | 0 | 0 | 0 | 16786 | 5 | 0 | 0 |
| review of slice 6 (the-way-stage) | Claude Code | 82 | 25626 | 161394 | 237839 | 237837 | 0 | 0 | 0 | 89211 | 15 | 0 | 0 |
| slice 7 saved game v19 (the-way-stage) | Claude Code | 92 | 25628 | 436685 | 635293 | 623948 | 0 | 0 | 0 | 90418 | 35 | 41850 | 2 |
| fix of the second red CI (the-way-stage) | Claude Code | 13 | 25634 | 43054 | 49124 | 49122 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| slice 3 drop tests (the-way-stage) | Claude Code | 65 | 25650 | 190555 | 258072 | 246703 | 0 | 0 | 0 | 66739 | 8 | 0 | 0 |
| slice 21b D-188 quotations (the-way-stage) | Claude Code | 22 | 25636 | 185058 | 199342 | 187973 | 0 | 0 | 0 | 4993 | 3 | 0 | 0 |
| slice 12 branches and gear (the-way-stage) | Claude Code | 67 | 25613 | 344867 | 442170 | 430825 | 0 | 0 | 0 | 74552 | 10 | 0 | 0 |
| slice 6 back slot code (the-way-stage) | Claude Code | 125 | 25628 | 375400 | 545414 | 1058503 | 0 | 513091 | 1 | 87801 | 14 | 0 | 0 |
| slice 24 scene test (the-way-stage) | Claude Code | 23 | 25635 | 212117 | 256875 | 245506 | 0 | 0 | 0 | 11671 | 2 | 0 | 0 |
| planner of sciany-drabiny (the-way-stage) | Claude Code | 194 | 25616 | 530994 | 782070 | 1503051 | 0 | 732327 | 1 | 133711 | 46 | 73787 | 1 |
| slice 20 Plecy tile screen (the-way-stage) | Claude Code | 122 | 25635 | 265171 | 339725 | 328356 | 0 | 0 | 0 | 18437 | 4 | 0 | 0 |
| slice 19b screen gears (the-way-stage) | Claude Code | 17 | 25636 | 117892 | 131421 | 120052 | 0 | 0 | 0 | 7062 | 2 | 0 | 0 |
| correction 1 part A (the-way-stage) | Claude Code | 278 | 25652 | 464225 | 691580 | 1965906 | 0 | 1274328 | 2 | 95468 | 41 | 0 | 0 |
| slice 16 tune Matecznik (the-way-stage) | Claude Code | 106 | 25613 | 402109 | 516356 | 1439459 | 0 | 934448 | 2 | 49728 | 7 | 0 | 0 |
