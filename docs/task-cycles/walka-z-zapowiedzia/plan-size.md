# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | fits | — |
| 2 | 0 | 0 | 0 | fits | — |
| 3 | 0 | 0 | 0 | fits | — |
| 4 | 0 | 0 | 0 | fits | — |
| 5 | 0 | 0 | 0 | fits | — |
| 6 | 0 | 0 | 0 | fits | — |
| 7 | 0 | 0 | 0 | fits | — |
| 8 | 0 | 0 | 0 | fits | — |
| 15 | 0 | 0 | 0 | fits | — |
| 32 | 0 | 0 | 0 | fits | — |
| 34 | 4 | 251960 | 100784 | fits | — |
| 35 | 8 | 195708 | 78284 | fits | — |
| 36 | 7 | 291863 | 116746 | fits | — |
| 44 | 8 | 250939 | 100376 | fits | — |
| 37 | 10 | 347442 | 138977 | fits | — |
| 38 | 5 | 257594 | 103038 | fits | — |
| 39 | 2 | 178411 | 71365 | fits | — |
| 40 | 2 | 257341 | 102937 | fits | — |
| 9 | 9 | 336979 | 134792 | fits by ranges of tests/sim/reference-programs.mjs | counted whole it reads about 168515 tokens, more than 150000 |
| 10 | 6 | 206733 | 82694 | fits | — |
| 11 | 10 | 319365 | 127746 | fits | — |
| 12 | 7 | 283855 | 113542 | fits | — |
| 13 | 3 | 334604 | 133842 | fits | — |
| 45 | 7 | 222827 | 89131 | fits | — |
| 14 | 3 | 241171 | 96469 | fits | — |
| 41 | 3 | 324400 | 129760 | fits | — |
| 16 | 5 | 362986 | 145195 | fits | — |
| 17 | 8 | 356802 | 142721 | fits by ranges of src/browser/sim/data/actions.ts | counted whole it reads about 155355 tokens, more than 150000 |
| 22 | 4 | 352470 | 140988 | fits by ranges of src/browser/drawings/drawings-list.ts | counted whole it reads about 152087 tokens, more than 150000 |
| 23 | 5 | 343011 | 137205 | fits | — |
| 24 | 6 | 360325 | 144130 | fits | — |
| 42 | 10 | 338764 | 135506 | fits | — |
| 25 | 5 | 368688 | 147476 | fits | — |
| 26 | 6 | 351870 | 140748 | fits by ranges of src/browser/view/rule-panel.tsx | counted whole it reads about 150698 tokens, more than 150000 |
| 43 | 5 | 364230 | 145692 | fits by ranges of src/browser/view/rule-row.tsx | counted whole it reads about 153958 tokens, more than 150000 |
| 27 | 7 | 351792 | 140717 | fits by ranges of src/browser/view/rule-row.tsx | counted whole it reads about 151579 tokens, more than 150000 |
| 28 | 2 | 358814 | 143526 | fits | — |
| 46 | 4 | 360678 | 144272 | fits by ranges of tests/view/map-catalog.test.mjs | counted whole it reads about 157840 tokens, more than 150000 |
| 47 | 3 | 349464 | 139786 | fits | — |
| 29 | 2 | 348633 | 139454 | fits | — |
| 48 | 2 | 348754 | 139502 | fits | — |
| 30 | 3 | 356019 | 142408 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 177971 tokens, more than 150000 |
| 31 | 5 | 345800 | 138320 | fits by ranges of tests/view/drawings-list.test.mjs | counted whole it reads about 152391 tokens, more than 150000 |
| 18 | 7 | 327650 | 131060 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 161476 tokens, more than 150000 |
| 19 | 7 | 355156 | 142063 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 232492 tokens, more than 150000 |
| 20 | 8 | 315953 | 126382 | fits | — |
| 21 | 3 | 316389 | 126556 | fits | — |
| 33 | 6 | 293251 | 117301 | fits | — |
