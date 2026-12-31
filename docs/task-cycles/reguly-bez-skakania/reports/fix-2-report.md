# Report of the second fix: finding N1

**Status:** `done`

Commit `96c0f3845b1aae93c9f131e2f5602d3a93f29c6b` on `task/reguly-bez-skakania`, over `e0f4c0c8c`. Not pushed.

- `tests/browser/rule-row-heights.test.mjs` +27 −0

No product code changed: the new test shows no fault in it. N2 stays as it is.

## Finding

**N1. The clause of D-1371 „in a map run also where the rule names none” has no test that holds it: fixed.** The new test „a row is as high with its reason as with the reason taken away”, one for each layout, opens the program of a map run with the function unfolded. It measures every plain row that names a reason, takes the reason out of the page and measures the row again. It carries the `decision:` line of that sentence.

With the selector `.rule-act:where(.in-run .rule-list-row:not(.rule-use) *) > .rule-line` deleted and the game built again, the test of the computer layout fails with three rows that are 74 px high beside a reason and 62 px without it: „Idź — Jagoda, Włókno i Kamień”, „Zaklnij ciepłem — Nogawice z włókna” and „Zaklnij płomykiem — Kamienny nóż”. The other nine tests of the file pass then, the phone's new one among them, since the selector works in the computer layout alone.

## Checks

| Check | Exit code | Result |
|---|---|---|
| `node --test tests/browser/rule-row-heights.test.mjs`, selector removed | 1 | 9 pass, 1 fail: the new test, computer layout |
| the same command, selector in place, after a new build | 0 | 10 pass, 0 fail |
| `npx eslint tests/browser` | 0 | clean |
| `npx prettier --check tests/browser/rule-row-heights.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`, through `heavy.py` | 0 | 2 pass |

**Not run:** the full gate `npm test`, left to CI, and the other tests, since only this test file changed. The fix repeats no walk (WAY-406).

## Screenshots of the mark „!”

Repository `mariusznazar/screenshots`, branch `loop2/reguly-bez-skakania`, commit `b642c76bbc6ddd798b93210af7699d142d2dfcf6`. The computer pair is new, taken at 1280 × 720 from the same game state as the phone pair: „przed” on a build of the code of `fb2698582`, „po” on a build of this branch. Both were looked at before the push; made-up data only. On the computer the mark stays in the column at the right.

- Komputer 1280 × 720, wiersze ze znakiem „!”
  - przed: `![Komputer 1280 × 720, wiersze ze znakiem „!”, przed](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/komputer-wykrzyknik-przed.png?raw=true)`
  - po: `![Komputer 1280 × 720, wiersze ze znakiem „!”, po](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/komputer-wykrzyknik-po.png?raw=true)`
- Telefon 360 × 740, wiersze ze znakiem „!”, pushed before and unchanged
  - przed: `![Telefon 360 × 740, wiersze ze znakiem „!”, przed](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/telefon-wykrzyknik-przed.png?raw=true)`
  - po: `![Telefon 360 × 740, wiersze ze znakiem „!”, po](https://github.com/mariusznazar/screenshots/blob/b642c76bbc6ddd798b93210af7699d142d2dfcf6/loop2/reguly-bez-skakania/telefon-wykrzyknik-po.png?raw=true)`

The embed lines of `author-report.md`, at the earlier commit of that branch, still hold.

**Other places that state what changed:** none; the fix adds a test and alters nothing a file states.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none

## Choices

- The test takes the reason out of the page, as the review proposed. Rejected: a game state where the same rule stands once with a reason and once without, which depends on what the rules of the test's program happen to meet. If wrong: a row the game draws differently with no reason, not only without its element, passes unseen.

## Working copies

`.runs/author/` held the scripts, the two pictures and a clone of the repository for screenshots. Removed whole. For the „przed” picture `src/` of this worktree was set to `fb2698582`, built, and restored from the commit; `git status` was clean after it, and the present build is that of this branch.
