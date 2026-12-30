# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 120268 | 48108 | fits | — |
| 2 | 7 | 374179 | 149672 | fits by ranges of src/browser/sim/data/balance.ts | counted whole it reads about 150688 tokens, more than 150000 |
| 3 | 8 | 208355 | 83342 | fits | — |
| 4 | 8 | 294082 | 117633 | fits | — |
| 5 | 10 | 240624 | 96250 | fits | — |
| 6 | 8 | 346655 | 138662 | fits | — |
| 7 | 10 | 351435 | 140574 | fits | — |
| 8 | 10 | 303051 | 121221 | fits | — |
| 9 | 10 | 301100 | 120440 | fits | — |
| 10 | 10 | 341814 | 136726 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 169988 tokens, more than 150000 |
| 11 | 10 | 368365 | 147346 | fits by ranges of src/browser/sim/understanding.ts | counted whole it reads about 161801 tokens, more than 150000 |
| 12 | 9 | 368377 | 147351 | fits | — |
| 13 | 10 | 322479 | 128992 | fits | — |
| 14 | 9 | 316453 | 126582 | fits | — |
| 15 | 4 | 362213 | 144886 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 175568 tokens, more than 150000 |
| 16 | 8 | 369488 | 147796 | fits by ranges of tests/view/icons.test.mjs | counted whole it reads about 160083 tokens, more than 150000 |
| 17 | 6 | 373936 | 149575 | fits | — |
| 18 | 8 | 352863 | 141146 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 173866 tokens, more than 150000 |
| 19 | 10 | 297818 | 119128 | fits | — |
| 20 | 9 | 235612 | 94245 | fits | — |
| 21 | 9 | 351788 | 140716 | fits | — |
| 22 | 4 | 366409 | 146564 | fits by ranges of tests/view/region-strips.test.mjs | counted whole it reads about 170420 tokens, more than 150000 |
| 23 | 6 | 368404 | 147362 | fits by ranges of tests/view/rule-pick-view.test.mjs | counted whole it reads about 160758 tokens, more than 150000 |
| 24 | 10 | 363218 | 145288 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 236081 tokens, more than 150000 |
| 25 | 9 | 351619 | 140648 | fits | — |
| 26 | 5 | 335494 | 134198 | fits | — |
