# Measures of the cycle run

- Calls in all: 490
- Calls of the orchestrator: 121
- Calls of subagents: 369
- Mean context per call: 347922
- Mean context per call of the orchestrator: 412703
- Share of the context in calls above 200000 tokens: 93.8%
- Context of the orchestrator's first call: 47310
- Context of the orchestrator's middle call: 438680
- Context of the orchestrator's last call: 581398
- Cache written, 5 minutes: 1097816
- Cache written, 1 hour: 1397101
- Cache written again by the orchestrator: 253426
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 580321
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 4eb54c73-0f75-4790-b0d9-92563f25a86e | Claude Code | 121 | 47310 | 438680 | 581398 | 0 | 813281 | 253426 | 1 | 5225 | 4 | 17582 | 2 |
| review of whole change, multi-core (the-way-stage) | Claude Code | 91 | 25707 | 256064 | 336091 | 905702 | 0 | 580321 | 2 | 5949 | 6 | 52791 | 3 |
| author: whole change, multi-core measurement (the-way-author) | Claude Code | 240 | 25727 | 418500 | 583822 | 0 | 583820 | 0 | 0 | 141532 | 26 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 37 | 25705 | 167180 | 188661 | 177951 | 0 | 0 | 0 | 10474 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25509 | 25509 | 25509 | 14163 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
