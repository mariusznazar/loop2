# Measures of the cycle run

- Calls in all: 140
- Calls of the orchestrator: 39
- Calls of subagents: 101
- Mean context per call: 179632
- Mean context per call of the orchestrator: 171710
- Share of the context in calls above 200000 tokens: 55.4%
- Context of the orchestrator's first call: 51408
- Context of the orchestrator's middle call: 178355
- Context of the orchestrator's last call: 227882
- Cache written, 5 minutes: 295497
- Cache written, 1 hour: 827469
- Cache written again by the orchestrator: 134428
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator cf48b43e-7ec1-4a4e-a323-56724e991a35 | Claude Code | 39 | 51408 | 178355 | 227882 | 0 | 340599 | 134428 | 1 | 234 | 1 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26519 | 26519 | 26519 | 15617 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author (the-way-author) | Claude Code | 72 | 26687 | 208796 | 132699 | 0 | 486870 | 0 | 0 | 39027 | 4 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 28 | 26637 | 257594 | 290782 | 279880 | 0 | 0 | 0 | 2210 | 1 | 156800 | 2 |
