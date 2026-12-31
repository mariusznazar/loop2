# Measures of the cycle run

- Calls in all: 221
- Calls of the orchestrator: 41
- Calls of subagents: 180
- Mean context per call: 192956
- Mean context per call of the orchestrator: 150070
- Share of the context in calls above 200000 tokens: 59.0%
- Context of the orchestrator's first call: 49246
- Context of the orchestrator's middle call: 154522
- Context of the orchestrator's last call: 204706
- Cache written, 5 minutes: 902347
- Cache written, 1 hour: 1193228
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 165517
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 23948e7c-a29e-475b-ab73-4825f08f6336 | Claude Code | 41 | 49246 | 154522 | 204706 | 0 | 182993 | 0 | 0 | 27711 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26604 | 26604 | 26604 | 14982 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review return step and merge (the-way-stage) | Claude Code | 17 | 26691 | 141006 | 170225 | 158603 | 0 | 0 | 0 | 65543 | 9 | 0 | 0 |
| Author: stable rule row height (the-way-author) | Claude Code | 114 | 26728 | 341699 | 322306 | 0 | 1010235 | 0 | 0 | 246265 | 33 | 0 | 0 |
| Review whole change (the-way-stage) | Claude Code | 48 | 26681 | 139252 | 221207 | 728762 | 0 | 165517 | 1 | 152011 | 14 | 41970 | 2 |
