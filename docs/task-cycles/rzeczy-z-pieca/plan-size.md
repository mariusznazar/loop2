# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 149008 | 59604 | fits | — |
| 2 | 3 | 146859 | 58744 | fits | — |
| 3 | 10 | 358882 | 143553 | fits | — |
| 4 | 7 | 252883 | 101154 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 190113 tokens, more than 150000 |
| 5 | 9 | 324798 | 129920 | fits | — |
| 6 | 5 | 275169 | 110068 | fits | — |
| 6b | 7 | 289622 | 115849 | fits | — |
| 7 | 10 | 287125 | 114850 | fits | — |
| 8 | 5 | 243925 | 97570 | fits | — |
| 9 | 5 | 334018 | 133608 | fits | — |
| 10 | 6 | 226649 | 90660 | fits | — |
| 10b | 3 | 187357 | 74943 | fits | — |
| 11 | 7 | 340931 | 136373 | fits | — |
| 12 | 8 | 319747 | 127899 | fits | — |
| 13 | 8 | 243179 | 97272 | fits | — |
| 14 | 7 | 305801 | 122321 | fits | — |
| 15 | 5 | 262129 | 104852 | fits | — |
| 16 | 5 | 223647 | 89459 | fits | — |
| 17 | 5 | 348791 | 139517 | fits | — |
| 18 | 3 | 283698 | 113480 | fits | — |
| 19 | 5 | 345299 | 138120 | fits | — |
