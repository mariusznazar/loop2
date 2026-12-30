# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 216214 | 86486 | fits | — |
| 2 | 10 | 359556 | 143823 | fits by ranges of src/browser/sim/types.ts | counted whole it reads about 159705 tokens, more than 150000 |
| 3 | 9 | 366297 | 146519 | fits | — |
| 4 | 8 | 279145 | 111658 | fits | — |
| 5 | 9 | 331902 | 132761 | fits | — |
| 6 | 9 | 358586 | 143435 | fits by ranges of src/browser/tokens.css | counted whole it reads about 202362 tokens, more than 150000 |
| 7 | 9 | 413493 | 165398 | too large | reads about 165398 tokens, more than 150000 |
| 8 | 10 | 402195 | 160878 | too large | reads about 160878 tokens, more than 150000 |
| 9 | 8 | 385151 | 154061 | too large | reads about 154061 tokens, more than 150000 |
| 10 | 8 | 394392 | 157757 | too large | reads about 157757 tokens, more than 150000 |
| 11 | 10 | 367810 | 147124 | fits by ranges of src/browser/view/send-card.tsx | counted whole it reads about 153367 tokens, more than 150000 |
| 12 | 7 | 382346 | 152939 | too large | reads about 152939 tokens, more than 150000 |
| 13 | 8 | 365141 | 146057 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 235705 tokens, more than 150000 |
| 14 | 10 | 352063 | 140826 | fits by ranges of tests/sim/saved-game-pieces.test.mjs | counted whole it reads about 171272 tokens, more than 150000 |
| 15 | 3 | 226643 | 90658 | fits | — |
