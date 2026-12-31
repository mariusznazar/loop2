# Measures of the cycle run

- Calls in all: 155
- Calls of the orchestrator: 35
- Calls of subagents: 120
- Mean context per call: 175342
- Mean context per call of the orchestrator: 152061
- Share of the context in calls above 200000 tokens: 54.3%
- Context of the orchestrator's first call: 49225
- Context of the orchestrator's middle call: 153681
- Context of the orchestrator's last call: 199219
- Cache written, 5 minutes: 508116
- Cache written, 1 hour: 788535
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator b2b08f32-3206-433a-be24-e3b3582bbb80 | Claude Code | 35 | 49225 | 153681 | 199219 | 0 | 180256 | 0 | 0 | 3440 | 2 | 22737 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26599 | 26599 | 26599 | 26597 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| author: six post-fight fixes (the-way-author) | Claude Code | 75 | 26762 | 195267 | 260260 | 0 | 608279 | 0 | 0 | 139459 | 21 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 30 | 26718 | 314887 | 56196 | 392487 | 0 | 0 | 0 | 33890 | 5 | 36540 | 2 |
| review of return step (the-way-stage) | Claude Code | 14 | 26708 | 77910 | 100654 | 89032 | 0 | 0 | 0 | 25580 | 4 | 0 | 0 |
