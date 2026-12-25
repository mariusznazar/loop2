# Measures of the cycle run

- Calls in all: 1028
- Calls of the orchestrator: 142
- Calls of subagents: 886
- Mean context per call: 221283
- Mean context per call of the orchestrator: 253967
- Share of the context in calls above 200000 tokens: 77.7%
- Context of the orchestrator's first call: 51418
- Context of the orchestrator's middle call: 287556
- Context of the orchestrator's last call: 184927
- Cache written, 5 minutes: 8886488
- Cache written, 1 hour: 799898
- Cache written again by the orchestrator: 293239
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 435137
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator e04fe5d9-f549-49d3-b9a2-cd53e180f94a | Claude Code | 142 | 51418 | 287556 | 184927 | 0 | 799898 | 293239 | 1 | 18459 | 4 | 0 | 0 |
| reconcile task with main (the-way-stage) | Claude Code | 14 | 26565 | 231979 | 334071 | 322449 | 0 | 0 | 0 | 76059 | 11 | 0 | 0 |
| slice 7 executor (the-way-stage) | Claude Code | 41 | 26631 | 294731 | 365652 | 354030 | 0 | 0 | 0 | 51729 | 5 | 0 | 0 |
| fix of review findings (the-way-stage) | Claude Code | 22 | 26583 | 187069 | 224708 | 213086 | 0 | 0 | 0 | 66210 | 11 | 0 | 0 |
| slice 19 executor (the-way-stage) | Claude Code | 35 | 26652 | 300722 | 331046 | 319424 | 0 | 0 | 0 | 30885 | 5 | 0 | 0 |
| slice 11 executor (the-way-stage) | Claude Code | 20 | 26565 | 230748 | 246670 | 235048 | 0 | 0 | 0 | 16089 | 2 | 0 | 0 |
| slice 12 executor (the-way-stage) | Claude Code | 50 | 26578 | 231571 | 279875 | 268253 | 0 | 0 | 0 | 9850 | 1 | 0 | 0 |
| slice 16 executor (the-way-stage) | Claude Code | 13 | 26611 | 231709 | 254187 | 254185 | 0 | 0 | 0 | 13441 | 1 | 0 | 0 |
| slice 8 executor (the-way-stage) | Claude Code | 58 | 26544 | 361629 | 180989 | 522347 | 0 | 0 | 0 | 30735 | 3 | 0 | 0 |
| slice 6 executor (the-way-stage) | Claude Code | 57 | 26630 | 120756 | 183225 | 702432 | 0 | 164266 | 1 | 55831 | 7 | 0 | 0 |
| slice 14 executor (the-way-stage) | Claude Code | 22 | 26562 | 244738 | 292035 | 292033 | 0 | 0 | 0 | 40332 | 8 | 0 | 0 |
| slice 3 executor (the-way-stage) | Claude Code | 27 | 26634 | 158076 | 175910 | 175908 | 0 | 0 | 0 | 11309 | 2 | 0 | 0 |
| slice 15 executor (the-way-stage) | Claude Code | 40 | 26633 | 270794 | 352750 | 341128 | 0 | 0 | 0 | 18318 | 1 | 0 | 0 |
| review of return step (the-way-stage) | Claude Code | 15 | 26601 | 160546 | 199858 | 188236 | 0 | 0 | 0 | 23527 | 4 | 0 | 0 |
| slice 18 executor (the-way-stage) | Claude Code | 26 | 26592 | 224666 | 282963 | 271341 | 0 | 0 | 0 | 9473 | 5 | 0 | 0 |
| slice 9 executor (the-way-stage) | Claude Code | 78 | 26545 | 352130 | 233890 | 576997 | 0 | 0 | 0 | 60830 | 5 | 0 | 0 |
| slice 1 executor (the-way-stage) | Claude Code | 20 | 26583 | 174688 | 198760 | 187138 | 0 | 0 | 0 | 42572 | 6 | 0 | 0 |
| slice 10 executor (the-way-stage) | Claude Code | 34 | 26540 | 248453 | 267768 | 267766 | 0 | 0 | 0 | 27754 | 6 | 0 | 0 |
| slice 4 executor (the-way-stage) | Claude Code | 28 | 26625 | 225389 | 255037 | 255035 | 0 | 0 | 0 | 33297 | 4 | 0 | 0 |
| slice 5 executor (the-way-stage) | Claude Code | 28 | 26630 | 201417 | 228918 | 217296 | 0 | 0 | 0 | 58485 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26458 | 26458 | 26458 | 26456 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| foundation entries (the-way-stage) | Claude Code | 26 | 26567 | 162212 | 224903 | 224901 | 0 | 0 | 0 | 117901 | 9 | 0 | 0 |
| return step (the-way-stage) | Claude Code | 31 | 26614 | 341423 | 99222 | 442467 | 0 | 0 | 0 | 170369 | 17 | 0 | 0 |
| planner of the slices (the-way-stage) | Claude Code | 36 | 26594 | 345045 | 223816 | 564804 | 0 | 0 | 0 | 146666 | 13 | 0 | 0 |
| slice 13 executor (the-way-stage) | Claude Code | 91 | 26601 | 286158 | 362490 | 350868 | 0 | 0 | 0 | 30816 | 4 | 0 | 0 |
| slice 17 executor (the-way-stage) | Claude Code | 21 | 26617 | 187866 | 242381 | 230759 | 0 | 0 | 0 | 15625 | 3 | 0 | 0 |
| slice 2 executor (the-way-stage) | Claude Code | 16 | 26597 | 155180 | 168214 | 168212 | 0 | 0 | 0 | 46282 | 3 | 0 | 0 |
| whole-change review (the-way-stage) | Claude Code | 36 | 26581 | 202206 | 310621 | 913889 | 0 | 270871 | 1 | 198990 | 15 | 28561 | 2 |
