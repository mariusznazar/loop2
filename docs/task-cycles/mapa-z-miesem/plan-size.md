# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 9 | 298557 | 119423 | fits | — |
| 2 | 7 | 377921 | 151169 | too large | reads about 151169 tokens, more than 150000 |
| 3 | 10 | 289706 | 115883 | fits | — |
| 4 | 6 | 294974 | 117990 | fits | — |
| 5 | 7 | 302402 | 120961 | fits | — |
| 6 | 5 | 371512 | 148605 | fits by ranges of tests/view/drawings-list.test.mjs | counted whole it reads about 161762 tokens, more than 150000 |
| 7 | 7 | 367318 | 146928 | fits | — |
| 8 | 8 | 370162 | 148065 | fits | — |
| 9 | 5 | 374130 | 149652 | fits | — |
| 10 | 9 | 279756 | 111903 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 163345 tokens, more than 150000 |
| 11 | 5 | 356183 | 142474 | fits by ranges of tests/view/map-lines.test.mjs | counted whole it reads about 154933 tokens, more than 150000 |
| 12 | 4 | 357682 | 143073 | fits by ranges of tests/view/region-strips.test.mjs | counted whole it reads about 165885 tokens, more than 150000 |
| 18 | 1 | 351767 | 140707 | fits | — |
| 19 | 2 | 299343 | 119738 | fits | — |
| 20 | 1 | 279402 | 111761 | fits | — |
| 13 | 3 | 334965 | 133986 | fits | — |
| 14 | 4 | 273976 | 109591 | fits | — |
| 15 | 6 | unknown | unknown | unchecked | `src/browser/sim/carried-save.ts:710-725` goes beyond the file's 722 lines |
| 16 | 5 | 367427 | 146971 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 239044 tokens, more than 150000 |
| 21 | 1 | 127297 | 50919 | fits | — |
| 17 | 0 | 219516 | 87807 | fits | — |
