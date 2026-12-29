# Measures of the cycle run

- Calls in all: 162
- Calls of the orchestrator: 55
- Calls of subagents: 107
- Mean context per call: 221408
- Mean context per call of the orchestrator: 189727
- Share of the context in calls above 200000 tokens: 74.6%
- Context of the orchestrator's first call: 51375
- Context of the orchestrator's middle call: 195965
- Context of the orchestrator's last call: 242506
- Cache written, 5 minutes: 511540
- Cache written, 1 hour: 717903
- Cache written again by the orchestrator: 144860
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 185952
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 101f3d50-bc68-42f6-b556-2d97670decd1 | Claude Code | 55 | 51375 | 195965 | 242506 | 0 | 365310 | 144860 | 1 | 31 | 1 | 12306 | 1 |
| Author: GitHub map measurement (the-way-author) | Claude Code | 73 | 26599 | 310407 | 364263 | 0 | 352593 | 0 | 0 | 102924 | 9 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26456 | 26456 | 26456 | 26454 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 14 | 26544 | 83817 | 103037 | 91415 | 0 | 0 | 0 | 22775 | 1 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 19 | 26532 | 180603 | 219341 | 393671 | 0 | 185952 | 1 | 23775 | 3 | 41463 | 2 |
