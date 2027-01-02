# Measures of the cycle run

- Calls in all: 238
- Calls of the orchestrator: 50
- Calls of subagents: 188
- Mean context per call: 203280
- Mean context per call of the orchestrator: 165144
- Share of the context in calls above 200000 tokens: 64.0%
- Context of the orchestrator's first call: 49790
- Context of the orchestrator's middle call: 165626
- Context of the orchestrator's last call: 217243
- Cache written, 5 minutes: 792371
- Cache written, 1 hour: 1069831
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 111582
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 51edfb17-6749-48ff-aa83-87b9227fbc62 | Claude Code | 50 | 49790 | 165626 | 217243 | 0 | 195063 | 0 | 0 | 1181 | 1 | 20178 | 1 |
| Review the return step (the-way-stage) | Claude Code | 12 | 26586 | 91344 | 116849 | 105227 | 0 | 0 | 0 | 77207 | 6 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 40 | 26594 | 307434 | 214034 | 671541 | 0 | 111582 | 1 | 66841 | 12 | 40405 | 2 |
| Author: save fits six loops (the-way-author) | Claude Code | 135 | 26640 | 248182 | 169013 | 0 | 874768 | 0 | 0 | 119020 | 26 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26505 | 26505 | 26505 | 15603 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
