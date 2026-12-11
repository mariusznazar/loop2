# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 10 | 407979 | 163192 | too large | reads about 163192 tokens, more than 150000 |
| 2 | 5 | 285897 | 114359 | fits | — |
| 3 | 9 | 363461 | 145385 | fits | — |
| 4 | 7 | 278482 | 111393 | fits | — |
| 5 | 10 | 357519 | 143008 | fits by ranges of tests/sim/skills.test.mjs | counted whole it reads about 158920 tokens, more than 150000 |
| 6 | 4 | 277711 | 111085 | fits | — |
| 7 | 8 | 350844 | 140338 | fits by ranges of src/browser/sim/saved-game.ts | counted whole it reads about 165901 tokens, more than 150000 |
| 8 | 5 | 317664 | 127066 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 242969 tokens, more than 150000 |
| 9 | 7 | 347852 | 139141 | fits | — |
| 10 | 7 | 313771 | 125509 | fits | — |
| 11 | 5 | 334024 | 133610 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 195827 tokens, more than 150000 |
| 12 | 3 | 351303 | 140522 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 156209 tokens, more than 150000 |
| 13 | 3 | 223173 | 89270 | fits | — |
| 14 | 5 | 342263 | 136906 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 199842 tokens, more than 150000 |
| 15 | 6 | 282650 | 113060 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 190159 tokens, more than 150000 |
| 16 | 4 | 259541 | 103817 | fits | — |
