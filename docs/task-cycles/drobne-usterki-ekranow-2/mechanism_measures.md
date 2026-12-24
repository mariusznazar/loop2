# Measures of the cycle run

- Calls in all: 180
- Calls of the orchestrator: 35
- Calls of subagents: 145
- Mean context per call: 181770
- Mean context per call of the orchestrator: 148393
- Share of the context in calls above 200000 tokens: 51.9%
- Context of the orchestrator's first call: 49312
- Context of the orchestrator's middle call: 152532
- Context of the orchestrator's last call: 193139
- Cache written, 5 minutes: 423105
- Cache written, 1 hour: 802902
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator ce7ec851-b380-4f85-8610-30e7ac08a179 | Claude Code | 35 | 49312 | 152532 | 193139 | 0 | 171256 | 0 | 0 | 34070 | 7 | 0 | 0 |
| Author of the screen fixes (the-way-author) | Claude Code | 102 | 26455 | 165821 | 279353 | 0 | 631646 | 0 | 0 | 125198 | 21 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 33 | 26385 | 203567 | 339526 | 327988 | 0 | 0 | 0 | 142147 | 15 | 147527 | 3 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26282 | 26282 | 26282 | 14744 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 9 | 26381 | 69730 | 91911 | 80373 | 0 | 0 | 0 | 100599 | 11 | 0 | 0 |
