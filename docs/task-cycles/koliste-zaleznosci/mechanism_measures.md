# Measures of the cycle run

- Calls in all: 149
- Calls of the orchestrator: 46
- Calls of subagents: 103
- Mean context per call: 202162
- Mean context per call of the orchestrator: 163928
- Share of the context in calls above 200000 tokens: 66.4%
- Context of the orchestrator's first call: 49094
- Context of the orchestrator's middle call: 167117
- Context of the orchestrator's last call: 229532
- Cache written, 5 minutes: 355624
- Cache written, 1 hour: 689374
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 866e2ff6-738c-4167-82f0-4cba597c7173 | Claude Code | 46 | 49094 | 167117 | 229532 | 0 | 207821 | 0 | 0 | 47011 | 4 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 6 | 26536 | 46782 | 77901 | 66279 | 0 | 0 | 0 | 22245 | 1 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 23 | 26548 | 253524 | 284693 | 273791 | 0 | 0 | 0 | 26414 | 2 | 45433 | 2 |
| author: break import cycles (the-way-author) | Claude Code | 73 | 26621 | 348105 | 138222 | 0 | 481553 | 0 | 0 | 49107 | 13 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26456 | 26456 | 26456 | 15554 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
