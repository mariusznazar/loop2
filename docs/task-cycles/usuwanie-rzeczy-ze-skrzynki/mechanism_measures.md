# Measures of the cycle run

- Calls in all: 264
- Calls of the orchestrator: 77
- Calls of subagents: 187
- Mean context per call: 204612
- Mean context per call of the orchestrator: 210802
- Share of the context in calls above 200000 tokens: 66.5%
- Context of the orchestrator's first call: 49047
- Context of the orchestrator's middle call: 219911
- Context of the orchestrator's last call: 291525
- Cache written, 5 minutes: 1611123
- Cache written, 1 hour: 946600
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 811356
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 44b0217e-79b0-4ef2-b5e7-6e99514892e6 | Claude Code | 77 | 49047 | 219911 | 291525 | 0 | 268599 | 0 | 0 | 4561 | 3 | 0 | 0 |
| Author of the chest removal change (the-way-author) | Claude Code | 121 | 26655 | 167080 | 332833 | 0 | 678001 | 0 | 0 | 124303 | 19 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26475 | 26475 | 26475 | 26473 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 50 | 26609 | 118988 | 211835 | 1146414 | 0 | 590982 | 4 | 89320 | 9 | 42608 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 15 | 26603 | 206259 | 229484 | 438236 | 0 | 220374 | 1 | 27785 | 3 | 0 | 0 |
