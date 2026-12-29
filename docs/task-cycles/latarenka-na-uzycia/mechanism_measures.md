# Measures of the cycle run

- Calls in all: 273
- Calls of the orchestrator: 35
- Calls of subagents: 238
- Mean context per call: 217049
- Mean context per call of the orchestrator: 163659
- Share of the context in calls above 200000 tokens: 71.3%
- Context of the orchestrator's first call: 49293
- Context of the orchestrator's middle call: 163392
- Context of the orchestrator's last call: 225242
- Cache written, 5 minutes: 931881
- Cache written, 1 hour: 1092251
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 199080
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 81126df5-3cc6-49ab-a8bb-d05acf52dd7f | Claude Code | 35 | 49293 | 163392 | 225242 | 0 | 203529 | 0 | 0 | 19680 | 7 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 45 | 26602 | 108548 | 231037 | 772752 | 0 | 199080 | 1 | 166648 | 17 | 15824 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26465 | 26465 | 26465 | 15563 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review return step and merge (the-way-stage) | Claude Code | 10 | 26593 | 119913 | 155188 | 143566 | 0 | 0 | 0 | 27354 | 4 | 0 | 0 |
| Author: lantern uses and first tool (the-way-author) | Claude Code | 182 | 26622 | 285484 | 200545 | 0 | 888722 | 0 | 0 | 113105 | 24 | 44434 | 1 |
