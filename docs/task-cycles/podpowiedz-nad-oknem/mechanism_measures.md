# Measures of the cycle run

- Calls in all: 143
- Calls of the orchestrator: 36
- Calls of subagents: 107
- Mean context per call: 160699
- Mean context per call of the orchestrator: 156883
- Share of the context in calls above 200000 tokens: 44.0%
- Context of the orchestrator's first call: 49132
- Context of the orchestrator's middle call: 157667
- Context of the orchestrator's last call: 213690
- Cache written, 5 minutes: 473783
- Cache written, 1 hour: 690759
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 3f4914df-eef7-406f-9938-b6985ffacf43 | Claude Code | 36 | 49132 | 157667 | 213690 | 0 | 191977 | 0 | 0 | 49137 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26489 | 26489 | 26489 | 15587 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: hint closes alone (the-way-author) | Claude Code | 82 | 26641 | 247162 | 168234 | 0 | 498782 | 0 | 0 | 67995 | 7 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 24 | 26586 | 366108 | 114612 | 458196 | 0 | 0 | 0 | 83444 | 5 | 38150 | 2 |
