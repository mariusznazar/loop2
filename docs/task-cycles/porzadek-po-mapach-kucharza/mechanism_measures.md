# Measures of the cycle run

- Calls in all: 221
- Calls of the orchestrator: 48
- Calls of subagents: 173
- Mean context per call: 178021
- Mean context per call of the orchestrator: 166204
- Share of the context in calls above 200000 tokens: 52.1%
- Context of the orchestrator's first call: 51747
- Context of the orchestrator's middle call: 163437
- Context of the orchestrator's last call: 226378
- Cache written, 5 minutes: 640335
- Cache written, 1 hour: 795430
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 5cedb284-db02-4d7c-8324-df01e4f49cbe | Claude Code | 48 | 51747 | 163437 | 226378 | 0 | 204596 | 0 | 0 | 34497 | 6 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 10 | 26611 | 111909 | 130562 | 118940 | 0 | 0 | 0 | 19365 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26535 | 26535 | 26535 | 14913 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: porzadek po mapach (the-way-author) | Claude Code | 118 | 26658 | 115783 | 247515 | 0 | 590834 | 0 | 0 | 89863 | 19 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 21 | 26607 | 263493 | 352634 | 341012 | 0 | 0 | 0 | 34004 | 4 | 51317 | 2 |
| review merge with main (the-way-stage) | Claude Code | 23 | 26625 | 150715 | 177092 | 165470 | 0 | 0 | 0 | 81228 | 4 | 0 | 0 |
