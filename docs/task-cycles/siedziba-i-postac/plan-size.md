# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 352475 | 140990 | fits | — |
| 2 | 1 | 309966 | 123987 | fits | — |
| 3 | 4 | 286140 | 114456 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 252064 tokens, more than 150000 |
| 4 | 5 | 248175 | 99270 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 240736 tokens, more than 150000 |
| 5 | 4 | 362960 | 145184 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 201439 tokens, more than 150000 |
| 6 | 5 | 540398 | 216160 | too large | reads about 216160 tokens, more than 150000 |
| 7 | 5 | 338764 | 135506 | fits | — |
| 8 | 9 | 298961 | 119585 | fits | — |
| 9 | 7 | 326934 | 130774 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 183695 tokens, more than 150000 |
| 10 | 7 | 361384 | 144554 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 195360 tokens, more than 150000 |
| 11 | 9 | 306105 | 122442 | fits | — |
| 12 | 9 | 495386 | 198155 | too large | reads about 198155 tokens, more than 150000 |
| 13 | 7 | 364861 | 145945 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 168820 tokens, more than 150000 |
| 19 | 6 | 343662 | 137465 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 162760 tokens, more than 150000 |
| 18 | 1 | 163965 | 65586 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 203776 tokens, more than 150000 |
| 14 | 6 | 366648 | 146660 | fits by ranges of tests/view/character-gear.test.mjs | counted whole it reads about 159761 tokens, more than 150000 |
| 15 | 4 | 346467 | 138587 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 160199 tokens, more than 150000 |
| 16 | 1 | 95890 | 38356 | fits | — |
| 17 | 2 | 139529 | 55812 | fits | — |
