# Measures of the cycle run

- Calls in all: 164
- Calls of the orchestrator: 55
- Calls of subagents: 109
- Mean context per call: 180712
- Mean context per call of the orchestrator: 163604
- Share of the context in calls above 200000 tokens: 48.6%
- Context of the orchestrator's first call: 49306
- Context of the orchestrator's middle call: 162709
- Context of the orchestrator's last call: 234008
- Cache written, 5 minutes: 720878
- Cache written, 1 hour: 779128
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 253627
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator f0f2c59b-2b81-471d-b34b-00d04d568477 | Claude Code | 55 | 49306 | 162709 | 234008 | 0 | 209570 | 0 | 0 | 10299 | 3 | 5107 | 1 |
| review return step and merge (the-way-stage) | Claude Code | 14 | 26571 | 153379 | 196368 | 184746 | 0 | 0 | 0 | 22441 | 3 | 0 | 0 |
| author krotsze testy zapisu (the-way-author) | Claude Code | 76 | 26701 | 83020 | 228183 | 0 | 569558 | 0 | 0 | 149726 | 16 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 18 | 26656 | 203042 | 278598 | 521323 | 0 | 253627 | 1 | 29740 | 3 | 56436 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26431 | 26431 | 26431 | 14809 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
