# Measures of the cycle run

- Calls in all: 331
- Calls of the orchestrator: 51
- Calls of subagents: 280
- Mean context per call: 311459
- Mean context per call of the orchestrator: 288614
- Share of the context in calls above 200000 tokens: 94.9%
- Context of the orchestrator's first call: 47310
- Context of the orchestrator's middle call: 298443
- Context of the orchestrator's last call: 400484
- Cache written, 5 minutes: 594484
- Cache written, 1 hour: 1154168
- Cache written again by the orchestrator: 253426
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 272916
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 4eb54c73-0f75-4790-b0d9-92563f25a86e | Claude Code | 51 | 47310 | 298443 | 400484 | 0 | 634757 | 253426 | 1 | 5010 | 3 | 17582 | 2 |
| review of whole change, multi-core (the-way-stage) | Claude Code | 82 | 25707 | 244895 | 318115 | 580321 | 0 | 272916 | 1 | 5663 | 4 | 52791 | 3 |
| author: whole change, multi-core measurement (the-way-author) | Claude Code | 197 | 25727 | 384082 | 519413 | 0 | 519411 | 0 | 0 | 134798 | 20 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25509 | 25509 | 25509 | 14163 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
