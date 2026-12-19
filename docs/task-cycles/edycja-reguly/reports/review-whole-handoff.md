# Handoff — reviewer of the whole change, task "edycja-reguly"

The person who requested the cycle delegated intermediate choices to the cycle's orchestrator; nothing here is that person's approval. You are a fresh reviewer that made none of the change.

- Worktree (read-only for you except your report and your directory; every path starts with it): `the worktree's root`, branch `task/edycja-reguly`. Process pin `33adedc82603015eea7cce7fbf9cb005dfd78bf4` in `.the-way`; the task did not move the pin.
- Your stage: the review of the whole change with `review-change`. Read WHOLE `.the-way/task-cycle/review/SKILL.md` and follow it; it sends you to `.the-way/task-cycle/review/whole_change.md` (read it and follow it) and to the other files it names when their step comes. You select your own foundation and guidelines by `.the-way/elements/common/way_of_working.md` "Reading the foundation" and `.the-way/product-guidelines/reading.md` (the parts touched: `browser-view`, `simulation`, `product-foundation`; the guideline files `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md` as the index of `guidelines/coding.md` says; the change does not touch the API client). Write the index of your selection of decisions into your directory and say in your report how many decisions you read whole.
- Range: base `d2bed2fb609595c56775c7ce808ed24538d9b847` (main) to head `bb4c75ea`; `git diff d2bed2fb..bb4c75ea` is the whole change (about 100 files), 40 commits. Read the full diff.
- Frozen task (WHOLE): `.runs/task-cycles/edycja-reguly/task-frozen.md`. Plan: `.runs/task-cycles/edycja-reguly/plan.md` (it was edited during the cycle: Goals and Changes of slices 1, 15, 18, 20, 21, 24, 27, 28, 35 gained sentences that give the places earlier slices left; read it as it stands now). There is no spec.
- Trust boundary: the part map names `src/browser/view/descriptions-setting.ts` as a boundary (slice 10 changed its comments and one test quotation; it had a review of its own, `.runs/task-cycles/edycja-reguly/reports/review-10-report.md`, PASS). Check crafted input at it again as the whole change touches it. No operation that cannot be undone.
- Reports to read: every slice except slice 10 had no review of its own, so you judge it; each slice's executor report is `.runs/task-cycles/edycja-reguly/reports/executor-<n>-report.md` (slice 1's retry: `executor-1-retry-report.md`; the first try `executor-1-report.md` is of a discarded commit), the foundation step's report `.runs/task-cycles/edycja-reguly/reports/foundation-report.md` (the entries D-288 … D-517 and others, written before slice 1 at `d2bed2fb..2d1a67ce`), and the executors' walks (slices 9, 12, 14, 16, 21, 26, 27, 32 walked the running product; reports name the screenshots).
- The record of slices (base, class, model, head, the orchestrator's mechanical check with its notes):

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
|  1 | d2bed2fb | cheaper, haiku (asked) | none | pending | mechanical check failed: foundation_check lists 2 stale citations in tests/sim/data.test.mjs (a file of Change), mis-attributed by the executor to the base; first try head 89e9549a, reset to 2d1a67ce; retry on sonnet (same) | pending  |
|  2 | 45a858ba | cheaper, haiku (asked) | 0003d5a1 | pending | pending | pending  |
|  3 | 0003d5a1 | cheaper, haiku (asked) | 7ae1ad04 | pending | pending | pending  |
|  4 | 7ae1ad04 | cheaper, haiku (asked) | a4b820bb | pending | pending | pending  |
|  5 | a4b820bb | same — a m, sonnet (asked) | a476ae4e | pending | pending | pending  |
|  6 | a476ae4e | cheaper, haiku (asked) | a10be88c | pending | pending | pending  |
|  7 | a10be88c | cheaper, haiku (asked) | 30bd6379 | pending | pending | pending  |
|  8 | 30bd6379 | same — tes, sonnet (asked) | 9bf01d74 | pending | pending | pending  |
|  9 | 9bf01d74 | cheaper, haiku (asked) | e7cb6880 | pending | pending | pending  |
|  10 | e7cb6880 | cheaper, haiku (asked) | 3b46d333 | pending | pending | pending  |
|  11 | 3b46d333 | same — tes, sonnet (asked) | 7fa3f3d2 | pending | pending | pending  |
|  12 | 7fa3f3d2 | same — the, sonnet (asked) | 15f85cb1 | pending | pending | pending  |
|  13 | 15f85cb1 | same — tes, sonnet (asked) | 229a796e | pending | pending | pending  |
|  14 | 229a796e | same — fra, sonnet (asked) | 27b14cdf | pending | pending | pending  |
|  15 | 27b14cdf | same — tes, sonnet (asked) | af17d4bf | pending | pending | pending  |
|  16 | af17d4bf | same — the, sonnet (asked) | e2584cd6 | pending | pending | pending  |
|  17 | e2584cd6 | cheaper, haiku (asked) | 615fd643 | pending | pending | pending  |
|  18 | 615fd643 | same — tes, sonnet (asked) | e2f929ae | pending | pending | pending  |
|  19 | e2f929ae | same — tes, sonnet (asked) | c619fde8 | pending | pending | pending  |
|  20 | c619fde8 | same — tes, sonnet (asked) | 756fdd53 | pending | pending | pending  |
|  21 | 756fdd53 | same — the, sonnet (asked) | f5989426 | pending | pending | pending  |
|  22 | f5989426 | same — tes, sonnet (asked) | 75df41c8 | pending | pending | pending  |
|  23 | 75df41c8 | same — tes, sonnet (asked) | a52bee30 | pending | pending | pending  |
|  24 | a52bee30 | cheaper, haiku (asked) | 055b027a | pending | pending | pending  |
|  25 | 055b027a | cheaper, haiku (asked) | 81c4bdcb | pending | pending | pending  |
|  26 | 81c4bdcb | strongest â, opus (asked) | ef3103d5 | pending | pending | pending  |
|  27 | ef3103d5 | same — row, sonnet (asked) | 2fff7d76 | pending | pending | pending  |
|  28 | 2fff7d76 | cheaper, haiku (asked); questions answered once (Q-G) | none | pending | pending | pending  |
|  29 | fcbfb6e9 | cheaper, haiku (asked) | 4612a128 | pending | pending | pending  |
|  30 | 4612a128 | cheaper, haiku (asked) | 4f93a453 | pending | pending | pending  |
|  31 | 4f93a453 | cheaper, haiku (asked) | none (no commit) | pending | pending | pending  |
|  32 | 4f93a453 | cheaper, haiku (asked) | dd66ccdc | pending | pending | pending  |
|  33 | dd66ccdc | cheaper, haiku (asked) | 53dd57eb | pending | pending | pending  |
|  34 | 53dd57eb | cheaper, haiku (asked) | 50e5de04 | pending | pending | pending  |
|  35 | 50e5de04 | strongest â, opus (asked) | bb4c75ea | pending | pending | pending  |

- Things the orchestrator carries to you as unchecked or doubtful (look at each; none is an instruction to pass or fail it):
  1. Slice 2 left 5 citation failures (`foundation_check.py`) in the new `tests/sim/condition-marks.test.mjs` — check whether they still stand.
  2. The executor of slice 7 did not read D-293, D-363, D-289 and D-486; slice 11's executor compared `rule-picks.ts` with them and found it agrees. Judge it against the entries yourself.
  3. Slice 28 moved the pick functions to `rule-picks.ts` over `CONDITION_GROUPS` without comparing the cell order with the base build; slice 30 dropped two cases that checked the order of a condition's pick; slice 29 narrowed a uniqueness case because `always` and `opponentHealthBelow` both have `place: 1` in the group `other`. Judge whether the order of the cells equals D-290's.
  4. Slice 26 sets px from TypeScript for the lifted row (`src/browser/AGENTS.md` forbids px in a TS string; D-43 and the token-values invariant count px in stylesheets) and uses `opacity` percentages instead of tokens.
  5. Slice 32 decides the menu bar's one-line fit by a layout measurement (`ResizeObserver`) in `menu-bar.tsx`; the stacked state between 800 and 1279 px and the open „Konto” menu in it were not walked.
  6. Slice 31 made no change (the outline was not found at the places of the task's To do 20); judge the executor's evidence (`reports/executor-31-report.md`) and that five `focus()` methods in other screens were not opened in a browser.
  7. No earning-loop case tests the absence of the ✓ / ✗ marks (To do 5); the ✗ was never seen in the running product (jsdom only).
  8. The guideline files were not fully read by several executors (named in their reports); slice 35 measured the four files at 126 596 tokens (ceiling 127 000, task's third criterion) — measure again.
  9. The screenshots the task asks for in its fourth acceptance criterion (the pick of an action and the targets of „Wytwórz” at 360 px) were taken by slice 12's executor and pushed to the public screenshots repository; the request must show them — tell me if something stops that.
- Limits: the full gate (`npm test` with no file, the whole suite) is held back by the cycle until a start signal; you run only focused checks (one file at a time) and `python -B .the-way/elements/common/foundation_check.py`. The walk in a real browser is not held back. Screenshots you take go where `.the-way/task-cycle/change/ui_check.md` says.
- Report: `.runs/task-cycles/edycja-reguly/reports/review-whole-report.md`, first line `PASS <sha>` or `FAIL <sha>`; each blocking finding names the slice it comes from or that it comes from none, with the mark `Contradiction: yes|no` as the method gives; Minor findings within the task and those outside its scope listed apart as the method gives. Mandatory sections including **Unread material** and **Searches not found or unclear**.
- Directory for working copies: `.runs/review-whole/`. `cycle.md` and the other record files are not yours to read except those named here.
