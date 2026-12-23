# Measures of the cycle run

- Calls in all: 182
- Calls of the orchestrator: 38
- Calls of subagents: 144
- Mean context per call: 198371
- Mean context per call of the orchestrator: 165015
- Share of the context in calls above 200000 tokens: 60.5%
- Context of the orchestrator's first call: 48548
- Context of the orchestrator's middle call: 171545
- Context of the orchestrator's last call: 215182
- Cache written, 5 minutes: 727040
- Cache written, 1 hour: 1125796
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 102693
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 5fe4febe-5a73-4e84-add9-ce10a17e8e1b | Claude Code | 38 | 48548 | 171545 | 215182 | 0 | 193469 | 0 | 0 | 921 | 3 | 5151 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26288 | 26288 | 26288 | 14750 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of the return step (the-way-stage) | Claude Code | 10 | 26437 | 73968 | 99494 | 87956 | 0 | 0 | 0 | 8838 | 2 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 34 | 26421 | 356309 | 186933 | 624334 | 0 | 102693 | 1 | 138821 | 12 | 36664 | 2 |
| author: four screen defects (the-way-author) | Claude Code | 99 | 26431 | 307032 | 233041 | 0 | 932327 | 0 | 0 | 105179 | 18 | 0 | 0 |
