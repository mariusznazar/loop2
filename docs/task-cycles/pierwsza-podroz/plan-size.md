# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 313501 | 125401 | fits | — |
| 2 | 8 | 273711 | 109485 | fits | — |
| 3 | 9 | 285281 | 114113 | fits | — |
| 4 | 6 | 207662 | 83065 | fits | — |
| 5 | 9 | 338521 | 135409 | fits by ranges of src/browser/tokens.css | counted whole it reads about 194964 tokens, more than 150000 |
| 6 | 6 | 315190 | 126076 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 159448 tokens, more than 150000 |
| 7 | 7 | 288493 | 115398 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 203344 tokens, more than 150000 |
| 8 | 2 | 223184 | 89274 | fits | — |
| 9 | 6 | 355734 | 142294 | fits | — |
| 10 | 6 | 347361 | 138945 | fits by ranges of src/browser/styles.css | counted whole it reads about 172637 tokens, more than 150000 |
| 11 | 10 | 349876 | 139951 | fits | — |
| 12 | 6 | 331327 | 132531 | fits | — |
| 13 | 4 | 359913 | 143966 | fits | — |
| 14 | 7 | 346268 | 138508 | fits | — |
| 15 | 6 | 362507 | 145003 | fits | — |
| 16 | 7 | 354535 | 141814 | fits by ranges of src/browser/view/program-panel.tsx | counted whole it reads about 150370 tokens, more than 150000 |
| 17 | 4 | 352466 | 140987 | fits | — |
| 18 | 4 | 335039 | 134016 | fits | — |
| 19 | 8 | 367244 | 146898 | fits | — |
| 20 | 10 | 344122 | 137649 | fits | — |
| 21 | 6 | 345528 | 138212 | fits | — |
| 22 | 8 | 364136 | 145655 | fits by ranges of src/browser/view/run-screen.tsx | counted whole it reads about 150452 tokens, more than 150000 |
| 23 | 5 | 364096 | 145639 | fits | — |
| 24 | 10 | 280790 | 112316 | fits | — |
| 25 | 4 | 339488 | 135796 | fits | — |
