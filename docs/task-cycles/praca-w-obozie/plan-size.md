# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 240917 | 96367 | fits | — |
| 2 | 8 | 322783 | 129114 | fits by ranges of tests/sim/saved-game-fixture.mjs | counted whole it reads about 154360 tokens, more than 150000 |
| 3 | 8 | 301668 | 120668 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 208243 tokens, more than 150000 |
| 4 | 3 | 117109 | 46844 | fits | — |
| 5 | 2 | 185081 | 74033 | fits | — |
| 6 | 3 | 172848 | 69140 | fits | — |
| 7 | 3 | 154440 | 61776 | fits | — |
| 8 | 6 | 334785 | 133914 | fits | — |
| 9 | 6 | 190420 | 76168 | fits | — |
| 10 | 4 | 332218 | 132888 | fits | — |
| 11 | 7 | 332148 | 132860 | fits | — |
| 12 | 4 | 320163 | 128066 | fits | — |
| 13 | 6 | 343350 | 137340 | fits | — |
| 14 | 5 | 338584 | 135434 | fits | — |
| 15 | 6 | 347290 | 138916 | fits | — |
