# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 262252 | 104901 | fits | — |
| 2 | 2 | 175267 | 70107 | fits | — |
| 3 | 3 | 330930 | 132372 | fits by ranges of src/browser/tokens.css | counted whole it reads about 155486 tokens, more than 150000 |
| 4 | 3 | 305575 | 122230 | fits | — |
| 5 | 4 | 256350 | 102540 | fits | — |
| 6 | 5 | 281414 | 112566 | fits | — |
| 7 | 2 | 344810 | 137924 | fits | — |
| 8 | 3 | 310040 | 124016 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 207416 tokens, more than 150000 |
| 9 | 4 | 345874 | 138350 | fits | — |
| 10 | 3 | 338451 | 135381 | fits | — |
| 11 | 4 | 327710 | 131084 | fits by ranges of tests/view/condition-window.test.mjs | counted whole it reads about 155331 tokens, more than 150000 |
| 12 | 3 | 332124 | 132850 | fits | — |
| 13 | 3 | 317281 | 126913 | fits by ranges of tests/view/condition-window.test.mjs | counted whole it reads about 151159 tokens, more than 150000 |
| 14 | 3 | 349421 | 139769 | fits | — |
| 15 | 2 | 337387 | 134955 | fits | — |
| 16 | 3 | 339494 | 135798 | fits | — |
| 17 | 5 | 304868 | 121948 | fits | — |
| 18 | 2 | 295019 | 118008 | fits by ranges of tests/view/program-panel.test.mjs | counted whole it reads about 158747 tokens, more than 150000 |
| 19 | 1 | 335495 | 134198 | fits | — |
| 20 | 2 | 319206 | 127683 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 173980 tokens, more than 150000 |
| 21 | 4 | 340094 | 136038 | fits | — |
| 22 | 4 | 307150 | 122860 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 169158 tokens, more than 150000 |
| 23 | 3 | 310135 | 124054 | fits by ranges of tests/view/program-panel.test.mjs | counted whole it reads about 164794 tokens, more than 150000 |
| 24 | 2 | 333038 | 133216 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 281341 tokens, more than 150000 |
| 25 | 2 | 248759 | 99504 | fits | — |
| 26 | 4 | 336903 | 134762 | fits | — |
| 27 | 4 | 334871 | 133949 | fits | — |
| 28 | 5 | 278256 | 111303 | fits | — |
| 29 | 1 | 286329 | 114532 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 151422 tokens, more than 150000 |
| 30 | 6 | 329585 | 131834 | fits | — |
| 31 | 2 | 281438 | 112576 | fits | — |
| 32 | 2 | 346771 | 138709 | fits | — |
| 33 | 1 | 42786 | 17115 | fits | — |
| 34 | 1 | 114243 | 45698 | fits | — |
| 35 | 1 | 188016 | 75207 | fits | — |
