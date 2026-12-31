# Measures of the cycle run

- Calls in all: 143
- Calls of the orchestrator: 47
- Calls of subagents: 96
- Mean context per call: 198561
- Mean context per call of the orchestrator: 207327
- Share of the context in calls above 200000 tokens: 75.6%
- Context of the orchestrator's first call: 51115
- Context of the orchestrator's middle call: 207241
- Context of the orchestrator's last call: 276622
- Cache written, 5 minutes: 741956
- Cache written, 1 hour: 680133
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 251859
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 801e77f4-85c1-4c54-9588-954dbd4c9c74 | Claude Code | 47 | 51115 | 207241 | 276622 | 0 | 254594 | 0 | 0 | 23849 | 4 | 0 | 0 |
| review merge with main (the-way-stage) | Claude Code | 11 | 26706 | 94980 | 115643 | 104741 | 0 | 0 | 0 | 8429 | 2 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 9 | 26693 | 71776 | 114131 | 102509 | 0 | 0 | 0 | 39875 | 3 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 22 | 26693 | 230270 | 279755 | 519992 | 0 | 251859 | 1 | 50059 | 5 | 31733 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26336 | 26336 | 26336 | 14714 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: split and group checks (the-way-author) | Claude Code | 53 | 26744 | 283201 | 83081 | 0 | 425539 | 0 | 0 | 20933 | 4 | 0 | 0 |
