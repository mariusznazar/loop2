# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 368903 | 147562 | fits | — |
| 2 | 21 | 652677 | 261071 | too large | changes 21 files, more than 10; reads about 261071 tokens, more than 150000 |
| 3 | 6 | 659542 | 263817 | too large | reads about 263817 tokens, more than 150000 |
