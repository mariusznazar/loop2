# Measures of the cycle run

- Calls in all: 163
- Calls of the orchestrator: 50
- Calls of subagents: 113
- Mean context per call: 190684
- Mean context per call of the orchestrator: 163374
- Share of the context in calls above 200000 tokens: 58.3%
- Context of the orchestrator's first call: 51782
- Context of the orchestrator's middle call: 166328
- Context of the orchestrator's last call: 220617
- Cache written, 5 minutes: 812221
- Cache written, 1 hour: 835305
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 305490
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 905b90f0-03f3-4dec-8c19-2e687b906108 | Claude Code | 50 | 51782 | 166328 | 220617 | 0 | 198690 | 0 | 0 | 21100 | 5 | 7733 | 1 |
| Make krajobrazy-krain change (the-way-author) | Claude Code | 76 | 26650 | 133795 | 292828 | 0 | 636615 | 0 | 0 | 146955 | 14 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26503 | 26503 | 26503 | 14881 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review whole krajobrazy change (the-way-stage) | Claude Code | 27 | 26583 | 293174 | 339483 | 633351 | 0 | 305490 | 1 | 98392 | 8 | 40433 | 2 |
| Review return step (the-way-stage) | Claude Code | 9 | 26608 | 151456 | 175611 | 163989 | 0 | 0 | 0 | 33037 | 5 | 0 | 0 |
