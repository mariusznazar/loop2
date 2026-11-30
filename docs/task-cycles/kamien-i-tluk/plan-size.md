# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 339051 | 135621 | fits | — |
| 2 | 8 | 346418 | 138568 | fits by ranges of tests/view/icons.test.mjs | counted whole it reads about 150578 tokens, more than 150000 |
| 3 | 5 | 286609 | 114644 | fits | — |
| 4 | 10 | 338868 | 135548 | fits | — |
| 5 | 5 | 246350 | 98540 | fits | — |
| 6 | 5 | 320245 | 128098 | fits | — |
| 7 | 5 | 215924 | 86370 | fits | — |
| 8 | 3 | 304704 | 121882 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 154101 tokens, more than 150000 |
| 9 | 2 | 321202 | 128481 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 169776 tokens, more than 150000 |
| 10 | 1 | 354115 | 141646 | fits | — |
| 11 | 6 | 190881 | 76353 | fits | — |
| 12 | 9 | 309709 | 123884 | fits | — |
| 13 | 4 | 164577 | 65831 | fits | — |
| 14 | 9 | 272786 | 109115 | fits | — |
| 15 | 10 | 303524 | 121410 | fits | — |
| 16 | 3 | 236278 | 94512 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 172258 tokens, more than 150000 |
| 17 | 6 | 374339 | 149736 | fits | — |
| 18 | 10 | 356481 | 142593 | fits | — |
| 19 | 2 | 362022 | 144809 | fits | — |
| 20 | 2 | 222925 | 89170 | fits | — |
| 21 | 4 | 349001 | 139601 | fits | — |
| 22 | 4 | 359965 | 143986 | fits by ranges of tests/view/map-catalog.test.mjs | counted whole it reads about 152330 tokens, more than 150000 |
| 23 | 4 | 350351 | 140141 | fits | — |
| 24 | 2 | 342516 | 137007 | fits by ranges of tests/view/chronicle.test.mjs | counted whole it reads about 152575 tokens, more than 150000 |
| 25 | 5 | 372796 | 149119 | fits | — |
| 26 | 1 | 299053 | 119622 | fits | — |
| 27 | 5 | 251503 | 100602 | fits | — |
| 28 | 4 | 265749 | 106300 | fits | — |
