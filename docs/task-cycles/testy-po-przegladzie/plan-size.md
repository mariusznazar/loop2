# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 4 | 318069 | 127228 | fits | — |
| 2 | 4 | 309152 | 123661 | fits | — |
| 3 | 6 | 140291 | 56117 | fits | — |
| 4 | 7 | 168284 | 67314 | fits | — |
| 5 | 4 | 137446 | 54979 | fits | — |
| 6 | 1 | 146338 | 58536 | fits | — |
| 7 | 3 | 313770 | 125508 | fits by ranges of tests/view/send-card.test.mjs | counted whole it reads about 185256 tokens, more than 150000 |
| 8 | 3 | 363669 | 145468 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 189434 tokens, more than 150000 |
| 9 | 4 | 372356 | 148943 | fits | — |
| 10 | 2 | 333660 | 133464 | fits | — |
| 11 | 1 | 8143 | 3258 | fits | — |
| 12 | 4 | 162585 | 65034 | fits | — |
| 13 | 4 | 181756 | 72703 | fits | — |
| 14 | 1 | 83947 | 33579 | fits | — |
| 15 | 6 | 305960 | 122384 | fits | — |
