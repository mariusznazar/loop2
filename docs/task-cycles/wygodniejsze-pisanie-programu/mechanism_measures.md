# Measures of the cycle run

- Calls in all: 229
- Calls of the orchestrator: 40
- Calls of subagents: 189
- Mean context per call: 195786
- Mean context per call of the orchestrator: 157799
- Share of the context in calls above 200000 tokens: 63.2%
- Context of the orchestrator's first call: 51361
- Context of the orchestrator's middle call: 155440
- Context of the orchestrator's last call: 230227
- Cache written, 5 minutes: 2141956
- Cache written, 1 hour: 1264138
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1302230
- Calls of subagents with a cache write again: 6

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator ad63e7a8-a6db-42a0-821b-315ac5c6420b | Claude Code | 40 | 51361 | 155440 | 230227 | 0 | 207707 | 0 | 0 | 3616 | 2 | 0 | 0 |
| Make the whole change (the-way-author) | Claude Code | 113 | 26635 | 165286 | 355230 | 0 | 1056431 | 0 | 0 | 298238 | 38 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26439 | 26439 | 26439 | 26437 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 55 | 26605 | 156367 | 271366 | 1707807 | 0 | 1102123 | 5 | 163598 | 12 | 12161 | 2 |
| Review the return step (the-way-stage) | Claude Code | 20 | 26598 | 191739 | 218507 | 407712 | 0 | 200107 | 1 | 22372 | 5 | 0 | 0 |
