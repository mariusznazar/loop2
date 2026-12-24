# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 368379 | 147352 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 176820 tokens, more than 150000 |
| 2 | 2 | 283333 | 113334 | fits | — |
| 3 | 7 | 330098 | 132040 | fits | — |
| 4 | 5 | 329052 | 131621 | fits | — |
| 5 | 6 | 330267 | 132107 | fits | — |
| 6 | 9 | 355999 | 142400 | fits | — |
| 7 | 3 | 306382 | 122553 | fits | — |
| 8 | 6 | 320141 | 128057 | fits | — |
| 9 | 7 | 318246 | 127299 | fits | — |
| 10 | 9 | 364167 | 145667 | fits | — |
| 11 | 8 | 355626 | 142251 | fits | — |
| 12 | 3 | 298081 | 119233 | fits | — |
| 13 | 3 | 283403 | 113362 | fits | — |
| 14 | 2 | 287889 | 115156 | fits | — |
| 15 | 3 | 295588 | 118236 | fits | — |
| 16 | 9 | 361169 | 144468 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 175643 tokens, more than 150000 |
| 17 | 3 | 276453 | 110582 | fits | — |
| 18 | 7 | 332139 | 132856 | fits | — |
| 19 | 4 | 329052 | 131621 | fits | — |
| 20 | 2 | 314931 | 125973 | fits | — |
| 21 | 2 | 343675 | 137470 | fits | — |
| 22 | 5 | 344889 | 137956 | fits | — |
| 23 | 3 | 348057 | 139223 | fits | — |
| 24 | 2 | 317203 | 126882 | fits | — |
| 25 | 4 | 342473 | 136990 | fits | — |
| 26 | 6 | 340003 | 136002 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 161280 tokens, more than 150000 |
| 27 | 4 | 290867 | 116347 | fits | — |
| 28 | 8 | 326630 | 130652 | fits | — |
| 29 | 4 | 326617 | 130647 | fits | — |
