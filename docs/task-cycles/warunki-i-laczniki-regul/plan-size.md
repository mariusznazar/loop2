# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 148299 | 59320 | fits | — |
| 2 | 9 | 580898 | 232360 | too large | reads about 232360 tokens, more than 150000 |
| 3 | 6 | 482358 | 192944 | too large | reads about 192944 tokens, more than 150000 |
| 4 | 7 | 317593 | 127038 | fits | — |
| 5 | 10 | 407752 | 163101 | too large | reads about 163101 tokens, more than 150000 |
| 6 | 6 | 228073 | 91230 | fits | — |
| 7 | 4 | 324325 | 129730 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 244489 tokens, more than 150000 |
| 8 | 4 | 309670 | 123868 | fits | — |
| 9 | 5 | 357784 | 143114 | fits | — |
| 10 | 4 | 323410 | 129364 | fits | — |
| 11 | 6 | 312498 | 125000 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 201783 tokens, more than 150000 |
| 12 | 4 | 317399 | 126960 | fits | — |
| 13 | 3 | 365093 | 146038 | fits | — |
| 14 | 1 | 297894 | 119158 | fits | — |
