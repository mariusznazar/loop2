# Measures of the cycle run

- Calls in all: 153
- Calls of the orchestrator: 38
- Calls of subagents: 115
- Mean context per call: 206606
- Mean context per call of the orchestrator: 139678
- Share of the context in calls above 200000 tokens: 71.7%
- Context of the orchestrator's first call: 51047
- Context of the orchestrator's middle call: 147119
- Context of the orchestrator's last call: 182062
- Cache written, 5 minutes: 603319
- Cache written, 1 hour: 940333
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 7778fb20-9f78-480b-a053-32e49e2790d8 | Claude Code | 38 | 51047 | 147119 | 182062 | 0 | 159734 | 0 | 0 | 5110 | 3 | 0 | 0 |
| author: scene shows tile (the-way-author) | Claude Code | 79 | 26558 | 288853 | 101086 | 0 | 780599 | 0 | 0 | 156166 | 17 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26429 | 26429 | 26429 | 26427 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-whole: scene tile (the-way-stage) | Claude Code | 28 | 26522 | 337198 | 122476 | 465398 | 0 | 0 | 0 | 129050 | 8 | 27049 | 1 |
| review-return: D-1012 fix (the-way-stage) | Claude Code | 7 | 26524 | 58616 | 123116 | 111494 | 0 | 0 | 0 | 24042 | 3 | 0 | 0 |
