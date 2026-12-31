FAIL e0f4c0c8c2c9bac8d3607ba7c4d72e0d95ebcc3a

Review of the fix, `b923f0676..e0f4c0c8c`. All four findings of the findings file are fixed. One new finding in the fix blocks (Important), one new one is Minor.

## Findings of the findings file

1. **A reason after a long action disappears in the computer layout: fixed.** In the same probe, at 1280 × 720, „Ugotuj w garnku — Gorący wywar z mchu” now shows „robi t…” in 48 px (before: 0), „Zaklnij ciepłem — Nogawice z włókna” and „Zaklnij płomykiem — Kamienny nóż” keep 48 px for „trwa walka” (before: 20 and 37). No cut reason of the 52 actions, plain or in a function, has less than 48 px. The heights with and without a reason and the plaques stay equal.
2. **Three parts of binding sentences with no test: fixed.** My three trial breaks, made again on the new head, each fail a test: `order: 3` to `0` and `order: 6` to `4` fail the new browser test, `--warning` to `--text` fails the new test in `rule-plaques-look.test.mjs`.
3. **The browser test names content and a map: fixed.** `rule-row-states.mjs` reads the map, the things and the actions from the data and finds the minutes by the state of the run.
4. **The leftover break in a comment: fixed.**

None was contested.

## New findings in the fix

### Important

**N1. The new clause of D-1371 „in a map run also where the rule names none” has no test that holds it, though a test quotes it (WAY-419).**

- **Place:** `foundations/decisions.md`, D-1371, first paragraph; `src/browser/program-panel.css`, the selector `.rule-act:where(.in-run .rule-list-row:not(.rule-use) *) > .rule-line`; `tests/browser/rule-row-heights.test.mjs`, the test „every row of a map run is as high before, in and after a fight”, which carries the new `decision:` line.
- **What is wrong:** with that selector deleted, so that the room is kept only beside a reason, all tests of `rule-row-heights` and `rule-plaques-look` pass (18 pass, 0 fail). The *Verification* of D-1371 does not name the clause as unchecked.
- **Why it matters:** this selector is what keeps the central promise of the task, one height with a reason and without it, for long actions. With it deleted, 11 rows of the probe grow from 62 to 74 px as a reason comes, among them the plain rules „Zaklnij płomykiem — Kamienny nóż” and „Zaklnij ciepłem — Nogawice z włókna”. The test compares three moments of a run, and evidently none of its rows whose action the reason breaks anew stands in one moment with a reason and in another without; I did not trace which reasons its rows carry.
- **Way out, for example:** in the browser test compare the height of each plain row with its reason taken out of the page and with it, as the editing test there does with its place.

### Minor

**N2. In the computer layout a growing „Wykonano” can now make a row of a long action one line higher.** The action's room is a share of a line that the count narrows. In the probe „Nakarm — Gorący wywar z mchu”, „Załataj — Nogawice z włókna” and „Zaklnij żarem — Kamienny nóż” (the last two inside a function) go from 62 to 74 px as the count passes from one digit to two, and seven rows at three digits. Before the fix the reason shrank there and the row stood, save one row at four digits. It happens at most once for each digit, and D-1370 names only the reason, the plaque and the fight, so it blocks nothing; but it is a jump during a run which the fix brings and neither the decision nor the author's report names. Within the task.

### Out of scope

none

**Declined to judge**

- 48 px as the size of the room: a choice the author gives with its cost; it shows a few letters and „…”.
- Eight work actions in the measure and not all: the longest ones decide the widths, and the reason for the limit is measured.
- The slow simulation on long programs, which the author's report confirms: no file of it is changed.

## Checks run

In a copy of `e0f4c0c8c`, with `npm ci` through `heavy.py` and `node scripts/build.mjs`:

| Check | Result |
|---|---|
| `git status --short` and `git rev-parse HEAD` of the reviewed worktree | clean, `e0f4c0c8c2c9bac8d3607ba7c4d72e0d95ebcc3a` |
| `git diff --check b923f0676..e0f4c0c8c` | clean |
| `node --test tests/browser/rule-row-heights.test.mjs` | exit 0, 8 pass |
| `node --test --test-concurrency=2` on `condition-lines`, `open-rule-reason`, `rule-plaques-look`, `rule-plaques`, `rule-turn-caption`, `function-rows`, `rule-signs`, `rule-editor` of `tests/view` | exit 0, 115 pass |
| `test_function_and_file_size.py` through `heavy.py` | 2 pass |
| `foundation_check.py`, `check_instructions.py` | 0 errors; 0 errors, 0 warnings |
| Trial breaks C (`order: 3`), D (`order: 6`), E (`--warning`), G (no room kept at all) | each detected, 1 fail |
| Trial break F (no room kept without a reason) | not detected, N1 |
| Probe `reports/review-whole-probe.test.mjs` as `tests/browser/zz-probe.test.mjs`, with the limit 48 px in place of 60, also under break F and with the counts 10 and 100 in place of 1234 | exit 0 on the head; findings 1, N1, N2 |

Not run: `npm test` and the other suites, `screen-layout.test.mjs`, ESLint and Prettier; the handoff leaves the gate to CI, and the author's report gives the last three as passed.

Memory before the runs 12.1–12.5 GB free; one headless browser at a time. No command ran over 15 minutes.

Reaches beyond the dispatch: none.

Working copies: `.runs/review-whole/head`, removed with its directory `.runs/review-whole/`.

**Unread material:** none

**Searches not found or unclear:** none
