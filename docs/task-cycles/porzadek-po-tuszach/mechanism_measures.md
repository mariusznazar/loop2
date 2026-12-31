# Measures of the cycle run

- Calls in all: 119
- Calls of the orchestrator: 34
- Calls of subagents: 85
- Mean context per call: 198487
- Mean context per call of the orchestrator: 139207
- Share of the context in calls above 200000 tokens: 66.1%
- Context of the orchestrator's first call: 49135
- Context of the orchestrator's middle call: 139108
- Context of the orchestrator's last call: 182173
- Cache written, 5 minutes: 473192
- Cache written, 1 hour: 603309
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 12a45ae1-4c67-4439-b066-6b5ddc6ea7dc | Claude Code | 34 | 49135 | 139108 | 182173 | 0 | 160172 | 0 | 0 | 220 | 1 | 8449 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26606 | 26606 | 26606 | 15704 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: porzadek po tuszach (the-way-author) | Claude Code | 57 | 26733 | 330107 | 101121 | 0 | 443137 | 0 | 0 | 94436 | 11 | 0 | 0 |
| review: whole change (the-way-stage) | Claude Code | 27 | 26676 | 90030 | 122844 | 457488 | 0 | 0 | 0 | 89693 | 5 | 50366 | 2 |
