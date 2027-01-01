# Measures of the cycle run

- Calls in all: 376
- Calls of the orchestrator: 84
- Calls of subagents: 292
- Mean context per call: 205396
- Mean context per call of the orchestrator: 237062
- Share of the context in calls above 200000 tokens: 69.5%
- Context of the orchestrator's first call: 50097
- Context of the orchestrator's middle call: 244985
- Context of the orchestrator's last call: 334687
- Cache written, 5 minutes: 2354214
- Cache written, 1 hour: 1263393
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1055840
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 199bf23d-2db3-4bd5-b39d-deb295be1a4b | Claude Code | 84 | 50097 | 244985 | 334687 | 0 | 312976 | 0 | 0 | 60040 | 14 | 0 | 0 |
| review of return step and merge (the-way-stage) | Claude Code | 12 | 26610 | 162471 | 177032 | 166130 | 0 | 0 | 0 | 37146 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26515 | 26515 | 26515 | 14893 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| walk through the running game (the-way-stage) | Claude Code | 77 | 26602 | 153760 | 225988 | 608125 | 0 | 393039 | 2 | 0 | 0 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 30 | 26604 | 313436 | 38000 | 1044525 | 0 | 662801 | 2 | 92946 | 8 | 11566 | 1 |
| sign author: journey sign (the-way-stage) | Claude Code | 81 | 26610 | 352929 | 176167 | 520541 | 0 | 0 | 0 | 4464 | 2 | 0 | 0 |
| author: journey in background (the-way-author) | Claude Code | 91 | 26651 | 332032 | 261585 | 0 | 950417 | 0 | 0 | 319760 | 37 | 0 | 0 |
