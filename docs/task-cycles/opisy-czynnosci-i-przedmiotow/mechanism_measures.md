# Measures of the cycle run

- Calls in all: 455
- Calls of the orchestrator: 64
- Calls of subagents: 391
- Mean context per call: 399052
- Mean context per call of the orchestrator: 160019
- Share of the context in calls above 200000 tokens: 92.4%
- Context of the orchestrator's first call: 46942
- Context of the orchestrator's middle call: 158250
- Context of the orchestrator's last call: 240057
- Cache written, 5 minutes: 1204339
- Cache written, 1 hour: 952362
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 524415
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1a4fd0ae-5064-4c37-b5f3-1c3524b13551 | Claude Code | 64 | 46942 | 158250 | 240057 | 0 | 219163 | 0 | 0 | 2233 | 4 | 5894 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25919 | 25919 | 25919 | 25917 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 18 | 26330 | 80527 | 105560 | 94174 | 0 | 0 | 0 | 16812 | 4 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 116 | 26348 | 440801 | 570583 | 1084248 | 0 | 524415 | 1 | 21700 | 6 | 9268 | 2 |
| Author of the whole change (the-way-author) | Claude Code | 256 | 26288 | 538166 | 733201 | 0 | 733199 | 0 | 0 | 30967 | 18 | 20210 | 2 |
