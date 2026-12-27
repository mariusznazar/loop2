# Measures of the cycle run

- Calls in all: 380
- Calls of the orchestrator: 59
- Calls of subagents: 321
- Mean context per call: 208661
- Mean context per call of the orchestrator: 181323
- Share of the context in calls above 200000 tokens: 66.1%
- Context of the orchestrator's first call: 49018
- Context of the orchestrator's middle call: 184992
- Context of the orchestrator's last call: 244758
- Cache written, 5 minutes: 1060143
- Cache written, 1 hour: 1456635
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 222572
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 41c7a916-a370-4262-bad4-3b84c3e38337 | Claude Code | 59 | 49018 | 184992 | 244758 | 0 | 221886 | 0 | 0 | 4410 | 2 | 0 | 0 |
| Przegląd całej zmiany: znak na mapie (the-way-stage) | Claude Code | 36 | 26544 | 193440 | 258784 | 795940 | 0 | 222572 | 1 | 113412 | 9 | 35812 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26513 | 26513 | 26513 | 26511 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Przegląd kroku powrotnego: znak na mapie (the-way-stage) | Claude Code | 26 | 26542 | 194924 | 249314 | 237692 | 0 | 0 | 0 | 52507 | 7 | 0 | 0 |
| Autor zmiany: znak na mapie (the-way-author) | Claude Code | 258 | 26629 | 155734 | 187554 | 0 | 1234749 | 0 | 0 | 202569 | 22 | 30471 | 3 |
