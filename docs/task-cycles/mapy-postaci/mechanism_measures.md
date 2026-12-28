# Measures of the cycle run

- Calls in all: 222
- Calls of the orchestrator: 45
- Calls of subagents: 177
- Mean context per call: 204018
- Mean context per call of the orchestrator: 174111
- Share of the context in calls above 200000 tokens: 64.4%
- Context of the orchestrator's first call: 49165
- Context of the orchestrator's middle call: 177162
- Context of the orchestrator's last call: 227036
- Cache written, 5 minutes: 956068
- Cache written, 1 hour: 923801
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 215892
- Calls of subagents with a cache write again: 2

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator d5b2433e-ced4-4423-9df2-de05778d2485 | Claude Code | 45 | 49165 | 177162 | 227036 | 0 | 204673 | 0 | 0 | 622 | 3 | 5157 | 1 |
| author: maps screen per character (the-way-author) | Claude Code | 116 | 26589 | 231566 | 365552 | 0 | 719128 | 0 | 0 | 59145 | 19 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 42 | 26549 | 113119 | 197556 | 752492 | 0 | 215892 | 2 | 118932 | 9 | 41846 | 3 |
| review of the return step (the-way-stage) | Claude Code | 18 | 26569 | 182448 | 200392 | 188770 | 0 | 0 | 0 | 32309 | 4 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26428 | 26428 | 26428 | 14806 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
