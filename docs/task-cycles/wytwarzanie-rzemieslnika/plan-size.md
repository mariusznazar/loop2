# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 311751 | 124701 | fits | — |
| 2 | 10 | 353609 | 141444 | fits | — |
| 3 | 4 | 340217 | 136087 | fits | — |
| 4 | 1 | 292360 | 116944 | fits | — |
| 5 | 2 | 42896 | 17159 | fits | — |
| 6 | 6 | 366472 | 146589 | fits by ranges of tests/sim/carried-documents.mjs | counted whole it reads about 178884 tokens, more than 150000 |
| 7 | 5 | 266756 | 106703 | fits | — |
| 8 | 9 | 336066 | 134427 | fits | — |
| 9 | 10 | 302614 | 121046 | fits | — |
| 10 | 5 | 241079 | 96432 | fits | — |
| 11 | 3 | 199566 | 79827 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 162183 tokens, more than 150000 |
| 12 | 6 | 334569 | 133828 | fits | — |
| 13 | 5 | 284107 | 113643 | fits | — |
| 14 | 4 | 291739 | 116696 | fits | — |
| 15 | 2 | 271636 | 108655 | fits | — |
| 16 | 4 | 300905 | 120362 | fits | — |
| 17 | 6 | 263732 | 105493 | fits | — |
| 18 | 2 | 270953 | 108382 | fits | — |
| 19 | 9 | 311106 | 124443 | fits | — |
| 20 | 1 | 192821 | 77129 | fits | — |
| 21 | 3 | 374371 | 149749 | fits | — |
| 22 | 4 | 360986 | 144395 | fits | — |
| 23 | 6 | 348643 | 139458 | fits | — |
| 24 | 3 | 329208 | 131684 | fits | — |
| 25 | 10 | 286829 | 114732 | fits | — |
| 26 | 10 | 310497 | 124199 | fits | — |
| 27 | 10 | 310077 | 124031 | fits | — |
| 28 | 9 | 338953 | 135582 | fits | — |
| 29 | 9 | 336806 | 134723 | fits | — |
| 30 | 6 | 319442 | 127777 | fits | — |
| 31 | 7 | 294722 | 117889 | fits | — |
| 32 | 9 | 283461 | 113385 | fits | — |
| 33 | 6 | 371160 | 148464 | fits | — |
| 34 | 6 | 297688 | 119076 | fits | — |
| 35 | 4 | 275535 | 110214 | fits | — |
| 36 | 1 | 245789 | 98316 | fits | — |
| 37 | 3 | 301121 | 120449 | fits | — |
| 38 | 0 | 80635 | 32254 | fits | — |
| 39 | 6 | 354432 | 141773 | fits | — |
| 40 | 3 | 259268 | 103708 | fits | — |
