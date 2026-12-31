# Measures of the cycle run

- Calls in all: 220
- Calls of the orchestrator: 64
- Calls of subagents: 156
- Mean context per call: 197329
- Mean context per call of the orchestrator: 188250
- Share of the context in calls above 200000 tokens: 65.3%
- Context of the orchestrator's first call: 51581
- Context of the orchestrator's middle call: 188813
- Context of the orchestrator's last call: 272665
- Cache written, 5 minutes: 883527
- Cache written, 1 hour: 1305754
- Cache written again by the orchestrator: 139819
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 50979
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 00cc5a7f-0206-47d1-a4cb-39f3382569ed | Claude Code | 64 | 51581 | 188813 | 272665 | 0 | 390771 | 139819 | 1 | 16474 | 7 | 0 | 0 |
| review of return step (the-way-stage) | Claude Code | 9 | 26672 | 78623 | 97465 | 85843 | 0 | 0 | 0 | 45782 | 4 | 0 | 0 |
| author: zasady-z-kafelka (the-way-author) | Claude Code | 89 | 26716 | 102392 | 254342 | 0 | 914983 | 0 | 0 | 94721 | 18 | 0 | 0 |
| review of whole change (the-way-stage) | Claude Code | 50 | 26670 | 353094 | 267509 | 662837 | 0 | 50979 | 1 | 95555 | 14 | 42711 | 3 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26590 | 26590 | 26590 | 26588 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of merge with main (the-way-stage) | Claude Code | 7 | 26684 | 74494 | 119881 | 108259 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
