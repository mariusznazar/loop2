# Measures of the cycle run

- Calls in all: 187
- Calls of the orchestrator: 34
- Calls of subagents: 153
- Mean context per call: 182439
- Mean context per call of the orchestrator: 141321
- Share of the context in calls above 200000 tokens: 53.6%
- Context of the orchestrator's first call: 48794
- Context of the orchestrator's middle call: 154710
- Context of the orchestrator's last call: 193598
- Cache written, 5 minutes: 493920
- Cache written, 1 hour: 797431
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 151e8745-807f-44c0-8e29-4bf1b6a9921b | Claude Code | 34 | 48794 | 154710 | 193598 | 0 | 173948 | 0 | 0 | 20896 | 2 | 10313 | 1 |
| Review of the whole change (the-way-stage) | Claude Code | 25 | 26513 | 257143 | 292683 | 281061 | 0 | 0 | 0 | 52410 | 7 | 47352 | 2 |
| Review of the return step (the-way-stage) | Claude Code | 24 | 26522 | 152107 | 186423 | 186421 | 0 | 0 | 0 | 73381 | 9 | 0 | 0 |
| Author: remove bend pictures (the-way-author) | Claude Code | 103 | 26567 | 162357 | 270868 | 0 | 623483 | 0 | 0 | 108161 | 19 | 16090 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26440 | 26440 | 26440 | 26438 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
