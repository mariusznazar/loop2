# Measures of the cycle run

- Calls in all: 575
- Calls of the orchestrator: 66
- Calls of subagents: 509
- Mean context per call: 193326
- Mean context per call of the orchestrator: 212180
- Share of the context in calls above 200000 tokens: 61.6%
- Context of the orchestrator's first call: 48980
- Context of the orchestrator's middle call: 225275
- Context of the orchestrator's last call: 294627
- Cache written, 5 minutes: 3924110
- Cache written, 1 hour: 272414
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 314895
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator ead9d5f7-9e09-4e43-9a13-b3f60ec41864 | Claude Code | 66 | 48980 | 225275 | 294627 | 0 | 272414 | 0 | 0 | 46398 | 7 | 26501 | 2 |
| Plan the slices of zbiorcze poprawki (the-way-stage) | Claude Code | 58 | 26596 | 142930 | 241727 | 582540 | 0 | 0 | 0 | 88777 | 14 | 0 | 0 |
| Take the return step (the-way-stage) | Claude Code | 21 | 26663 | 185538 | 205824 | 205822 | 0 | 0 | 0 | 45141 | 8 | 0 | 0 |
| Review slices 1 and 2 (the-way-stage) | Claude Code | 31 | 26676 | 153714 | 233683 | 233681 | 0 | 0 | 0 | 5113 | 4 | 0 | 0 |
| Write the plan's foundation entries (the-way-stage) | Claude Code | 21 | 26600 | 150400 | 189919 | 178297 | 0 | 0 | 0 | 112684 | 18 | 0 | 0 |
| Executor of pictures and scene slices (the-way-stage) | Claude Code | 101 | 26626 | 113975 | 324640 | 667728 | 0 | 0 | 0 | 174825 | 12 | 0 | 0 |
| Fix whole-change review findings (the-way-stage) | Claude Code | 30 | 26636 | 241486 | 297096 | 285474 | 0 | 0 | 0 | 88990 | 9 | 0 | 0 |
| Review the return step (the-way-stage) | Claude Code | 13 | 26671 | 139338 | 156004 | 144382 | 0 | 0 | 0 | 38003 | 6 | 0 | 0 |
| Executor of tests and records slice (the-way-stage) | Claude Code | 61 | 26654 | 132419 | 155088 | 307902 | 0 | 152818 | 1 | 2246 | 1 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 37 | 26618 | 362068 | 207549 | 722053 | 0 | 162077 | 1 | 114030 | 13 | 16460 | 2 |
| Executor of screens and chronicle slices (the-way-stage) | Claude Code | 135 | 26659 | 320986 | 241063 | 569762 | 0 | 0 | 0 | 143540 | 12 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26471 | 26471 | 26471 | 26469 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
