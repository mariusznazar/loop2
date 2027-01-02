# Measures of the cycle run

- Calls in all: 159
- Calls of the orchestrator: 38
- Calls of subagents: 121
- Mean context per call: 227940
- Mean context per call of the orchestrator: 214780
- Share of the context in calls above 200000 tokens: 82.8%
- Context of the orchestrator's first call: 51597
- Context of the orchestrator's middle call: 237471
- Context of the orchestrator's last call: 286919
- Cache written, 5 minutes: 867879
- Cache written, 1 hour: 1139495
- Cache written again by the orchestrator: 203304
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 557996
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 56f45790-7bf3-4a96-86c9-376ac0a79975 | Claude Code | 38 | 51597 | 237471 | 286919 | 0 | 468512 | 203304 | 1 | 24112 | 2 | 24081 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26520 | 26520 | 26520 | 15618 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 25 | 26682 | 258435 | 305887 | 852261 | 0 | 557996 | 2 | 2204 | 1 | 42125 | 2 |
| author: testy w 12 minut (the-way-author) | Claude Code | 95 | 26678 | 366375 | 327180 | 0 | 670983 | 0 | 0 | 101483 | 11 | 0 | 0 |
