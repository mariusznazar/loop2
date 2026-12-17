# Measures of the cycle run

- Calls in all: 1593
- Calls of the orchestrator: 184
- Calls of subagents: 1409
- Mean context per call: 165428
- Mean context per call of the orchestrator: 288290
- Share of the context in calls above 200000 tokens: 52.0%
- Context of the orchestrator's first call: 49592
- Context of the orchestrator's middle call: 282506
- Context of the orchestrator's last call: 465800
- Cache written, 5 minutes: 6784726
- Cache written, 1 hour: 444730
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 2efd31ae-8fe4-4edf-9503-65f2be16c734 | Claude Code | 184 | 49592 | 282506 | 465800 | 0 | 444730 | 0 | 0 | 6336 | 18 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26216 | 26216 | 26216 | 26214 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 12 (the-way-stage) | Claude Code | 38 | 26758 | 95406 | 122391 | 122389 | 0 | 0 | 0 | 41987 | 10 | 0 | 0 |
| Repair of slice 6 rule (the-way-stage) | Claude Code | 8 | 26792 | 51484 | 57667 | 46193 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 54 | 26640 | 108817 | 142989 | 142987 | 0 | 0 | 0 | 8721 | 4 | 0 | 0 |
| Executor slice 6 (the-way-stage) | Claude Code | 26 | 26818 | 158969 | 180363 | 180361 | 0 | 0 | 0 | 51208 | 9 | 0 | 0 |
| Return step agent (the-way-stage) | Claude Code | 26 | 26541 | 132006 | 154300 | 154298 | 0 | 0 | 0 | 53407 | 9 | 0 | 0 |
| Executor slice 4 (the-way-stage) | Claude Code | 70 | 26717 | 171833 | 215532 | 204058 | 0 | 0 | 0 | 202309 | 82 | 0 | 0 |
| Executor slice 11 retry (the-way-stage) | Claude Code | 72 | 26708 | 338950 | 441811 | 441809 | 0 | 0 | 0 | 53609 | 11 | 0 | 0 |
| Foundation entries agent (the-way-stage) | Claude Code | 50 | 26404 | 146365 | 214106 | 202632 | 0 | 0 | 0 | 156235 | 37 | 0 | 0 |
| Executor slice 15 (the-way-stage) | Claude Code | 26 | 26860 | 96423 | 113520 | 102023 | 0 | 0 | 0 | 20547 | 4 | 0 | 0 |
| Executor slice 22 (the-way-stage) | Claude Code | 13 | 26584 | 62239 | 70073 | 58576 | 0 | 0 | 0 | 14618 | 3 | 0 | 0 |
| Executor slice 16 (the-way-stage) | Claude Code | 25 | 26845 | 205418 | 230743 | 219246 | 0 | 0 | 0 | 43336 | 7 | 0 | 0 |
| Executor slice 19 (the-way-stage) | Claude Code | 40 | 26711 | 84463 | 119793 | 108296 | 0 | 0 | 0 | 23581 | 12 | 0 | 0 |
| Executor slice 23 (the-way-stage) | Claude Code | 26 | 26565 | 60800 | 87885 | 76388 | 0 | 0 | 0 | 36742 | 8 | 9789 | 1 |
| Executor slice 25 (the-way-stage) | Claude Code | 13 | 26597 | 59479 | 69718 | 58221 | 0 | 0 | 0 | 23445 | 6 | 0 | 0 |
| Executor slice 20 (the-way-stage) | Claude Code | 23 | 26651 | 78705 | 102617 | 91120 | 0 | 0 | 0 | 29312 | 7 | 0 | 0 |
| Executor slice 1 (the-way-stage) | Claude Code | 35 | 26503 | 134518 | 178494 | 178492 | 0 | 0 | 0 | 126365 | 21 | 0 | 0 |
| Executor slice 8 (the-way-stage) | Claude Code | 20 | 26725 | 138954 | 175327 | 163853 | 0 | 0 | 0 | 1745 | 2 | 5993 | 1 |
| Executor slice 18 (the-way-stage) | Claude Code | 43 | 26804 | 102593 | 146344 | 134847 | 0 | 0 | 0 | 19938 | 7 | 0 | 0 |
| Executor slice 21 (the-way-stage) | Claude Code | 20 | 26629 | 56454 | 74114 | 62617 | 0 | 0 | 0 | 20881 | 4 | 0 | 0 |
| Executor slice 14 (the-way-stage) | Claude Code | 39 | 26832 | 143204 | 186008 | 174511 | 0 | 0 | 0 | 21803 | 8 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 26 | 26539 | 150363 | 177348 | 165874 | 0 | 0 | 0 | 106651 | 13 | 0 | 0 |
| Reading of moved decisions (the-way-stage) | Claude Code | 58 | 26607 | 169623 | 231950 | 231948 | 0 | 0 | 0 | 635 | 3 | 0 | 0 |
| Executor slice 17 (the-way-stage) | Claude Code | 24 | 26810 | 122047 | 145954 | 134457 | 0 | 0 | 0 | 5968 | 5 | 0 | 0 |
| Planner for the task (the-way-stage) | Claude Code | 85 | 26360 | 217015 | 363984 | 352510 | 0 | 0 | 0 | 88472 | 16 | 0 | 0 |
| Correction 1 agent (the-way-stage) | Claude Code | 39 | 26617 | 94422 | 125083 | 125081 | 0 | 0 | 0 | 67993 | 14 | 0 | 0 |
| Executor slice 3 (the-way-stage) | Claude Code | 49 | 26613 | 166719 | 201186 | 189712 | 0 | 0 | 0 | 191279 | 60 | 0 | 0 |
| Fix of return-step findings (the-way-stage) | Claude Code | 32 | 26646 | 71728 | 90414 | 78940 | 0 | 0 | 0 | 17570 | 3 | 0 | 0 |
| Executor slice 11 (the-way-stage) | Claude Code | 31 | 26682 | 227880 | 292986 | 281512 | 0 | 0 | 0 | 5918 | 5 | 0 | 0 |
| Executor slice 9 (the-way-stage) | Claude Code | 31 | 26640 | 214500 | 246711 | 235237 | 0 | 0 | 0 | 5012 | 2 | 75018 | 3 |
| Executor slice 24 (the-way-stage) | Claude Code | 19 | 26581 | 69656 | 83562 | 72065 | 0 | 0 | 0 | 33807 | 5 | 0 | 0 |
| Review of the fix (the-way-stage) | Claude Code | 46 | 26664 | 124778 | 161815 | 161813 | 0 | 0 | 0 | 53743 | 10 | 0 | 0 |
| Executor slice 2 (the-way-stage) | Claude Code | 20 | 26563 | 120312 | 146980 | 135506 | 0 | 0 | 0 | 146849 | 23 | 0 | 0 |
| Fix of review findings (the-way-stage) | Claude Code | 56 | 26650 | 105074 | 157831 | 157829 | 0 | 0 | 0 | 68086 | 20 | 0 | 0 |
| Executor slice 10 (the-way-stage) | Claude Code | 35 | 26639 | 209541 | 262618 | 251144 | 0 | 0 | 0 | 24662 | 5 | 46276 | 1 |
| Review of the whole change (the-way-stage) | Claude Code | 83 | 26571 | 320207 | 541661 | 541659 | 0 | 0 | 0 | 15298 | 14 | 12729 | 2 |
| Executor slice 13 (the-way-stage) | Claude Code | 23 | 26775 | 201524 | 240556 | 229059 | 0 | 0 | 0 | 30505 | 8 | 0 | 0 |
| Executor slice 7 (the-way-stage) | Claude Code | 26 | 26774 | 204362 | 264209 | 264207 | 0 | 0 | 0 | 9638 | 3 | 76115 | 1 |
| Review of return-step fix (the-way-stage) | Claude Code | 27 | 26662 | 77027 | 96164 | 84690 | 0 | 0 | 0 | 44857 | 10 | 0 | 0 |
| Executor slice 5 (the-way-stage) | Claude Code | 31 | 26855 | 127837 | 153826 | 142352 | 0 | 0 | 0 | 127441 | 38 | 0 | 0 |
