# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 191083 | 76434 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 191759 tokens, more than 150000 |
| 2 | 2 | 113801 | 45521 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 189793 tokens, more than 150000 |
| 3 | 3 | 178061 | 71225 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 190976 tokens, more than 150000 |
| 4 | 3 | 165523 | 66210 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 190976 tokens, more than 150000 |
| 5 | 3 | 145687 | 58275 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 191119 tokens, more than 150000 |
| 6 | 3 | 131240 | 52496 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 190976 tokens, more than 150000 |
| 7 | 3 | 194113 | 77646 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 191097 tokens, more than 150000 |
| 8 | 4 | 157757 | 63103 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 190976 tokens, more than 150000 |
| 9 | 3 | 189257 | 75703 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 190976 tokens, more than 150000 |
| 10 | 6 | 161114 | 64446 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 201914 tokens, more than 150000 |
| 11 | 8 | 158787 | 63515 | fits | — |
| 12 | 10 | 169463 | 67786 | fits | — |
| 13 | 9 | 195620 | 78248 | fits | — |
| 14 | 9 | 150948 | 60380 | fits | — |
| 15 | 9 | 174513 | 69806 | fits | — |
| 16 | 6 | 289125 | 115650 | fits | — |
| 17 | 10 | 169978 | 67992 | fits | — |
| 18 | 6 | 140413 | 56166 | fits | — |
| 19 | 5 | 176082 | 70433 | fits | — |
| 20 | 5 | 142925 | 57170 | fits | — |
| 21 | 5 | 155852 | 62341 | fits | — |
| 22 | 9 | 244233 | 97694 | fits | — |
| 23 | 9 | 275784 | 110314 | fits | — |
| 24 | 8 | 226329 | 90532 | fits | — |
| 25 | 5 | 97400 | 38960 | fits | — |
| 26 | 1 | 79589 | 31836 | fits | — |
| 27 | 2 | 142787 | 57115 | fits | — |
| 28 | 3 | 355803 | 142322 | fits | — |
| 29 | 1 | 76985 | 30794 | fits | — |
| 30 | 2 | 160005 | 64002 | fits | — |
