# Measures of the cycle run

- Calls in all: 576
- Calls of the orchestrator: 106
- Calls of subagents: 470
- Mean context per call: 387744
- Mean context per call of the orchestrator: 245985
- Share of the context in calls above 200000 tokens: 89.7%
- Context of the orchestrator's first call: 47194
- Context of the orchestrator's middle call: 248490
- Context of the orchestrator's last call: 366658
- Cache written, 5 minutes: 1117770
- Cache written, 1 hour: 2226130
- Cache written again by the orchestrator: 140548
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1051719
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 800da0b3-15ac-4883-a461-78e2b8130be0 | Claude Code | 106 | 47194 | 248490 | 366658 | 0 | 485059 | 140548 | 1 | 29350 | 6 | 0 | 0 |
| review-correction-1: wprawa-za-mape (the-way-stage) | Claude Code | 48 | 26286 | 105594 | 215463 | 215461 | 0 | 0 | 0 | 14389 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26204 | 26204 | 26204 | 26202 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-return: wprawa-za-mape (the-way-stage) | Claude Code | 34 | 26273 | 78589 | 97613 | 86227 | 0 | 0 | 0 | 8069 | 2 | 0 | 0 |
| review-whole: wprawa-za-mape (the-way-stage) | Claude Code | 127 | 26335 | 316712 | 410582 | 789880 | 0 | 390684 | 1 | 14449 | 6 | 5548 | 2 |
| author: wprawa-za-mape (the-way-author) | Claude Code | 260 | 26215 | 793392 | 125873 | 0 | 1741071 | 661035 | 1 | 74980 | 30 | 0 | 0 |
