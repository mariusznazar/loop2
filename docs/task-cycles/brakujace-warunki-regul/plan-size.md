# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 6 | 307618 | 123048 | fits | — |
| 2 | 1 | 147038 | 58816 | fits | — |
| 3 | 1 | 151102 | 60441 | fits | — |
| 4 | 10 | 326179 | 130472 | fits | — |
| 5 | 10 | 316179 | 126472 | fits | — |
| 6 | 7 | 349344 | 139738 | fits by ranges of tests/view/world-area.test.mjs | counted whole it reads about 160975 tokens, more than 150000 |
| 7 | 7 | 244478 | 97792 | fits | — |
| 8 | 8 | 352518 | 141008 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 228340 tokens, more than 150000 |
| 9 | 6 | 371134 | 148454 | fits | — |
| 10 | 8 | 311303 | 124522 | fits | — |
| 11 | 7 | 316090 | 126436 | fits | — |
| 12 | 5 | 338903 | 135562 | fits | — |
| 13 | 5 | 364058 | 145624 | fits | — |
| 14 | 10 | 361885 | 144754 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 232522 tokens, more than 150000 |
| 15 | 10 | 346404 | 138562 | fits | — |
| 16 | 6 | 373820 | 149528 | fits by ranges of tests/view/chronicle.test.mjs | counted whole it reads about 167716 tokens, more than 150000 |
| 17 | 5 | 361156 | 144463 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 176263 tokens, more than 150000 |
| 18 | 7 | 358512 | 143405 | fits by ranges of tests/view/rule-editing.test.mjs | counted whole it reads about 157916 tokens, more than 150000 |
| 19 | 10 | 362972 | 145189 | fits | — |
| 20 | 6 | 251507 | 100603 | fits | — |
| 21 | 6 | 320112 | 128045 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 167747 tokens, more than 150000 |
| 22 | 4 | 199610 | 79844 | fits | — |
| 23 | 3 | 155219 | 62088 | fits | — |
