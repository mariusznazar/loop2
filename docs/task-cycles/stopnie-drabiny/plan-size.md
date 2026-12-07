# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 285184 | 114074 | fits | — |
| 2 | 2 | 243279 | 97312 | fits | — |
| 3 | 1 | 355392 | 142157 | fits | — |
| 4 | 5 | 342149 | 136860 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 170541 tokens, more than 150000 |
| 5 | 3 | 296871 | 118749 | fits | — |
| 6 | 5 | 342149 | 136860 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 170541 tokens, more than 150000 |
| 7 | 6 | 344792 | 137917 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 171598 tokens, more than 150000 |
| 8 | 2 | 339565 | 135826 | fits | — |
| 9 | 4 | 319321 | 127729 | fits | — |
| 10 | 6 | 344792 | 137917 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 171598 tokens, more than 150000 |
| 11 | 6 | 344792 | 137917 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 171598 tokens, more than 150000 |
| 12 | 1 | 359181 | 143673 | fits | — |
| 13 | 1 | 365006 | 146003 | fits | — |
| 14 | 1 | 370360 | 148144 | fits | — |
| 15 | 1 | 360045 | 144018 | fits | — |
| 16 | 1 | 366836 | 146735 | fits | — |
| 17 | 3 | 162158 | 64864 | fits | — |
