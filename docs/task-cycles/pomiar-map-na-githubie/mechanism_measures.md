# Measures of the cycle run

- Calls in all: 205
- Calls of the orchestrator: 79
- Calls of subagents: 126
- Mean context per call: 219702
- Mean context per call of the orchestrator: 213529
- Share of the context in calls above 200000 tokens: 77.9%
- Context of the orchestrator's first call: 51375
- Context of the orchestrator's middle call: 206785
- Context of the orchestrator's last call: 281394
- Cache written, 5 minutes: 738138
- Cache written, 1 hour: 824375
- Cache written again by the orchestrator: 144860
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 393671
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 101f3d50-bc68-42f6-b556-2d97670decd1 | Claude Code | 79 | 51375 | 206785 | 281394 | 0 | 404129 | 144860 | 1 | 31 | 1 | 12306 | 1 |
| Author: GitHub map measurement (the-way-author) | Claude Code | 87 | 26599 | 320816 | 78165 | 0 | 420246 | 0 | 0 | 108510 | 10 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26456 | 26456 | 26456 | 26454 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 14 | 26544 | 83817 | 103037 | 91415 | 0 | 0 | 0 | 22775 | 1 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 24 | 26532 | 187987 | 238220 | 620269 | 0 | 393671 | 2 | 23775 | 3 | 41463 | 2 |
