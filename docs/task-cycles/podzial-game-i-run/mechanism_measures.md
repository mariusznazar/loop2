# Measures of the cycle run

- Calls in all: 437
- Calls of the orchestrator: 75
- Calls of subagents: 362
- Mean context per call: 296673
- Mean context per call of the orchestrator: 152991
- Share of the context in calls above 200000 tokens: 87.6%
- Context of the orchestrator's first call: 47686
- Context of the orchestrator's middle call: 148782
- Context of the orchestrator's last call: 222975
- Cache written, 5 minutes: 738445
- Cache written, 1 hour: 862376
- Cache written again by the orchestrator: 113805
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 350702
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 73f82a2d-3d73-4fcc-9fc4-34379467b28c | Claude Code | 75 | 47686 | 148782 | 222975 | 0 | 315760 | 113805 | 1 | 0 | 0 | 0 | 0 |
| Author of the split change (the-way-author) | Claude Code | 248 | 26581 | 371289 | 546618 | 0 | 546616 | 0 | 0 | 24155 | 11 | 23982 | 2 |
| Whole-change review (the-way-stage) | Claude Code | 113 | 26822 | 277903 | 372351 | 712215 | 0 | 350702 | 1 | 8939 | 6 | 6998 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26232 | 26232 | 26232 | 26230 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
