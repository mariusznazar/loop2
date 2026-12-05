# Executor report, slice 4 — the simulation counts a hint shown and brings the hints back, and a test holds every hint's words

**Status:** done

## Commits

- `86bc0dcf` on `task/samouczek` (base `785639ae`): `feat: :sparkles: the simulation counts a hint as shown once and brings the hints back, and a test holds the words of the eight hints (slice 4, D-482, D-04)`

## Files changed

| File | Change | Added | Removed |
|---|---|---|---|
| `src/browser/sim/hints.ts` | new | 28 | 0 |
| `tests/sim/hints.test.mjs` | new | 137 | 0 |
| `stryker.config.json` | `tests/sim/hints.test.mjs` listed after `tests/sim/hex.test.mjs` | 1 | 0 |

`src/browser/sim/data/hints.ts` is unchanged. The test found no word off Choice C4, so no change to it was needed.

## Checks

- `npm test -- tests/sim/hints.test.mjs`, written first, run with a stub of the two functions (returning the state unchanged): exit 1. Three tests failed on assertions: "marking a hint shown adds it once…", "marking a hint shown leaves the state it was given as it was", "restoring the hints empties the shown list…". Four passed at once: the words test, the place-and-moment test, the hint-7 test and the reasons test. They pass at once because the data of Slice 2 already holds the C4 words; this is a deviation from the failing-first expectation for those four, and it is why the data file needed no change.
- `npm test -- tests/sim/hints.test.mjs` after the implementation: exit 0, 7 pass, 0 fail.
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0, 2 tests OK. This check calls every exported function of the new module with pooled values and reports any change of an argument; it passes with the implementation.
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0, 1 test OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, neither in my Change:
  - `tests/view/body-row.test.mjs:553: the quotation stands in no binding sentence of D-337`
  - `tests/view/shared-controls.test.mjs:899: the quotation stands in no binding sentence of D-337`
  My slice does not touch these two files or D-337. The new `decision:` line in `tests/sim/hints.test.mjs` raised no error. I did not run this check on the base `785639ae`, so its base result is not measured; my inference is that the errors come from the D-337 change made in the foundation commits before the base. Not fixed here: outside my Change.
- Not run: the full gate, and `npm test` without a file, as the handoff forbids.

## Own-work check (section 3 of the method)

- Requirement most likely missed: the words of the eight hints must match Choice C4 exactly, and the functions must not change their argument (D-04, invariant `simulation-inputs`).
- Check: the words test compares each hint's text with the literal text written out in the test; the snapshot tests compare the argument before and after the call (`structuredClone`); the invariant test calls every export with pooled values.
- What it showed: all eight texts, places, moments, hint 7's second place and the two reasons match; the arguments are unchanged; the invariant passes.
- A check that failed and then passed: only the first run of `tests/sim/hints.test.mjs` (stub, exit 1), recorded above with its result.

## Walkthrough

The change alters no behaviour a user sees: `markHintShown` and `restoreHints` are called by no screen yet, and the data is read by no screen in this slice. No walk.

## UI check

None: the change alters no screen.

## Reaches beyond the dispatch

- Read `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md` and `guidelines/testing.md` whole (`testing.md` in three reads).
- Read `tests/sim/traits.test.mjs:1-40`, `foundations/invariants.md:214-235`, the data file `src/browser/sim/data/hints.ts`, `foundations/part_map.md` (simulation and build-tools ranges), `foundations/decisions.md` D-482 (13974-14055) and the D-207 range (3981-4068), and `.the-way/elements/decisions/template.md` lines 270-290 for the `decision:` line form.
- Read the `task.md` passages (27-36) and the foundation-table and settlement rows as copied in the handoff. Did not open `task.md` 57-66 and 202-214 myself; I used the copies in the handoff.
- Read the D-04 range (59-230) only by a grep of its lines about hints, not whole. The D-04 entry is named as read in the handoff; I did not read it whole. Its binding sentences for the code are not quoted by my test.
- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` (the method and its named files), and `the author's rule file on git` before the commit, as the user's instructions require.

## Working copies

None made. The scratch logs I wrote under `.runs/` were removed.

## Other places that state what changed

- Searched the repository (outside `.the-way`) for `hex.test.mjs` and for `src/browser/sim/hex.ts` as lists of simulation files.
- Changed: `stryker.config.json` (in my Change).
- Not changed, named: `guidelines/coding-simulation-module.md`, the table "Files of this kind", has no row for `src/browser/sim/hints.ts`. That file is outside my Change; the orchestrator decides whether to send me back to it.
- `README.md:94` and `:98`, `guidelines/testing.md:279`: these use `hex` as an example command, not as a list. No change.

## Choices made

1. `markHintShown` returns a new state even when the hint is already in the list, with a copied list, so that every call returns a new object. The way rejected: returning the argument itself when the hint is already shown; that would match "leaves a state holding it as it was" but break the "returns a new state" wording. Cost if wrong: none found; a caller that compares by identity would see a change, and none exists yet.
2. `restoreHints` sets `shown` to `[]` and `restored` to `true` whatever the earlier values. Way rejected: keeping `restored` as it was. Cost if wrong: the mark would not show that a player ever brought the hints back; the decision D-482 says a brought-back hint returns, and the mark records it.
3. The stub-first step: the stub returns its argument unchanged, which makes the assertions fail and not the import. Removed by the implementation in the same commit.

## Defects left uncorrected

None in my Change.

## Unread material

- `foundations/part_map.md` lines 34-66 and 91-127 were read; nothing unread.
- `foundations/decisions.md` D-04 (59-230): read by grep only, not whole.
- `foundations/decisions.md` D-207 (3981-4068): read whole.
- `.runs/task-cycles/samouczek/task.md` 57-66 and 202-214: not opened; the handoff's copies used.

## Searches not found or unclear

- Whether `foundation_check.py`'s two D-337 errors are present on the base: not measured (see Checks).
