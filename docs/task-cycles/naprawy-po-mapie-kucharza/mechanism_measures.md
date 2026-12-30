# Measures of the cycle run

- Calls in all: 580
- Calls of the orchestrator: 77
- Calls of subagents: 503
- Mean context per call: 184207
- Mean context per call of the orchestrator: 209587
- Share of the context in calls above 200000 tokens: 60.7%
- Context of the orchestrator's first call: 49260
- Context of the orchestrator's middle call: 217523
- Context of the orchestrator's last call: 302397
- Cache written, 5 minutes: 2879417
- Cache written, 1 hour: 279981
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 427469
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator c04f1ec2-f10e-432c-8f7d-4fc9c7260425 | Claude Code | 77 | 49260 | 217523 | 302397 | 0 | 279981 | 0 | 0 | 39671 | 12 | 6052 | 1 |
| Make slice 5 sentence (the-way-stage) | Claude Code | 116 | 26615 | 270571 | 332912 | 626268 | 0 | 305002 | 1 | 18131 | 5 | 0 | 0 |
| Make slice 4 long name (the-way-stage) | Claude Code | 51 | 26617 | 105337 | 131485 | 242306 | 0 | 122467 | 1 | 14233 | 1 | 0 | 0 |
| Plan the slices (the-way-stage) | Claude Code | 26 | 26572 | 277502 | 335744 | 324122 | 0 | 0 | 0 | 70827 | 12 | 0 | 0 |
| Make slice 1 feeding rules (the-way-stage) | Claude Code | 80 | 26596 | 133189 | 181078 | 181076 | 0 | 0 | 0 | 6147 | 3 | 0 | 0 |
| Make slice 2 view fixes (the-way-stage) | Claude Code | 62 | 26569 | 353680 | 123489 | 464631 | 0 | 0 | 0 | 35858 | 6 | 0 | 0 |
| Review the return step (the-way-stage) | Claude Code | 16 | 26603 | 167547 | 240212 | 228590 | 0 | 0 | 0 | 32043 | 5 | 46900 | 2 |
| Write D-302 change (the-way-stage) | Claude Code | 14 | 26591 | 82466 | 94709 | 83807 | 0 | 0 | 0 | 33635 | 10 | 0 | 0 |
| Make slice 3 counter reset (the-way-stage) | Claude Code | 88 | 26613 | 165556 | 211509 | 211507 | 0 | 0 | 0 | 14712 | 3 | 0 | 0 |
| Take the return step (the-way-stage) | Claude Code | 21 | 26588 | 148410 | 169464 | 158562 | 0 | 0 | 0 | 69402 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26453 | 26453 | 26453 | 15551 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 28 | 26590 | 300834 | 342999 | 342997 | 0 | 0 | 0 | 2398 | 2 | 58300 | 2 |
