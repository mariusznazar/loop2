# Measures of the cycle run

- Calls in all: 134
- Calls of the orchestrator: 31
- Calls of subagents: 103
- Mean context per call: 201023
- Mean context per call of the orchestrator: 172317
- Share of the context in calls above 200000 tokens: 63.1%
- Context of the orchestrator's first call: 50797
- Context of the orchestrator's middle call: 177205
- Context of the orchestrator's last call: 221911
- Cache written, 5 minutes: 242403
- Cache written, 1 hour: 842926
- Cache written again by the orchestrator: 154462
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 327509d8-df8d-468e-8920-47617874f43f | Claude Code | 31 | 50797 | 177205 | 221911 | 0 | 354662 | 154462 | 1 | 1740 | 1 | 0 | 0 |
| author (the-way-author) | Claude Code | 84 | 26491 | 294235 | 150520 | 0 | 488264 | 0 | 0 | 49522 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26342 | 26342 | 26342 | 14804 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 18 | 26435 | 169186 | 239137 | 227599 | 0 | 0 | 0 | 73222 | 3 | 45203 | 2 |
