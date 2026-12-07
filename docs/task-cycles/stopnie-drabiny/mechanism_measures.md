# Measures of the cycle run

- Calls in all: 2054
- Calls of the orchestrator: 214
- Calls of subagents: 1840
- Mean context per call: 233819
- Mean context per call of the orchestrator: 321309
- Share of the context in calls above 200000 tokens: 80.3%
- Context of the orchestrator's first call: 47387
- Context of the orchestrator's middle call: 322779
- Context of the orchestrator's last call: 567422
- Cache written, 5 minutes: 7915876
- Cache written, 1 hour: 2321144
- Cache written again by the orchestrator: 1775760
- Calls of the orchestrator with a cache write again: 6
- Cache written again by subagents: 1098032
- Calls of subagents with a cache write again: 4

## Agents

| Agent | Tool | Calls | First call | Middle call | Last call | Cache written, 5 minutes | Cache written, 1 hour | Cache written again | Calls with a cache write again | Decision log bytes | Decision log reads | Decision index bytes | Decision index reads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| orchestrator 9f32a51f-f747-4d9e-8c72-0c04db678cb8 | Claude Code | 214 | 47387 | 322779 | 567422 | 0 | 2321144 | 1775760 | 6 | 12176 | 10 | 1862 | 1 |
| Review of the return step (the-way-stage) | Claude Code | 33 | 26171 | 75575 | 128905 | 117559 | 0 | 0 | 0 | 34475 | 6 | 0 | 0 |
| Executor slice 3 mountHints comment (the-way-stage) | Claude Code | 22 | 25999 | 163104 | 229417 | 218048 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Return step of the cycle (the-way-stage) | Claude Code | 40 | 26171 | 134038 | 176070 | 164724 | 0 | 0 | 0 | 84915 | 13 | 0 | 0 |
| Executor slice 18 maps-screen test (the-way-stage) | Claude Code | 15 | 26156 | 59600 | 72711 | 61342 | 0 | 0 | 0 | 216 | 1 | 0 | 0 |
| Correction 1 for the remarks (the-way-stage) | Claude Code | 70 | 26185 | 224193 | 379133 | 379131 | 0 | 0 | 0 | 76911 | 14 | 25103 | 2 |
| Foundation entries rows 1, 2, 4 (the-way-stage) | Claude Code | 33 | 25988 | 114536 | 138828 | 138826 | 0 | 0 | 0 | 83543 | 21 | 146 | 1 |
| model probe 1 (the-way-stage) | Claude Code | 1 | 25742 | 25742 | 25742 | 25740 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Executor slice 8 bandages (the-way-stage) | Claude Code | 243 | 26007 | 356244 | 504480 | 492896 | 0 | 0 | 0 | 51024 | 4 | 0 | 0 |
| Executor slice 17 decisions and skill (the-way-stage) | Claude Code | 40 | 26122 | 124181 | 160557 | 160555 | 0 | 0 | 0 | 71996 | 19 | 0 | 0 |
| Executor slice 14 map-catalog test (the-way-stage) | Claude Code | 41 | 26124 | 147267 | 293726 | 282357 | 0 | 0 | 0 | 2588 | 2 | 0 | 0 |
| Review of the whole change (the-way-stage) | Claude Code | 92 | 26143 | 266857 | 376856 | 729170 | 0 | 352316 | 1 | 14281 | 6 | 21945 | 2 |
| Executor slice 16 character-skills test (the-way-stage) | Claude Code | 21 | 26117 | 123368 | 234998 | 234996 | 0 | 0 | 0 | 9597 | 2 | 0 | 0 |
| Executor slice 15 end-window test (the-way-stage) | Claude Code | 27 | 26129 | 185792 | 257883 | 246514 | 0 | 0 | 0 | 4880 | 3 | 0 | 0 |
| Executor slice 5 Pustkowie (the-way-stage) | Claude Code | 138 | 25969 | 260011 | 343912 | 332566 | 0 | 0 | 0 | 43439 | 7 | 0 | 0 |
| Executor slice 11 wataha final run (the-way-stage) | Claude Code | 83 | 26145 | 190137 | 245749 | 245747 | 0 | 0 | 0 | 40274 | 3 | 0 | 0 |
| Executor slice 12 map-lines test (the-way-stage) | Claude Code | 32 | 26108 | 73462 | 261223 | 259541 | 0 | 0 | 0 | 18947 | 4 | 0 | 0 |
| Plan task stopnie-drabiny (the-way-stage) | Claude Code | 113 | 26021 | 430492 | 606348 | 606346 | 0 | 0 | 0 | 76229 | 13 | 73578 | 1 |
| Executor slice 4 Las wyreb rungs (the-way-stage) | Claude Code | 132 | 25990 | 234345 | 324801 | 324799 | 0 | 0 | 0 | 40315 | 8 | 0 | 0 |
| Executor slice 10 Martwa strefa and jar (the-way-stage) | Claude Code | 127 | 26110 | 256148 | 327581 | 316235 | 0 | 0 | 0 | 41770 | 5 | 0 | 0 |
| Executor slice 6 Pustkowie rungs (the-way-stage) | Claude Code | 128 | 25988 | 257269 | 338699 | 327353 | 0 | 0 | 0 | 43363 | 5 | 0 | 0 |
| Executor slice 11 wataha final run (the-way-stage) | Claude Code | 25 | 26109 | 88940 | 121954 | 110608 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Review of correction 1 (the-way-stage) | Claude Code | 32 | 26209 | 94773 | 116651 | 105305 | 0 | 0 | 0 | 31198 | 15 | 0 | 0 |
| Executor slice 13 catalog-lines test (the-way-stage) | Claude Code | 41 | 26097 | 229311 | 288274 | 276905 | 0 | 0 | 0 | 10461 | 2 | 0 | 0 |
| Executor slice 9 Ucisk price (the-way-stage) | Claude Code | 91 | 26072 | 240073 | 284890 | 273544 | 0 | 0 | 0 | 20420 | 10 | 0 | 0 |
| Executor slice 7 Zbocze rungs (the-way-stage) | Claude Code | 117 | 25998 | 236698 | 298345 | 1032715 | 0 | 745716 | 3 | 4459 | 4 | 0 | 0 |
| Executor slice 1 heading space (the-way-stage) | Claude Code | 37 | 26007 | 112016 | 133723 | 133721 | 0 | 0 | 0 | 10354 | 2 | 0 | 0 |
| Executor slice 2 styleguide D-482 (the-way-stage) | Claude Code | 20 | 25989 | 189827 | 202930 | 191561 | 0 | 0 | 0 | 11029 | 2 | 0 | 0 |
| Fix 1 for review findings (the-way-stage) | Claude Code | 46 | 26148 | 94307 | 127074 | 127072 | 0 | 0 | 0 | 41248 | 13 | 0 | 0 |
