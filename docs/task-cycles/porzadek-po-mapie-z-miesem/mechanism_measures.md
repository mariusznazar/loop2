# Measures of the cycle run

- Calls in all: 174
- Calls of the orchestrator: 60
- Calls of subagents: 114
- Mean context per call: 182689
- Mean context per call of the orchestrator: 181807
- Share of the context in calls above 200000 tokens: 52.2%
- Context of the orchestrator's first call: 49743
- Context of the orchestrator's middle call: 180497
- Context of the orchestrator's last call: 250255
- Cache written, 5 minutes: 898167
- Cache written, 1 hour: 748790
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 352265
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 4ed649b7-b013-4415-bb71-9d9fca8c08cc | Claude Code | 60 | 49743 | 180497 | 250255 | 0 | 228443 | 0 | 0 | 28264 | 6 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 22 | 26662 | 304149 | 50932 | 744415 | 0 | 352265 | 1 | 65844 | 7 | 84399 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26519 | 26519 | 26519 | 14897 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 18 | 26677 | 99897 | 150477 | 138855 | 0 | 0 | 0 | 37980 | 5 | 0 | 0 |
| One author: dish and feeding cleanup (the-way-author) | Claude Code | 73 | 26722 | 93757 | 196100 | 0 | 520347 | 0 | 0 | 96095 | 17 | 0 | 0 |
