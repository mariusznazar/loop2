# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 359939 | 143976 | fits by ranges of tests/view/drawings-list.test.mjs | counted whole it reads about 158486 tokens, more than 150000 |
| 2 | 7 | 365600 | 146240 | fits | — |
| 3 | 3 | 347039 | 138816 | fits by ranges of tests/view/drawings-list.test.mjs | counted whole it reads about 153516 tokens, more than 150000 |
| 4 | 6 | 361623 | 144650 | fits | — |
| 5 | 8 | 290662 | 116265 | fits | — |
| 6 | 6 | 177230 | 70892 | fits | — |
| 7 | 10 | 301203 | 120482 | fits | — |
| 8 | 3 | 336163 | 134466 | fits | — |
| 9 | 9 | 277392 | 110957 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 164220 tokens, more than 150000 |
| 10 | 4 | 344049 | 137620 | fits by ranges of tests/view/map-lines.test.mjs | counted whole it reads about 152433 tokens, more than 150000 |
| 11 | 4 | 355595 | 142238 | fits by ranges of tests/view/region-strips.test.mjs | counted whole it reads about 167806 tokens, more than 150000 |
| 12 | 7 | 369539 | 147816 | fits | — |
| 13 | 4 | 326166 | 130467 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 166676 tokens, more than 150000 |
| 20 | 2 | 323653 | 129462 | fits | — |
| 14 | 6 | 308838 | 123536 | fits | — |
| 15 | 3 | 327743 | 131098 | fits | — |
| 16 | 4 | 270688 | 108276 | fits | — |
| 17 | 6 | 351439 | 140576 | fits | — |
| 18 | 5 | 332280 | 132912 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 225714 tokens, more than 150000 |
| 19 | 0 | 214549 | 85820 | fits | — |
