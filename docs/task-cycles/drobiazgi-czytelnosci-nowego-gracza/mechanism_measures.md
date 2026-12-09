# Measures of the cycle run

- Calls in all: 607
- Calls of the orchestrator: 105
- Calls of subagents: 502
- Mean context per call: 404894
- Mean context per call of the orchestrator: 215427
- Share of the context in calls above 200000 tokens: 94.2%
- Context of the orchestrator's first call: 47014
- Context of the orchestrator's middle call: 214232
- Context of the orchestrator's last call: 322988
- Cache written, 5 minutes: 1198546
- Cache written, 1 hour: 1083249
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 526442
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 2cae858b-e4fd-499e-b9fd-801e309a3d20 | Claude Code | 105 | 47014 | 214232 | 322988 | 0 | 302092 | 0 | 0 | 8237 | 7 | 2601 | 1 |
| Review of the return step (the-way-stage) | Claude Code | 24 | 26191 | 90668 | 105787 | 94401 | 0 | 0 | 0 | 84557 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25984 | 25984 | 25984 | 25982 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| One author of the change (the-way-author) | Claude Code | 343 | 26282 | 525868 | 792591 | 0 | 781157 | 0 | 0 | 123200 | 53 | 28748 | 3 |
| Review of the whole change (the-way-stage) | Claude Code | 134 | 26264 | 395717 | 563107 | 1078163 | 0 | 526442 | 1 | 15790 | 13 | 15721 | 2 |
