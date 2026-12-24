# Measures of the cycle run

- Calls in all: 283
- Calls of the orchestrator: 72
- Calls of subagents: 211
- Mean context per call: 198251
- Mean context per call of the orchestrator: 204951
- Share of the context in calls above 200000 tokens: 70.9%
- Context of the orchestrator's first call: 51305
- Context of the orchestrator's middle call: 208332
- Context of the orchestrator's last call: 292789
- Cache written, 5 minutes: 1232081
- Cache written, 1 hour: 1811117
- Cache written again by the orchestrator: 337446
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 549304
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 14947b83-e6df-4c38-96c1-3d963f674fad | Claude Code | 72 | 51305 | 208332 | 292789 | 0 | 608524 | 337446 | 2 | 7426 | 5 | 6825 | 1 |
| blind look at movements (the-way-stage) | Claude Code | 8 | 26383 | 58720 | 91939 | 80401 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26298 | 26298 | 26298 | 14760 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| second blind look (the-way-stage) | Claude Code | 10 | 26376 | 57123 | 65707 | 54169 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 13 | 26396 | 113408 | 127619 | 116081 | 0 | 0 | 0 | 43150 | 3 | 0 | 0 |
| author: movements of doings (the-way-author) | Claude Code | 143 | 26528 | 286289 | 301881 | 0 | 1202593 | 207486 | 1 | 156952 | 18 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 9 | 26418 | 117900 | 229031 | 217493 | 0 | 0 | 0 | 34620 | 3 | 20893 | 2 |
| review of the whole change 2 (the-way-stage) | Claude Code | 27 | 26478 | 313650 | 61440 | 749177 | 0 | 341818 | 1 | 50937 | 7 | 52932 | 2 |
