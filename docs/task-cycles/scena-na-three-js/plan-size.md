# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 326050 | 130420 | fits | — |
| 2 | 9 | 356978 | 142792 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 169872 tokens, more than 150000 |
| 3 | 7 | 369057 | 147623 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 176840 tokens, more than 150000 |
| 4 | 4 | 120630 | 48252 | fits by ranges of package-lock.json | counted whole it reads about 152778 tokens, more than 150000 |
| 5 | 5 | 331533 | 132614 | fits | — |
| 6 | 3 | 362551 | 145021 | fits | — |
| 7 | 7 | 334368 | 133748 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 158042 tokens, more than 150000 |
| 8 | 7 | 343132 | 137253 | fits by ranges of src/browser/tokens.css | counted whole it reads about 165096 tokens, more than 150000 |
| 9 | 5 | 351086 | 140435 | fits | — |
| 10 | 3 | 343279 | 137312 | fits | — |
| 11 | 3 | 336753 | 134702 | fits | — |
| 12 | 3 | 343694 | 137478 | fits | — |
| 13 | 3 | 307912 | 123165 | fits | — |
| 14 | 4 | 369599 | 147840 | fits | — |
| 15 | 4 | 311688 | 124676 | fits | — |
| 16 | 3 | 300964 | 120386 | fits | — |
| 17 | 5 | 336422 | 134569 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 165605 tokens, more than 150000 |
| 18 | 3 | 319272 | 127709 | fits by ranges of tests/view/scene.test.mjs | counted whole it reads about 175140 tokens, more than 150000 |
| 19 | 6 | 353837 | 141535 | fits | — |
| 20 | 7 | 329105 | 131642 | fits | — |
| 21 | 1 | 360927 | 144371 | fits | — |
| 22 | 1 | 351304 | 140522 | fits | — |
| 23 | 3 | 334800 | 133920 | fits by ranges of tests/view/world-area.test.mjs | counted whole it reads about 150931 tokens, more than 150000 |
| 24 | 2 | 350035 | 140014 | fits by ranges of src/browser/styles.css | counted whole it reads about 170987 tokens, more than 150000 |
| 25 | 6 | 349418 | 139768 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 168242 tokens, more than 150000 |
| 26 | 3 | 307092 | 122837 | fits | — |
| 27 | 4 | 281268 | 112508 | fits | — |
| 28 | 2 | 102059 | 40824 | fits | — |
| 29 | 3 | 304939 | 121976 | fits | — |
| 30 | 7 | 347684 | 139074 | fits | — |
| 31 | 4 | 337862 | 135145 | fits | — |
| 32 | 3 | 280569 | 112228 | fits | — |
| 33 | 3 | 312245 | 124898 | fits by ranges of src/browser/tokens.css | counted whole it reads about 153082 tokens, more than 150000 |
| 34 | 3 | 345078 | 138032 | fits | — |
| 35 | 3 | 79300 | 31720 | fits | — |
| 36 | 2 | 361961 | 144785 | fits | — |
