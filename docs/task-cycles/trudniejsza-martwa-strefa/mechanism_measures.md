# Measures of the cycle run

- Calls in all: 198
- Calls of the orchestrator: 42
- Calls of subagents: 156
- Mean context per call: 226881
- Mean context per call of the orchestrator: 187839
- Share of the context in calls above 200000 tokens: 79.6%
- Context of the orchestrator's first call: 49126
- Context of the orchestrator's middle call: 200764
- Context of the orchestrator's last call: 245051
- Cache written, 5 minutes: 703529
- Cache written, 1 hour: 876275
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 306871
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 28298fa9-010f-4244-a253-dfb0c66187d9 | Claude Code | 42 | 49126 | 200764 | 245051 | 0 | 222499 | 0 | 0 | 827 | 2 | 12625 | 1 |
| Review whole change: Dead Zone (the-way-stage) | Claude Code | 3 | 26643 | 34684 | 53600 | 41978 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26455 | 26455 | 26455 | 26453 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review whole change again (the-way-stage) | Claude Code | 27 | 26650 | 284322 | 339849 | 635098 | 0 | 306871 | 1 | 55825 | 10 | 135862 | 2 |
| Author: harder Dead Zone maps (the-way-author) | Claude Code | 125 | 26601 | 353564 | 311663 | 0 | 653776 | 0 | 0 | 57319 | 8 | 0 | 0 |
