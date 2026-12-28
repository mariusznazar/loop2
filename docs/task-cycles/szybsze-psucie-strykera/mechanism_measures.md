# Measures of the cycle run

- Calls in all: 152
- Calls of the orchestrator: 35
- Calls of subagents: 117
- Mean context per call: 203398
- Mean context per call of the orchestrator: 156292
- Share of the context in calls above 200000 tokens: 76.9%
- Context of the orchestrator's first call: 51335
- Context of the orchestrator's middle call: 164164
- Context of the orchestrator's last call: 210625
- Cache written, 5 minutes: 1019138
- Cache written, 1 hour: 791195
- Cache written again by the orchestrator: 126284
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 679045
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1877336a-0da5-40a5-be6b-f2f4c563d715 | Claude Code | 35 | 51335 | 164164 | 210625 | 0 | 315196 | 126284 | 1 | 9418 | 1 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 28 | 26549 | 222830 | 258743 | 926166 | 0 | 679045 | 3 | 26117 | 2 | 44746 | 2 |
| review return step (the-way-stage) | Claude Code | 8 | 26560 | 62279 | 89050 | 77428 | 0 | 0 | 0 | 66110 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26446 | 26446 | 26446 | 15544 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author (the-way-author) | Claude Code | 80 | 26580 | 317273 | 132709 | 0 | 475999 | 0 | 0 | 107733 | 11 | 0 | 0 |
