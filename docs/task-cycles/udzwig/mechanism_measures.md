# Measures of the cycle run

- Calls in all: 217
- Calls of the orchestrator: 37
- Calls of subagents: 180
- Mean context per call: 230231
- Mean context per call of the orchestrator: 183728
- Share of the context in calls above 200000 tokens: 78.7%
- Context of the orchestrator's first call: 49300
- Context of the orchestrator's middle call: 197253
- Context of the orchestrator's last call: 235727
- Cache written, 5 minutes: 543397
- Cache written, 1 hour: 1082202
- Cache written again by the orchestrator: 164569
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 5dbacd72-c307-41b6-9c4a-dfa9ed67b731 | Claude Code | 37 | 49300 | 197253 | 235727 | 0 | 378583 | 164569 | 1 | 87493 | 4 | 0 | 0 |
| Review the whole backpack change (the-way-stage) | Claude Code | 30 | 26783 | 126413 | 193328 | 528393 | 0 | 0 | 0 | 6442 | 5 | 18549 | 2 |
| Author the backpack-slots change (the-way-author) | Claude Code | 149 | 26784 | 244030 | 359203 | 0 | 703619 | 0 | 0 | 81243 | 18 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26626 | 26626 | 26626 | 15004 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
