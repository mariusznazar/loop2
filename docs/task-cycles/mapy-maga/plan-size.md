# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 258159 | 103264 | fits | — |
| 2 | 2 | 282892 | 113157 | fits | — |
| 3 | 3 | 283542 | 113417 | fits | — |
| 4 | 7 | 282485 | 112994 | fits | — |
| 5 | 6 | 216699 | 86680 | fits | — |
| 6 | 4 | 244153 | 97662 | fits | — |
| 7 | 3 | 372708 | 149084 | fits by ranges of src/browser/view/program-editor.ts | counted whole it reads about 158190 tokens, more than 150000 |
| 8 | 2 | 373590 | 149436 | fits | — |
| 15 | 5 | 237632 | 95053 | fits | — |
| 9 | 3 | 274038 | 109616 | fits | — |
| 10 | 3 | 178468 | 71388 | fits | — |
| 11 | 2 | 235393 | 94158 | fits | — |
| 12 | 5 | 252997 | 101199 | fits | — |
| 13 | 2 | 74310 | 29724 | fits | — |
| 14 | 1 | 128682 | 51473 | fits | — |
| 16 | 3 | 215939 | 86376 | fits | — |
| 17 | 2 | 190830 | 76332 | fits | — |
