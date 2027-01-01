# Measures of the cycle run

- Calls in all: 410
- Calls of the orchestrator: 87
- Calls of subagents: 323
- Mean context per call: 188112
- Mean context per call of the orchestrator: 221857
- Share of the context in calls above 200000 tokens: 59.4%
- Context of the orchestrator's first call: 49919
- Context of the orchestrator's middle call: 225906
- Context of the orchestrator's last call: 322850
- Cache written, 5 minutes: 3415734
- Cache written, 1 hour: 300897
- Cache written again by the orchestrator: 0
- Calls of the orchestrator with a cache write again: 0
- Cache written again by subagents: 1142578
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 6a5f586e-1c6f-482a-b86b-1443ab36b918 | Claude Code | 87 | 49919 | 225906 | 322850 | 0 | 300897 | 0 | 0 | 17929 | 4 | 0 | 0 |
| Slice 3: reason and remarks (the-way-stage) | Claude Code | 40 | 26604 | 281594 | 334739 | 323117 | 0 | 0 | 0 | 25177 | 2 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26511 | 26511 | 26511 | 14889 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review slice 2 (the-way-stage) | Claude Code | 23 | 26618 | 182080 | 206129 | 194507 | 0 | 0 | 0 | 10684 | 1 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 38 | 26619 | 44172 | 149587 | 847514 | 0 | 354403 | 1 | 197168 | 19 | 37872 | 2 |
| Slice 1: scene journey fight (the-way-stage) | Claude Code | 57 | 26604 | 177755 | 242420 | 230798 | 0 | 0 | 0 | 41364 | 4 | 0 | 0 |
| Return step of the change (the-way-stage) | Claude Code | 16 | 26618 | 121485 | 157850 | 146228 | 0 | 0 | 0 | 43702 | 7 | 0 | 0 |
| Measure base-side behaviour (the-way-stage) | Claude Code | 31 | 26603 | 155978 | 181587 | 169965 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Slice 2: journey rules and data (the-way-stage) | Claude Code | 65 | 26604 | 212144 | 326036 | 1102589 | 0 | 788175 | 3 | 50117 | 12 | 0 | 0 |
| Write foundation entries (the-way-stage) | Claude Code | 21 | 26603 | 101386 | 124520 | 112898 | 0 | 0 | 0 | 95919 | 14 | 0 | 0 |
| Plan the three slices (the-way-stage) | Claude Code | 31 | 26614 | 164832 | 284131 | 273229 | 0 | 0 | 0 | 60051 | 9 | 0 | 0 |
