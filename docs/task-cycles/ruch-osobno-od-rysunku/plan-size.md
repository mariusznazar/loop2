# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 342109 | 136844 | fits | — |
| 2 | 5 | 346103 | 138442 | fits | — |
| 3 | 5 | 370575 | 148230 | fits | — |
| 4 | 6 | 396985 | 158794 | too large | reads about 158794 tokens, more than 150000 |
| 5 | 7 | 380418 | 152168 | too large | reads about 152168 tokens, more than 150000 |
| 6 | 5 | 332438 | 132976 | fits by ranges of tests/view/scene-picture.test.mjs | counted whole it reads about 158671 tokens, more than 150000 |
| 7 | 6 | 392324 | 156930 | too large | reads about 156930 tokens, more than 150000 |
| 8 | 2 | 283207 | 113283 | fits | — |
| 9 | 3 | 192988 | 77196 | fits | — |
| 10 | 6 | 305227 | 122091 | fits | — |
| 11 | 5 | 300152 | 120061 | fits | — |
| 12 | 2 | 326905 | 130762 | fits | — |
| 13 | 9 | 336956 | 134783 | fits | — |
| 14 | 4 | 356866 | 142747 | fits | — |
