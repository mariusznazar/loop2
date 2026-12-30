# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 179109 | 71644 | fits | — |
| 2 | 7 | 370001 | 148001 | fits by ranges of tests/view/over-screen.test.mjs | counted whole it reads about 161650 tokens, more than 150000 |
| 3 | 5 | 183455 | 73382 | fits | — |
| 4 | 2 | 310810 | 124324 | fits by ranges of src/browser/styles.css | counted whole it reads about 158390 tokens, more than 150000 |
| 5 | 5 | 354276 | 141711 | fits by ranges of tests/view/program-panel.test.mjs | counted whole it reads about 183238 tokens, more than 150000 |
