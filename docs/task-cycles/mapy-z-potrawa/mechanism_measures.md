# Measures of the cycle run

- Calls in all: 233
- Calls of the orchestrator: 52
- Calls of subagents: 181
- Mean context per call: 190490
- Mean context per call of the orchestrator: 194902
- Share of the context in calls above 200000 tokens: 59.1%
- Context of the orchestrator's first call: 49279
- Context of the orchestrator's middle call: 200723
- Context of the orchestrator's last call: 262020
- Cache written, 5 minutes: 726938
- Cache written, 1 hour: 1403841
- Cache written again by the orchestrator: 154157
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 86346
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 5535c7f8-4990-4f56-ada0-afed99091403 | Claude Code | 52 | 49279 | 200723 | 262020 | 0 | 394466 | 154157 | 1 | 7698 | 5 | 33478 | 1 |
| Review the whole change (the-way-stage) | Claude Code | 25 | 26715 | 363846 | 116318 | 543266 | 0 | 86346 | 1 | 23425 | 3 | 112070 | 2 |
| Review the return step (the-way-stage) | Claude Code | 13 | 26721 | 158110 | 168701 | 157079 | 0 | 0 | 0 | 71012 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26595 | 26595 | 26595 | 26593 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Author: map with a dish (the-way-author) | Claude Code | 142 | 26753 | 90027 | 332122 | 0 | 1009375 | 0 | 0 | 194100 | 22 | 10249 | 1 |
