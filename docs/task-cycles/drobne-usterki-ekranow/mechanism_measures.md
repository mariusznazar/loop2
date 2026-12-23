# Measures of the cycle run

- Calls in all: 280
- Calls of the orchestrator: 34
- Calls of subagents: 246
- Mean context per call: 182060
- Mean context per call of the orchestrator: 174358
- Share of the context in calls above 200000 tokens: 51.9%
- Context of the orchestrator's first call: 48624
- Context of the orchestrator's middle call: 181286
- Context of the orchestrator's last call: 229290
- Cache written, 5 minutes: 614646
- Cache written, 1 hour: 1168996
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator a9b70adb-f639-4bbf-b697-80c37bc5ec55 | Claude Code | 34 | 48624 | 181286 | 229290 | 0 | 206667 | 0 | 0 | 2890 | 1 | 12226 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26239 | 26239 | 26239 | 15337 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Przegląd całej zmiany (the-way-stage) | Claude Code | 29 | 26385 | 350235 | 162686 | 505238 | 0 | 0 | 0 | 109679 | 10 | 44773 | 2 |
| Autor zmiany: drobne usterki ekranów (the-way-author) | Claude Code | 206 | 26488 | 337463 | 284903 | 0 | 962329 | 0 | 0 | 242565 | 29 | 0 | 0 |
| Przegląd kroku powrotnego (the-way-stage) | Claude Code | 10 | 26390 | 82979 | 105609 | 94071 | 0 | 0 | 0 | 42306 | 5 | 0 | 0 |
