# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 236768 | 94708 | fits | — |
| 2 | 8 | 249292 | 99717 | fits | — |
| 3 | 3 | 366484 | 146594 | fits | — |
| 4 | 9 | 328651 | 131461 | fits | — |
| 5 | 6 | 369738 | 147896 | fits | — |
| 6 | 8 | 337282 | 134913 | fits | — |
| 7 | 6 | 364844 | 145938 | fits | — |
| 8 | 5 | 374550 | 149820 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 241571 tokens, more than 150000 |
| 9 | 8 | 361116 | 144447 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 197090 tokens, more than 150000 |
| 10 | 10 | 332737 | 133095 | fits | — |
| 11 | 8 | 370777 | 148311 | fits by ranges of tests/sim/saved-game-fixture.mjs | counted whole it reads about 181646 tokens, more than 150000 |
| 12 | 10 | 350033 | 140014 | fits | — |
| 13 | 10 | 330571 | 132229 | fits | — |
| 14 | 10 | 302685 | 121074 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 172057 tokens, more than 150000 |
| 15 | 6 | 369563 | 147826 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 180053 tokens, more than 150000 |
| 16 | 6 | 365174 | 146070 | fits | — |
| 17 | 6 | 359092 | 143637 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 179796 tokens, more than 150000 |
| 18 | 2 | 343999 | 137600 | fits | — |
