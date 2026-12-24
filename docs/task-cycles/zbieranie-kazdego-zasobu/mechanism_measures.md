# Measures of the cycle run

- Calls in all: 228
- Calls of the orchestrator: 58
- Calls of subagents: 170
- Mean context per call: 207045
- Mean context per call of the orchestrator: 204808
- Share of the context in calls above 200000 tokens: 66.6%
- Context of the orchestrator's first call: 50825
- Context of the orchestrator's middle call: 209902
- Context of the orchestrator's last call: 272157
- Cache written, 5 minutes: 1423447
- Cache written, 1 hour: 1291948
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 775276
- Calls of subagents with a cache write again: 6

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 600c0ca5-1126-492e-8e47-3576a19bd17d | Claude Code | 58 | 50825 | 209902 | 272157 | 0 | 250207 | 0 | 0 | 12995 | 3 | 0 | 0 |
| Review of the return step (the-way-stage) | Claude Code | 9 | 26408 | 90957 | 130909 | 119371 | 0 | 0 | 0 | 42508 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26334 | 26334 | 26334 | 14796 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Author of gathering movements (the-way-author) | Claude Code | 118 | 26467 | 113128 | 345794 | 0 | 1041741 | 0 | 0 | 155945 | 20 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 42 | 26423 | 366251 | 170193 | 1289280 | 0 | 775276 | 6 | 145855 | 9 | 48302 | 2 |
