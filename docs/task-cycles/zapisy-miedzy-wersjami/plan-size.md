# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 5 | 505793 | 202318 | too large | reads about 202318 tokens, more than 150000 |
| 2 | 5 | unknown | unknown | unchecked | `tests/view/previous-save.test.mjs:801-865` goes beyond the file's 743 lines; `tests/view/previous-save.test.mjs:937-990` goes beyond the file's 743 lines; `tests/view/previous-save.test.mjs:1270-1304` goes beyond the file's 743 lines |
| 3 | 9 | unknown | unknown | unchecked | `tests/sim/previous-programs.test.mjs:1-60` names no file under the root |
| 4 | 5 | 329896 | 131959 | fits | — |
| 5 | 8 | 521593 | 208638 | too large | reads about 208638 tokens, more than 150000 |
| 6 | 10 | 439514 | 175806 | too large | reads about 175806 tokens, more than 150000 |
| 7 | 6 | 560651 | 224261 | too large | reads about 224261 tokens, more than 150000 |
| 8 | 4 | 514196 | 205679 | too large | reads about 205679 tokens, more than 150000 |
| 9 | 4 | 531814 | 212726 | too large | reads about 212726 tokens, more than 150000 |
| 10 | 5 | 521041 | 208417 | too large | reads about 208417 tokens, more than 150000 |
| 11 | 8 | 700736 | 280295 | too large | reads about 280295 tokens, more than 150000 |
| 12 | 7 | 459833 | 183934 | too large | reads about 183934 tokens, more than 150000 |
| 13 | 3 | 374607 | 149843 | fits | — |
| 14 | 5 | 328839 | 131536 | fits | — |
| 15 | 5 | 361841 | 144737 | fits | — |
| 16 | 4 | 418263 | 167306 | too large | reads about 167306 tokens, more than 150000 |
| 17 | 4 | 378715 | 151486 | too large | reads about 151486 tokens, more than 150000 |
| 18 | 4 | unknown | unknown | unchecked | `tests/sim/saved-game.test.mjs:5732-5865` goes beyond the file's 4632 lines |
| 19 | 4 | unknown | unknown | unchecked | `tests/sim/saved-game.test.mjs:5732-5830` goes beyond the file's 4632 lines |
| 20 | 3 | 381074 | 152430 | too large | reads about 152430 tokens, more than 150000 |
| 21 | 2 | 471176 | 188471 | too large | reads about 188471 tokens, more than 150000 |
| 22 | 7 | 589939 | 235976 | too large | reads about 235976 tokens, more than 150000 |
| 23 | 4 | 333302 | 133321 | fits by ranges of tests/view/page-screens-by-address.test.mjs | counted whole it reads about 160933 tokens, more than 150000 |
| 24 | 5 | 345753 | 138302 | fits | — |
| 25 | 7 | 531319 | 212528 | too large | reads about 212528 tokens, more than 150000 |
| 26 | 7 | unknown | unknown | unchecked | `tests/view/previous-save.test.mjs:1080-1270` goes beyond the file's 743 lines; `tests/view/previous-save.test.mjs:1300-1400` goes beyond the file's 743 lines |
| 27 | 5 | 586962 | 234785 | too large | reads about 234785 tokens, more than 150000 |
| 28 | 4 | 487508 | 195004 | too large | reads about 195004 tokens, more than 150000 |
| 29 | 7 | unknown | unknown | unchecked | `tests/view/previous-save.test.mjs:937-1080` goes beyond the file's 743 lines; `tests/view/previous-save.test.mjs:1150-1216` goes beyond the file's 743 lines |
| 30 | 7 | 530545 | 212218 | too large | reads about 212218 tokens, more than 150000 |
| 31 | 6 | 521715 | 208686 | too large | reads about 208686 tokens, more than 150000 |
| 32 | 5 | 301588 | 120636 | fits | — |
| 33 | 4 | 511470 | 204588 | too large | reads about 204588 tokens, more than 150000 |
| 34 | 2 | 257963 | 103186 | fits | — |
| 35 | 2 | 121744 | 48698 | fits | — |
| 37 | 7 | 174934 | 69974 | fits | — |
| 36 | 2 | 131975 | 52790 | fits | — |
