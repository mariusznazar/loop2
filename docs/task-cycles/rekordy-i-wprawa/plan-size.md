# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 2 | 197161 | 78865 | fits | — |
| 2 | 8 | 342763 | 137106 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 172904 tokens, more than 150000 |
| 3 | 5 | 366299 | 146520 | fits | — |
| 4 | 9 | 283405 | 113362 | fits | — |
| 5 | 4 | 363180 | 145272 | fits | — |
| 6 | 7 | 374068 | 149628 | fits | — |
| 7 | 5 | 366122 | 146449 | fits by ranges of src/browser/view/end-window.tsx | counted whole it reads about 150031 tokens, more than 150000 |
| 8 | 10 | 344653 | 137862 | fits by ranges of tests/sim/carried-versions.test.mjs | counted whole it reads about 162543 tokens, more than 150000 |
| 9 | 6 | 226897 | 90759 | fits | — |
| 10 | 5 | 365420 | 146168 | fits | — |
| 11 | 3 | 274700 | 109880 | fits | — |
| 12 | 8 | 338152 | 135261 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 175217 tokens, more than 150000 |
| 13 | 6 | 337180 | 134872 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 227431 tokens, more than 150000 |
