# Measures of the cycle run

- Calls in all: 233
- Calls of the orchestrator: 44
- Calls of subagents: 189
- Mean context per call: 209449
- Mean context per call of the orchestrator: 167047
- Share of the context in calls above 200000 tokens: 67.5%
- Context of the orchestrator's first call: 51096
- Context of the orchestrator's middle call: 169133
- Context of the orchestrator's last call: 227589
- Cache written, 5 minutes: 1036036
- Cache written, 1 hour: 1074812
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 587025
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 14f2fff9-519e-4e0a-b207-c8d82a66e016 | Claude Code | 44 | 51096 | 169133 | 227589 | 0 | 205878 | 0 | 0 | 17804 | 7 | 0 | 0 |
| Author of the whole change (the-way-author) | Claude Code | 142 | 26442 | 234094 | 175816 | 0 | 868934 | 0 | 0 | 103199 | 26 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 36 | 26359 | 266337 | 360033 | 935520 | 0 | 587025 | 2 | 203539 | 18 | 76525 | 3 |
| Review of the return step (the-way-stage) | Claude Code | 10 | 26357 | 83816 | 97342 | 85804 | 0 | 0 | 0 | 36659 | 8 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26250 | 26250 | 26250 | 14712 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
