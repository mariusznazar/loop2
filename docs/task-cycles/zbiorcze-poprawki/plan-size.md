# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 200689 | 80276 | fits | — |
| 2 | 4 | 365837 | 146335 | fits by ranges of README.md | counted whole it reads about 155207 tokens, more than 150000 |
| 3 | 5 | 274800 | 109920 | fits | — |
| 4 | 9 | 364029 | 145612 | fits | — |
| 5 | 8 | 296169 | 118468 | fits | — |
| 6 | 7 | 340678 | 136272 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 155019 tokens, more than 150000 |
| 7 | 6 | 266330 | 106532 | fits | — |
| 8 | 4 | 183706 | 73483 | fits | — |
