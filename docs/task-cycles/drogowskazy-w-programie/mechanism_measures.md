# Measures of the cycle run

- Calls in all: 461
- Calls of the orchestrator: 66
- Calls of subagents: 395
- Mean context per call: 203972
- Mean context per call of the orchestrator: 195729
- Share of the context in calls above 200000 tokens: 70.3%
- Context of the orchestrator's first call: 50165
- Context of the orchestrator's middle call: 204114
- Context of the orchestrator's last call: 281854
- Cache written, 5 minutes: 1210440
- Cache written, 1 hour: 1717091
- Cache written again by the orchestrator: 289931
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 238239
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 142e4597-1264-4338-907a-f61069ea7ccc | Claude Code | 66 | 50165 | 204114 | 281854 | 0 | 550074 | 289931 | 2 | 33760 | 9 | 4125 | 1 |
| Author of the whole change (the-way-author) | Claude Code | 316 | 26732 | 345862 | 133159 | 0 | 1167017 | 0 | 0 | 162030 | 29 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 9 | 26700 | 94118 | 116528 | 116526 | 0 | 0 | 0 | 24274 | 3 | 0 | 0 |
| Review of the merge of main (the-way-stage) | Claude Code | 18 | 26705 | 203992 | 233131 | 233129 | 0 | 0 | 0 | 29792 | 5 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 51 | 26658 | 110374 | 265595 | 845903 | 0 | 238239 | 1 | 109075 | 11 | 51710 | 3 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26504 | 26504 | 26504 | 14882 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
