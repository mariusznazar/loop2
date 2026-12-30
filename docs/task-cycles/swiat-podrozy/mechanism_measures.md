# Measures of the cycle run

- Calls in all: 200
- Calls of the orchestrator: 55
- Calls of subagents: 145
- Mean context per call: 167434
- Mean context per call of the orchestrator: 188713
- Share of the context in calls above 200000 tokens: 48.6%
- Context of the orchestrator's first call: 49247
- Context of the orchestrator's middle call: 197819
- Context of the orchestrator's last call: 277937
- Cache written, 5 minutes: 1715659
- Cache written, 1 hour: 255340
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 209635
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 1bd6cc43-a054-4120-9b70-5cdbc71c1821 | Claude Code | 55 | 49247 | 197819 | 277937 | 0 | 255340 | 0 | 0 | 12783 | 3 | 32533 | 2 |
| make slice 1 (the-way-stage) | Claude Code | 35 | 26535 | 207259 | 250868 | 448881 | 0 | 209635 | 1 | 2352 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26445 | 26445 | 26445 | 14823 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| write foundation entries (the-way-stage) | Claude Code | 15 | 26554 | 123316 | 174315 | 162693 | 0 | 0 | 0 | 62983 | 11 | 0 | 0 |
| plan the task slices (the-way-stage) | Claude Code | 14 | 26547 | 162989 | 201720 | 190818 | 0 | 0 | 0 | 23810 | 6 | 0 | 0 |
| fix review's minor findings (the-way-stage) | Claude Code | 14 | 26553 | 158618 | 169224 | 157602 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| make slice 2 (the-way-stage) | Claude Code | 15 | 26533 | 153541 | 182972 | 171350 | 0 | 0 | 0 | 40525 | 2 | 0 | 0 |
| review the whole change (the-way-stage) | Claude Code | 23 | 26530 | 243507 | 281981 | 271079 | 0 | 0 | 0 | 29500 | 1 | 38401 | 2 |
| review the return step (the-way-stage) | Claude Code | 10 | 26529 | 106210 | 130184 | 118562 | 0 | 0 | 0 | 26756 | 3 | 0 | 0 |
| take the return step (the-way-stage) | Claude Code | 18 | 26526 | 157220 | 191473 | 179851 | 0 | 0 | 0 | 74682 | 10 | 0 | 0 |
