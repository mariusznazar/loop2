# Measures of the cycle run

- Calls in all: 228
- Calls of the orchestrator: 43
- Calls of subagents: 185
- Mean context per call: 213758
- Mean context per call of the orchestrator: 185352
- Share of the context in calls above 200000 tokens: 74.3%
- Context of the orchestrator's first call: 49762
- Context of the orchestrator's middle call: 195703
- Context of the orchestrator's last call: 247192
- Cache written, 5 minutes: 709415
- Cache written, 1 hour: 993706
- Cache written again by the orchestrator: 159500
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator a8746597-f2fa-40d9-9987-280a6aaaa8be | Claude Code | 43 | 49762 | 195703 | 247192 | 0 | 384850 | 159500 | 1 | 18019 | 3 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 15 | 26653 | 193559 | 261133 | 249511 | 0 | 0 | 0 | 39398 | 5 | 39669 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26515 | 26515 | 26515 | 26513 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: journey probes and numbers (the-way-author) | Claude Code | 76 | 26680 | 98377 | 256258 | 0 | 608856 | 0 | 0 | 76530 | 13 | 0 | 0 |
| walk journeys in the browser (the-way-stage) | Claude Code | 93 | 26662 | 278802 | 91691 | 433391 | 0 | 0 | 0 | 18554 | 3 | 0 | 0 |
