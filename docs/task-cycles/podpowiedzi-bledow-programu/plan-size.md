# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 294353 | 117742 | fits | — |
| 2 | 3 | 216479 | 86592 | fits | — |
| 3 | 4 | 278803 | 111522 | fits | — |
| 4 | 6 | 306877 | 122751 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 199218 tokens, more than 150000 |
| 5 | 5 | 310856 | 124343 | fits | — |
| 6 | 9 | 259892 | 103957 | fits | — |
| 7 | 3 | 196851 | 78741 | fits | — |
| 8 | 1 | 331926 | 132771 | fits | — |
| 9 | 7 | 263946 | 105579 | fits | — |
| 10 | 7 | 263534 | 105414 | fits | — |
| 11 | 3 | 202486 | 80995 | fits | — |
| 12 | 3 | 122507 | 49003 | fits | — |
| 13 | 8 | 293469 | 117388 | fits | — |
