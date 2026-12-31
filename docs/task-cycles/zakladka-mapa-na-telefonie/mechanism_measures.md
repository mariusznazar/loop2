# Measures of the cycle run

- Calls in all: 222
- Calls of the orchestrator: 48
- Calls of subagents: 174
- Mean context per call: 194968
- Mean context per call of the orchestrator: 180725
- Share of the context in calls above 200000 tokens: 66.8%
- Context of the orchestrator's first call: 51233
- Context of the orchestrator's middle call: 182746
- Context of the orchestrator's last call: 234961
- Cache written, 5 minutes: 854426
- Cache written, 1 hour: 881305
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 61bbf7dd-309f-4800-9b54-4f987aead2ed | Claude Code | 48 | 51233 | 182746 | 234961 | 0 | 213102 | 0 | 0 | 49387 | 13 | 0 | 0 |
| review merge of main (the-way-stage) | Claude Code | 12 | 26714 | 180329 | 207476 | 195854 | 0 | 0 | 0 | 11540 | 5 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 21 | 26691 | 146201 | 182747 | 171125 | 0 | 0 | 0 | 35057 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26611 | 26611 | 26611 | 15709 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: zakładka Teren (the-way-author) | Claude Code | 110 | 26777 | 224926 | 331014 | 0 | 668203 | 0 | 0 | 95360 | 21 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 30 | 26726 | 77845 | 145171 | 471738 | 0 | 0 | 0 | 154783 | 11 | 44118 | 2 |
