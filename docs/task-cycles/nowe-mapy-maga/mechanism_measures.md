# Measures of the cycle run

- Calls in all: 247
- Calls of the orchestrator: 55
- Calls of subagents: 192
- Mean context per call: 222080
- Mean context per call of the orchestrator: 226172
- Share of the context in calls above 200000 tokens: 78.8%
- Context of the orchestrator's first call: 49995
- Context of the orchestrator's middle call: 235283
- Context of the orchestrator's last call: 288665
- Cache written, 5 minutes: 680015
- Cache written, 1 hour: 2553231
- Cache written again by the orchestrator: 874912
- Calls of the orchestrator with a cache write again: 4
- Cache written again by subagents: 491277
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 544a92c2-59f7-4c49-bef5-61822985f200 | Claude Code | 55 | 49995 | 235283 | 288665 | 0 | 1141721 | 874912 | 4 | 72028 | 9 | 0 | 0 |
| Author of five mage maps (the-way-author) | Claude Code | 165 | 26814 | 172289 | 211670 | 0 | 1411510 | 169997 | 1 | 217258 | 31 | 2072 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26611 | 26611 | 26611 | 26609 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 26 | 26749 | 294796 | 343028 | 653406 | 0 | 321280 | 1 | 58135 | 7 | 31324 | 2 |
