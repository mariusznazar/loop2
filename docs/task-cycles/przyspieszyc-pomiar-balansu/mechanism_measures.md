# Measures of the cycle run

- Calls in all: 493
- Calls of the orchestrator: 93
- Calls of subagents: 400
- Mean context per call: 317634
- Mean context per call of the orchestrator: 204227
- Share of the context in calls above 200000 tokens: 91.6%
- Context of the orchestrator's first call: 49026
- Context of the orchestrator's middle call: 207047
- Context of the orchestrator's last call: 312113
- Cache written, 5 minutes: 1026910
- Cache written, 1 hour: 1170403
- Cache written again by the orchestrator: 305117
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 657329
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 73887cdf-28e1-45c8-a005-018e5c08b60e | Claude Code | 93 | 49026 | 207047 | 312113 | 0 | 596336 | 305117 | 2 | 2837 | 4 | 21383 | 2 |
| Author: faster balance measurement (the-way-author) | Claude Code | 280 | 26363 | 399343 | 585501 | 0 | 574067 | 0 | 0 | 105303 | 18 | 0 | 0 |
| Review whole change (the-way-stage) | Claude Code | 119 | 26518 | 277850 | 365188 | 1011767 | 0 | 657329 | 2 | 17446 | 6 | 49428 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25893 | 25893 | 25893 | 15143 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
