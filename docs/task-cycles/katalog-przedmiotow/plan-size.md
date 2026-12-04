# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 9 | 358444 | 143378 | fits by ranges of tests/sim/rule-signs.test.mjs | counted whole it reads about 159172 tokens, more than 150000 |
| 2 | 6 | 343497 | 137399 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 235916 tokens, more than 150000 |
| 3 | 9 | 362195 | 144878 | fits | — |
| 4 | 8 | 346966 | 138787 | fits by ranges of tests/sim/loop.test.mjs | counted whole it reads about 169079 tokens, more than 150000 |
| 5 | 9 | 302861 | 121145 | fits | — |
| 6 | 4 | 362094 | 144838 | fits by ranges of tests/view/scene.test.mjs | counted whole it reads about 190267 tokens, more than 150000 |
| 7 | 4 | 356231 | 142493 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 177186 tokens, more than 150000 |
| 8 | 3 | 346118 | 138448 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 178334 tokens, more than 150000 |
| 9 | 2 | 351821 | 140729 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 166839 tokens, more than 150000 |
| 10 | 2 | 359502 | 143801 | fits by ranges of tests/view/chronicle.test.mjs | counted whole it reads about 161474 tokens, more than 150000 |
| 11 | 4 | 347195 | 138878 | fits | — |
| 12 | 5 | 216579 | 86632 | fits | — |
| 13 | 9 | 427639 | 171056 | too large | reads about 171056 tokens, more than 150000 |
| 14 | 9 | 351965 | 140786 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 240874 tokens, more than 150000 |
| 15 | 3 | 165118 | 66048 | fits | — |
| 16 | 9 | 424176 | 169671 | too large | reads about 169671 tokens, more than 150000 |
| 17 | 10 | 654681 | 261873 | too large | reads about 261873 tokens, more than 150000 |
| 18 | 6 | 226529 | 90612 | fits | — |
| 19 | 8 | 401041 | 160417 | too large | reads about 160417 tokens, more than 150000 |
| 20 | 9 | 425399 | 170160 | too large | reads about 170160 tokens, more than 150000 |
| 21 | 9 | 674799 | 269920 | too large | reads about 269920 tokens, more than 150000 |
| 22 | 6 | 200071 | 80029 | fits | — |
| 23 | 4 | 169836 | 67935 | fits | — |
| 24 | 4 | 372274 | 148910 | fits | — |
| 25 | 3 | 374649 | 149860 | fits | — |
| 26 | 4 | 371768 | 148708 | fits | — |
| 27 | 3 | 373402 | 149361 | fits | — |
| 28 | 3 | 362249 | 144900 | fits | — |
| 29 | 2 | 245255 | 98102 | fits | — |
| 30 | 2 | 206030 | 82412 | fits | — |
| 32 | 6 | 265278 | 106112 | fits | — |
| 33 | 3 | 327677 | 131071 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 166590 tokens, more than 150000 |
| 31 | 9 | 704473 | 281790 | too large | reads about 281790 tokens, more than 150000 |
