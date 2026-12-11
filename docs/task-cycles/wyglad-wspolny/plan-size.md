# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 1 | 328461 | 131385 | fits | — |
| 2 | 1 | 294371 | 117749 | fits | — |
| 3 | 7 | 538194 | 215278 | too large | reads about 215278 tokens, more than 150000 |
| 4 | 6 | 374961 | 149985 | fits by ranges of tests/view/shared-controls.test.mjs | counted whole it reads about 204376 tokens, more than 150000 |
| 5 | 7 | 521187 | 208475 | too large | reads about 208475 tokens, more than 150000 |
| 6 | 9 | 552897 | 221159 | too large | reads about 221159 tokens, more than 150000 |
| 7 | 8 | 471218 | 188488 | too large | reads about 188488 tokens, more than 150000 |
| 8 | 5 | 349910 | 139964 | fits | — |
| 20 | 5 | 368574 | 147430 | fits | — |
| 21 | 4 | 329778 | 131912 | fits | — |
| 19 | 6 | 311280 | 124512 | fits by ranges of tests/view/character-screen.test.mjs | counted whole it reads about 150420 tokens, more than 150000 |
| 9 | 6 | 330538 | 132216 | fits by ranges of tests/view/maps-screen.test.mjs | counted whole it reads about 186214 tokens, more than 150000 |
| 10 | 7 | 437836 | 175135 | too large | reads about 175135 tokens, more than 150000 |
| 11 | 4 | 357635 | 143054 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 187745 tokens, more than 150000 |
| 12 | 4 | 371814 | 148726 | fits | — |
| 22 | 6 | 334603 | 133842 | fits by ranges of tests/view/run-screen.test.mjs | counted whole it reads about 151837 tokens, more than 150000 |
| 13 | 6 | 347214 | 138886 | fits | — |
| 23 | 5 | 367394 | 146958 | fits by ranges of src/browser/styles.css | counted whole it reads about 166844 tokens, more than 150000 |
| 14 | 7 | 302495 | 120998 | fits | — |
| 15 | 6 | 346224 | 138490 | fits by ranges of tests/view/account-screen.test.mjs | counted whole it reads about 278033 tokens, more than 150000 |
| 16 | 1 | 77546 | 31019 | fits | — |
| 18 | 7 | 359044 | 143618 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 240809 tokens, more than 150000 |
| 17 | 3 | 299435 | 119774 | fits | — |
