# Measures of the cycle run

- Calls in all: 179
- Calls of the orchestrator: 41
- Calls of subagents: 138
- Mean context per call: 184113
- Mean context per call of the orchestrator: 165889
- Share of the context in calls above 200000 tokens: 54.8%
- Context of the orchestrator's first call: 51533
- Context of the orchestrator's middle call: 173184
- Context of the orchestrator's last call: 222090
- Cache written, 5 minutes: 938063
- Cache written, 1 hour: 1252731
- Cache written again by the orchestrator: 141050
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 204286
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 2961c207-8fac-4af6-8b1b-b818e42f0d77 | Claude Code | 41 | 51533 | 173184 | 222090 | 0 | 341429 | 141050 | 1 | 32512 | 5 | 6081 | 1 |
| author: powrot z edycji (the-way-author) | Claude Code | 87 | 26761 | 345765 | 238589 | 0 | 911302 | 0 | 0 | 125955 | 19 | 8210 | 1 |
| review whole change (the-way-stage) | Claude Code | 41 | 26697 | 105470 | 238621 | 786642 | 0 | 204286 | 1 | 108409 | 7 | 27468 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26608 | 26608 | 26608 | 14986 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 9 | 26709 | 125427 | 147337 | 136435 | 0 | 0 | 0 | 47197 | 3 | 0 | 0 |
