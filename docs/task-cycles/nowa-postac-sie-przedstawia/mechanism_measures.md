# Measures of the cycle run

- Calls in all: 267
- Calls of the orchestrator: 65
- Calls of subagents: 202
- Mean context per call: 200576
- Mean context per call of the orchestrator: 192954
- Share of the context in calls above 200000 tokens: 67.7%
- Context of the orchestrator's first call: 51251
- Context of the orchestrator's middle call: 193645
- Context of the orchestrator's last call: 268386
- Cache written, 5 minutes: 1835963
- Cache written, 1 hour: 1416275
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 860947
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 5c7222a9-2503-4f38-bf45-e116521d73f4 | Claude Code | 65 | 51251 | 193645 | 268386 | 0 | 246675 | 0 | 0 | 13347 | 7 | 2785 | 1 |
| review of the merge (the-way-stage) | Claude Code | 13 | 26581 | 130393 | 163751 | 152129 | 0 | 0 | 0 | 27519 | 2 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 55 | 26528 | 185860 | 309519 | 1505816 | 0 | 860947 | 4 | 117830 | 12 | 72038 | 3 |
| review of the return step (the-way-stage) | Claude Code | 13 | 26547 | 148804 | 174808 | 163186 | 0 | 0 | 0 | 66617 | 5 | 0 | 0 |
| author: new character window (the-way-author) | Claude Code | 120 | 26572 | 175146 | 141801 | 0 | 1169600 | 0 | 0 | 218811 | 22 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26454 | 26454 | 26454 | 14832 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
