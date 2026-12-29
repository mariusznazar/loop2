# Measures of the cycle run

- Calls in all: 236
- Calls of the orchestrator: 42
- Calls of subagents: 194
- Mean context per call: 213361
- Mean context per call of the orchestrator: 177310
- Share of the context in calls above 200000 tokens: 69.1%
- Context of the orchestrator's first call: 51171
- Context of the orchestrator's middle call: 185406
- Context of the orchestrator's last call: 229659
- Cache written, 5 minutes: 1519192
- Cache written, 1 hour: 1567182
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 636798
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator de562a86-71cc-4ca4-979b-cda97c85440e | Claude Code | 42 | 51171 | 185406 | 229659 | 0 | 207946 | 0 | 0 | 11936 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26457 | 26457 | 26457 | 14835 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-whole (the-way-stage) | Claude Code | 40 | 26593 | 353166 | 352496 | 1320569 | 0 | 636798 | 2 | 127378 | 12 | 2332 | 1 |
| review-return (the-way-stage) | Claude Code | 17 | 26594 | 176817 | 195410 | 183788 | 0 | 0 | 0 | 69733 | 6 | 0 | 0 |
| author (the-way-author) | Claude Code | 136 | 26633 | 291884 | 336063 | 0 | 1359236 | 0 | 0 | 246796 | 32 | 0 | 0 |
