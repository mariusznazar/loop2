# Measures of the cycle run

- Calls in all: 513
- Calls of the orchestrator: 106
- Calls of subagents: 407
- Mean context per call: 313375
- Mean context per call of the orchestrator: 179229
- Share of the context in calls above 200000 tokens: 90.0%
- Context of the orchestrator's first call: 47686
- Context of the orchestrator's middle call: 177131
- Context of the orchestrator's last call: 267217
- Cache written, 5 minutes: 1119236
- Cache written, 1 hour: 939650
- Cache written again by the orchestrator: 113805
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 712215
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 73f82a2d-3d73-4fcc-9fc4-34379467b28c | Claude Code | 106 | 47686 | 177131 | 267217 | 0 | 360002 | 113805 | 1 | 0 | 0 | 0 | 0 |
| Author of the split change (the-way-author) | Claude Code | 283 | 26581 | 411052 | 579650 | 0 | 579648 | 0 | 0 | 24625 | 12 | 23982 | 2 |
| Whole-change review (the-way-stage) | Claude Code | 123 | 26822 | 287886 | 391629 | 1093006 | 0 | 712215 | 2 | 8939 | 6 | 6998 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26232 | 26232 | 26232 | 26230 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
