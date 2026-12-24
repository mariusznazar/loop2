PASS fdfdae84bea4db5a7309dc1aedd000605c286687

Range b6d9a9f5d7ff489e693b4cc6857061964208f2c1..fdfdae84bea4db5a7309dc1aedd000605c286687; `git rev-parse HEAD` is the head given. No spec, no plan, no slices.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/browser/credits-window.test.mjs:46-52` and `:86` — a failure of the measurement does not give the sizes, and the overlap has a silent tolerance. The recipe "browser test" of `guidelines/testing.md` (*Shape*) asks that a failed measurement of a layout name the screen, the layout, the text and the sizes measured and allowed, and that no general tolerance in pixels be added. The failure says only the text and the position, `[ 'CC BY 3.0' ]` "text under „✕” at the start", with no rectangle of the text or of „✕”, and the test ignores an overlap of up to 0.5 px with no word why. Consequence: whoever meets the failure has to measure again to see how far the text reaches under the button; an overlap of half a pixel hides nothing from the player, so nothing false passes today. Evidence: the output of the test on the base sources, check 6 below. Within the task (To do 5).
2. `foundations/decisions.md`, D-75, first sentence and *Verification*, and `guidelines/testing.md:494` — the lists of what the permanent browser tests hold (screens measured, scrolling under the tabs, dragging a rule, focus after a change of address, a lost answer) do not name the new scenario of the window „Autorzy grafiki”. D-75 allows the scenario itself, since it comes with the fix of a defect only a browser shows; only its list is now one short. Consequence: a reader of D-75 does not learn that this overlap has a permanent test. Outside the task: neither To do nor *Decisions in play* names D-75.

Counts: blocking 0; Minor 2, of them 1 out of scope.

## The change against the task

- To do 1: met. `nowLine` names the fight only while `activeCombat` stands; `finishMinute` in `src/browser/sim/run.ts` clears it in the resolution minute and picks the next activity in the same minute, so `current` holds the new action or wait. Death and completion are read first, as before.
- To do 2: met. The special branch of `nextLine` is gone. The plaques read the same `nowAndNext`.
- To do 3: met, measured in both layouts (check 5). Computer: „✕” 83–123 px, list from 128 px. Phone: „✕” 159–207 px, list from 218 px. The heading and „✕” share one row and stand still.
- To do 4 and the four rows of *Settlements to record*: met. The binding sentences of D-147, D-334 and D-335 say what the code does; *Verification*, *Rationale* and *Rejected* follow, the old rejected way of D-335 is gone and both ways of Q1 not chosen stand with the task's reasons. The styleguide has its sentence under the rule the task names.
- To do 5: met. Action, wait and the discovery pause are held in the simulation tests; the window in a real browser at start, middle and end in both layouts.
- Acceptance criteria: the first is met by the test of the discovery pause and by the author's two "after" screenshots, which I opened: „Minuta 192 (pauza)”, „Teraz” „Wędruj, reguła 1.2”. The second, the screenshots in the request's description, is not checkable before the request exists.
- D-27, D-396, D-272 and rule-state-from-pick: unchanged and still true. No invariant test changed. No reserved choice, no trust boundary, no operation that cannot be undone. No screenshot among the commits. No code made for the input of a test.
- The search for other places that state the old rule, by "resolution minute", "attack resolves", "minutes of an attack", "Walczy z" and `resolveMinute` in the foundation, guidelines, skills, sources and tests, found none left.
- Changed expectations of existing tests all follow the changed sentences of D-147, D-334 and D-335; none is weakened.
- The author's own-work check fits the weakest places, and its walk covers the task's requirements, with reasons for what stayed unchecked.
- Structure: product code of the simulation shrank (`now-next.ts` 54 to 51 lines, `run-readouts.ts` 154 to 146); `credits.css` 92 to 109. No function or file over a threshold at the head. No code left without a user (`pickedLine` is still called).

## Declined to judge

- „✕” over scrolling text in the other blocks over the screen (`.over-screen-content` still scrolls as a whole for the details of an item and the card of a thing in Wiedza): the task measured them as not scrolling at the supported sizes, and D-396 leaves lower windows out.
- The heading of the window standing a few pixels off the middle of „✕”: it was so before the change, and the task asks only for one row.

## Checks

All in a worktree of the head commit, through the shared queue with at least 6 GB free, at most 2 test processes, one headless browser. The script is `reports/review-whole-checks.sh`.

1. `npm run build` — exit 0.
2. `node --test --test-concurrency=2` on `encounters`, `rule-signs`, `encounter-turns` (sim) and `now-frame`, `now-lines`, `world-area`, `over-screen`, `run-screen` (view) — exit 0, 187 of 187.
3. `node tests/quality/eslint-size-rules.mjs` — exit 0, 0 functions and files over a threshold in 847 files. Not run on the base, since a head with none leaves nothing the change pushed over.
4. `node --test tests/browser/credits-window.test.mjs` — exit 0, 2 of 2.
5. My probe `reports/review-whole-geometry.test.mjs` (put into `tests/browser/`, `OUT` naming the output directory) — exit 0; numbers in `reports/review-whole-geometry.txt`: list below „✕” in both layouts, also at a window 360 px high; the whole area of „✕” takes the touch, 48 px in the phone layout; no sideways scroll; Tab to a link and PageDown scroll the list. Two of its screenshots looked at (1280×720 and 360×740): in order.
6. The new tests with `src` of the base: build exit 0; simulation tests exit 1, 5 of 95 failing, each one of the changed or new cases; browser test exit 1, 2 of 2 failing (computer: „CC BY 3.0” under „✕”; phone: the heading at -926 in place of 177). The tests tell the fault apart.
7. `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree — exit 0, 0 errors, no warning.
8. `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
9. `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` — exit 0; numbers above.

Not run: the full gate (forbidden by the handoff; CI is the final gate), Prettier and ESLint with the full rule set, Firefox. I did not walk the map run in a browser myself; for it I relied on the simulation tests and the author's screenshots.

No check ran longer than 15 minutes.

## Reaches beyond the selection

- `src/browser/sim/run.ts`, `finishMinute`: whether the pick falls in the resolution minute.
- D-75, D-81, D-88, D-690, D-425: whether a new browser test is allowed and what its form is.
- The author's screenshots at their public address: the first acceptance criterion.

## Working copies

`.runs/review-whole/` of the task worktree, with a worktree of the head commit in `wt` (its `node_modules` a junction, taken off first), the index, logs and screenshots: removed, and `git worktree prune` run. `node_modules` of the task worktree is whole and `git status` is clean. The probe, its output and the script of the checks stay in `reports/` beside this report.

## Unread material

Decisions of the index read whole: 7 — D-147, D-308, D-309, D-334, D-335, D-336, D-503.

- The index of the selection (sections "Combat", "Screen of a map run and the end-of-run window", "Rule panel and the signs of a rule", "Look of the browser view", and the parts browser-view and simulation): only the questions of the decisions listed in full, not their binding sentences, and of the decisions listed by heading alone only the last 25 or so.
- Decisions that bear on the change, read in part: D-27 (all but the end of *Rejected*), D-396, D-75, D-81, D-88, D-690, D-425 (long lines cut), and D-20, D-71, D-92, D-132, D-141, D-272 by question alone.
- `guidelines/styleguide-browser-view.md`: the rule "A block over the screen closes where the click lands" and the lines that name „Autorzy grafiki”, not the whole file.
- `guidelines/testing.md`: levels, rules up to "Behaviour, not implementation", "Test files in the gate", the browser recipe and "Not tested on purpose"; not "Trust boundaries", "AI in tests" and "Mutation testing" or the other recipes.
- `guidelines/coding.md`: up to "Identifiers in log lines", with "Size of a function and a file" and "Comments"; not the rest.
- `guidelines/coding-browser-module.md`: not read; the one module of the view the change touches has a comment changed.
- `src/browser/AGENTS.md`: not read.
- `guidelines/coding-simulation-module.md`: read whole.
- Invariants: rule-state-from-pick, action-in-progress and function-and-file-size whole, the others by name and part. Glossary: not read. Part map: the entries browser-view and simulation whole.

## Searches not found or unclear

none
