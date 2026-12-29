# Measures of the cycle run

- Calls in all: 337
- Calls of the orchestrator: 72
- Calls of subagents: 265
- Mean context per call: 210805
- Mean context per call of the orchestrator: 215154
- Share of the context in calls above 200000 tokens: 72.8%
- Context of the orchestrator's first call: 49259
- Context of the orchestrator's middle call: 220561
- Context of the orchestrator's last call: 292263
- Cache written, 5 minutes: 968412
- Cache written, 1 hour: 1310983
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 272968
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator d02947df-fffe-4d1c-bea8-ec293c4d1852 | Claude Code | 72 | 49259 | 220561 | 292263 | 0 | 270045 | 0 | 0 | 48444 | 12 | 16365 | 1 |
| Review of the return step (the-way-stage) | Claude Code | 9 | 26605 | 72173 | 82838 | 71216 | 0 | 0 | 0 | 41790 | 5 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 33 | 26571 | 107044 | 170209 | 742822 | 0 | 272968 | 2 | 49637 | 2 | 51127 | 2 |
| Review of the merge with main (the-way-stage) | Claude Code | 12 | 26598 | 91965 | 150458 | 139556 | 0 | 0 | 0 | 46417 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26440 | 26440 | 26440 | 14818 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| One author: item kinds and search (the-way-author) | Claude Code | 210 | 26638 | 365695 | 339151 | 0 | 1040938 | 0 | 0 | 191056 | 25 | 0 | 0 |
