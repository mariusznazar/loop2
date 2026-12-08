# Measures of the cycle run

- Calls in all: 328
- Calls of the orchestrator: 51
- Calls of subagents: 277
- Mean context per call: 254374
- Mean context per call of the orchestrator: 208018
- Share of the context in calls above 200000 tokens: 84.3%
- Context of the orchestrator's first call: 47023
- Context of the orchestrator's middle call: 206558
- Context of the orchestrator's last call: 281018
- Cache written, 5 minutes: 716740
- Cache written, 1 hour: 665571
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 331538
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 63d98893-ce49-4d52-8eb7-2825746c5e57 | Claude Code | 51 | 47023 | 206558 | 281018 | 0 | 260602 | 0 | 0 | 29326 | 8 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25919 | 25919 | 25919 | 25917 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Author: Potem forecast change (the-way-author) | Claude Code | 176 | 26179 | 281040 | 404971 | 0 | 404969 | 0 | 0 | 28532 | 17 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 100 | 26085 | 305621 | 370671 | 690823 | 0 | 331538 | 1 | 3115 | 3 | 108189 | 2 |
