# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 78138 | 31256 | fits | — |
| 2 | 6 | 351902 | 140761 | fits by ranges of tests/sim/carried-documents.mjs | counted whole it reads about 226574 tokens, more than 150000 |
| 3 | 3 | 160537 | 64215 | fits | — |
| 4 | 10 | 319885 | 127954 | fits | — |
| 5 | 10 | 321187 | 128475 | fits | — |
| 6 | 10 | 335328 | 134132 | fits | — |
| 7 | 10 | 359229 | 143692 | fits | — |
| 8 | 10 | 352509 | 141004 | fits | — |
| 9 | 8 | 291274 | 116510 | fits | — |
| 10 | 8 | 243507 | 97403 | fits | — |
| 11 | 6 | 299496 | 119799 | fits | — |
| 12 | 9 | 216010 | 86404 | fits | — |
| 13 | 10 | 290277 | 116111 | fits | — |
| 14 | 4 | 346058 | 138424 | fits | — |
| 15 | 5 | 305611 | 122245 | fits | — |
| 16 | 4 | 304631 | 121853 | fits | — |
| 17 | 8 | 230193 | 92078 | fits | — |
| 18 | 4 | 262487 | 104995 | fits | — |
| 19 | 9 | 257122 | 102849 | fits | — |
| 20 | 5 | 219060 | 87624 | fits | — |
| 21 | 8 | 311246 | 124499 | fits | — |
| 22 | 5 | 249107 | 99643 | fits | — |
| 23 | 5 | 277565 | 111026 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 192167 tokens, more than 150000 |
| 24 | 2 | 127456 | 50983 | fits | — |
| 25 | 5 | 184010 | 73604 | fits | — |
