# Measures of the cycle run

- Calls in all: 329
- Calls of the orchestrator: 68
- Calls of subagents: 261
- Mean context per call: 241155
- Mean context per call of the orchestrator: 124383
- Share of the context in calls above 200000 tokens: 77.3%
- Context of the orchestrator's first call: 47194
- Context of the orchestrator's middle call: 89930
- Context of the orchestrator's last call: 174998
- Cache written, 5 minutes: 755241
- Cache written, 1 hour: 1046009
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 354176
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 24b9ba5c-b44f-4ef7-9b96-0462a8a07456 | Claude Code | 27 | 47194 | 159384 | 178112 | 0 | 157217 | 0 | 0 | 2065 | 2 | 46052 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25879 | 25879 | 25879 | 15129 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Author of the whole change (the-way-author) | Claude Code | 95 | 26063 | 457510 | 544591 | 0 | 538230 | 0 | 0 | 86389 | 15 | 0 | 0 |
| orchestrator 4b3e7578-7f7f-4b4c-b6a3-e1798b87c7d0 | Claude Code | 41 | 47542 | 120686 | 174998 | 0 | 154845 | 0 | 0 | 244 | 1 | 0 | 0 |
| Return step of the cycle (the-way-author) | Claude Code | 19 | 26199 | 89979 | 107662 | 0 | 96228 | 0 | 0 | 89161 | 12 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 112 | 26099 | 278383 | 372065 | 714233 | 0 | 354176 | 1 | 53515 | 5 | 13693 | 2 |
| model probe 2 (the-way-stage) | Claude Code | 1 | 25881 | 25881 | 25881 | 25879 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Fix Minor review findings (the-way-author) | Claude Code | 33 | 26179 | 80109 | 99491 | 0 | 99489 | 0 | 0 | 18043 | 4 | 0 | 0 |
