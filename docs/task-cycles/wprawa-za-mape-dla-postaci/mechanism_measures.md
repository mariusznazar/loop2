# Measures of the cycle run

- Calls in all: 612
- Calls of the orchestrator: 122
- Calls of subagents: 490
- Mean context per call: 381120
- Mean context per call of the orchestrator: 264464
- Share of the context in calls above 200000 tokens: 89.6%
- Context of the orchestrator's first call: 47194
- Context of the orchestrator's middle call: 281235
- Context of the orchestrator's last call: 400144
- Cache written, 5 minutes: 1350912
- Cache written, 1 hour: 2278129
- Cache written again by the orchestrator: 140548
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1267180
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 800da0b3-15ac-4883-a461-78e2b8130be0 | Claude Code | 122 | 47194 | 281235 | 400144 | 0 | 517464 | 140548 | 1 | 29352 | 7 | 0 | 0 |
| review-correction-1: wprawa-za-mape (the-way-stage) | Claude Code | 59 | 26286 | 171277 | 233144 | 448603 | 0 | 215461 | 1 | 15652 | 8 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26204 | 26204 | 26204 | 26202 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-return: wprawa-za-mape (the-way-stage) | Claude Code | 34 | 26273 | 78589 | 97613 | 86227 | 0 | 0 | 0 | 8069 | 2 | 0 | 0 |
| review-whole: wprawa-za-mape (the-way-stage) | Claude Code | 127 | 26335 | 316712 | 410582 | 789880 | 0 | 390684 | 1 | 14449 | 6 | 5548 | 2 |
| author: wprawa-za-mape (the-way-author) | Claude Code | 269 | 26215 | 804231 | 145467 | 0 | 1760665 | 661035 | 1 | 74980 | 30 | 0 | 0 |
