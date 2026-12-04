# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 180819 | 72328 | fits | — |
| 2 | 6 | 362390 | 144956 | fits | — |
| 3 | 6 | 295530 | 118212 | fits | — |
| 4 | 4 | 356890 | 142756 | fits | — |
| 5 | 5 | 288110 | 115244 | fits | — |
| 6 | 5 | 367095 | 146838 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 249264 tokens, more than 150000 |
| 7 | 4 | 308313 | 123326 | fits | — |
| 8 | 8 | 332468 | 132988 | fits | — |
| 9 | 5 | 302105 | 120842 | fits | — |
| 10 | 8 | 333501 | 133401 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 195790 tokens, more than 150000 |
| 11 | 2 | 221955 | 88782 | fits | — |
| 12 | 2 | 118563 | 47426 | fits | — |
