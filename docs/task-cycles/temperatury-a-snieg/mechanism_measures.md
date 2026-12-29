# Measures of the cycle run

- Calls in all: 305
- Calls of the orchestrator: 82
- Calls of subagents: 223
- Mean context per call: 213176
- Mean context per call of the orchestrator: 199861
- Share of the context in calls above 200000 tokens: 70.3%
- Context of the orchestrator's first call: 49365
- Context of the orchestrator's middle call: 200132
- Context of the orchestrator's last call: 289883
- Cache written, 5 minutes: 958710
- Cache written, 1 hour: 1604773
- Cache written again by the orchestrator: 124658
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 207967
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 462bb0e6-76ff-4667-a44f-736702336f8b | Claude Code | 82 | 49365 | 200132 | 289883 | 0 | 390997 | 124658 | 1 | 73429 | 14 | 6155 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26458 | 26458 | 26458 | 14836 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review of the whole change (the-way-stage) | Claude Code | 46 | 26612 | 186336 | 285694 | 820218 | 0 | 207967 | 1 | 85089 | 11 | 88093 | 3 |
| author: temperatures and freezing (the-way-author) | Claude Code | 168 | 26646 | 357832 | 154753 | 0 | 1213776 | 0 | 0 | 303935 | 40 | 0 | 0 |
| review of the merge (the-way-stage) | Claude Code | 8 | 26635 | 127964 | 134558 | 123656 | 0 | 0 | 0 | 21900 | 1 | 0 | 0 |
