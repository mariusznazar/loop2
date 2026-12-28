# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 297036 | 118815 | fits by ranges of tests/sim/data.test.mjs | counted whole it reads about 169675 tokens, more than 150000 |
| 1b | 3 | 216277 | 86511 | fits | — |
| 2 | 5 | 194600 | 77840 | fits | — |
| 3 | 10 | 228303 | 91322 | fits | — |
| 4 | 10 | 247412 | 98965 | fits | — |
| 5 | 5 | 242844 | 97138 | fits | — |
| 6 | 5 | 143971 | 57589 | fits | — |
| 7 | 3 | 250622 | 100249 | fits | — |
| 8 | 5 | 243912 | 97565 | fits | — |
| 9 | 9 | 284399 | 113760 | fits | — |
| 10 | 10 | 337384 | 134954 | fits | — |
| 11 | 4 | 182651 | 73061 | fits | — |
| 12 | 6 | 224443 | 89778 | fits | — |
| 13 | 9 | 346851 | 138741 | fits by ranges of src/browser/sim/types.ts | counted whole it reads about 153184 tokens, more than 150000 |
| 14 | 3 | 151731 | 60693 | fits | — |
| 15 | 6 | 335232 | 134093 | fits | — |
| 16 | 4 | 273229 | 109292 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 196175 tokens, more than 150000 |
| 17 | 9 | 240664 | 96266 | fits | — |
| 18 | 3 | 331761 | 132705 | fits | — |
| 19 | 8 | 359046 | 143619 | fits | — |
| 20 | 4 | 331661 | 132665 | fits | — |
| 21 | 4 | 365063 | 146026 | fits | — |
| 22 | 6 | 367232 | 146893 | fits | — |
| 23 | 7 | 341594 | 136638 | fits | — |
| 24 | 7 | 269095 | 107638 | fits | — |
| 25 | 4 | 323226 | 129291 | fits | — |
| 26 | 5 | 228774 | 91510 | fits | — |
