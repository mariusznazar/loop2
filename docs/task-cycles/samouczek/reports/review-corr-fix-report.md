PASS 08a813e7b13ab8c8d61991484cfcce3f6ce70278

# Review of the fix of the findings of the review of correction 1 — range 0b3ed271..08a813e7

Method `.the-way/task-cycle/review/SKILL.md` and `fix.md` (review of a fix). `git rev-parse HEAD` = `08a813e7b13ab8c8d61991484cfcce3f6ce70278`, the head given. Commits: `59a6cdaa`, `1f8b8ecc`, `9910a8bf`, `08a813e7`. The findings it answers: `reports/review-corr-report.md`.

Counts: 0 blocking, 1 new Minor, 0 out of scope. Of the earlier Minors, 3 remain; they were not addressed and block nothing.

## Each finding of `review-corr-report.md`

| Finding | State | Evidence |
|---|---|---|
| Important 1 — two startup cases gave one server start 5 s | **fixed** | `tests/startup.test.mjs`: the readiness waits now use `START_BOUND_MS` (listen case `:167-185`, health case `:716-719`). The health case's limit is `boundFor(1)` (40 s) in place of 20 s. With `git diff -w`, the only changes are the bounds, the wording of one timeout message („within ${START_BOUND_MS / 1000}s”) and Prettier's rewrapping. No assertion is changed, removed or loosened. The occupied-port case, the listen case and the five invalid-port cases had no case limit before, and now carry `boundFor(1)`. That adds a 40 s limit where there was none, above their 20 s per-start wait, so it can only fail a run that hangs. What is left at 5 s is not a server start: the port probe `:37` (a local `listen(0)`), and the two `fetch` calls at `:737` and `:743`, made to a server already ready. The cases at `:298`, `:485` and `:525` (`{ timeout: 20000 }`) start no process; they read the configuration in the test's own process. `npm test -- tests/startup.test.mjs` → 0 (18/18), alone; the full parallel run stays unseen. |
| Minor 1 — Prettier on `tests/view/tutorial-menu-wait.test.mjs` | **fixed** | `:62-65` now in Prettier's form. `npm test -- tests/quality/test_quality_invariants.py` → 0 (8 tests). `npm test -- tests/view/tutorial-menu-wait.test.mjs` → 0 (2/2). |
| Minor 2 — `stryker.config.json` lacked two sim tests | **fixed** | `tests/sim/pick-reading.test.mjs` and `tests/sim/tutorial.test.mjs` are in `tap.testFiles`, in the list's alphabetical order. `npm test -- tests/quality/test_mutation_test_selection.py` → 0. I did not re-run Stryker. The three `game.ts:647` survivors of my earlier run are caught by `tests/sim/tutorial.test.mjs:124`, which the runner now reads; I judged that by the assertion, not by a run. |
| Minor 3 — D-442's pair claimed no test holds the first-rule step's raise | **fixed** | `foundations/decisions.md`, D-442 *Verification*: `tests:` now says „after the rule the game writes at the first chill and the rule the step of the first rule of the tutorial writes, each in that program alone”. The pair keeps only the server's part. The clause is exact. `tests/sim/tutorial.test.mjs:256-282` quotes D-442's first binding sentence from its start. It checks that `writeFirstRule` raises the program the rule enters by one and leaves the other program (revision 7) as it was („in that program alone”). The binding sentences are unchanged. `foundation_check.py` → 0. |
| Minor 4 — hints brought back in the first map run's pause keep the mark across a reload | remains | not addressed; blocks nothing |
| Minor 5 — placement rules only in code and tests; `samouczek.html` cited by a test | remains | not addressed; blocks nothing |
| Minor 6 — campfire test does not show the layer hands the pick zone to the step | remains | not addressed; blocks nothing |

## The fix diff: what it changed besides the findings

### `9910a8bf` — `src/browser/sim/data/hints.ts:81-82`

`{ kind: "visit"; screen: HintScreen }` became `{ screen: HintScreen; kind: "visit" }`, with the comment „`screen` stands first: the isolation test's scan reads a name after `;` as the browser's global.”

- **The comment is true.** `tests/invariants/test_simulation_isolation.py:262-273` (`name_findings`) skips a host name followed by `:` only where `{` or `,` stands before it. A type member after `;` is therefore reported as the host global (`screen` is in `HOST_GLOBALS`, `:76`). Now `{` stands before `screen`.
- **No behaviour changed:** only the order of the members of a type literal changed; no value or object literal was touched.
- **Not code made to pass a test (WAY-409):** the requirement („names no host global”) was met before and after, and the scan's finding was false. The invariant's test is unchanged.
- `npm test -- tests/invariants/test_simulation_isolation.py` → 0 (5 tests).
- `npm test -- tests/sim/hints.test.mjs` → 0 (16/16).
- The failure itself came from the whole change (K2 names `b4c51d4b`) and was hidden, like Minors 1 and 2, by the gate stopping at the Node stage.

### Other changes

- No test was weakened. The startup changes only lengthen waits or add limits where none stood.
- `stryker.config.json` only gains entries.
- The D-442 edit narrows a pair to what no test holds.

## New findings

### Minor 7 — the scanner's blind spot stays, and product code now carries a comment about a test's quirk (within the task)

`src/browser/sim/data/hints.ts:81`. The next type literal with a member named like a host global after another member (`document`, `screen`, `location`…) trips the same false finding. The comment also explains a test's reading rather than the code. K2 named the lasting fix, (b): in `name_findings`, also skip a name after `;` followed by `:`, with a control case. That changes an invariant's test and needs its reason under „Changing an existing test”. The orchestrator chose (a). The comment is accurate and nothing breaks, so this is Minor: a remark for later, not a defect of the fix.

## Declined to judge

- none

## Checks (command → exit code)

Run in the reviewed worktree, which needed no file changed, 18:15:02–18:16:41, one file each:

- `npm test -- tests/startup.test.mjs` → 0 (18/18)
- `npm test -- tests/view/tutorial-menu-wait.test.mjs` → 0 (2/2)
- `npm test -- tests/sim/hints.test.mjs` → 0 (16/16)
- `npm test -- tests/sim/tutorial.test.mjs` → 0 (23/23)
- `npm test -- tests/quality/test_mutation_test_selection.py` → 0 (1 OK)
- `npm test -- tests/quality/test_quality_invariants.py` → 0 (8 OK)
- `npm test -- tests/invariants/test_simulation_isolation.py` → 0 (5 OK)
- `npm test -- tests/quality/test_function_and_file_size.py` → 0 (2 OK)
- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”)
- `python -B .the-way/instruction-files/check_instructions.py` → 0 („0 error, 0 warn, 126 info”)

Not run:

- The full gate (`npm test` with no file), as the handoff says; nothing but the cycle runs it before the merge.
- The rest of the Python stage beyond the four files above. K2 reports 40 more Python files run one by one, each exit 0 after `9910a8bf`. That is a claim I did not repeat.
- Stryker; see Minor 2 above.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/invariants/test_simulation_isolation.py` lines 1–76 and 255–290: to check that the comment at `hints.ts` is true.

## Working copies

- `.runs/review-corr/` held the logs of the runs. Removed before return.
- `dist/` (ignored) was rebuilt by each `npm test -- <file>`.
- `git status --short` is empty.

## Unread material

- `reports/k2-report.md`: the two fix-round sections (from line 134 to the end) read whole; the earlier part was read in the first review.
- `reports/k4-report.md`: the addendum (from line 153 to the end) read whole.
- `tests/startup.test.mjs`: read in the diff and at the lines named above, not whole.
- `tests/sim/tutorial.test.mjs`: lines 255–282.
- D-442: its *Verification* in the diff; the rest was read whole in the first review, unchanged since.

## Searches not found or unclear

- none
