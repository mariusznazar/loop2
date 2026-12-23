# Measures of the cycle run

- Calls in all: 198
- Calls of the orchestrator: 71
- Calls of subagents: 127
- Mean context per call: 225420
- Mean context per call of the orchestrator: 222011
- Share of the context in calls above 200000 tokens: 81.9%
- Context of the orchestrator's first call: 48611
- Context of the orchestrator's middle call: 236503
- Context of the orchestrator's last call: 295937
- Cache written, 5 minutes: 1554752
- Cache written, 1 hour: 948311
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 796645
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1ca21fd3-d10b-4637-b9b2-3f091e25d0a9 | Claude Code | 71 | 48611 | 236503 | 295937 | 0 | 273307 | 0 | 0 | 8600 | 6 | 8982 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 8 | 26377 | 107800 | 152607 | 141069 | 0 | 0 | 0 | 93585 | 7 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 47 | 26401 | 270176 | 288534 | 1398271 | 0 | 796645 | 3 | 104669 | 12 | 38643 | 3 |
| Author of the change (the-way-author) | Claude Code | 71 | 26457 | 249330 | 355659 | 0 | 675004 | 0 | 0 | 90415 | 15 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26314 | 26314 | 26314 | 15412 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
