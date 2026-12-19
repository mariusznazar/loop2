# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 4 | 361528 | 144612 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 292526 tokens, more than 150000 |
| 2 | 3 | 360771 | 144309 | fits by ranges of src/browser/maps-screen.css | counted whole it reads about 160234 tokens, more than 150000 |
| 3 | 3 | 368302 | 147321 | fits by ranges of tests/view/run-screen-phone.test.mjs | counted whole it reads about 157842 tokens, more than 150000 |
| 4 | 3 | 330965 | 132386 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 166697 tokens, more than 150000 |
| 5 | 3 | 355889 | 142356 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 177358 tokens, more than 150000 |
| 6 | 2 | 345158 | 138064 | fits by ranges of tests/view/hints-program-panel.test.mjs | counted whole it reads about 165559 tokens, more than 150000 |
| 7 | 3 | 350438 | 140176 | fits by ranges of src/browser/program-panel.css | counted whole it reads about 156044 tokens, more than 150000 |
| 8 | 2 | 349544 | 139818 | fits | — |
| 9 | 5 | 353151 | 141261 | fits by ranges of tests/view/hint-tracker.test.mjs | counted whole it reads about 155182 tokens, more than 150000 |
| 10 | 2 | 337450 | 134980 | fits | — |
| 11 | 5 | 366367 | 146547 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 232403 tokens, more than 150000 |
| 12 | 3 | 183809 | 73524 | fits | — |
| 13 | 3 | 220175 | 88070 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 208903 tokens, more than 150000 |
| 14 | 3 | 297941 | 119177 | fits | — |
| 15 | 4 | 164993 | 65998 | fits | — |
| 16 | 5 | 347238 | 138896 | fits by ranges of src/browser/tokens.css | counted whole it reads about 163329 tokens, more than 150000 |
| 17 | 3 | 333027 | 133211 | fits by ranges of src/browser/styles.css | counted whole it reads about 161344 tokens, more than 150000 |
| 18 | 3 | 348744 | 139498 | fits | — |
| 19 | 3 | 327202 | 130881 | fits by ranges of src/browser/styles.css | counted whole it reads about 159369 tokens, more than 150000 |
| 20 | 4 | 346738 | 138696 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 223464 tokens, more than 150000 |
| 21 | 7 | 369730 | 147892 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 297012 tokens, more than 150000 |
| 22 | 3 | 353483 | 141394 | fits | — |
| 23 | 4 | 357312 | 142925 | fits | — |
| 24 | 3 | 361517 | 144607 | fits | — |
| 25 | 3 | 368516 | 147407 | fits | — |
| 26 | 2 | 369537 | 147815 | fits | — |
| 27 | 3 | 364134 | 145654 | fits | — |
| 28 | 4 | 365270 | 146108 | fits | — |
| 29 | 6 | 362504 | 145002 | fits | — |
| 30 | 4 | 367241 | 146897 | fits | — |
| 31 | 3 | 355607 | 142243 | fits | — |
| 32 | 3 | 369120 | 147648 | fits | — |
| 33 | 2 | 362239 | 144896 | fits | — |
| 34 | 4 | 354450 | 141780 | fits | — |
| 35 | 3 | 368779 | 147512 | fits | — |
| 36 | 4 | 347106 | 138843 | fits by ranges of src/browser/program-panel.css | counted whole it reads about 154367 tokens, more than 150000 |
| 37 | 3 | 365725 | 146290 | fits | — |
| 38 | 3 | 354247 | 141699 | fits | — |
| 39 | 2 | 198732 | 79493 | fits | — |
