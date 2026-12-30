# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 9 | 342458 | 136984 | fits | — |
| 2 | 4 | 233039 | 93216 | fits | — |
| 3 | 3 | 285256 | 114103 | fits | — |
| 4 | 5 | 503089 | 201236 | too large | reads about 201236 tokens, more than 150000 |
| 5 | 6 | 310384 | 124154 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 215308 tokens, more than 150000 |
| 6 | 9 | 352437 | 140975 | fits | — |
| 7 | 5 | 353203 | 141282 | fits by ranges of src/browser/tokens.css | counted whole it reads about 199572 tokens, more than 150000 |
| 8 | 7 | 365775 | 146310 | fits by ranges of src/browser/view/rule-row.tsx | counted whole it reads about 155623 tokens, more than 150000 |
| 9 | 2 | 263809 | 105524 | fits | — |
| 10 | 8 | 403877 | 161551 | too large | reads about 161551 tokens, more than 150000 |
| 11 | 6 | 368025 | 147210 | fits | — |
| 12 | 3 | 363255 | 145302 | fits | — |
| 13 | 8 | 384486 | 153795 | too large | reads about 153795 tokens, more than 150000 |
| 14 | 7 | 415602 | 166241 | too large | reads about 166241 tokens, more than 150000 |
| 15 | 4 | 356714 | 142686 | fits | — |
| 16 | 10 | 301190 | 120476 | fits | — |
