# Measures of the cycle run

- Calls in all: 217
- Calls of the orchestrator: 41
- Calls of subagents: 176
- Mean context per call: 181224
- Mean context per call of the orchestrator: 179006
- Share of the context in calls above 200000 tokens: 54.2%
- Context of the orchestrator's first call: 51560
- Context of the orchestrator's middle call: 184820
- Context of the orchestrator's last call: 238192
- Cache written, 5 minutes: 858560
- Cache written, 1 hour: 1626962
- Cache written again by the orchestrator: 153083
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 256123
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator af9f7770-bddf-49c0-b784-152265818af2 | Claude Code | 41 | 51560 | 184820 | 238192 | 0 | 369450 | 153083 | 1 | 36937 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26513 | 26513 | 26513 | 15611 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 9 | 26679 | 69410 | 85038 | 73416 | 0 | 0 | 0 | 32371 | 4 | 0 | 0 |
| author zapis-podrozy (the-way-author) | Claude Code | 125 | 26711 | 250944 | 243739 | 0 | 1257512 | 0 | 0 | 205022 | 16 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 41 | 26679 | 113873 | 169488 | 769533 | 0 | 256123 | 2 | 48366 | 8 | 33785 | 2 |
