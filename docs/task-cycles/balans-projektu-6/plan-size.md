# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 90934 | 36374 | fits | — |
| 2 | 8 | 334971 | 133989 | fits | — |
| 3 | 10 | 300650 | 120260 | fits by ranges of tests/sim/reference-programs.mjs | counted whole it reads about 154991 tokens, more than 150000 |
| 4 | 7 | 267737 | 107095 | fits | — |
| 5 | 3 | 207738 | 83096 | fits | — |
