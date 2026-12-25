# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 221521 | 88609 | fits | — |
| 2 | 10 | 186644 | 74658 | fits | — |
| 3 | 8 | 250053 | 100022 | fits | — |
| 4 | 8 | 250294 | 100118 | fits | — |
| 5 | 6 | 259433 | 103774 | fits | — |
| 6 | 9 | 315328 | 126132 | fits | — |
| 7 | 9 | 230039 | 92016 | fits | — |
| 8 | 9 | 230039 | 92016 | fits | — |
| 9 | 10 | 246596 | 98639 | fits | — |
| 10 | 2 | 159625 | 63850 | fits | — |
| 11 | 8 | 308244 | 123298 | fits | — |
| 12 | 7 | 341442 | 136577 | fits | — |
| 13 | 9 | 314661 | 125865 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 156131 tokens, more than 150000 |
| 14 | 9 | 322493 | 128998 | fits | — |
| 15 | 6 | 180384 | 72154 | fits | — |
| 16 | 7 | 369469 | 147788 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 203378 tokens, more than 150000 |
| 17 | 5 | 370480 | 148192 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 205042 tokens, more than 150000 |
| 18 | 4 | 370806 | 148323 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 191134 tokens, more than 150000 |
| 19 | 5 | 374737 | 149895 | fits by ranges of tests/view/send-card.test.mjs | counted whole it reads about 208946 tokens, more than 150000 |
| 20 | 10 | 368164 | 147266 | fits | — |
| 21 | 9 | 266242 | 106497 | fits | — |
| 22 | 3 | 239573 | 95830 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 163317 tokens, more than 150000 |
| 23 | 5 | 168916 | 67567 | fits | — |
| 24 | 3 | 86751 | 34701 | fits | — |
