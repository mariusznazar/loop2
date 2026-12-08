# Measures of the cycle run

- Calls in all: 428
- Calls of the orchestrator: 83
- Calls of subagents: 345
- Mean context per call: 256125
- Mean context per call of the orchestrator: 253430
- Share of the context in calls above 200000 tokens: 84.1%
- Context of the orchestrator's first call: 47023
- Context of the orchestrator's middle call: 264847
- Context of the orchestrator's last call: 363708
- Cache written, 5 minutes: 863771
- Cache written, 1 hour: 783662
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 331538
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 63d98893-ce49-4d52-8eb7-2825746c5e57 | Claude Code | 83 | 47023 | 264847 | 363708 | 0 | 341706 | 0 | 0 | 29978 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25919 | 25919 | 25919 | 25917 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 41 | 26150 | 122451 | 147033 | 147031 | 0 | 0 | 0 | 23867 | 8 | 0 | 0 |
| Author: Potem forecast change (the-way-author) | Claude Code | 203 | 26179 | 289120 | 441958 | 0 | 441956 | 0 | 0 | 34249 | 27 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 100 | 26085 | 305621 | 370671 | 690823 | 0 | 331538 | 1 | 3115 | 3 | 108189 | 2 |
