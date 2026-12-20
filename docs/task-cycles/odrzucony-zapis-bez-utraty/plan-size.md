# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 147558 | 59024 | fits | — |
| 2 | 8 | 319074 | 127630 | fits | — |
| 3 | 1 | 280037 | 112015 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 191499 tokens, more than 150000 |
| 4 | 1 | 212477 | 84991 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 177869 tokens, more than 150000 |
| 5 | 4 | 283599 | 113440 | fits | — |
| 6 | 1 | 251681 | 100673 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 179333 tokens, more than 150000 |
| 7 | 5 | 225099 | 90040 | fits | — |
| 8 | 3 | 275499 | 110200 | fits | — |
| 9 | 3 | 146970 | 58788 | fits | — |
| 10 | 7 | 174039 | 69616 | fits | — |
| 11 | 5 | 219039 | 87616 | fits | — |
| 12 | 3 | 336906 | 134763 | fits | — |
| 13 | 3 | 352679 | 141072 | fits | — |
| 14 | 2 | 339271 | 135709 | fits | — |
| 15 | 2 | 182004 | 72802 | fits by ranges of tests/http.test.mjs | counted whole it reads about 164658 tokens, more than 150000 |
| 16 | 2 | 330526 | 132211 | fits by ranges of tests/account-api.test.mjs | counted whole it reads about 154368 tokens, more than 150000 |
| 17 | 2 | 343873 | 137550 | fits by ranges of tests/view/game-saver.test.mjs | counted whole it reads about 152591 tokens, more than 150000 |
| 18 | 2 | 239823 | 95930 | fits | — |
| 19 | 2 | 357965 | 143186 | fits | — |
