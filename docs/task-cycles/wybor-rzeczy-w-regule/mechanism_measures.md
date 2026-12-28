# Measures of the cycle run

- Calls in all: 228
- Calls of the orchestrator: 38
- Calls of subagents: 190
- Mean context per call: 192946
- Mean context per call of the orchestrator: 171697
- Share of the context in calls above 200000 tokens: 60.6%
- Context of the orchestrator's first call: 49259
- Context of the orchestrator's middle call: 180262
- Context of the orchestrator's last call: 222784
- Cache written, 5 minutes: 670269
- Cache written, 1 hour: 1110424
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 127130
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator d02947df-fffe-4d1c-bea8-ec293c4d1852 | Claude Code | 38 | 49259 | 180262 | 222784 | 0 | 200568 | 0 | 0 | 31264 | 6 | 16365 | 1 |
| Review of the return step (the-way-stage) | Claude Code | 9 | 26605 | 72173 | 82838 | 71216 | 0 | 0 | 0 | 41790 | 5 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 28 | 26571 | 101015 | 157460 | 584235 | 0 | 127130 | 1 | 49637 | 2 | 51127 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26440 | 26440 | 26440 | 14818 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| One author: item kinds and search (the-way-author) | Claude Code | 152 | 26638 | 322323 | 208069 | 0 | 909856 | 0 | 0 | 147671 | 21 | 0 | 0 |
