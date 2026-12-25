PASS 03c7ad6828015a83cfba2b5e1108536d3237c425

Review of the fix of the red CI run, range de6a99a3..03c7ad68: one commit, one test file, 4 lines added. No product code changed.

## The finding

| Finding | State | Evidence |
|---|---|---|
| CI part 4: "with one map opened its button stands beside Restart on a phone", `599 !== 543` (`.runs/ci-part4.log:136-149`; the only failure, 42 of 43 pass) | fixed on this computer; the runner itself is not checked | The cause holds: with 0.1 px of extra letter spacing on the buttons the old test fails here with the very numbers of the CI, `599 !== 543`. The new test passes with 1 px of extra spacing, ten times as much. |

**The test is not weakened to pass.** What it guards is that one way on is not drawn as the list of many. With that fault put in (the box for any number of buttons), the new test fails, `547 !== 491`. The assertion is unchanged; only the width of the page moved, and 600 px is still the phone layout (D-396). The reason stands in the comment and is right: whether three buttons share a row at 360 px depends on the font, and no decision asks that they do.

**No fault of the product is hidden.** Where the text is wider, „Otwarte” stands one row lower at 360 px. The wrapper of slice 19 is `display: contents` there, so it takes no part in the layout, and the fixer's probe gives the same places without it. D-368 and the styleguide ask only that fewer than three buttons get no box of their own, which stays true.

## Critical

None.

## Important

None.

## Minor

None.

## Declined to judge

None.

## Checks

The browser tests ran without a window, one at a time, in a separate worktree of the head, with 20.6 GB of memory free.

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git status --short` | 03c7ad68; clean before and after |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node --test tests/browser/end-window.test.mjs` on the head | exit 0, 4 pass |
| the same with `:has(> :nth-child(3))` taken off the selector | exit 1, the one-button case fails, as it should |
| the test of de6a99a3 with 0.1 px of letter spacing on the buttons | exit 1, `599 !== 543`, as in the CI |
| the test of the head with 1 px of letter spacing | exit 0, 4 pass |
| Prettier `--check` on the file | exit 0 |

Not run: the full gate, which is the CI's, and anything on Linux. That the runner's text is wider is therefore an inference, though the numbers agree; the next CI run settles it.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/reviewer/head` in the reviewed worktree's ignored `.runs/`, a worktree of the head with a link to `node_modules`; removed, the link first.

## Unread material

Of the CI log, only the lines on the failed case and the list of results beside it. The commits between 25a56f39 and de6a99a3 are outside this range and were not reviewed here.

## Searches not found or unclear

none
