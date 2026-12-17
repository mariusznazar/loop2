# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 2 | 199056 | 79623 | fits | — |
| 2 | 1 | 142079 | 56832 | fits | — |
| 3 | 1 | 150057 | 60023 | fits | — |
| 4 | 2 | 236371 | 94549 | fits | — |
| 5 | 1 | 122572 | 49029 | fits | — |
| 6 | 2 | 246116 | 98447 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 208194 tokens, more than 150000 |
| 7 | 1 | 292230 | 116892 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 179533 tokens, more than 150000 |
| 8 | 1 | 282689 | 113076 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 176579 tokens, more than 150000 |
| 9 | 1 | 289827 | 115931 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 178170 tokens, more than 150000 |
| 10 | 1 | 307177 | 122871 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 179600 tokens, more than 150000 |
| 11 | 3 | 347474 | 138990 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 194092 tokens, more than 150000 |
| 12 | 1 | 831296 | 332519 | too large | reads about 332519 tokens, more than 150000 |
| 13 | 3 | 671717 | 268687 | too large | reads about 268687 tokens, more than 150000 |
| 14 | 4 | 641256 | 256503 | too large | reads about 256503 tokens, more than 150000 |
| 15 | 2 | 586774 | 234710 | too large | reads about 234710 tokens, more than 150000 |
| 16 | 4 | 600995 | 240398 | too large | reads about 240398 tokens, more than 150000 |
| 17 | 3 | 654917 | 261967 | too large | reads about 261967 tokens, more than 150000 |
| 18 | 4 | 544490 | 217796 | too large | reads about 217796 tokens, more than 150000 |
| 19 | 3 | 527710 | 211084 | too large | reads about 211084 tokens, more than 150000 |
| 20 | 3 | 571347 | 228539 | too large | reads about 228539 tokens, more than 150000 |
| 21 | 3 | 639232 | 255693 | too large | reads about 255693 tokens, more than 150000 |
| 22 | 2 | 600623 | 240250 | too large | reads about 240250 tokens, more than 150000 |
| 23 | 3 | 641657 | 256663 | too large | reads about 256663 tokens, more than 150000 |
| 24 | 2 | 558511 | 223405 | too large | reads about 223405 tokens, more than 150000 |
| 25 | 2 | 570631 | 228253 | too large | reads about 228253 tokens, more than 150000 |

## At the bound of the acceptance criterion

The same plan measured with `--root .runs/planner/bound`, a copy of every file the plan names in which only `guidelines/styleguide-browser-view.md` is cut to its first 145 506 characters, so that the five guideline files of the part browser-view hold 300 000 characters, 120 000 tokens, the bound Slice 11 checks. Slices 12-25 read the styleguide whole and are judged by this report; Slices 1-11 by the report above, which counts the styleguide by the ranges they name. The copy was removed after the run.


Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 2 | 199056 | 79623 | fits | — |
| 2 | 1 | 142079 | 56832 | fits | — |
| 3 | 1 | 150057 | 60023 | fits | — |
| 4 | 2 | 236371 | 94549 | fits | — |
| 5 | 1 | 122572 | 49029 | fits | — |
| 6 | 2 | 360042 | 144017 | fits | — |
| 7 | 1 | 288389 | 115356 | fits | — |
| 8 | 1 | 281004 | 112402 | fits | — |
| 9 | 1 | 284982 | 113993 | fits | — |
| 10 | 1 | 288557 | 115423 | fits | — |
| 11 | 3 | 324787 | 129915 | fits | — |
| 12 | 1 | 338155 | 135262 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 268342 tokens, more than 150000 |
| 13 | 3 | 346666 | 138667 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 204510 tokens, more than 150000 |
| 14 | 4 | 351966 | 140787 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 192326 tokens, more than 150000 |
| 15 | 2 | 350913 | 140366 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 170533 tokens, more than 150000 |
| 16 | 4 | 334283 | 133714 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 176221 tokens, more than 150000 |
| 17 | 3 | 346765 | 138706 | fits by ranges of tests/view/send-card.test.mjs | counted whole it reads about 197790 tokens, more than 150000 |
| 18 | 4 | 350941 | 140377 | fits by ranges of src/browser/maps-screen.css | counted whole it reads about 153619 tokens, more than 150000 |
| 19 | 3 | 367267 | 146907 | fits | — |
| 20 | 3 | 346952 | 138781 | fits by ranges of src/browser/styles.css | counted whole it reads about 164362 tokens, more than 150000 |
| 21 | 3 | 359387 | 143755 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 191516 tokens, more than 150000 |
| 22 | 2 | 335587 | 134235 | fits by ranges of tests/view/program-panel.test.mjs | counted whole it reads about 176072 tokens, more than 150000 |
| 23 | 3 | 360016 | 144007 | fits by ranges of tests/view/scene.test.mjs | counted whole it reads about 192486 tokens, more than 150000 |
| 24 | 2 | 334115 | 133646 | fits by ranges of tests/view/condition-window.test.mjs | counted whole it reads about 159228 tokens, more than 150000 |
| 25 | 2 | 333990 | 133596 | fits by ranges of tests/view/previous-save.test.mjs | counted whole it reads about 164076 tokens, more than 150000 |
