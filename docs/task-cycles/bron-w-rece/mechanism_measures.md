# Measures of the cycle run

- Calls in all: 267
- Calls of the orchestrator: 36
- Calls of subagents: 231
- Mean context per call: 208300
- Mean context per call of the orchestrator: 149849
- Share of the context in calls above 200000 tokens: 69.0%
- Context of the orchestrator's first call: 48914
- Context of the orchestrator's middle call: 149569
- Context of the orchestrator's last call: 206252
- Cache written, 5 minutes: 1162014
- Cache written, 1 hour: 1905399
- Cache written again by the orchestrator: 130693
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 345732
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1aac5168-3447-4d6c-8e6c-232733d34321 | Claude Code | 36 | 48914 | 149569 | 206252 | 0 | 314281 | 130693 | 1 | 26150 | 4 | 5965 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26185 | 26185 | 26185 | 26183 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of return step (the-way-stage) | Claude Code | 18 | 26631 | 148859 | 171791 | 160167 | 0 | 0 | 0 | 67989 | 9 | 0 | 0 |
| Review of whole change (the-way-stage) | Claude Code | 43 | 26606 | 357376 | 295080 | 975664 | 0 | 345732 | 1 | 80139 | 9 | 74572 | 4 |
| Author of weapon-in-hand change (the-way-author) | Claude Code | 169 | 26647 | 336855 | 214540 | 0 | 1591118 | 0 | 0 | 246274 | 31 | 0 | 0 |
