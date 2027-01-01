# Measures of the cycle run

- Calls in all: 246
- Calls of the orchestrator: 42
- Calls of subagents: 204
- Mean context per call: 182422
- Mean context per call of the orchestrator: 163714
- Share of the context in calls above 200000 tokens: 63.5%
- Context of the orchestrator's first call: 49722
- Context of the orchestrator's middle call: 166172
- Context of the orchestrator's last call: 219196
- Cache written, 5 minutes: 2084359
- Cache written, 1 hour: 197444
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 168482
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 846f0ec9-255c-463e-bd94-348d9d30a21e | Claude Code | 42 | 49722 | 166172 | 219196 | 0 | 197444 | 0 | 0 | 3198 | 2 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 31 | 26594 | 117655 | 180823 | 684041 | 0 | 168482 | 1 | 81753 | 6 | 53159 | 3 |
| Simulation unchanged proof (the-way-stage) | Claude Code | 25 | 26601 | 105956 | 120848 | 109226 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor B: badge and tile card (the-way-stage) | Claude Code | 42 | 26603 | 306380 | 354976 | 344074 | 0 | 0 | 0 | 30009 | 4 | 0 | 0 |
| Executor C: decisions, tests, skill (the-way-stage) | Claude Code | 42 | 26603 | 241247 | 268311 | 257409 | 0 | 0 | 0 | 18005 | 8 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26520 | 26520 | 26520 | 26518 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix four Minor findings (the-way-stage) | Claude Code | 18 | 26615 | 212165 | 227725 | 216103 | 0 | 0 | 0 | 16753 | 1 | 0 | 0 |
| Return step of the cycle (the-way-stage) | Claude Code | 17 | 26598 | 110176 | 208412 | 196790 | 0 | 0 | 0 | 96203 | 9 | 0 | 0 |
| Executor A: simulation rules (the-way-stage) | Claude Code | 28 | 26603 | 241369 | 261820 | 250198 | 0 | 0 | 0 | 26609 | 2 | 0 | 0 |
