# Measures of the cycle run

- Calls in all: 243
- Calls of the orchestrator: 53
- Calls of subagents: 190
- Mean context per call: 201100
- Mean context per call of the orchestrator: 193367
- Share of the context in calls above 200000 tokens: 64.7%
- Context of the orchestrator's first call: 49124
- Context of the orchestrator's middle call: 195014
- Context of the orchestrator's last call: 264652
- Cache written, 5 minutes: 775072
- Cache written, 1 hour: 1075682
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 115664
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 93b85e3a-d748-4c39-a556-6a160debec57 | Claude Code | 53 | 49124 | 195014 | 264652 | 0 | 242941 | 0 | 0 | 69718 | 13 | 0 | 0 |
| Author of the map window change (the-way-author) | Claude Code | 136 | 26621 | 251010 | 127563 | 0 | 832741 | 0 | 0 | 108204 | 19 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 22 | 26567 | 152174 | 180718 | 169096 | 0 | 0 | 0 | 25060 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26437 | 26437 | 26437 | 14815 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 31 | 26557 | 348831 | 138681 | 591161 | 0 | 115664 | 1 | 45131 | 8 | 46324 | 3 |
