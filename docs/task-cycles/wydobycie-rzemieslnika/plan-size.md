# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 6 | 219555 | 87822 | fits | — |
| 2 | 8 | 370541 | 148217 | fits | — |
| 3 | 2 | 367510 | 147004 | fits | — |
| 4 | 4 | 320178 | 128072 | fits | — |
| 5 | 7 | 357784 | 143114 | fits | — |
| 6 | 9 | 347845 | 139138 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 177872 tokens, more than 150000 |
| 7 | 9 | 365951 | 146381 | fits | — |
| 8 | 7 | 343173 | 137270 | fits by ranges of src/browser/sim/program.ts | counted whole it reads about 151332 tokens, more than 150000 |
| 9 | 10 | 311383 | 124554 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 165450 tokens, more than 150000 |
| 10 | 5 | 213116 | 85247 | fits | — |
| 11 | 7 | 291262 | 116505 | fits | — |
| 12 | 6 | 354859 | 141944 | fits | — |
| 13 | 4 | 235582 | 94233 | fits | — |
| 14 | 8 | 265018 | 106008 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 151759 tokens, more than 150000 |
| 15 | 10 | 363341 | 145337 | fits by ranges of src/browser/view/rule-panel.tsx | counted whole it reads about 153321 tokens, more than 150000 |
| 16 | 6 | 361703 | 144682 | fits by ranges of src/browser/sim/program.ts | counted whole it reads about 159439 tokens, more than 150000 |
| 17 | 10 | 368319 | 147328 | fits | — |
| 18 | 4 | 294385 | 117754 | fits | — |
| 19 | 9 | 355162 | 142065 | fits by ranges of tests/view/character-skills.test.mjs | counted whole it reads about 155924 tokens, more than 150000 |
| 20 | 9 | 305308 | 122124 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 163690 tokens, more than 150000 |
| 21 | 8 | 373235 | 149294 | fits | — |
| 22 | 6 | 369862 | 147945 | fits | — |
| 23 | 6 | 323445 | 129378 | fits | — |
| 24 | 9 | 267520 | 107008 | fits | — |
| 25 | 5 | 211988 | 84796 | fits | — |
| 26 | 4 | 235977 | 94391 | fits | — |
| 27 | 7 | 276927 | 110771 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 156032 tokens, more than 150000 |
| 28 | 8 | 346847 | 138739 | fits | — |
| 29 | 10 | 283673 | 113470 | fits | — |
| 30 | 6 | 303901 | 121561 | fits | — |
| 31 | 5 | 366354 | 146542 | fits | — |
| 32 | 5 | 368262 | 147305 | fits | — |
| 33 | 7 | 276328 | 110532 | fits | — |
