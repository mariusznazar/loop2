# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 283240 | 113296 | fits | — |
| 2 | 8 | 340084 | 136034 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 179828 tokens, more than 150000 |
| 3 | 10 | 332460 | 132984 | fits by ranges of src/browser/styles.css | counted whole it reads about 166288 tokens, more than 150000 |
| 4 | 9 | 336429 | 134572 | fits | — |
| 5 | 4 | 371388 | 148556 | fits by ranges of src/browser/sim/data/scene.ts | counted whole it reads about 152050 tokens, more than 150000 |
