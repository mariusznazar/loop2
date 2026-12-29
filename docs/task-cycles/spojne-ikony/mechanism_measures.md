# Measures of the cycle run

- Calls in all: 294
- Calls of the orchestrator: 78
- Calls of subagents: 216
- Mean context per call: 220937
- Mean context per call of the orchestrator: 218015
- Share of the context in calls above 200000 tokens: 75.3%
- Context of the orchestrator's first call: 51171
- Context of the orchestrator's middle call: 226952
- Context of the orchestrator's last call: 289697
- Cache written, 5 minutes: 2273348
- Cache written, 1 hour: 1642657
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1330203
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator de562a86-71cc-4ca4-979b-cda97c85440e | Claude Code | 78 | 51171 | 226952 | 289697 | 0 | 267695 | 0 | 0 | 18034 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26457 | 26457 | 26457 | 14835 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-whole (the-way-stage) | Claude Code | 55 | 26593 | 296417 | 60964 | 2074725 | 0 | 1330203 | 4 | 144094 | 15 | 2332 | 1 |
| review-return (the-way-stage) | Claude Code | 17 | 26594 | 176817 | 195410 | 183788 | 0 | 0 | 0 | 69733 | 6 | 0 | 0 |
| author (the-way-author) | Claude Code | 143 | 26633 | 313349 | 351789 | 0 | 1374962 | 0 | 0 | 246796 | 32 | 0 | 0 |
