# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 312171 | 124869 | fits | — |
| 2 | 8 | 488536 | 195415 | too large | reads about 195415 tokens, more than 150000 |
| 3 | 7 | 385606 | 154243 | too large | reads about 154243 tokens, more than 150000 |
| 4 | 5 | 379421 | 151769 | too large | reads about 151769 tokens, more than 150000 |
| 5 | 7 | 403576 | 161431 | too large | reads about 161431 tokens, more than 150000 |
| 6 | 8 | 363545 | 145418 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 173760 tokens, more than 150000 |
| 7 | 5 | 377360 | 150944 | too large | reads about 150944 tokens, more than 150000 |
| 8 | 7 | 371665 | 148666 | fits by ranges of tests/view/end-window-game.test.mjs | counted whole it reads about 175622 tokens, more than 150000 |
| 9 | 10 | 376704 | 150682 | too large | reads about 150682 tokens, more than 150000 |
| 10 | 7 | 404896 | 161959 | too large | reads about 161959 tokens, more than 150000 |
| 11 | 9 | 552406 | 220963 | too large | reads about 220963 tokens, more than 150000 |
| 12a | 4 | 359992 | 143997 | fits | — |
| 12b | 6 | 351566 | 140627 | fits by ranges of src/browser/tokens.css | counted whole it reads about 196038 tokens, more than 150000 |
| 13 | 7 | 366926 | 146771 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 175237 tokens, more than 150000 |
| 14 | 8 | 363376 | 145351 | fits by ranges of src/browser/tokens.css | counted whole it reads about 202078 tokens, more than 150000 |
| 15 | 7 | 450090 | 180036 | too large | reads about 180036 tokens, more than 150000 |
| 16 | 8 | 370414 | 148166 | fits by ranges of README.md | counted whole it reads about 155499 tokens, more than 150000 |
| 17 | 8 | 371016 | 148407 | fits by ranges of README.md | counted whole it reads about 155740 tokens, more than 150000 |
| 18 | 8 | 360967 | 144387 | fits by ranges of README.md | counted whole it reads about 151720 tokens, more than 150000 |
| 19 | 8 | 365603 | 146242 | fits by ranges of README.md | counted whole it reads about 153574 tokens, more than 150000 |
| 20 | 8 | 365586 | 146235 | fits by ranges of README.md | counted whole it reads about 153568 tokens, more than 150000 |
| 21 | 6 | 330946 | 132379 | fits | — |
| 22a | 3 | 339024 | 135610 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 156408 tokens, more than 150000 |
| 22b | 5 | 249256 | 99703 | fits | — |
| 23 | 3 | 338025 | 135210 | fits by ranges of src/browser/tokens.css | counted whole it reads about 188268 tokens, more than 150000 |
| 24 | 4 | 281083 | 112434 | fits | — |
| 25a | 6 | 357173 | 142870 | fits | — |
| 25b | 7 | 368678 | 147472 | fits by ranges of tests/view/drawings-list.test.mjs | counted whole it reads about 153510 tokens, more than 150000 |
| 26 | 1 | 344171 | 137669 | fits by ranges of src/browser/tokens.css | counted whole it reads about 190726 tokens, more than 150000 |
