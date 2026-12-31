# Measures of the cycle run

- Calls in all: 281
- Calls of the orchestrator: 69
- Calls of subagents: 212
- Mean context per call: 211744
- Mean context per call of the orchestrator: 239321
- Share of the context in calls above 200000 tokens: 73.1%
- Context of the orchestrator's first call: 51668
- Context of the orchestrator's middle call: 240323
- Context of the orchestrator's last call: 319536
- Cache written, 5 minutes: 1090259
- Cache written, 1 hour: 1790082
- Cache written again by the orchestrator: 184528
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 229478
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator f86559f6-f7cc-43c5-b948-80f4eb847b6d | Claude Code | 69 | 51668 | 240323 | 319536 | 0 | 482353 | 184528 | 1 | 39433 | 5 | 2559 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26525 | 26525 | 26525 | 14903 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review whole journey change (the-way-stage) | Claude Code | 42 | 26594 | 166550 | 258211 | 782925 | 0 | 229478 | 1 | 114922 | 10 | 87339 | 4 |
| Author of journey run change (the-way-author) | Claude Code | 137 | 26665 | 328236 | 278260 | 0 | 1307729 | 0 | 0 | 246763 | 30 | 0 | 0 |
| Review the return step (the-way-stage) | Claude Code | 18 | 26607 | 137650 | 170676 | 159774 | 0 | 0 | 0 | 69611 | 7 | 15848 | 1 |
| Review the merge of main (the-way-stage) | Claude Code | 14 | 26617 | 126743 | 144279 | 132657 | 0 | 0 | 0 | 21024 | 2 | 0 | 0 |
