# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 7 | 319009 | 127604 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 245753 tokens, more than 150000 |
| 2 | 4 | 298547 | 119419 | fits | — |
| 3 | 1 | 133222 | 53289 | fits | — |
| 4 | 2 | 172412 | 68965 | fits | — |
| 5 | 3 | 360277 | 144111 | fits | — |
| 6 | 2 | 356951 | 142781 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 230894 tokens, more than 150000 |
| 7 | 3 | 359103 | 143642 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 230814 tokens, more than 150000 |
| 8 | 1 | 336839 | 134736 | fits by ranges of src/browser/tokens.css | counted whole it reads about 155671 tokens, more than 150000 |
| 9 | 2 | 336691 | 134677 | fits by ranges of src/browser/styles.css | counted whole it reads about 162012 tokens, more than 150000 |
| 10 | 2 | 354912 | 141965 | fits | — |
| 11 | 3 | 344485 | 137794 | fits | — |
| 12 | 4 | 358073 | 143230 | fits | — |
| 13 | 2 | 348395 | 139358 | fits | — |
| 14 | 3 | 354967 | 141987 | fits | — |
| 15 | 2 | 329962 | 131985 | fits | — |
| 16 | 3 | 362680 | 145072 | fits | — |
| 17 | 5 | 340766 | 136307 | fits | — |
| 18 | 3 | 361660 | 144664 | fits by ranges of tests/view/knowledge-screen.test.mjs | counted whole it reads about 153914 tokens, more than 150000 |
| 19 | 3 | 358428 | 143372 | fits | — |
| 20 | 3 | 350102 | 140041 | fits | — |
| 21 | 4 | 354366 | 141747 | fits | — |
| 22 | 2 | 367013 | 146806 | fits | — |
| 23 | 2 | 215130 | 86052 | fits | — |
