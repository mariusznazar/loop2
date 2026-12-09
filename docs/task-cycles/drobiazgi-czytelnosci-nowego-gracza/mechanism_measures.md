# Measures of the cycle run

- Calls in all: 511
- Calls of the orchestrator: 58
- Calls of subagents: 453
- Mean context per call: 388169
- Mean context per call of the orchestrator: 160304
- Share of the context in calls above 200000 tokens: 92.8%
- Context of the orchestrator's first call: 47014
- Context of the orchestrator's middle call: 171618
- Context of the orchestrator's last call: 232858
- Cache written, 5 minutes: 635441
- Cache written, 1 hour: 937914
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 2cae858b-e4fd-499e-b9fd-801e309a3d20 | Claude Code | 58 | 47014 | 171618 | 232858 | 0 | 211964 | 0 | 0 | 217 | 2 | 2601 | 1 |
| Review of the return step (the-way-stage) | Claude Code | 24 | 26191 | 90668 | 105787 | 94401 | 0 | 0 | 0 | 84557 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25984 | 25984 | 25984 | 25982 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| One author of the change (the-way-author) | Claude Code | 310 | 26282 | 494256 | 737384 | 0 | 725950 | 0 | 0 | 99221 | 45 | 28748 | 3 |
| Review of the whole change (the-way-stage) | Claude Code | 118 | 26264 | 367162 | 526444 | 515058 | 0 | 0 | 0 | 15753 | 12 | 15721 | 2 |
