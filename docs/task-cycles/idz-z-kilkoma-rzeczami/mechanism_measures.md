# Measures of the cycle run

- Calls in all: 276
- Calls of the orchestrator: 56
- Calls of subagents: 220
- Mean context per call: 207831
- Mean context per call of the orchestrator: 181792
- Share of the context in calls above 200000 tokens: 63.2%
- Context of the orchestrator's first call: 51615
- Context of the orchestrator's middle call: 188179
- Context of the orchestrator's last call: 234903
- Cache written, 5 minutes: 1184115
- Cache written, 1 hour: 1549335
- Cache written again by the orchestrator: 136613
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 298619
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator dced3390-c5ed-4c75-a839-c91f5a456fb2 | Claude Code | 56 | 51615 | 188179 | 234903 | 0 | 349805 | 136613 | 1 | 25381 | 8 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 66 | 26749 | 175851 | 341591 | 981722 | 0 | 298619 | 1 | 41330 | 7 | 60748 | 2 |
| author of walk-to-several change (the-way-author) | Claude Code | 136 | 26793 | 220783 | 159516 | 0 | 1199530 | 0 | 0 | 335072 | 30 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 17 | 26745 | 178146 | 197606 | 186704 | 0 | 0 | 0 | 6088 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26591 | 26591 | 26591 | 15689 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
