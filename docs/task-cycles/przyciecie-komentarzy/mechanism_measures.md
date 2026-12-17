# Measures of the cycle run

- Calls in all: 352
- Calls of the orchestrator: 88
- Calls of subagents: 264
- Mean context per call: 176734
- Mean context per call of the orchestrator: 170316
- Share of the context in calls above 200000 tokens: 52.8%
- Context of the orchestrator's first call: 49867
- Context of the orchestrator's middle call: 165914
- Context of the orchestrator's last call: 241970
- Cache written, 5 minutes: 685994
- Cache written, 1 hour: 509141
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 64d5063b-0db7-4d89-b983-1e54aba39b91 | Claude Code | 88 | 49867 | 165914 | 241970 | 0 | 218058 | 0 | 0 | 7940 | 7 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 84 | 26442 | 211667 | 402204 | 390730 | 0 | 0 | 0 | 16565 | 6 | 8345 | 2 |
| Review correction 1: unread decisions (the-way-stage) | Claude Code | 58 | 26542 | 156379 | 200201 | 200199 | 0 | 0 | 0 | 114648 | 24 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 15 | 26512 | 67237 | 80262 | 68788 | 0 | 0 | 0 | 21741 | 5 | 0 | 0 |
| Author: przycięcie komentarzy (the-way-author) | Claude Code | 106 | 26559 | 185203 | 291085 | 0 | 291083 | 0 | 0 | 53160 | 19 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26279 | 26279 | 26279 | 26277 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
