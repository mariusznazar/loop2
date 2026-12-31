# Measures of the cycle run

- Calls in all: 147
- Calls of the orchestrator: 55
- Calls of subagents: 92
- Mean context per call: 177804
- Mean context per call of the orchestrator: 199173
- Share of the context in calls above 200000 tokens: 54.6%
- Context of the orchestrator's first call: 51349
- Context of the orchestrator's middle call: 204827
- Context of the orchestrator's last call: 255474
- Cache written, 5 minutes: 582946
- Cache written, 1 hour: 768787
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1db4aa62-40c7-4dac-bacd-3d2f301d8b1f | Claude Code | 55 | 51349 | 204827 | 255474 | 0 | 233763 | 0 | 0 | 10980 | 5 | 8654 | 1 |
| Review whole change (the-way-stage) | Claude Code | 18 | 26724 | 271997 | 86417 | 411742 | 0 | 0 | 0 | 26375 | 4 | 182279 | 2 |
| Author: Dead Zone region (the-way-author) | Claude Code | 58 | 26760 | 348103 | 202411 | 0 | 535024 | 0 | 0 | 128602 | 17 | 0 | 0 |
| Review return step (the-way-stage) | Claude Code | 15 | 26740 | 158695 | 167863 | 156241 | 0 | 0 | 0 | 19811 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26585 | 26585 | 26585 | 14963 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
