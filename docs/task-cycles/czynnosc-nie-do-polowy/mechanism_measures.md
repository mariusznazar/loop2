# Measures of the cycle run

- Calls in all: 246
- Calls of the orchestrator: 77
- Calls of subagents: 169
- Mean context per call: 199455
- Mean context per call of the orchestrator: 186211
- Share of the context in calls above 200000 tokens: 66.6%
- Context of the orchestrator's first call: 51775
- Context of the orchestrator's middle call: 181249
- Context of the orchestrator's last call: 252745
- Cache written, 5 minutes: 960204
- Cache written, 1 hour: 1291530
- Cache written again by the orchestrator: 112752
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 331393
- Calls of subagents with a cache write again: 1

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator b9776aa8-2bd4-4073-8859-679b12d2c2ce | Claude Code | 77 | 51775 | 181249 | 252745 | 0 | 343065 | 112752 | 1 | 21382 | 3 | 0 | 0 |
| review whole change (the-way-stage) | Claude Code | 26 | 26559 | 301935 | 360623 | 680392 | 0 | 331393 | 1 | 69691 | 8 | 41659 | 2 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26447 | 26447 | 26447 | 14825 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| review return step (the-way-stage) | Claude Code | 11 | 26565 | 89253 | 139354 | 127732 | 0 | 0 | 0 | 12552 | 4 | 0 | 0 |
| review merge of main (the-way-stage) | Claude Code | 18 | 26584 | 122365 | 148157 | 137255 | 0 | 0 | 0 | 6723 | 2 | 0 | 0 |
| author czynnosc-nie-do-polowy (the-way-author) | Claude Code | 113 | 26599 | 345831 | 252863 | 0 | 948465 | 0 | 0 | 162410 | 21 | 0 | 0 |
