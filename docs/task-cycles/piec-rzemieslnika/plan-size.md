# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 239102 | 95641 | fits | — |
| 2 | 10 | 285982 | 114393 | fits | — |
| 3 | 9 | 319632 | 127853 | fits | — |
| 4 | 6 | 313608 | 125444 | fits | — |
| 5 | 1 | 338994 | 135598 | fits | — |
| 6 | 9 | 323234 | 129294 | fits | — |
| 7 | 5 | 339670 | 135868 | fits | — |
| 8 | 7 | 366951 | 146781 | fits | — |
| 9 | 8 | 374114 | 149646 | fits by ranges of src/browser/sim/program.ts | counted whole it reads about 162884 tokens, more than 150000 |
| 10 | 9 | 357359 | 142944 | fits | — |
| 11 | 5 | 284718 | 113888 | fits | — |
| 12 | 7 | 237519 | 95008 | fits | — |
| 13 | 10 | 351362 | 140545 | fits | — |
| 14 | 5 | 196119 | 78448 | fits | — |
| 15 | 7 | 316864 | 126746 | fits | — |
| 16 | 8 | 358503 | 143402 | fits | — |
| 17 | 10 | 371610 | 148644 | fits | — |
| 18 | 7 | 370065 | 148026 | fits | — |
| 19 | 5 | 370207 | 148083 | fits | — |
| 20 | 6 | 344366 | 137747 | fits | — |
| 21 | 6 | 318858 | 127544 | fits | — |
| 22 | 5 | 312927 | 125171 | fits | — |
| 23 | 7 | 352615 | 141046 | fits by ranges of src/browser/sim/types.ts | counted whole it reads about 151670 tokens, more than 150000 |
| 24 | 6 | 307256 | 122903 | fits | — |
| 25 | 5 | 316209 | 126484 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 158831 tokens, more than 150000 |
| 26 | 3 | 322527 | 129011 | fits | — |
| 27 | 6 | 232031 | 92813 | fits | — |
| 28 | 5 | 218058 | 87224 | fits | — |
| 29 | 4 | 179135 | 71654 | fits | — |
| 30 | 10 | 273100 | 109240 | fits | — |
| 31 | 7 | 316681 | 126673 | fits | — |
| 32 | 3 | 339474 | 135790 | fits | — |
| 33 | 7 | 343911 | 137565 | fits by ranges of tests/view/region-strips.test.mjs | counted whole it reads about 161025 tokens, more than 150000 |
| 34 | 3 | 182755 | 73102 | fits | — |
| 35 | 2 | 140868 | 56348 | fits | — |
