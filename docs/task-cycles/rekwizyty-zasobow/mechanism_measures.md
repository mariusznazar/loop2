# Measures of the cycle run

- Calls in all: 143
- Calls of the orchestrator: 44
- Calls of subagents: 99
- Mean context per call: 194225
- Mean context per call of the orchestrator: 194760
- Share of the context in calls above 200000 tokens: 60.0%
- Context of the orchestrator's first call: 49018
- Context of the orchestrator's middle call: 199623
- Context of the orchestrator's last call: 259556
- Cache written, 5 minutes: 346114
- Cache written, 1 hour: 836346
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator ac46728e-9796-4f04-830c-22b51d21cf20 | Claude Code | 44 | 49018 | 199623 | 259556 | 0 | 237367 | 0 | 0 | 19831 | 5 | 0 | 0 |
| author rekwizyty-zasobow (the-way-author) | Claude Code | 71 | 26382 | 88193 | 256948 | 0 | 598979 | 0 | 0 | 212917 | 19 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26262 | 26262 | 26262 | 14724 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 27 | 26353 | 299314 | 342928 | 331390 | 0 | 0 | 0 | 86428 | 4 | 26163 | 2 |
