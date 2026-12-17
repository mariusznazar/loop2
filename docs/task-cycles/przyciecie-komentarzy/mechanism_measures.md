# Measures of the cycle run

- Calls in all: 252
- Calls of the orchestrator: 51
- Calls of subagents: 201
- Mean context per call: 177006
- Mean context per call of the orchestrator: 136649
- Share of the context in calls above 200000 tokens: 55.1%
- Context of the orchestrator's first call: 49867
- Context of the orchestrator's middle call: 139464
- Context of the orchestrator's last call: 187198
- Cache written, 5 minutes: 485795
- Cache written, 1 hour: 446741
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 64d5063b-0db7-4d89-b983-1e54aba39b91 | Claude Code | 51 | 49867 | 139464 | 187198 | 0 | 163821 | 0 | 0 | 35 | 2 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 84 | 26442 | 211667 | 402204 | 390730 | 0 | 0 | 0 | 16565 | 6 | 8345 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 15 | 26512 | 67237 | 80262 | 68788 | 0 | 0 | 0 | 21741 | 5 | 0 | 0 |
| Author: przycięcie komentarzy (the-way-author) | Claude Code | 101 | 26559 | 179962 | 282922 | 0 | 282920 | 0 | 0 | 53160 | 19 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26279 | 26279 | 26279 | 26277 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
