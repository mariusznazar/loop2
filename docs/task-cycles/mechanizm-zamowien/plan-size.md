# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 4 | 303450 | 121380 | fits | — |
| 2 | 2 | 265329 | 106132 | fits | — |
| 3 | 1 | 270530 | 108212 | fits | — |
| 4 | 8 | 338712 | 135485 | fits | — |
| 5 | 5 | 302236 | 120895 | fits | — |
| 6 | 2 | 277162 | 110865 | fits | — |
| 7 | 5 | 179578 | 71832 | fits | — |
| 8 | 3 | 285541 | 114217 | fits | — |
| 9 | 4 | 219653 | 87862 | fits | — |
| 10 | 6 | 267163 | 106866 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 168246 tokens, more than 150000 |
| 11 | 7 | 250742 | 100297 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 161016 tokens, more than 150000 |
| 12 | 5 | 256233 | 102494 | fits | — |
| 13 | 4 | 230436 | 92175 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 154644 tokens, more than 150000 |
| 14 | 7 | 373416 | 149367 | fits by ranges of tests/sim/carried-documents.mjs | counted whole it reads about 199313 tokens, more than 150000 |
