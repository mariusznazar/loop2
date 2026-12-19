PASS 2fe5aa134e92acd5ee43edcee693e82751d1e369

# Review of the fix of the red CI run — task "edycja-reguly"

Range `82866e94..2fe5aa13`: one commit, one file, `tests/view/body-row-cells.test.mjs` (+13 −11). Head confirmed by `git rev-parse HEAD`. Bound by `ci-fix-findings.md` (I-CI-1) and `ci-fix-report.md`.

**I-CI-1: fixed.** No new finding.

## The case at line 445 ("the frame of the temperature cell is amber by a fire, also at 37,0 °C, and bluish away from fire on a map that cools the body")

Each requirement the case checked still stands, with the same strength or more:

- **Amber at a fire.** With a campfire on the character's tile, the temperature cell's declared frame must equal `"var(--warming-frame)"`, as before. The precondition `temperature === 37` stays, so "also at 37,0 °C" is still held.
- **Bluish away from fire on a map that cools the body.** After `show(base)` (no fire, Las at 25 °C) the temperature cell must equal `"var(--chill-zone)"`, as before.
- **No other cell taking either colour.**
  - The three other button cells must now equal `PLAIN` = `"var(--place-control-border, var(--control-border))"`, compared with `deepEqual` over the whole list of four.
  - A cell that took `warming-frame` or `chill-zone` would differ from `PLAIN` and fail the case, as it would have differed from `null` before.
  - A cell that lost the plain frame to some other colour would fail too, which `null` caught only where that colour came from a rule matching the cell.
- **The expected value is the product's own declaration, not a copy of today's result.**
  - `src/browser/styles.css:428-429` declares `border: var(--frame-width) solid;` then `border-color: var(--place-control-border, var(--control-border));` for the shared button.
  - The settlement of the task's row 6 (styleguide rule "States of shared controls"; my earlier review, I-4 aside) gives that the frame of a shared control reads the place's property with `control-border` as its fallback.
  - The same constant stands in `tests/view/shared-controls.test.mjs` (`BASE_FRAME`, `PLACE_FRAME`) and `tests/view/run-controls-look.test.mjs`.
  - The value does not stand in for the requirement: the requirement is the two colours of the temperature cell and the plain frame elsewhere, and the plain frame is now named by what the rule declares.

The cause the findings give holds: slice 4 (`a4b820bb`) split the shorthand into a longhand `border-color` with `var()`.

- Before, `rule.style.getPropertyValue("border-color")` of the plain button gave `""`, a shorthand holding a `var()`, so `declaredFrame` returned `null`.
- Now it returns the declared longhand.

The other use of `declaredFrame` (line 604, `"var(--chill-zone)"` after a death of cold) is unaffected.

## Comments

Both stay true:

- the helper's doc comment (lines 137-144) now says the plain button "reads `--place-control-border` with `control-border` as its fallback";
- the case's comment (lines 451-452) says `PLAIN` is "the plain frame of the button, `control-border` read through the place's property, which no rule of the row changes".

The comment over the case (lines 441-443) is unchanged and still true.

## No product code changed

`git diff --name-only 82866e94..2fe5aa13` lists `tests/view/body-row-cells.test.mjs` alone.

## Other tests that read a declared frame of a shared control

Searched `git grep -l` over `tests/` for `declaredFrame`, `control-border`, `place-control-border`, `warming-frame` and `chill-zone`. The search found 10 files.

- `declaredFrame` stands only in `body-row-cells.test.mjs`.
- `tests/view/shared-controls.test.mjs` and `tests/view/run-controls-look.test.mjs` already expect `var(--place-control-border, var(--control-border))`.
- The others read frames that are not the shared button's, or read the role in prose:
  - `character-screen.test.mjs:950`: a frame declared by the screen's own rule;
  - `headquarters-screen.test.mjs:1783`: the card's shorthand;
  - `over-screen.test.mjs:845`;
  - `trip-plan.test.mjs`;
  - `condition-frames.test.mjs`: comments and citations.

Each `*.test.mjs` among them was run one file at a time in a worktree of `2fe5aa13`, after `node scripts/build.mjs`, 02:56:44–02:57:29. All exit 0:

| File | Pass | Fail |
|---|---|---|
| `body-row-cells` | 9 | 0 |
| `character-screen` | 47 | 0 |
| `condition-frames` | 7 | 0 |
| `headquarters-screen` | 66 | 0 |
| `over-screen` | 27 | 0 |
| `run-controls-look` | 12 | 0 |
| `shared-controls` | 176 | 0 |
| `trip-plan` | 14 | 0 |

The two Python files the search found also pass:

- `tests/invariants/test_browser_view_token_values.py`: 4 passed;
- `tests/invariants/test_design_token_contrast.py`: 5 passed.

The red CI run itself was a full `npm test` on `82866e94`, and it named this one test as the only failure. So no other test fails the same way in CI at that head. The fix commit changes no product file and no other test.

A note for the record of the cycle: this is the second test my review of the whole change missed, after `menu-bar-look.test.mjs`. It was not in the range's changed files, and slice 12's executor had wrongly reported it as failing on the base. A review that runs only the changed test files cannot catch a test the change breaks without touching. Only the full gate, which the cycle held back, would.

## Checks run

| Check | Command | Result |
|---|---|---|
| The file, through the one command | `npm test -- tests/view/body-row-cells.test.mjs` (worktree of `2fe5aa13`) | 0 — 9 pass, 0 fail |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, head `2fe5aa13`) | 0 — "0 errors" |
| Format and lint of the file | `npx prettier --check tests/view/body-row-cells.test.mjs`, `npx eslint tests/view/body-row-cells.test.mjs` | 0, 0 |
| Frame-reading tests, one file at a time | `node --test <file>` for the 8 view files above | 0 each |
| Invariant tests found by the search | `python -B -m pytest -q tests/invariants/test_browser_view_token_values.py`, `…/test_design_token_contrast.py` | 0, 0 |

The full gate was not run (held back). No check ran longer than 15 minutes.

## Working copies

- A worktree `.runs/review-whole/cihead` (`2fe5aa13`) with a junction `node_modules`. Both were removed: the junction with `rmdir`, then `git worktree remove --force` and `prune`. `git worktree list` shows no `review-whole` entry.
- The main checkout's `node_modules` is intact, and the reviewed worktree is clean at `2fe5aa13`.
- Remaining text files in `.runs\review-whole\`: `build-ci.txt`, `npm-brc.txt`, `ci-fc.txt`.

## Unread material

- `tests/view/body-row-cells.test.mjs`: read lines 130-175, 436-480 and 590-612 (the helper, the case and the other use of the helper), not the whole file.
- The other eight files the search found: only their matching lines were read; they were run, not read whole.
- `tests/view/page-document.mjs`: not read.
- The CI run's log: not opened. I took its result from the findings file.
- The commits between the head I reviewed last (`47b3b85b`) and this base (`82866e94`): `ece3e96c`, `975db126`, `b2c2d5e0`, `82866e94`. They are outside this range and were not reviewed here.
- The guideline files: not read again. I relied on my reading of `guidelines/testing.md` earlier the same day for the rule "Changing an existing test": the case changes an expected value with its cause on the side of the product's declaration, named in the comment.

## Searches not found or unclear

none
