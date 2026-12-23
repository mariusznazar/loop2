PASS 94a5853f5f9bd5bcfab1abcf56be520bc9c49987

Review of the return step, range 79e8d2f5..94a5853f: one commit, 6 files, read whole. Blocking: 0. Minor: 1. Out of scope: 0.

## Critical

None.

## Important

None.

## Minor

1. **The `tests:` clause of D-711 claims more than the tests hold for whole pixels.** `foundations/decisions.md`, D-711, *Verification*: "the figure put together from the part drawings of its archetype by whole pixels and quarter turns". The tests hold that the code keeps whole pixels when the image gives whole numbers. Nothing holds that a movement in the data gives whole numbers: `shift` in `src/browser/sim/data/movements.ts` is `{ forward: number; up: number }`, "Whole pixels" stands only in its comment, and `figureLayers` adds the shift with no rounding.
   - Evidence: `review-return-mutations.py`, last two runs. A described movement given to „Zjedz” in the built data fails the same 12 cases of `scene-*` with `forward: 0.5` as with `forward: 1`; they fail because a described movement is played at all, and none names the fraction.
   - Why it matters: tasks 6, 7 and 8 add movements by data alone, and the clause tells the agent comparing their change that this part needs no look. The whole figure would only stand half a pixel off; its pixels stay equal in size, so the harm is small. Quarter turns are safe: the type `QuarterTurns` allows 0 to 3 alone.
   - Why not Important: the pair of the base named a turn by 30 degrees and equal pixels, never a shift by a fraction, so no guard this part had was taken away.
   - Repair: an example in the pair of D-711 (violates: a movement whose data shift the figure by half a pixel), or a test that every shift in `MOVEMENTS` is a whole number.

## Against the task and the entries

- **D-710.** Each part named by `tests:` has a case that holds it. The removed examples (a thing put in by the data, a blow cut off, a movement slowed down, one with no `when` playing on the way, a repeating one at every pace) are all held; the first, third, fourth and fifth were shown by a break in the code. The pair left, on a movement written twice, is held by no test.
- **D-711.** The held thing at the grip, the wolf, the figure that lacks a drawing, the shadow, the glow, the badge and the loading each have a case. The pair left, on a weapon painted into an arm, is held by no test. Finding 1 is the one part claimed too widely.
- **D-317.** The image under reduced motion is held by the case the clause names. The removed example "described with no image for reduced motion" cannot be written: `still` is a required field of the type.
- **D-18.** The two cases of a play added by data hold the new clause. The violating example on an exception in the scene's code was rightly kept: an exception for an action the tests do not use passes them all.
- **D-539.** The case "the committed pictures…" of each figure fails when its picture of parts is changed, so the removed example "changed by hand" is held.
- **D-271.** Row 4 of *Settlements to record* no longer stands, since the game's own craftsman is in the game; the row itself says it holds only as long as the former craftsman stands. Rows 1 to 3 stand in D-710, D-18 and D-317.
- **D-316, D-319, D-349, D-364, D-540, D-550, D-552, D-600.** Read; nothing in them contradicts the change.
- **Stale places.** My search for `mage.bending`, `bendFacing`, `bendingOf`, `CHARACTER_HREFS`, `-arms.png` and `-bodies.png` over the tracked files outside `.the-way` found none.
- **Tests.** Comment lines alone were added; no case or expected value changed, and no invariant test changed.
- **The author's own-work check** names the right weak place, a clause that claims more than a case holds. It says no break was made; this review made them. Its judgment that nothing a user sees changed is right.
- No reserved choice, no screenshot, no trust boundary touched.

## Declined to judge

- The three defects the author's report leaves uncorrected (the words on the copying of the trial's picture, the body cell by the posture of the legs, `AGENTS.md:21`): older than this range and already kept for the request or the human.

## Checks

| Command | Result |
|---|---|
| `python review-return-mutations.py <copy>`, clean run of `scene-movement`, `scene-figure`, `scene-pictures`, `scene-described-movement`, `scene-stage-figure`, `mage-sprites`, `craftsman-sprites` | 0, 143 pass |
| the same script, breaks in the built code and the pictures | each caught: `when` missing read as both; the play's thing ignored; the still image ignored; a movement slowed by more time; a repeating one squeezed; an exception for „kick”; the picture of parts replaced, at the mage and at the craftsman. Not caught, as D-18 says: an exception for an action no test uses. Not caught: a shift of half a pixel (finding 1) |
| `node --test --test-concurrency=3` on `tests/view/scene-*` and `tests/view/drawings-*`, in the worktree | 0, 516 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 137 info |
| `npx prettier --check` on the five changed test files | clean |

The files `drawings-*` could not run in the copy, which has no `node_modules` of its own, so the half-pixel break was tried on `scene-*` alone.

Tests ran on the `dist/` the author built; I did not build it again. No source of the product changed in the range.

Not run: the full gate and a browser (by the handoff); `eslint` on the test files (comments alone).

## Reaches beyond the dispatch

- `src/browser/view/scene-movement.ts`, `src/browser/view/scene-figure.ts`, `src/browser/sim/data/movements.ts` and the tests the clauses rest on: to judge what the tests hold.
- `return-handoff.md` and `review-whole-report.md`: for what was carried to the step (finding 6).
- `.the-way/elements/decisions/template.md`, the passages on *Verification*: for the form of `tests:`.

**Working copies:** `.runs/review-return/`, removed. The script of the breaks is kept as `review-return-mutations.py` beside this report.

**Unread material:** none of what the dispatch names. `guidelines/testing.md` was not read; the dispatch names none, and only comment lines changed in the tests.

**Searches not found or unclear:** none.
