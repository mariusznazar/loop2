# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 2 | 366440 | 146576 | fits by ranges of tests/view/icons.test.mjs | counted whole it reads about 158406 tokens, more than 150000 |
| 2 | 3 | 280543 | 112218 | fits | — |
| 3 | 4 | 338855 | 135542 | fits | — |
| 4 | 8 | 313151 | 125261 | fits | — |
| 5 | 9 | 366518 | 146608 | fits | — |
| 6 | 10 | 343706 | 137483 | fits | — |
| 7 | 3 | 238990 | 95596 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 199100 tokens, more than 150000 |
| 8 | 5 | 356593 | 142638 | fits | — |
| 9 | 9 | 336050 | 134420 | fits | — |
| 10 | 7 | 287545 | 115018 | fits | — |
| 11 | 8 | 371987 | 148795 | fits | — |
| 12 | 7 | 305970 | 122388 | fits | — |
| 13 | 6 | 371299 | 148520 | fits | — |
| 14 | 5 | 331375 | 132550 | fits | — |
| 15 | 4 | 311385 | 124554 | fits | — |
| 16 | 4 | 298178 | 119272 | fits | — |
| 17 | 3 | 287979 | 115192 | fits | — |
| 18 | 1 | 270353 | 108142 | fits | — |
| 19 | 1 | 363489 | 145396 | fits | — |
| 19b | 2 | 367637 | 147055 | fits | — |
| 19c | 1 | 342661 | 137065 | fits | — |
| 20 | 2 | 323742 | 129497 | fits | — |
| 21 | 3 | 342627 | 137051 | fits | — |
| 21b | 2 | 347350 | 138940 | fits by ranges of tests/view/end-window.test.mjs | counted whole it reads about 152621 tokens, more than 150000 |
| 21c | 1 | 365302 | 146121 | fits | — |
| 22 | 1 | 346813 | 138726 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 179271 tokens, more than 150000 |
| 23 | 1 | 335815 | 134326 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 171314 tokens, more than 150000 |
| 24 | 1 | 338393 | 135358 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 163024 tokens, more than 150000 |
| 25 | 1 | 319308 | 127724 | fits | — |
| 26a | 1 | 370069 | 148028 | fits | — |
| 26b | 1 | 370944 | 148378 | fits | — |
| 27a | 1 | 364313 | 145726 | fits | — |
| 27b | 1 | 355904 | 142362 | fits | — |
| 28 | 2 | 371031 | 148413 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 197725 tokens, more than 150000 |
| 29 | 4 | 360781 | 144313 | fits by ranges of tests/view/chronicle.test.mjs | counted whole it reads about 162784 tokens, more than 150000 |
