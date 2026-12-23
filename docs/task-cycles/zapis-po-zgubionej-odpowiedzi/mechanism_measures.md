# Measures of the cycle run

- Calls in all: 157
- Calls of the orchestrator: 45
- Calls of subagents: 112
- Mean context per call: 207744
- Mean context per call of the orchestrator: 189691
- Share of the context in calls above 200000 tokens: 75.2%
- Context of the orchestrator's first call: 48611
- Context of the orchestrator's middle call: 196308
- Context of the orchestrator's last call: 248238
- Cache written, 5 minutes: 1277120
- Cache written, 1 hour: 872139
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 541229
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1ca21fd3-d10b-4637-b9b2-3f091e25d0a9 | Claude Code | 45 | 48611 | 196308 | 248238 | 0 | 225630 | 0 | 0 | 4590 | 4 | 8982 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 8 | 26377 | 107800 | 152607 | 141069 | 0 | 0 | 0 | 93585 | 7 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 41 | 26401 | 267865 | 266318 | 1120639 | 0 | 541229 | 2 | 104669 | 12 | 38643 | 3 |
| Author of the change (the-way-author) | Claude Code | 62 | 26457 | 240563 | 327164 | 0 | 646509 | 0 | 0 | 90415 | 15 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26314 | 26314 | 26314 | 15412 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
