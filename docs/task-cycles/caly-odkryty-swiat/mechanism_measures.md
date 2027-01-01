# Measures of the cycle run

- Calls in all: 196
- Calls of the orchestrator: 46
- Calls of subagents: 150
- Mean context per call: 196866
- Mean context per call of the orchestrator: 195977
- Share of the context in calls above 200000 tokens: 67.5%
- Context of the orchestrator's first call: 51912
- Context of the orchestrator's middle call: 201850
- Context of the orchestrator's last call: 264181
- Cache written, 5 minutes: 1310936
- Cache written, 1 hour: 1159755
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 495433
- Calls of subagents with a cache write again: 3

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator d3b04258-86bb-4e72-a8ee-d130b1ad0b19 | Claude Code | 46 | 51912 | 201850 | 264181 | 0 | 242287 | 0 | 0 | 19390 | 4 | 18407 | 1 |
| docs part: styleguide and skill (the-way-stage) | Claude Code | 23 | 26718 | 212597 | 262582 | 457656 | 0 | 206696 | 1 | 15814 | 3 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26536 | 26536 | 26536 | 14914 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: journey world drawings (the-way-author) | Claude Code | 92 | 26748 | 329156 | 223243 | 0 | 917468 | 0 | 0 | 117088 | 26 | 36718 | 1 |
| review of the whole change (the-way-stage) | Claude Code | 34 | 26675 | 110444 | 221062 | 838366 | 0 | 288737 | 2 | 80526 | 9 | 80188 | 2 |
