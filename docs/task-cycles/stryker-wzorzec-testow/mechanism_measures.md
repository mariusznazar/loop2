# Measures of the cycle run

- Calls in all: 71
- Calls of the orchestrator: 26
- Calls of subagents: 45
- Mean context per call: 128508
- Mean context per call of the orchestrator: 139570
- Share of the context in calls above 200000 tokens: 0.0%
- Context of the orchestrator's first call: 51255
- Context of the orchestrator's middle call: 143164
- Context of the orchestrator's last call: 180685
- Cache written, 5 minutes: 240684
- Cache written, 1 hour: 339884
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 8692764d-49c7-45ec-b1f4-0aa03b9af587 | Claude Code | 26 | 51255 | 143164 | 180685 | 0 | 158548 | 0 | 0 | 26032 | 2 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 7 | 26589 | 55714 | 72180 | 60558 | 0 | 0 | 0 | 19177 | 2 | 0 | 0 |
| Author: Stryker test pattern (the-way-author) | Claude Code | 28 | 26637 | 171593 | 193006 | 0 | 181336 | 0 | 0 | 27828 | 8 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 9 | 26591 | 123281 | 165297 | 153675 | 0 | 0 | 0 | 22877 | 2 | 10641 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26453 | 26453 | 26453 | 26451 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
