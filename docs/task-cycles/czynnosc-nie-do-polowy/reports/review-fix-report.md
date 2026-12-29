PASS f55013912266c27d6f1735c7ff051099de08209a

# Review of the fix `fe91478d3..f55013912`

No blocking finding remains, and the fix brings no new Critical or Important one. No file under `src/` and no `package.json` differs from `fe91478d3`.

## Findings of the findings file

- **I-1: fixed.** D-1070 says "with no entry in a listed common place … that concerns it does not compile", and the invariant "at each place that concerns it among those that the rule … lists". The header of the test and its line `decision:` follow. This agrees with what the compiler does: an ordinary map action is asked for at 5 places and at no place of the camp, the moves or the gathering. My search for `D-1070` and `new-mechanic-entries` over the tracked files found no place with the old wording.
- **I-2: fixed.** *Verification* names "that no second list of the places stands elsewhere" as unchecked, and the example of a violation holds a second list in a test, a skill or a comment.
- **M-1: fixed, by the guideline.** This is one of the two ways the finding offered. The rule names the three fields a row may leave out, says that the compiler does not report a missing one, and warns of a new spell without `natureEnergy`. A made-up action with an item, and one with a resource, both without a row of targets, confirm it: the compiler asks for the usual 5 entries and says nothing of the missing field (`review-fix-probe-fields.py`).
- **M-2: fixed.** With the body of `case "flintCampfire"` removed, the 18 files of tests that passed before now give 1 failure and 265 passes; with the right code the file of the new test passes. Its expected values come from the foundation: 480 minutes are the 8 hours of D-1007, and D-1016 says that a lantern lying in the chest loses none.

## New findings in the fix

- **Minor, N-1.** `guidelines/coding-simulation-module.md`, the new sentence on `resourceTargets`: "nie zawęża zasobów" holds for an action whose resource is checked alone, as that of „Idź”. An action checked by `checkTargetResource` (`program-check.ts:84`), as „Przywołaj” is, gets the opposite from a missing row: `resourceTargets()` returns an empty list and the check refuses every resource. The sentence repeats the comment of the type in `data/actions.ts`, and the mistake is loud in the running game, so nothing goes wrong in silence.

## Parts neither checked nor named

none

## Checks

- `node --test tests/sim/camp-lantern.test.mjs`: 10 pass, 0 fail, before the break and after it was put back.
- `node review-whole-flint-lantern.mjs` (the break of M-2): the tests exit 1, as they should.
- `python -B tests/invariants/test_new_mechanic_entries.py`: OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- Prettier and ESLint on `camp-lantern.test.mjs`, Ruff check and format on the invariant's test: clean.
- Not run: `npm test` (left to CI) and the other tests, since no code of the product changed.
- StrykerJS: not run; D-94 gives it to the review of the whole change alone.
- No check ran longer than 15 minutes.

## Declined to judge

none

## Reaches beyond the dispatch

- `program-check.ts` and `action-targets.ts`, to check the new sentences of the guideline; the sentence of D-1016 that the new test quotes, by a search.

## Working copies

- No worktree was made. The break was made in the ignored `dist/browser/sim/camp-landing.js` and put back; the probe ran on a temporary copy that the test's helper removes. The probe stays beside this report.

## Unread material

- D-1016: only the quoted sentence read.

## Searches not found or unclear

none
