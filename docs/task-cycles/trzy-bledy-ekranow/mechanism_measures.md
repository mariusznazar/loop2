# Measures of the cycle run

- Calls in all: 431
- Calls of the orchestrator: 43
- Calls of subagents: 388
- Mean context per call: 382348
- Mean context per call of the orchestrator: 182713
- Share of the context in calls above 200000 tokens: 91.4%
- Context of the orchestrator's first call: 47038
- Context of the orchestrator's middle call: 190761
- Context of the orchestrator's last call: 263803
- Cache written, 5 minutes: 1210912
- Cache written, 1 hour: 942480
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 501892
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 41827f77-89b3-407c-bdc2-9f67b33c34d0 | Claude Code | 43 | 47038 | 190761 | 263803 | 0 | 238132 | 0 | 0 | 335 | 2 | 36653 | 2 |
| author: three screen errors (the-way-author) | Claude Code | 220 | 26015 | 520573 | 704350 | 0 | 704348 | 0 | 0 | 201695 | 43 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 136 | 26270 | 350188 | 549917 | 1041059 | 0 | 501892 | 1 | 117078 | 27 | 86164 | 3 |
| review of the return step (the-way-stage) | Claude Code | 31 | 26236 | 136625 | 155382 | 143996 | 0 | 0 | 0 | 21587 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25859 | 25859 | 25859 | 25857 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
