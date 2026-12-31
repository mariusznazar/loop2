# Measures of the cycle run

- Calls in all: 792
- Calls of the orchestrator: 112
- Calls of subagents: 680
- Mean context per call: 229276
- Mean context per call of the orchestrator: 249556
- Share of the context in calls above 200000 tokens: 78.6%
- Context of the orchestrator's first call: 51643
- Context of the orchestrator's middle call: 270323
- Context of the orchestrator's last call: 119361
- Cache written, 5 minutes: 6059844
- Cache written, 1 hour: 442340
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 782513
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 11ed4154-6130-4549-b17f-f6e304cf5cd1 | Claude Code | 112 | 51643 | 270323 | 119361 | 0 | 442340 | 0 | 0 | 11812 | 13 | 14738 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26618 | 26618 | 26618 | 15716 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| fix the review findings (the-way-stage) | Claude Code | 38 | 26757 | 125051 | 158755 | 462778 | 0 | 0 | 0 | 16569 | 4 | 0 | 0 |
| review the return step (the-way-stage) | Claude Code | 17 | 26738 | 185105 | 206415 | 206413 | 0 | 0 | 0 | 29511 | 4 | 0 | 0 |
| make slice 5 (the-way-stage) | Claude Code | 27 | 26767 | 246373 | 267798 | 256152 | 0 | 0 | 0 | 13388 | 3 | 0 | 0 |
| make slice 6 (the-way-stage) | Claude Code | 119 | 26761 | 279871 | 376807 | 726792 | 0 | 361631 | 1 | 59326 | 6 | 0 | 0 |
| make slice 7 (the-way-stage) | Claude Code | 48 | 26808 | 312306 | 352358 | 340712 | 0 | 0 | 0 | 16984 | 6 | 0 | 0 |
| make slice 4 (the-way-stage) | Claude Code | 71 | 26768 | 305752 | 356638 | 356636 | 0 | 0 | 0 | 26838 | 8 | 0 | 0 |
| review the whole change (the-way-stage) | Claude Code | 34 | 26758 | 105623 | 212878 | 726116 | 0 | 180895 | 1 | 10333 | 2 | 75314 | 2 |
| make slice 8 (the-way-stage) | Claude Code | 89 | 26780 | 126616 | 182111 | 524562 | 0 | 0 | 0 | 64321 | 8 | 0 | 0 |
| make slice 3 (the-way-stage) | Claude Code | 40 | 26737 | 332087 | 94797 | 437536 | 0 | 0 | 0 | 28501 | 1 | 0 | 0 |
| take the return step (the-way-stage) | Claude Code | 33 | 26745 | 244150 | 279829 | 508194 | 0 | 239987 | 1 | 55669 | 18 | 0 | 0 |
| write foundation entries (the-way-stage) | Claude Code | 17 | 26724 | 154644 | 209546 | 197924 | 0 | 0 | 0 | 233923 | 23 | 0 | 0 |
| make slice 1 (the-way-stage) | Claude Code | 43 | 26740 | 337543 | 360947 | 350045 | 0 | 0 | 0 | 30044 | 3 | 0 | 0 |
| plan the slices (the-way-stage) | Claude Code | 30 | 26723 | 140532 | 220772 | 562974 | 0 | 0 | 0 | 71185 | 13 | 12344 | 1 |
| make slice 2 (the-way-stage) | Claude Code | 73 | 26754 | 177201 | 387296 | 387294 | 0 | 0 | 0 | 45951 | 3 | 0 | 0 |
