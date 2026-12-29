# Measures of the cycle run

- Calls in all: 124
- Calls of the orchestrator: 33
- Calls of subagents: 91
- Mean context per call: 173867
- Mean context per call of the orchestrator: 151916
- Share of the context in calls above 200000 tokens: 50.8%
- Context of the orchestrator's first call: 50982
- Context of the orchestrator's middle call: 165014
- Context of the orchestrator's last call: 189066
- Cache written, 5 minutes: 308647
- Cache written, 1 hour: 434311
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 0
- Calls of subagents with a cache write again: 0

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 880df729-2f20-4fea-819e-ff3d8bf78429 | Claude Code | 33 | 50982 | 165014 | 189066 | 0 | 166304 | 0 | 0 | 38500 | 3 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 17 | 26540 | 186951 | 214774 | 203152 | 0 | 0 | 0 | 40159 | 5 | 36543 | 2 |
| review of the return step (the-way-stage) | Claude Code | 8 | 26547 | 61968 | 102302 | 90680 | 0 | 0 | 0 | 24932 | 2 | 0 | 0 |
| author of manual test start (the-way-author) | Claude Code | 65 | 26591 | 220228 | 279677 | 0 | 268007 | 0 | 0 | 57973 | 11 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26437 | 26437 | 26437 | 14815 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
