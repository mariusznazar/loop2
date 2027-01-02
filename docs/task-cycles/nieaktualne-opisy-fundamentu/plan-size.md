# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 7 | 343694 | 137478 | fits | — |
| 2 | 1 | 217610 | 87044 | fits | — |
| 3 | 9 | 371747 | 148699 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 211288 tokens, more than 150000 |
| 4 | 4 | 262504 | 105002 | fits | — |
| 5 | 3 | 363792 | 145517 | fits by ranges of tests/view/region-strips.test.mjs | counted whole it reads about 171664 tokens, more than 150000 |
| 6 | 3 | 370151 | 148061 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 204950 tokens, more than 150000 |
| 7 | 3 | 362069 | 144828 | fits by ranges of tests/view/tabs-area.test.mjs | counted whole it reads about 159650 tokens, more than 150000 |
| 8 | 4 | 359345 | 143738 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 188852 tokens, more than 150000 |
| 9 | 5 | 344082 | 137633 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 233358 tokens, more than 150000 |
| 10 | 4 | 363054 | 145222 | fits by ranges of tests/view/chronicle.test.mjs | counted whole it reads about 161549 tokens, more than 150000 |
| 11 | 3 | 351193 | 140478 | fits by ranges of tests/view/page-screens-by-address.test.mjs | counted whole it reads about 168098 tokens, more than 150000 |
| 12 | 5 | 362887 | 145155 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 172990 tokens, more than 150000 |
| 13 | 5 | 356267 | 142507 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 175620 tokens, more than 150000 |
| 14 | 4 | 349971 | 139989 | fits by ranges of tests/view/maps-record.test.mjs | counted whole it reads about 150413 tokens, more than 150000 |
| 15 | 4 | 367364 | 146946 | fits | — |
| 16 | 3 | 363416 | 145367 | fits by ranges of tests/http.test.mjs | counted whole it reads about 250026 tokens, more than 150000 |
| 17 | 4 | 343701 | 137481 | fits by ranges of tests/account-api.test.mjs | counted whole it reads about 158140 tokens, more than 150000 |
| 18 | 4 | 242241 | 96897 | fits | — |
| 19 | 2 | 118234 | 47294 | fits | — |
| 20 | 1 | 43336 | 17335 | fits | — |
| 21 | 6 | 181386 | 72555 | fits | — |
| 22 | 7 | 368080 | 147232 | fits | — |
| 23 | 5 | 362531 | 145013 | fits by ranges of src/browser/tokens.css | counted whole it reads about 201648 tokens, more than 150000 |
| 24 | 2 | 355492 | 142197 | fits | — |
| 25 | 2 | 352210 | 140884 | fits by ranges of src/browser/styles.css | counted whole it reads about 177067 tokens, more than 150000 |
| 26 | 5 | 371297 | 148519 | fits | — |
| 27 | 4 | 308750 | 123500 | fits | — |
| 28 | 4 | 248623 | 99450 | fits | — |
