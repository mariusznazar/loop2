# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 357329 | 142932 | fits | — |
| 2 | 1 | 301402 | 120561 | fits | — |
| 3 | 4 | 257519 | 103008 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 153712 tokens, more than 150000 |
| 4 | 6 | 352684 | 141074 | fits | — |
| 5 | 5 | 342781 | 137113 | fits | — |
| 6 | 5 | 291024 | 116410 | fits by ranges of tests/view/program-panel.test.mjs | counted whole it reads about 157207 tokens, more than 150000 |
| 7 | 8 | 287455 | 114982 | fits | — |
| 8 | 2 | 274687 | 109875 | fits | — |
| 9 | 2 | 225219 | 90088 | fits | — |
| 10 | 4 | 295985 | 118394 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 183747 tokens, more than 150000 |
| 11 | 3 | 246900 | 98760 | fits | — |
| 12 | 5 | 304928 | 121972 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 173596 tokens, more than 150000 |
| 13 | 5 | 284962 | 113985 | fits | — |
| 14 | 5 | 298773 | 119510 | fits | — |
| 15 | 2 | 258517 | 103407 | fits | — |
| 16 | 6 | 283385 | 113354 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 157418 tokens, more than 150000 |
| 26 | 1 | 200268 | 80108 | fits | — |
| 17 | 4 | 230048 | 92020 | fits | — |
| 18 | 7 | 290517 | 116207 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 157749 tokens, more than 150000 |
| 19 | 6 | 302075 | 120830 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 161320 tokens, more than 150000 |
| 20 | 7 | 293869 | 117548 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 159336 tokens, more than 150000 |
| 21 | 7 | 301240 | 120496 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 173120 tokens, more than 150000 |
| 22 | 1 | 207007 | 82803 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 201481 tokens, more than 150000 |
| 23 | 3 | 210097 | 84039 | fits | — |
| 24 | 1 | 66534 | 26614 | fits | — |
| 25 | 3 | 173501 | 69401 | fits | — |
