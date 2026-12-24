# Measures of the cycle run

- Calls in all: 350
- Calls of the orchestrator: 140
- Calls of subagents: 210
- Mean context per call: 223516
- Mean context per call of the orchestrator: 238626
- Share of the context in calls above 200000 tokens: 79.6%
- Context of the orchestrator's first call: 51139
- Context of the orchestrator's middle call: 313640
- Context of the orchestrator's last call: 177684
- Cache written, 5 minutes: 2354872
- Cache written, 1 hour: 2069243
- Cache written again by the orchestrator: 385919
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 1716471
- Calls of subagents with a cache write again: 7

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator cb20c64f-8ae4-4bf9-9818-cff9a8dcde5e | Claude Code | 140 | 51139 | 313640 | 177684 | 0 | 884943 | 385919 | 2 | 12613 | 9 | 0 | 0 |
| Review the CI split change (the-way-stage) | Claude Code | 22 | 26443 | 197689 | 231340 | 420679 | 0 | 200877 | 1 | 11365 | 4 | 4166 | 2 |
| Review the return step commit (the-way-stage) | Claude Code | 10 | 26419 | 87719 | 111584 | 100046 | 0 | 0 | 0 | 20181 | 5 | 0 | 0 |
| Make the rest of the task (the-way-author) | Claude Code | 96 | 26458 | 93303 | 300487 | 0 | 856993 | 215661 | 1 | 232344 | 27 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26044 | 26044 | 26044 | 14506 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review the rest of the task (the-way-stage) | Claude Code | 35 | 26401 | 314945 | 72292 | 1711238 | 0 | 1299933 | 5 | 94197 | 8 | 60832 | 3 |
| Review second return step (the-way-stage) | Claude Code | 11 | 26426 | 78964 | 119941 | 108403 | 0 | 0 | 0 | 56235 | 5 | 0 | 0 |
| Split CI tests into parts (the-way-author) | Claude Code | 35 | 26501 | 288475 | 338209 | 0 | 327307 | 0 | 0 | 67535 | 16 | 0 | 0 |
