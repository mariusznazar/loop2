# Measures of the cycle run

- Calls in all: 305
- Calls of the orchestrator: 69
- Calls of subagents: 236
- Mean context per call: 193013
- Mean context per call of the orchestrator: 171801
- Share of the context in calls above 200000 tokens: 60.5%
- Context of the orchestrator's first call: 50797
- Context of the orchestrator's middle call: 228223
- Context of the orchestrator's last call: 208744
- Cache written, 5 minutes: 656749
- Cache written, 1 hour: 1718151
- Cache written again by the orchestrator: 154462
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 327509d8-df8d-468e-8920-47617874f43f | Claude Code | 36 | 50797 | 185908 | 229551 | 0 | 362302 | 154462 | 1 | 1740 | 1 | 0 | 0 |
| author (the-way-author) | Claude Code | 84 | 26491 | 294235 | 150520 | 0 | 488264 | 0 | 0 | 49522 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26342 | 26342 | 26342 | 14804 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 18 | 26435 | 169186 | 239137 | 227599 | 0 | 0 | 0 | 73222 | 3 | 45203 | 2 |
| orchestrator 73d62078-c367-4b21-b51b-37c79542f603 | Claude Code | 33 | 49099 | 165590 | 208744 | 0 | 186465 | 0 | 0 | 9946 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26488 | 26488 | 26488 | 26486 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 25 | 26686 | 202163 | 241094 | 230192 | 0 | 0 | 0 | 57990 | 6 | 0 | 0 |
| Correction author for PR 253 (the-way-author) | Claude Code | 91 | 26735 | 120650 | 328305 | 0 | 681120 | 0 | 0 | 180790 | 22 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 16 | 26658 | 132803 | 169290 | 157668 | 0 | 0 | 0 | 63729 | 6 | 0 | 0 |
