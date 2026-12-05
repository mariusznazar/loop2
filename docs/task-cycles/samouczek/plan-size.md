# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 298957 | 119583 | fits | — |
| 2 | 5 | 306632 | 122653 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 225406 tokens, more than 150000 |
| 3 | 4 | 311486 | 124595 | fits | — |
| 4 | 4 | 142559 | 57024 | fits | — |
| 5 | 2 | 325790 | 130316 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 162584 tokens, more than 150000 |
| 6 | 5 | 315093 | 126038 | fits | — |
| 7 | 2 | 326226 | 130491 | fits | — |
| 8 | 3 | 274043 | 109618 | fits | — |
| 9 | 1 | 331115 | 132446 | fits | — |
| 10 | 6 | 331187 | 132475 | fits | — |
| 11 | 1 | 327166 | 130867 | fits | — |
| 12 | 3 | 336183 | 134474 | fits | — |
| 13a | 2 | 327432 | 130973 | fits | — |
| 13b | 2 | 360405 | 144162 | fits | — |
| 14 | 2 | 311782 | 124713 | fits | — |
| 15 | 4 | 337837 | 135135 | fits | — |
| 16 | 3 | 364942 | 145977 | fits | — |
| 17 | 2 | 359392 | 143757 | fits | — |
| 18 | 2 | 348140 | 139256 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 172468 tokens, more than 150000 |
| 19 | 4 | 344399 | 137760 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 166515 tokens, more than 150000 |
