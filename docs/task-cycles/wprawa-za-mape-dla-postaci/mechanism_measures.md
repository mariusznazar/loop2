# Measures of the cycle run

- Calls in all: 435
- Calls of the orchestrator: 62
- Calls of subagents: 373
- Mean context per call: 440211
- Mean context per call of the orchestrator: 189363
- Share of the context in calls above 200000 tokens: 92.4%
- Context of the orchestrator's first call: 47194
- Context of the orchestrator's middle call: 192565
- Context of the orchestrator's last call: 281861
- Cache written, 5 minutes: 902309
- Cache written, 1 hour: 2012744
- Cache written again by the orchestrator: 140548
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1051719
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 800da0b3-15ac-4883-a461-78e2b8130be0 | Claude Code | 62 | 47194 | 192565 | 281861 | 0 | 403636 | 140548 | 1 | 19930 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26204 | 26204 | 26204 | 26202 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-return: wprawa-za-mape (the-way-stage) | Claude Code | 34 | 26273 | 78589 | 97613 | 86227 | 0 | 0 | 0 | 8069 | 2 | 0 | 0 |
| review-whole: wprawa-za-mape (the-way-stage) | Claude Code | 127 | 26335 | 316712 | 410582 | 789880 | 0 | 390684 | 1 | 14449 | 6 | 5548 | 2 |
| author: wprawa-za-mape (the-way-author) | Claude Code | 211 | 26215 | 738983 | 948075 | 0 | 1609108 | 661035 | 1 | 38917 | 21 | 0 | 0 |
