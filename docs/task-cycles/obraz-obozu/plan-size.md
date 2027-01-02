# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 6 | 367801 | 147121 | fits | — |
| 2 | 3 | 370132 | 148053 | fits | — |
| 3 | 2 | 201716 | 80687 | fits | — |
| 4 | 6 | 353481 | 141393 | fits | — |
| 5 | 5 | 331909 | 132764 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 164048 tokens, more than 150000 |
| 6 | 6 | 340501 | 136201 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 180002 tokens, more than 150000 |
| 7 | 3 | 358893 | 143558 | fits by ranges of tests/view/headquarters-screen.test.mjs | counted whole it reads about 194191 tokens, more than 150000 |
| 8 | 9 | 374865 | 149946 | fits | — |
| 9 | 4 | 298219 | 119288 | fits | — |
