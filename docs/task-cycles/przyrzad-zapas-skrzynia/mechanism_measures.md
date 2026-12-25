# Measures of the cycle run

- Calls in all: 181
- Calls of the orchestrator: 60
- Calls of subagents: 121
- Mean context per call: 196052
- Mean context per call of the orchestrator: 187330
- Share of the context in calls above 200000 tokens: 65.6%
- Context of the orchestrator's first call: 49131
- Context of the orchestrator's middle call: 189428
- Context of the orchestrator's last call: 253696
- Cache written, 5 minutes: 683006
- Cache written, 1 hour: 739973
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 256919
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator cca39297-c773-4fcd-a8d1-1a0f3793e4df | Claude Code | 60 | 49131 | 189428 | 253696 | 0 | 234000 | 0 | 0 | 10158 | 6 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 13 | 26607 | 108083 | 140054 | 128432 | 0 | 0 | 0 | 40217 | 4 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 38 | 26586 | 232845 | 282793 | 528090 | 0 | 256919 | 1 | 14587 | 6 | 46619 | 2 |
| Author: stock brings only missing (the-way-author) | Claude Code | 69 | 26649 | 309895 | 151202 | 0 | 505973 | 0 | 0 | 153257 | 21 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26486 | 26486 | 26486 | 26484 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
