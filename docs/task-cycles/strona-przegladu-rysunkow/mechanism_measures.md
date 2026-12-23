# Measures of the cycle run

- Calls in all: 1303
- Calls of the orchestrator: 213
- Calls of subagents: 1090
- Mean context per call: 179727
- Mean context per call of the orchestrator: 240816
- Share of the context in calls above 200000 tokens: 45.7%
- Context of the orchestrator's first call: 48646
- Context of the orchestrator's middle call: 326019
- Context of the orchestrator's last call: 257330
- Cache written, 5 minutes: 7831173
- Cache written, 1 hour: 836974
- Cache written again by the orchestrator: 257569
- Calls of the orchestrator with a cache write again: 1
- Cache written again by subagents: 985375
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 70e97f26-5f31-432a-8c77-b6d70c280dac | Claude Code | 213 | 48646 | 326019 | 257330 | 0 | 836974 | 257569 | 1 | 11089 | 8 | 6519 | 1 |
| Review slice 7: variant reader (the-way-stage) | Claude Code | 18 | 26355 | 125355 | 187047 | 175509 | 0 | 0 | 0 | 18098 | 3 | 0 | 0 |
| Execute slice 17: testing rules (the-way-stage) | Claude Code | 21 | 26453 | 134472 | 163438 | 151876 | 0 | 0 | 0 | 17532 | 3 | 0 | 0 |
| Design spec of drawings page (the-way-stage) | Claude Code | 24 | 26374 | 66394 | 200983 | 527535 | 0 | 0 | 0 | 18612 | 6 | 0 | 0 |
| Execute slice 1: PNG check (the-way-stage) | Claude Code | 74 | 26403 | 181574 | 224963 | 213401 | 0 | 0 | 0 | 12362 | 5 | 0 | 0 |
| Plan slices of drawings page (the-way-stage) | Claude Code | 24 | 26370 | 189610 | 347070 | 335532 | 0 | 0 | 0 | 18543 | 4 | 0 | 0 |
| Execute slice 16: styleguide rule (the-way-stage) | Claude Code | 92 | 26453 | 271328 | 346781 | 528433 | 0 | 193214 | 1 | 7007 | 3 | 0 | 0 |
| Execute slice 3: flame and dust marks (the-way-stage) | Claude Code | 39 | 26439 | 177634 | 201767 | 190205 | 0 | 0 | 0 | 4044 | 3 | 0 | 0 |
| Write foundation entries of plan (the-way-stage) | Claude Code | 17 | 26381 | 152163 | 175211 | 164309 | 0 | 0 | 0 | 93096 | 13 | 0 | 0 |
| Execute slice 6: motion frames (the-way-stage) | Claude Code | 54 | 26437 | 165675 | 208081 | 208079 | 0 | 0 | 0 | 23135 | 6 | 0 | 0 |
| Review slice 10: refusal test (the-way-stage) | Claude Code | 14 | 26358 | 140362 | 156654 | 145116 | 0 | 0 | 0 | 41088 | 4 | 0 | 0 |
| Review the return step (the-way-stage) | Claude Code | 14 | 26363 | 156356 | 171261 | 159723 | 0 | 0 | 0 | 32044 | 5 | 0 | 0 |
| Execute slice 15: page tests (the-way-stage) | Claude Code | 38 | 26446 | 174079 | 208379 | 196817 | 0 | 0 | 0 | 236 | 1 | 0 | 0 |
| Execute slice 9: build command (the-way-stage) | Claude Code | 27 | 26415 | 213652 | 230828 | 204413 | 0 | 0 | 0 | 35857 | 7 | 0 | 0 |
| Return step of the cycle (the-way-stage) | Claude Code | 29 | 26411 | 232824 | 262667 | 251129 | 0 | 0 | 0 | 82227 | 15 | 0 | 0 |
| Execute slice 13: the page (the-way-stage) | Claude Code | 35 | 26398 | 288604 | 329166 | 917020 | 0 | 599392 | 2 | 24557 | 1 | 0 | 0 |
| Review slice 9: build command (the-way-stage) | Claude Code | 17 | 26357 | 138699 | 179934 | 168396 | 0 | 0 | 0 | 16954 | 1 | 0 | 0 |
| Execute slice 5: list of drawings (the-way-stage) | Claude Code | 21 | 26420 | 214021 | 244579 | 233677 | 0 | 0 | 0 | 27823 | 4 | 0 | 0 |
| Execute slice 14: credits and message (the-way-stage) | Claude Code | 61 | 26436 | 160954 | 195584 | 184022 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 26280 | 26280 | 26280 | 15378 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Execute slice 18: skill and README (the-way-stage) | Claude Code | 23 | 26459 | 103483 | 116181 | 104619 | 0 | 0 | 0 | 10914 | 2 | 0 | 0 |
| Execute slice 12: local server (the-way-stage) | Claude Code | 33 | 26440 | 141890 | 165785 | 154223 | 0 | 0 | 0 | 12128 | 4 | 0 | 0 |
| Execute slice 7: variant reader (the-way-stage) | Claude Code | 51 | 26437 | 174822 | 208596 | 197034 | 0 | 0 | 0 | 13904 | 2 | 0 | 0 |
| Execute slice 11: build guard (the-way-stage) | Claude Code | 39 | 26434 | 146166 | 166399 | 154837 | 0 | 0 | 0 | 9810 | 4 | 0 | 0 |
| Execute slice 8: drawing unit (the-way-stage) | Claude Code | 17 | 26409 | 193533 | 229420 | 217882 | 0 | 0 | 0 | 57556 | 3 | 0 | 0 |
| Review slice 12: local server (the-way-stage) | Claude Code | 9 | 26348 | 131128 | 144502 | 132964 | 0 | 0 | 0 | 16652 | 1 | 0 | 0 |
| Execute slice 4: pixel comparison (the-way-stage) | Claude Code | 133 | 26442 | 167302 | 232708 | 221146 | 0 | 0 | 0 | 9923 | 3 | 0 | 0 |
| Review spec of drawings page (the-way-stage) | Claude Code | 16 | 26378 | 210086 | 55249 | 396884 | 0 | 0 | 0 | 16445 | 3 | 0 | 0 |
| Review the whole change (the-way-stage) | Claude Code | 41 | 26388 | 173538 | 255394 | 777647 | 0 | 192769 | 1 | 114546 | 6 | 4072 | 2 |
| Execute slice 9: build command (the-way-stage) | Claude Code | 0 | unknown | unknown | unknown | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Execute slice 10: refusal test (the-way-stage) | Claude Code | 29 | 26433 | 132684 | 154544 | 142982 | 0 | 0 | 0 | 2930 | 3 | 0 | 0 |
| Review slice 1: PNG check (the-way-stage) | Claude Code | 16 | 26380 | 159886 | 179774 | 168872 | 0 | 0 | 0 | 38529 | 2 | 0 | 0 |
| Execute slice 2: stage landscape (the-way-stage) | Claude Code | 63 | 26396 | 169019 | 203075 | 191513 | 0 | 0 | 0 | 564 | 2 | 0 | 0 |
