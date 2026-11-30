# Slice sizes

Too large: more than 150000 estimated tokens to read at 2.5 characters a token, or more than 10 files to change.

| Slice | Files to change | Characters to read | Estimated tokens | Verdict | Why |
|---|---|---|---|---|---|
| 1 | 8 | 352641 | 141057 | fits | — |
| 2 | 7 | 260577 | 104231 | fits | — |
| 3 | 2 | 359426 | 143771 | fits | — |
| 4 | 4 | 276119 | 110448 | fits | — |
| 5 | 7 | 338161 | 135265 | fits by ranges of tests/sim/saved-game.test.mjs | counted whole it reads about 226874 tokens, more than 150000 |
| 6 | 2 | 185581 | 74233 | fits | — |
| 7 | 8 | 360021 | 144009 | fits | — |
| 8 | 5 | 216939 | 86776 | fits | — |
| 9 | 5 | 201320 | 80528 | fits | — |
| 10 | 4 | 218941 | 87577 | fits | — |
| 11 | 2 | 369017 | 147607 | fits | — |
| 12 | 3 | 314720 | 125888 | fits by ranges of tests/view/rule-editor.test.mjs | counted whole it reads about 167034 tokens, more than 150000 |
| 13 | 1 | 310574 | 124230 | fits by ranges of tests/view/program-editor.test.mjs | counted whole it reads about 157996 tokens, more than 150000 |
| 14 | 2 | 351086 | 140435 | fits | — |
| 15 | 2 | 340993 | 136398 | fits | — |
| 16 | 3 | 354627 | 141851 | fits by ranges of src/browser/view/scene.tsx | counted whole it reads about 151502 tokens, more than 150000 |
| 17 | 2 | 351795 | 140718 | fits | — |
| 18 | 1 | 323759 | 129504 | fits | — |
| 19 | 2 | 161340 | 64536 | fits | — |
| 20 | 4 | 209709 | 83884 | fits | — |
| 21 | 1 | 222541 | 89017 | fits | — |
| 22 | 2 | 150101 | 60041 | fits | — |
| 23 | 0 | 236162 | 94465 | fits | — |
