# Measures of the cycle run

- Calls in all: 151
- Calls of the orchestrator: 48
- Calls of subagents: 103
- Mean context per call: 202288
- Mean context per call of the orchestrator: 187411
- Share of the context in calls above 200000 tokens: 71.4%
- Context of the orchestrator's first call: 48939
- Context of the orchestrator's middle call: 190915
- Context of the orchestrator's last call: 242925
- Cache written, 5 minutes: 811005
- Cache written, 1 hour: 772682
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 317756
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 7508c793-967a-47c0-a0b5-9d495b18421f | Claude Code | 48 | 48939 | 190915 | 242925 | 0 | 221076 | 0 | 0 | 9186 | 8 | 0 | 0 |
| author nieobecnosc-razem (the-way-author) | Claude Code | 54 | 26597 | 346129 | 215072 | 0 | 551606 | 0 | 0 | 136411 | 20 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 37 | 26561 | 275041 | 346056 | 652190 | 0 | 317756 | 1 | 114493 | 10 | 80334 | 3 |
| review return step (the-way-stage) | Claude Code | 11 | 26574 | 97940 | 155641 | 144019 | 0 | 0 | 0 | 114403 | 9 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26418 | 26418 | 26418 | 14796 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
