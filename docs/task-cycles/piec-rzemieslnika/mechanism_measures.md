# Measures of the cycle run

- Calls in all: 2005
- Calls of the orchestrator: 237
- Calls of subagents: 1768
- Mean context per call: 201060
- Mean context per call of the orchestrator: 230946
- Share of the context in calls above 200000 tokens: 71.4%
- Context of the orchestrator's first call: 51583
- Context of the orchestrator's middle call: 114351
- Context of the orchestrator's last call: 294397
- Cache written, 5 minutes: 17562030
- Cache written, 1 hour: 617373
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 3261966
- Calls of subagents with a cache write again: 14

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator e0b3fe99-75d5-42d6-a49f-7031b6e51521 | Claude Code | 237 | 51583 | 114351 | 294397 | 0 | 617373 | 0 | 0 | 23627 | 7 | 0 | 0 |
| Slice 21: furnace work movements (the-way-stage) | Claude Code | 39 | 26578 | 295259 | 321766 | 310144 | 0 | 0 | 0 | 21894 | 3 | 0 | 0 |
| Slice 20: furnace on the scene (the-way-stage) | Claude Code | 19 | 26585 | 280933 | 299269 | 287647 | 0 | 0 | 0 | 21959 | 4 | 0 | 0 |
| Plan the furnace task (the-way-stage) | Claude Code | 34 | 26620 | 354594 | 280036 | 622724 | 0 | 0 | 0 | 72952 | 5 | 0 | 0 |
| Slice 13: furnace skill tree (the-way-stage) | Claude Code | 36 | 26597 | 219062 | 249040 | 237418 | 0 | 0 | 0 | 33493 | 3 | 0 | 0 |
| Slice 3: a map can hold a furnace (the-way-stage) | Claude Code | 48 | 26575 | 196599 | 222525 | 210903 | 0 | 0 | 0 | 48357 | 4 | 0 | 0 |
| Slice 32: catalogue tests (the-way-stage) | Claude Code | 19 | 26671 | 244563 | 263513 | 251891 | 0 | 0 | 0 | 13676 | 4 | 0 | 0 |
| Slice 18: draw the furnace (the-way-stage) | Claude Code | 30 | 26655 | 299772 | 329945 | 329943 | 0 | 0 | 0 | 4517 | 3 | 0 | 0 |
| Review of slice 11 (the-way-stage) | Claude Code | 18 | 26589 | 142982 | 163257 | 151635 | 0 | 0 | 0 | 31585 | 6 | 0 | 0 |
| Slice 6: discovery of the furnace (the-way-stage) | Claude Code | 31 | 26578 | 231663 | 286677 | 275055 | 0 | 0 | 0 | 56377 | 11 | 0 | 0 |
| Slice 12: light and feed the furnace (the-way-stage) | Claude Code | 31 | 26582 | 217439 | 239537 | 227915 | 0 | 0 | 0 | 55316 | 4 | 0 | 0 |
| Review of slice 3 (the-way-stage) | Claude Code | 25 | 26588 | 178121 | 206379 | 194757 | 0 | 0 | 0 | 57215 | 6 | 0 | 0 |
| Slice 1: ore supplies in instrument (the-way-stage) | Claude Code | 24 | 26572 | 247129 | 279288 | 522065 | 0 | 254399 | 1 | 29839 | 1 | 0 | 0 |
| Slice 5: strict load tests (the-way-stage) | Claude Code | 18 | 26569 | 90589 | 155602 | 143980 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 4: saved game version 35 (the-way-stage) | Claude Code | 48 | 26581 | 231578 | 267557 | 501357 | 0 | 245422 | 1 | 57170 | 5 | 0 | 0 |
| Review of the merge of main (the-way-stage) | Claude Code | 22 | 26595 | 167851 | 213665 | 202763 | 0 | 0 | 0 | 95666 | 7 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 53 | 26606 | 236063 | 333658 | 2032141 | 0 | 1369356 | 5 | 180095 | 13 | 3228 | 1 |
| Review of slice 9 (the-way-stage) | Claude Code | 39 | 26588 | 219362 | 319413 | 307791 | 0 | 0 | 0 | 27916 | 4 | 0 | 0 |
| Slice 14: make things at the furnace (the-way-stage) | Claude Code | 26 | 26600 | 153425 | 212750 | 201128 | 0 | 0 | 0 | 27646 | 4 | 0 | 0 |
| Slice 35: scene-art skill (the-way-stage) | Claude Code | 25 | 26599 | 111224 | 163774 | 152152 | 0 | 0 | 0 | 43944 | 4 | 0 | 0 |
| Slice 30: tune the furnace map (the-way-stage) | Claude Code | 47 | 26778 | 228352 | 285530 | 503929 | 0 | 230021 | 1 | 4698 | 3 | 0 | 0 |
| Slice 33: other screen tests (the-way-stage) | Claude Code | 40 | 26674 | 307318 | 337163 | 325541 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 7: the sword in data (the-way-stage) | Claude Code | 64 | 26612 | 247624 | 314254 | 302632 | 0 | 0 | 0 | 57702 | 8 | 0 | 0 |
| Review of slice 8 (the-way-stage) | Claude Code | 14 | 26606 | 252497 | 266714 | 255092 | 0 | 0 | 0 | 15726 | 2 | 0 | 0 |
| Slice 36: merge repeated test (the-way-stage) | Claude Code | 15 | 26596 | 122937 | 132651 | 121029 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of slice 17 (the-way-stage) | Claude Code | 20 | 26678 | 179294 | 209981 | 198359 | 0 | 0 | 0 | 49328 | 3 | 0 | 0 |
| Review of slice 4 (the-way-stage) | Claude Code | 32 | 26585 | 187909 | 211100 | 386788 | 0 | 187310 | 1 | 51461 | 4 | 0 | 0 |
| Slice 16: reforge (the-way-stage) | Claude Code | 48 | 26614 | 235038 | 267392 | 255770 | 0 | 0 | 0 | 24850 | 5 | 0 | 0 |
| Slice 8: icons of furnace and sword (the-way-stage) | Claude Code | 39 | 26581 | 190686 | 228592 | 216970 | 0 | 0 | 0 | 4273 | 2 | 0 | 0 |
| Slice 10: tests of new actions (the-way-stage) | Claude Code | 22 | 26581 | 181839 | 218813 | 207191 | 0 | 0 | 0 | 13685 | 2 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 26 | 26587 | 254570 | 275976 | 516884 | 0 | 252530 | 1 | 148448 | 10 | 0 | 0 |
| Slice 27: the old-furnace map (the-way-stage) | Claude Code | 72 | 26753 | 299509 | 208133 | 551087 | 0 | 0 | 0 | 32695 | 2 | 0 | 0 |
| Slice 31: simulation tests of the new map (the-way-stage) | Claude Code | 18 | 26668 | 101845 | 166852 | 155230 | 0 | 0 | 0 | 28654 | 3 | 0 | 0 |
| Slice 25: program editor (the-way-stage) | Claude Code | 90 | 26599 | 315891 | 138264 | 765361 | 0 | 284023 | 1 | 67226 | 17 | 0 | 0 |
| Slice 26: furnace tree on Postać (the-way-stage) | Claude Code | 18 | 26606 | 239199 | 255414 | 243792 | 0 | 0 | 0 | 11331 | 1 | 0 | 0 |
| Slice 15: rekindle the furnace (the-way-stage) | Claude Code | 25 | 26594 | 193573 | 213514 | 201892 | 0 | 0 | 0 | 48664 | 4 | 0 | 0 |
| Slice 29: sword only on maps after (the-way-stage) | Claude Code | 31 | 26655 | 205835 | 237667 | 226045 | 0 | 0 | 0 | 60998 | 7 | 0 | 0 |
| Slice 28: reference program of the map (the-way-stage) | Claude Code | 54 | 26665 | 229407 | 277321 | 265699 | 0 | 0 | 0 | 748 | 2 | 0 | 0 |
| Slice 11: walk to the furnace (the-way-stage) | Claude Code | 26 | 26581 | 156606 | 178718 | 167096 | 0 | 0 | 0 | 21233 | 5 | 0 | 0 |
| Slice 24: Wiedza and end window (the-way-stage) | Claude Code | 24 | 26601 | 228728 | 259722 | 248100 | 0 | 0 | 0 | 39442 | 6 | 0 | 0 |
| Slice 2: move code out of full files (the-way-stage) | Claude Code | 31 | 26584 | 119670 | 136287 | 136285 | 0 | 0 | 0 | 13154 | 3 | 0 | 0 |
| Return step: entries against code (the-way-stage) | Claude Code | 88 | 26575 | 359860 | 213118 | 748021 | 0 | 186211 | 1 | 128731 | 27 | 0 | 0 |
| Slice 19: tests of the drawings (the-way-stage) | Claude Code | 20 | 26602 | 262607 | 284867 | 273245 | 0 | 0 | 0 | 2306 | 2 | 0 | 0 |
| Slice 34: final numbers in entries (the-way-stage) | Claude Code | 15 | 26651 | 151487 | 172470 | 160848 | 0 | 0 | 0 | 26418 | 6 | 0 | 0 |
| Write the plan's foundation entries (the-way-stage) | Claude Code | 36 | 26569 | 322181 | 189822 | 529377 | 0 | 0 | 0 | 150081 | 21 | 0 | 0 |
| Renumber decisions and merge main (the-way-stage) | Claude Code | 66 | 26581 | 246589 | 282033 | 270411 | 0 | 0 | 0 | 36453 | 6 | 0 | 0 |
| Review of slice 18 (the-way-stage) | Claude Code | 35 | 26642 | 251559 | 273145 | 261523 | 0 | 0 | 0 | 25279 | 5 | 0 | 0 |
| Slice 22: furnace on the board (the-way-stage) | Claude Code | 18 | 26582 | 228675 | 277459 | 265837 | 0 | 0 | 0 | 83159 | 6 | 0 | 0 |
| Slice 23: chronicle and status (the-way-stage) | Claude Code | 28 | 26590 | 292990 | 325563 | 313941 | 0 | 0 | 0 | 38058 | 5 | 0 | 0 |
| Slice 9: declare actions and conditions (the-way-stage) | Claude Code | 66 | 26576 | 78556 | 157032 | 580220 | 0 | 78121 | 1 | 69139 | 8 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26446 | 26446 | 26446 | 14824 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 17: draw the held sword (the-way-stage) | Claude Code | 54 | 26700 | 104427 | 216138 | 729602 | 0 | 174573 | 1 | 2132 | 1 | 0 | 0 |
