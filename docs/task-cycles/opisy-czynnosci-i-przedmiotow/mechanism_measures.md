# Measures of the cycle run

- Calls in all: 554
- Calls of the orchestrator: 106
- Calls of subagents: 448
- Mean context per call: 420404
- Mean context per call of the orchestrator: 215877
- Share of the context in calls above 200000 tokens: 94.1%
- Context of the orchestrator's first call: 46942
- Context of the orchestrator's middle call: 210762
- Context of the orchestrator's last call: 346559
- Cache written, 5 minutes: 1809447
- Cache written, 1 hour: 1108846
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1084248
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1a4fd0ae-5064-4c37-b5f3-1c3524b13551 | Claude Code | 106 | 46942 | 210762 | 346559 | 0 | 325665 | 0 | 0 | 19198 | 9 | 5894 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25919 | 25919 | 25919 | 25917 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 18 | 26330 | 80527 | 105560 | 94174 | 0 | 0 | 0 | 16812 | 4 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 145 | 26348 | 464163 | 615858 | 1689356 | 0 | 1084248 | 2 | 27973 | 7 | 9268 | 2 |
| Author of the whole change (the-way-author) | Claude Code | 284 | 26288 | 563947 | 783183 | 0 | 783181 | 0 | 0 | 36404 | 21 | 20210 | 2 |
