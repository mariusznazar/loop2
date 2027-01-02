# Measures of the cycle run

- Calls in all: 108
- Calls of the orchestrator: 33
- Calls of subagents: 75
- Mean context per call: 190911
- Mean context per call of the orchestrator: 162583
- Share of the context in calls above 200000 tokens: 57.4%
- Context of the orchestrator's first call: 49776
- Context of the orchestrator's middle call: 167312
- Context of the orchestrator's last call: 209624
- Cache written, 5 minutes: 297076
- Cache written, 1 hour: 464014
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator dbbc6894-ed4a-4d09-838d-d031eee9a158 | Claude Code | 33 | 49776 | 167312 | 209624 | 0 | 187234 | 0 | 0 | 27946 | 4 | 0 | 0 |
| Autor: szybsze nadrabianie (the-way-author) | Claude Code | 55 | 26635 | 214060 | 288450 | 0 | 276780 | 0 | 0 | 59173 | 7 | 0 | 0 |
| Przegląd całej zmiany (the-way-stage) | Claude Code | 19 | 26589 | 249046 | 293095 | 281473 | 0 | 0 | 0 | 5322 | 2 | 161306 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26505 | 26505 | 26505 | 15603 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
