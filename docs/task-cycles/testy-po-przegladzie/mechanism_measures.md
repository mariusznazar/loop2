# Measures of the cycle run

- Calls in all: 600
- Calls of the orchestrator: 111
- Calls of subagents: 489
- Mean context per call: 199746
- Mean context per call of the orchestrator: 231065
- Share of the context in calls above 200000 tokens: 64.9%
- Context of the orchestrator's first call: 49314
- Context of the orchestrator's middle call: 233851
- Context of the orchestrator's last call: 334196
- Cache written, 5 minutes: 5575044
- Cache written, 1 hour: 764480
- Cache written again by the orchestrator: 452654
- Calls of the orchestrator with a cache write again: 2
- Cache written again by subagents: 1920556
- Calls of subagents with a cache write again: 8

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator e6fceffa-16c7-4779-9137-aaf23f19c766 | Claude Code | 111 | 49314 | 233851 | 334196 | 0 | 764480 | 452654 | 2 | 21179 | 7 | 13913 | 1 |
| return step (the-way-stage) | Claude Code | 21 | 26544 | 168037 | 199597 | 187975 | 0 | 0 | 0 | 90923 | 8 | 0 | 0 |
| fix review findings (the-way-stage) | Claude Code | 37 | 26566 | 155790 | 188346 | 188344 | 0 | 0 | 0 | 56093 | 8 | 0 | 0 |
| executor slice 2 (the-way-stage) | Claude Code | 41 | 26574 | 290314 | 324758 | 313136 | 0 | 0 | 0 | 66384 | 5 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26470 | 26470 | 26470 | 15568 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| foundation entries writer (the-way-stage) | Claude Code | 20 | 26552 | 131579 | 158621 | 146999 | 0 | 0 | 0 | 36905 | 9 | 0 | 0 |
| whole-change review (the-way-stage) | Claude Code | 64 | 26544 | 200304 | 333500 | 1717968 | 0 | 1044081 | 4 | 94052 | 8 | 66433 | 3 |
| executor slices 3,4,5,12 (the-way-stage) | Claude Code | 63 | 26565 | 199644 | 252548 | 437033 | 0 | 196107 | 1 | 43806 | 7 | 0 | 0 |
| executor slices 6-10 (the-way-stage) | Claude Code | 61 | 26556 | 311105 | 137803 | 481120 | 0 | 0 | 0 | 110273 | 13 | 0 | 0 |
| executor slice 16 (the-way-stage) | Claude Code | 33 | 26547 | 187524 | 221690 | 210068 | 0 | 0 | 0 | 31619 | 2 | 0 | 0 |
| review slices 4-5 (the-way-stage) | Claude Code | 26 | 26574 | 174456 | 189641 | 178019 | 0 | 0 | 0 | 35773 | 7 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 7 | 26929 | 56598 | 65670 | 54048 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| executor slice 1 (the-way-stage) | Claude Code | 42 | 26555 | 223468 | 255387 | 924131 | 0 | 680368 | 3 | 37897 | 6 | 0 | 0 |
| planner (the-way-stage) | Claude Code | 23 | 26554 | 184599 | 301652 | 290030 | 0 | 0 | 0 | 113388 | 12 | 0 | 0 |
| executor slices 13 and 15 (the-way-stage) | Claude Code | 35 | 26577 | 196220 | 252687 | 241065 | 0 | 0 | 0 | 42927 | 9 | 0 | 0 |
| executor slice 14 (the-way-stage) | Claude Code | 15 | 26552 | 162735 | 189542 | 189540 | 0 | 0 | 0 | 17212 | 1 | 0 | 0 |
