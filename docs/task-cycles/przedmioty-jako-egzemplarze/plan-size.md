# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 6 | 212417 | 84967 | fits | — |
| 2 | 9 | 354819 | 141928 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 227676 tokens, more than 150000 |
| 3 | 2 | 183880 | 73552 | fits | — |
| 4 | 6 | 275244 | 110098 | fits | — |
| 5 | 10 | 335298 | 134120 | fits | — |
| 6 | 7 | 244719 | 97888 | fits | — |
| 7 | 3 | 155595 | 62238 | fits | — |
| 8 | 7 | 317115 | 126846 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 212984 tokens, more than 150000 |
| 9 | 9 | 285324 | 114130 | fits | — |
| 10 | 4 | 351044 | 140418 | fits by ranges of tests/view/world-area.test.mjs | counted whole it reads about 160745 tokens, more than 150000 |
| 11 | 5 | 374250 | 149700 | fits | — |
| 12 | 4 | 353227 | 141291 | fits | — |
| 13 | 4 | 365222 | 146089 | fits | — |
| 14 | 2 | 140407 | 56163 | fits | — |
