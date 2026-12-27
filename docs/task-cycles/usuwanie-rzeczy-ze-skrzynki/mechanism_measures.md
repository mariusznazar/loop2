# Measures of the cycle run

- Calls in all: 219
- Calls of the orchestrator: 57
- Calls of subagents: 162
- Mean context per call: 191635
- Mean context per call of the orchestrator: 187243
- Share of the context in calls above 200000 tokens: 59.9%
- Context of the orchestrator's first call: 49047
- Context of the orchestrator's middle call: 190687
- Context of the orchestrator's last call: 259518
- Cache written, 5 minutes: 1399290
- Cache written, 1 hour: 856767
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 651084
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 44b0217e-79b0-4ef2-b5e7-6e99514892e6 | Claude Code | 57 | 49047 | 190687 | 259518 | 0 | 236969 | 0 | 0 | 4561 | 3 | 0 | 0 |
| Author of the chest removal change (the-way-author) | Claude Code | 107 | 26655 | 145020 | 274630 | 0 | 619798 | 0 | 0 | 72560 | 16 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26475 | 26475 | 26475 | 26473 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 39 | 26609 | 366841 | 160274 | 934581 | 0 | 430710 | 3 | 85029 | 7 | 42608 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 15 | 26603 | 206259 | 229484 | 438236 | 0 | 220374 | 1 | 27785 | 3 | 0 | 0 |
