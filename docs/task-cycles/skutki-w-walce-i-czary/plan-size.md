# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 201809 | 80724 | fits | — |
| 2 | 4 | 184157 | 73663 | fits | — |
| 3 | 5 | 322279 | 128912 | fits | — |
| 4 | 7 | 118930 | 47572 | fits | — |
| 5 | 6 | 357080 | 142832 | fits by ranges of tests/sim/carried-documents.mjs | counted whole it reads about 192892 tokens, more than 150000 |
| 6 | 10 | 331401 | 132561 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 157345 tokens, more than 150000 |
| 7 | 9 | 327025 | 130810 | fits | — |
| 8 | 10 | 320529 | 128212 | fits | — |
| 9 | 4 | 289461 | 115785 | fits | — |
| 10 | 4 | 236177 | 94471 | fits | — |
| 11 | 10 | 305942 | 122377 | fits | — |
| 12 | 6 | 231009 | 92404 | fits | — |
| 13 | 8 | 315703 | 126282 | fits | — |
| 14 | 7 | 267788 | 107116 | fits | — |
| 15 | 2 | 105718 | 42288 | fits | — |
| 16 | 3 | 160438 | 64176 | fits | — |
