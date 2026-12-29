# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 177263 | 70906 | fits | — |
| 2 | 5 | 318661 | 127465 | fits | — |
| 3 | 7 | 283247 | 113299 | fits | — |
| 4 | 3 | 189218 | 75688 | fits | — |
| 5 | 9 | 363674 | 145470 | fits | — |
| 6 | 5 | 262045 | 104818 | fits | — |
| 7 | 6 | 251092 | 100437 | fits | — |
| 8 | 3 | unknown | unknown | unchecked | `src/browser/sim/carried-save.ts:773-948` goes beyond the file's 614 lines |
| 9 | 8 | 353841 | 141537 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 165223 tokens, more than 150000 |
| 10 | 5 | 266095 | 106438 | fits | — |
| 11 | 3 | 194937 | 77975 | fits | — |
| 12 | 4 | 358329 | 143332 | fits | — |
| 13 | 8 | 363950 | 145580 | fits by ranges of src/browser/maps-screen.css | counted whole it reads about 159363 tokens, more than 150000 |
| 14 | 7 | 372906 | 149163 | fits by ranges of src/browser/maps-screen.css | counted whole it reads about 164593 tokens, more than 150000 |
| 15 | 7 | 368429 | 147372 | fits by ranges of src/browser/run-screen.css | counted whole it reads about 168755 tokens, more than 150000 |
| 16 | 7 | 370570 | 148228 | fits | — |
| 17 | 7 | 374528 | 149812 | fits | — |
| 18 | 6 | 359918 | 143968 | fits | — |
| 19 | 5 | 336911 | 134765 | fits | — |
| 20 | 5 | 197175 | 78870 | fits | — |
| 21 | 7 | 366163 | 146466 | fits | — |
