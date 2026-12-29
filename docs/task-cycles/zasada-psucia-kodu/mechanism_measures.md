# Measures of the cycle run

- Calls in all: 130
- Calls of the orchestrator: 39
- Calls of subagents: 91
- Mean context per call: 185165
- Mean context per call of the orchestrator: 186245
- Share of the context in calls above 200000 tokens: 62.2%
- Context of the orchestrator's first call: 51319
- Context of the orchestrator's middle call: 189078
- Context of the orchestrator's last call: 251115
- Cache written, 5 minutes: 382492
- Cache written, 1 hour: 506186
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 40cabe67-9550-463a-bc51-948f11d7c8a5 | Claude Code | 39 | 51319 | 189078 | 251115 | 0 | 229402 | 0 | 0 | 25138 | 3 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 23 | 26542 | 193183 | 241460 | 229838 | 0 | 0 | 0 | 77065 | 9 | 28139 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26460 | 26460 | 26460 | 26458 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| One author of zasada-psucia-kodu (the-way-author) | Claude Code | 57 | 26593 | 230690 | 276786 | 0 | 276784 | 0 | 0 | 96017 | 15 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 10 | 26565 | 67347 | 137818 | 126196 | 0 | 0 | 0 | 38627 | 7 | 0 | 0 |
