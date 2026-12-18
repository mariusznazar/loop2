# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 340395 | 136158 | fits by ranges of src/browser/tokens.css | counted whole it reads about 156636 tokens, more than 150000 |
| 2 | 4 | 346127 | 138451 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 209172 tokens, more than 150000 |
| 3 | 2 | 328041 | 131217 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 203165 tokens, more than 150000 |
| 4 | 1 | 320546 | 128219 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 195805 tokens, more than 150000 |
| 5 | 5 | 335860 | 134344 | fits by ranges of src/browser/styles.css | counted whole it reads about 156007 tokens, more than 150000 |
| 6 | 3 | 369781 | 147913 | fits | — |
| 7 | 3 | 325539 | 130216 | fits by ranges of src/browser/styles.css | counted whole it reads about 150600 tokens, more than 150000 |
| 8a | 2 | 346378 | 138552 | fits | — |
| 8b | 2 | 313340 | 125336 | fits | — |
| 9 | 5 | 341641 | 136657 | fits by ranges of tests/view/world-area.test.mjs | counted whole it reads about 151342 tokens, more than 150000 |
| 10 | 3 | 357567 | 143027 | fits by ranges of src/browser/view/scene-picture.ts | counted whole it reads about 152958 tokens, more than 150000 |
| 11a | 2 | 338655 | 135462 | fits | — |
| 11b | 2 | 336588 | 134636 | fits | — |
| 12 | 3 | 330785 | 132314 | fits | — |
| 13 | 4 | 339512 | 135805 | fits by ranges of tests/view/world-area.test.mjs | counted whole it reads about 152689 tokens, more than 150000 |
| 14 | 2 | 363100 | 145240 | fits | — |
| 15a | 4 | 328043 | 131218 | fits | — |
| 15b | 4 | 349284 | 139714 | fits | — |
| 16 | 2 | 320810 | 128324 | fits | — |
| 17 | 5 | 353854 | 141542 | fits | — |
| 18 | 3 | 349094 | 139638 | fits | — |
| 19 | 2 | 344467 | 137787 | fits | — |
| 20 | 2 | 334648 | 133860 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 160415 tokens, more than 150000 |
| 21 | 2 | 312172 | 124869 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 152662 tokens, more than 150000 |
| 22 | 2 | 325150 | 130060 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 158397 tokens, more than 150000 |
| 23 | 2 | 324379 | 129752 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 157196 tokens, more than 150000 |
| 24 | 2 | 149509 | 59804 | fits | — |
| 25 | 3 | 362158 | 144864 | fits by ranges of src/browser/tokens.css | counted whole it reads about 167514 tokens, more than 150000 |
| 26 | 1 | 187358 | 74944 | fits | — |
| 27 | 1 | 188049 | 75220 | fits | — |
| 28 | 1 | 82330 | 32932 | fits | — |
