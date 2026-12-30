# Measures of the cycle run

- Calls in all: 108
- Calls of the orchestrator: 28
- Calls of subagents: 80
- Mean context per call: 171976
- Mean context per call of the orchestrator: 154737
- Share of the context in calls above 200000 tokens: 51.7%
- Context of the orchestrator's first call: 51539
- Context of the orchestrator's middle call: 160486
- Context of the orchestrator's last call: 203480
- Cache written, 5 minutes: 508233
- Cache written, 1 hour: 782863
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 62774
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator fd419bab-7bd7-4d92-82f6-8ffe4159dcaf | Claude Code | 28 | 51539 | 160486 | 203480 | 0 | 181769 | 0 | 0 | 44862 | 7 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26586 | 26586 | 26586 | 15684 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 24 | 26719 | 362480 | 89819 | 492549 | 0 | 62774 | 1 | 54354 | 6 | 173920 | 3 |
| author: stars in night sky (the-way-author) | Claude Code | 55 | 26757 | 162070 | 258547 | 0 | 601094 | 0 | 0 | 141732 | 18 | 0 | 0 |
