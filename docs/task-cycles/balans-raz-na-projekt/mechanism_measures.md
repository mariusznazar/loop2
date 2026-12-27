# Measures of the cycle run

- Calls in all: 113
- Calls of the orchestrator: 43
- Calls of subagents: 70
- Mean context per call: 167714
- Mean context per call of the orchestrator: 169238
- Share of the context in calls above 200000 tokens: 51.3%
- Context of the orchestrator's first call: 49164
- Context of the orchestrator's middle call: 165726
- Context of the orchestrator's last call: 213422
- Cache written, 5 minutes: 310743
- Cache written, 1 hour: 439408
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 38668dbb-2c59-4cdc-b002-338d97d2a549 | Claude Code | 43 | 49164 | 165726 | 213422 | 0 | 191216 | 0 | 0 | 41526 | 6 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26446 | 26446 | 26446 | 26444 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review-whole (the-way-stage) | Claude Code | 16 | 26603 | 155808 | 208816 | 208814 | 0 | 0 | 0 | 40900 | 6 | 47127 | 3 |
| review-return (the-way-stage) | Claude Code | 9 | 26613 | 71293 | 87107 | 75485 | 0 | 0 | 0 | 38629 | 7 | 0 | 0 |
| author: balance once per project (the-way-author) | Claude Code | 44 | 26647 | 212445 | 259862 | 0 | 248192 | 0 | 0 | 69164 | 24 | 0 | 0 |
