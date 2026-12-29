PASS db5808ee21f074c444f9d50560ad1afbc24f753f

Range read: `git diff 6181eb81d db5808ee2` (6 files, 24 lines added, 22 removed). The findings file holds Minor findings alone.

## The findings of the findings file

1. **Fixed.** The comment above `.frame-warming` in `src/browser/run-screen.css` says "the map cools the body (D-58)", and the comment in `tests/view/body-row-cells.test.mjs:442-444` says "bluish away from fire on Skraj lasu, which cools the body". `git grep -niE 'colder than|zimniejsz' -- src tests` leaves two hits, both true sentences.
2. **Fixed.** The three comments are wrapped and no word of them changed.
3. **Fixed.** `FOREST` is `EDGE` in every place of `tests/sim/catch-up.test.mjs`; `FOREST_DEEP` rightly stays. The file passes.
4. **Remains, as meant.** The handoff left it: the decimals of the explanation are a choice of the human. Minor, blocks nothing.

The fix touches comments and one constant's name; no line of the game's data and no rule changed, so the measurement still stands for this head.

## New findings

### Critical, Important

None.

### Minor

1. Comments that still name Las where the test runs on Skraj lasu (`forestEdge`) since this task moved it there. The author names five: `tests/view/body-row-cells.test.mjs:37`, `:469` ("The fire gone, Las at −1 °C cools the body", where the air is that of Skraj lasu, 0 °C) and `:566`; `tests/view/body-row-explanation.test.mjs:42` and `:253`. Two more it does not name: `tests/view/body-row-dish.test.mjs:36` and `tests/view/breastplate-words.test.mjs:36`. They mislead a reader about the map and, at 469, about its air; the tests check the right thing. Within the task, outside the fix diff.

### Out of the task's scope

None.

**Declined to judge:** the rounding of finding 4, a choice of the human.

## Checks

Run in a worktree of `db5808ee2`, the installs, builds and tests through the queue `heavy.py` with 5 GB kept free. The browser was not opened: no change reaches the screen.

| Command | Result |
|---|---|
| `npm ci`, `npm run build` | exit 0, exit 0 |
| `node --test --test-concurrency=2 tests/sim/{catch-up,dish-effect,data,furnace-maps-two,map-landscapes}.test.mjs tests/view/body-row-cells.test.mjs` | 168 pass, 0 fail, exit 0 |
| `npx prettier --check` of the six files | exit 0 |
| `npx eslint` of the five that are code | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, exit 0 |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` | OK, exit 0 |

Not run: the full gate `npm test`, by the human's rule, left to CI on the pull request; mutation testing, since no behaviour changed. No check took more than 15 minutes.

**Reaches beyond the dispatch:** none

**Working copies:** a worktree at `.runs\review-whole\fix`, removed with `git worktree remove --force` and `git worktree prune`; the directory `.runs\review-whole` is removed too.

**Unread material:** none

**Searches not found or unclear:** none
