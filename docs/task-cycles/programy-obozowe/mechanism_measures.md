# Measures of the cycle run

- Calls in all: 289
- Calls of the orchestrator: 48
- Calls of subagents: 241
- Mean context per call: 217804
- Mean context per call of the orchestrator: 170183
- Share of the context in calls above 200000 tokens: 73.8%
- Context of the orchestrator's first call: 51470
- Context of the orchestrator's middle call: 174950
- Context of the orchestrator's last call: 231794
- Cache written, 5 minutes: 2114816
- Cache written, 1 hour: 2099528
- Cache written again by the orchestrator: 123653
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 1190109
- Calls of subagents with a cache write again: 5

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 3089e6a2-5e67-417e-811d-de8eee2d819e | Claude Code | 48 | 51470 | 174950 | 231794 | 0 | 333577 | 123653 | 1 | 24140 | 5 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 56 | 26574 | 227661 | 346529 | 1672138 | 0 | 993060 | 4 | 158273 | 17 | 31234 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26430 | 26430 | 26430 | 14808 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of return step (the-way-stage) | Claude Code | 32 | 26570 | 209406 | 241723 | 427870 | 0 | 197049 | 1 | 40882 | 7 | 0 | 0 |
| author: programy obozowe (the-way-author) | Claude Code | 152 | 26628 | 324711 | 76497 | 0 | 1765951 | 0 | 0 | 256670 | 37 | 0 | 0 |
