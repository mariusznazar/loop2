# Measures of the cycle run

- Calls in all: 125
- Calls of the orchestrator: 57
- Calls of subagents: 68
- Mean context per call: 214151
- Mean context per call of the orchestrator: 229161
- Share of the context in calls above 200000 tokens: 84.3%
- Context of the orchestrator's first call: 51139
- Context of the orchestrator's middle call: 231778
- Context of the orchestrator's last call: 287952
- Cache written, 5 minutes: 535231
- Cache written, 1 hour: 593407
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 200877
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator cb20c64f-8ae4-4bf9-9818-cff9a8dcde5e | Claude Code | 57 | 51139 | 231778 | 287952 | 0 | 266100 | 0 | 0 | 854 | 3 | 0 | 0 |
| Review the CI split change (the-way-stage) | Claude Code | 22 | 26443 | 197689 | 231340 | 420679 | 0 | 200877 | 1 | 11365 | 4 | 4166 | 2 |
| Review the return step commit (the-way-stage) | Claude Code | 10 | 26419 | 87719 | 111584 | 100046 | 0 | 0 | 0 | 20181 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26044 | 26044 | 26044 | 14506 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Split CI tests into parts (the-way-author) | Claude Code | 35 | 26501 | 288475 | 338209 | 0 | 327307 | 0 | 0 | 67535 | 16 | 0 | 0 |
