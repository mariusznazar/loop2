# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 209109 | 83644 | fits | — |
| 2 | 6 | 335942 | 134377 | fits | — |
| 3 | 5 | 339810 | 135924 | fits | — |
| 4 | 7 | 343230 | 137292 | fits | — |
| 5 | 7 | 347356 | 138943 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 171564 tokens, more than 150000 |
| 6 | 8 | 356302 | 142521 | fits | — |
| 7 | 4 | 338050 | 135220 | fits by ranges of tests/view/icons.test.mjs | counted whole it reads about 153684 tokens, more than 150000 |
| 8 | 4 | 126659 | 50664 | fits | — |
| 9 | 10 | 316899 | 126760 | fits | — |
| 10 | 6 | 310458 | 124184 | fits | — |
| 11 | 10 | 313432 | 125373 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 174519 tokens, more than 150000 |
| 12 | 10 | 310159 | 124064 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 206295 tokens, more than 150000 |
| 13 | 6 | 214991 | 85997 | fits | — |
| 14 | 6 | 221521 | 88609 | fits | — |
| 15 | 7 | 233762 | 93505 | fits | — |
| 16 | 6 | 175427 | 70171 | fits | — |
| 17 | 1 | 154442 | 61777 | fits | — |
| 18 | 5 | 361079 | 144432 | fits by ranges of src/browser/styles.css | counted whole it reads about 177828 tokens, more than 150000 |
| 19 | 2 | 316687 | 126675 | fits | — |
| 20 | 5 | 364969 | 145988 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 174174 tokens, more than 150000 |
| 21 | 2 | 324561 | 129825 | fits | — |
| 22 | 4 | 354181 | 141673 | fits | — |
| 23 | 3 | 320852 | 128341 | fits | — |
| 24 | 2 | 315546 | 126219 | fits | — |
| 25a | 2 | 174864 | 69946 | fits | — |
| 25b | 5 | 343766 | 137507 | fits | — |
