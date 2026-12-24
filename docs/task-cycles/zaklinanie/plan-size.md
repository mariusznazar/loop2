# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 7 | 353010 | 141204 | fits by ranges of tests/sim/carried-documents.mjs | counted whole it reads about 226051 tokens, more than 150000 |
| 2 | 10 | 354372 | 141749 | fits | — |
| 3 | 10 | 319333 | 127734 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 211826 tokens, more than 150000 |
| 4 | 5 | 224910 | 89964 | fits | — |
| 5 | 5 | 230509 | 92204 | fits | — |
| 6 | 10 | 322142 | 128857 | fits | — |
| 7 | 10 | 328876 | 131551 | fits by ranges of tests/sim/saved-game-fixture.mjs | counted whole it reads about 152288 tokens, more than 150000 |
| 8 | 0 | 39009 | 15604 | fits | — |
| 9 | 4 | 289480 | 115792 | fits | — |
| 10 | 9 | 365050 | 146020 | fits | — |
| 11 | 3 | 285811 | 114325 | fits | — |
| 12 | 8 | 345489 | 138196 | fits | — |
| 13 | 10 | 316159 | 126464 | fits | — |
| 14 | 8 | 266802 | 106721 | fits | — |
| 15 | 7 | 236789 | 94716 | fits | — |
| 16 | 10 | 315558 | 126224 | fits | — |
| 17 | 8 | 302482 | 120993 | fits | — |
| 18 | 2 | 243967 | 97587 | fits | — |
