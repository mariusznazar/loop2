# Measures of the cycle run

- Calls in all: 273
- Calls of the orchestrator: 67
- Calls of subagents: 206
- Mean context per call: 223481
- Mean context per call of the orchestrator: 207494
- Share of the context in calls above 200000 tokens: 74.5%
- Context of the orchestrator's first call: 51171
- Context of the orchestrator's middle call: 220068
- Context of the orchestrator's last call: 273345
- Cache written, 5 minutes: 1871723
- Cache written, 1 hour: 1626373
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 978392
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator de562a86-71cc-4ca4-979b-cda97c85440e | Claude Code | 67 | 51171 | 220068 | 273345 | 0 | 251411 | 0 | 0 | 11936 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26457 | 26457 | 26457 | 14835 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-whole (the-way-stage) | Claude Code | 45 | 26593 | 170508 | 363433 | 1673100 | 0 | 978392 | 3 | 127378 | 12 | 2332 | 1 |
| review-return (the-way-stage) | Claude Code | 17 | 26594 | 176817 | 195410 | 183788 | 0 | 0 | 0 | 69733 | 6 | 0 | 0 |
| author (the-way-author) | Claude Code | 143 | 26633 | 313349 | 351789 | 0 | 1374962 | 0 | 0 | 246796 | 32 | 0 | 0 |
