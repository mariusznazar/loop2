# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 3 | 371393 | 148558 | fits by ranges of tests/view/tutorial-step.test.mjs | counted whole it reads about 169770 tokens, more than 150000 |
| 2 | 3 | 372366 | 148947 | fits by ranges of tests/view/tutorial-layer.test.mjs | counted whole it reads about 158026 tokens, more than 150000 |
| 3 | 3 | 354139 | 141656 | fits by ranges of src/browser/styles.css | counted whole it reads about 174694 tokens, more than 150000 |
| 4 | 5 | 348263 | 139306 | fits by ranges of src/browser/program-panel.css | counted whole it reads about 157424 tokens, more than 150000 |
| 5 | 5 | 314236 | 125695 | fits | — |
| 6 | 5 | 289988 | 115996 | fits | — |
| 7 | 4 | 333177 | 133271 | fits | — |
| 8 | 5 | 362556 | 145023 | fits | — |
