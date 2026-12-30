# Measures of the cycle run

- Calls in all: 165
- Calls of the orchestrator: 54
- Calls of subagents: 111
- Mean context per call: 184425
- Mean context per call of the orchestrator: 188406
- Share of the context in calls above 200000 tokens: 59.6%
- Context of the orchestrator's first call: 51532
- Context of the orchestrator's middle call: 194706
- Context of the orchestrator's last call: 256799
- Cache written, 5 minutes: 623001
- Cache written, 1 hour: 875215
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator e76cb206-96e4-417e-b039-8b07129cef88 | Claude Code | 54 | 51532 | 194706 | 256799 | 0 | 235086 | 0 | 0 | 5387 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26612 | 26612 | 26612 | 15710 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 8 | 26740 | 62468 | 147714 | 136092 | 0 | 0 | 0 | 38901 | 3 | 0 | 0 |
| Author of the second dish map (the-way-author) | Claude Code | 79 | 26741 | 167481 | 300562 | 0 | 640129 | 0 | 0 | 41559 | 6 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 23 | 26722 | 67570 | 129018 | 471199 | 0 | 0 | 0 | 77698 | 9 | 177862 | 2 |
