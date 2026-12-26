# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 4 | 125623 | 50250 | fits | — |
| 2 | 1 | 318629 | 127452 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 198086 tokens, more than 150000 |
| 3 | 1 | 278881 | 111553 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 177950 tokens, more than 150000 |
| 4 | 1 | 294909 | 117964 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 189517 tokens, more than 150000 |
| 5 | 1 | 208555 | 83422 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 153654 tokens, more than 150000 |
| 6 | 1 | 314498 | 125800 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 193738 tokens, more than 150000 |
| 7 | 1 | 273614 | 109446 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 180302 tokens, more than 150000 |
| 8 | 1 | 337987 | 135195 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 207452 tokens, more than 150000 |
| 9 | 1 | 226642 | 90657 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 161777 tokens, more than 150000 |
| 10 | 3 | 289750 | 115900 | fits | — |
| 11 | 3 | 210037 | 84015 | fits by ranges of guidelines/styleguide-browser-view.md | counted whole it reads about 158219 tokens, more than 150000 |
