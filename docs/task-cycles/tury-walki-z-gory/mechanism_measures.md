# Measures of the cycle run

- Calls in all: 90
- Calls of the orchestrator: 31
- Calls of subagents: 59
- Mean context per call: 169728
- Mean context per call of the orchestrator: 143230
- Share of the context in calls above 200000 tokens: 50.0%
- Context of the orchestrator's first call: 48740
- Context of the orchestrator's middle call: 146368
- Context of the orchestrator's last call: 188645
- Cache written, 5 minutes: 223517
- Cache written, 1 hour: 406774
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 3814bf18-a951-4545-b556-192f4847fa57 | Claude Code | 31 | 48740 | 146368 | 188645 | 0 | 166934 | 0 | 0 | 4129 | 2 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 23 | 26351 | 195834 | 220322 | 208784 | 0 | 0 | 0 | 2189 | 1 | 48152 | 3 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26271 | 26271 | 26271 | 14733 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Author: combat turns ahead (the-way-author) | Claude Code | 35 | 26402 | 214580 | 251426 | 0 | 239840 | 0 | 0 | 17275 | 3 | 0 | 0 |
