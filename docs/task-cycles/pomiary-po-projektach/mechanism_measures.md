# Measures of the cycle run

- Calls in all: 122
- Calls of the orchestrator: 38
- Calls of subagents: 84
- Mean context per call: 189420
- Mean context per call of the orchestrator: 196293
- Share of the context in calls above 200000 tokens: 65.3%
- Context of the orchestrator's first call: 51833
- Context of the orchestrator's middle call: 201646
- Context of the orchestrator's last call: 263334
- Cache written, 5 minutes: 524007
- Cache written, 1 hour: 1019170
- Cache written again by the orchestrator: 168745
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 238488
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator eafc25d1-42e2-45da-a132-663f893b659e | Claude Code | 38 | 51833 | 201646 | 263334 | 0 | 413007 | 168745 | 1 | 6968 | 4 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 23 | 26630 | 220671 | 281543 | 509129 | 0 | 238488 | 1 | 107254 | 11 | 27464 | 2 |
| Author: measurements and foundation entries (the-way-author) | Claude Code | 60 | 26666 | 115875 | 254605 | 0 | 606163 | 0 | 0 | 145406 | 16 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26500 | 26500 | 26500 | 14878 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
