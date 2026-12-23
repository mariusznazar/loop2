# Measures of the cycle run

- Calls in all: 226
- Calls of the orchestrator: 71
- Calls of subagents: 155
- Mean context per call: 190096
- Mean context per call of the orchestrator: 168488
- Share of the context in calls above 200000 tokens: 52.1%
- Context of the orchestrator's first call: 48781
- Context of the orchestrator's middle call: 174781
- Context of the orchestrator's last call: 245147
- Cache written, 5 minutes: 1092661
- Cache written, 1 hour: 1177918
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 499094
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 13d1bceb-6a00-426f-aa0e-1a2285aa7163 | Claude Code | 71 | 48781 | 174781 | 245147 | 0 | 223233 | 0 | 0 | 48451 | 9 | 0 | 0 |
| author: browser tests (the-way-author) | Claude Code | 105 | 26402 | 309429 | 248814 | 0 | 954685 | 0 | 0 | 321436 | 34 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 29 | 26356 | 241754 | 289504 | 777060 | 0 | 499094 | 2 | 62149 | 6 | 58546 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25994 | 25994 | 25994 | 14456 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| read D-276 against change (the-way-stage) | Claude Code | 7 | 26547 | 87517 | 89565 | 78027 | 0 | 0 | 0 | 4530 | 4 | 0 | 0 |
| review return and merge (the-way-stage) | Claude Code | 13 | 26353 | 174384 | 234656 | 223118 | 0 | 0 | 0 | 25119 | 5 | 0 | 0 |
