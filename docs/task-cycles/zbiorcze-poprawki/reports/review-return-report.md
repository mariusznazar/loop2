PASS 6ae625486703ffadf2b92ba681667753e2c1aa17

Range reviewed: dce3cfa3..6ae62548 (efdce788, 6ae62548), the commits of the return step.

## Findings

Critical: none. Important: none. Minor: none. Out of scope: none.

What was judged, by place:

- `foundations/decisions.md`, D-481 *Verification*: "the chronicle at the break of a shield" is truly
  unchecked: no test turns a fight that breaks a shield into entries of the chronicle. The base named
  it as unchecked too ("for the chronicle at a break"), so no part that had a test lost it. The
  "violates" example agrees with the binding sentence. The event and the record of the turn are left
  out of the unchecked list rightly, since tests hold them (next lines).
- `tests/sim/encounter-gear.test.mjs:149`: the `decision:` line quotes D-481 word for word. The test
  asserts no `pieceBroke` among the events and the exact keys of the record of the third turn. The probe
  shows that the shield does break in that fight, so the missing event is not vacuous. The third part of
  the quoted sentence, no entry of the chronicle, is not held by it and is named as unchecked in the entry.
- `tests/sim/clothing.test.mjs:219`: the corrected comment agrees with the test, which asserts exactly one
  `pieceBroke` between the end and the start of an activity.
- `foundations/decisions.md`, D-271 *Verification*: "dimmed with the rest of the picture" has no test and is
  now named; that the campfire is the scene's falls under "where the pixels of a picture come from", already
  named there. `assets/sprites/login-backdrop.png` seen: a dimmed campfire with a ring of stones stands in it.
- The other entries of the report's table (D-340, D-370, D-536, D-831, D-311, D-379): read against the task,
  the code of the breaks, the style of the end window and the code of the flinch; they agree. The settlements
  of the task stand where the report says: rows 1 to 3 in the decisions, row 4 in the comment at `tests/invariants/test_local_start_access.py:295`.

## Declined to judge

- D-481 *Relations* lists D-71 twice: stood so at the base and is not touched by the range.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `node --test --test-concurrency=2 tests/sim/clothing.test.mjs tests/sim/encounter-gear.test.mjs tests/sim/shield.test.mjs tests/view/chronicle-entries.test.mjs`:
  56 passed, 0 failed, on the `dist` that stood in the worktree (not rebuilt; the range changes no product code).
- Probe `reports/review-return-probe.test.mjs`, run with `node --test` from `.runs/review-return/` (its imports are
  relative to that place): the second hand is empty after the fight of a shield of 3 blows, and no `pieceBroke` is among the events.
- Opened for the parts of the report's table: the tests of D-340, D-370 (view and browser), D-481, D-536
  (`tutorial-step-place.test.mjs`) and D-831 (the opening of the flinch test; the others by name and quoted sentence).
  Browser tests were not run: no finding needed them.
- A changed invariant test: none. A screenshot among the commits: none.
- No check ran longer than 15 minutes. One command of mine waited on standard input by my mistake and was stopped; its probe was run again.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts`, `worn.ts`, `src/browser/run-screen.css`, `scene-fight-frame.ts` (diff from b4980988): whether the entries say what the code does.
- `git diff b4980988..6ae62548` of `foundations/decisions.md`: what the base gave a test or named unchecked.
- `guidelines/testing.md`: rules for the two edits of tests.

## Working copies

`.runs/review-return/` (the probe): moved to `reports/`, the directory removed.

## Unread material

`guidelines/testing.md`: read to the table of trust boundaries, the rest not read. `guidelines/coding.md` and
`guidelines/styleguide-browser-view.md`: not read, the range holding only text of *Verification* and comments of tests.
Of the diff of the foundation from the base, the end of the part on D-536 was not read as a diff; the entry itself was read whole.

## Searches not found or unclear

none
