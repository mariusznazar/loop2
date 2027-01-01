# Measures of the cycle run

- Calls in all: 362
- Calls of the orchestrator: 42
- Calls of subagents: 320
- Mean context per call: 211454
- Mean context per call of the orchestrator: 187719
- Share of the context in calls above 200000 tokens: 73.5%
- Context of the orchestrator's first call: 52158
- Context of the orchestrator's middle call: 198212
- Context of the orchestrator's last call: 242393
- Cache written, 5 minutes: 981647
- Cache written, 1 hour: 1547774
- Cache written again by the orchestrator: 152232
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 346234
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 60236284-eebd-42b5-b39a-f634c6ea8243 | Claude Code | 42 | 52158 | 198212 | 242393 | 0 | 372912 | 152232 | 1 | 16930 | 6 | 3449 | 1 |
| Review of the whole change (the-way-stage) | Claude Code | 27 | 26638 | 339424 | 52160 | 733357 | 0 | 346234 | 1 | 41246 | 9 | 39680 | 2 |
| Review of return step and merge (the-way-stage) | Claude Code | 19 | 26627 | 213455 | 244993 | 233371 | 0 | 0 | 0 | 35968 | 3 | 0 | 0 |
| Author of przeciwnicy krain (the-way-author) | Claude Code | 273 | 26722 | 153139 | 129249 | 0 | 1174862 | 0 | 0 | 111052 | 25 | 107888 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26541 | 26541 | 26541 | 14919 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
