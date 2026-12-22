# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 7 | 251676 | 100671 | fits | — |
| 2 | 5 | 175644 | 70258 | fits | — |
| 3 | 7 | 362106 | 144843 | fits | — |
| 3b | 2 | 43130 | 17252 | fits | — |
| 4 | 8 | 366116 | 146447 | fits by ranges of tests/view/icons.test.mjs | counted whole it reads about 160737 tokens, more than 150000 |
| 6 | 10 | 300034 | 120014 | fits | — |
| 7 | 7 | 278237 | 111295 | fits | — |
| 8 | 6 | 357654 | 143062 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 175450 tokens, more than 150000 |
| 9 | 3 | 347410 | 138964 | fits by ranges of tests/view/scene.test.mjs | counted whole it reads about 185751 tokens, more than 150000 |
| 10 | 10 | 360852 | 144341 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 234538 tokens, more than 150000 |
| 11 | 6 | 354759 | 141904 | fits by ranges of tests/sim/previous-programs.test.mjs | counted whole it reads about 166000 tokens, more than 150000 |
| 12 | 6 | 252273 | 100910 | fits | — |
| 13 | 5 | 359888 | 143956 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 176778 tokens, more than 150000 |
| 14 | 5 | 228679 | 91472 | fits | — |
| 15 | 4 | 335983 | 134394 | fits | — |
| 16 | 8 | 356526 | 142611 | fits | — |
| 17 | 5 | 354603 | 141842 | fits | — |
| 18 | 7 | 349548 | 139820 | fits | — |
| 19 | 2 | 338289 | 135316 | fits | — |
| 20 | 5 | 275580 | 110232 | fits | — |
| 21 | 3 | 332685 | 133074 | fits | — |
| 22 | 5 | 368044 | 147218 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 173488 tokens, more than 150000 |
| 23 | 5 | 355939 | 142376 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 172433 tokens, more than 150000 |
| 24 | 6 | 372975 | 149190 | fits | — |
| 25 | 0 | 210250 | 84100 | fits | — |
