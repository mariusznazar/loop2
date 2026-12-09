# Measures of the cycle run

- Calls in all: 437
- Calls of the orchestrator: 59
- Calls of subagents: 378
- Mean context per call: 310916
- Mean context per call of the orchestrator: 161013
- Share of the context in calls above 200000 tokens: 90.3%
- Context of the orchestrator's first call: 49026
- Context of the orchestrator's middle call: 165103
- Context of the orchestrator's last call: 239518
- Cache written, 5 minutes: 672472
- Cache written, 1 hour: 1086278
- Cache written again by the orchestrator: 305117
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 314306
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 73887cdf-28e1-45c8-a005-018e5c08b60e | Claude Code | 59 | 49026 | 165103 | 239518 | 0 | 523741 | 305117 | 2 | 531 | 2 | 21383 | 2 |
| Author: faster balance measurement (the-way-author) | Claude Code | 265 | 26363 | 373797 | 573971 | 0 | 562537 | 0 | 0 | 105303 | 18 | 0 | 0 |
| Review whole change (the-way-stage) | Claude Code | 112 | 26518 | 267265 | 353773 | 657329 | 0 | 314306 | 1 | 17446 | 6 | 49428 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25893 | 25893 | 25893 | 15143 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
