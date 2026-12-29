# Fix report — czynnosc-nie-do-polowy, findings of the review of the whole change

**Status:** done

**The built JavaScript of `src/browser` does not change.** No file under `src/`, no compiler configuration and no package file differs from `fe91478d3` (`git diff fe91478d3 -- src package.json tsconfig*.json` is empty), so the full measurement running on `fe91478d3` holds for this head.

**Commits (after `fe91478d3`)**

1. `93958c6d0` say that a listed place asks only for the kinds that concern it
2. `f55013912` hold that a lighting with a flint spares the lantern in the chest

**Files changed**

- `foundations/decisions.md` +3 −3
- `foundations/invariants.md` +1 −1
- `guidelines/coding-simulation-module.md` +5 −1
- `tests/invariants/test_new_mechanic_entries.py` +5 −5 (its header and the quotation of the decision; no assertion changed)
- `tests/sim/camp-lantern.test.mjs` +18 −0

**Findings**

- **I-1, fixed.** D-1070 now reads "with no entry in a listed common place of the simulation's rules that concerns it does not compile", and the invariant "at each place that concerns it among those that the rule … lists". The header of the test and its line `decision:` follow. Check: the invariant's test and the foundation check, below.
- **I-2, fixed.** *Verification* of D-1070 names as unchecked that no second list of the places stands elsewhere, and its example of a violation holds a second list in a test, a skill or a comment. The header of the test names it among what it does not cover.
- **M-1, fixed in the guideline.** The rule names the fields a row may leave out — `natureEnergy`, `itemTargets`, `resourceTargets` — with what a missing one means, and says that the compiler does not report it, so a new spell's row is to be checked by hand.
- **M-2, fixed.** `tests/sim/camp-lantern.test.mjs` has one more test: a lighting with a flint, with a worn lantern in the chest, takes a use of the flint, gives the 480 minutes and leaves the lantern as it was.

**Checks (command → exit code)**

- `node --test tests/sim/camp-lantern.test.mjs` on the right code → 0. With the body of `case "flintCampfire"` removed in the built `camp-landing.js`, as the reviewer did → 1, the new test alone fails. Rebuilt → 0.
- `python -B tests/invariants/test_new_mechanic_entries.py` → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 errors; `python -B .the-way/instruction-files/check_instructions.py` → 0 errors, 0 warnings
- `npx eslint tests/sim/camp-lantern.test.mjs` → 0; `npx prettier --check` on that file → 0
- `python -B -m unittest discover -s tests/quality -p "test_*.py"` → 0, 127 tests, about 4 minutes
- Not run: `npm test` (left to CI); the other sim and view tests, `sweep` and the comparison of old and new, since no code they read changed.

**Checks over 15 minutes:** none.

**Own-work check:** the requirement most likely unmet was that the new test catches the slip of M-2 and not only passes. The run with the break above shows it fails there.

**Walk through the running product:** none; no code of the product changed.

**Reaches beyond the dispatch:** none.

**Working copies:** none made. The break of M-2 was made in the ignored `dist/` of the task's worktree and rebuilt.

**Other places that state what changed:** searched every tracked file for `D-1070` and `new-mechanic-entries`: the decision, the invariant, the test, and the rule in the guideline, whose own text already says that a place concerns only some kinds. All follow the new wording; no other place.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none

**Choices**

- M-1 by the guideline. Rejected: making `natureEnergy` required on every row, which changes the built data while the measurement runs on it and puts "costs nothing" on dozens of rows. Cost: a new spell whose row forgets its energy still compiles.

**Foundation entries**

- D-1070 (changed) — `row 1`, `row 2`; the examples `the cycle's`. EN: a new action or condition without an entry at a listed place that concerns it does not compile; that the list has no second copy is for the reviewer to see. PL: nowa czynność albo warunek bez wpisu w miejscu z listy, które ich dotyczy, nie przechodzi kompilacji; tego, że lista nie ma drugiej kopii, pilnuje przegląd.
- Invariant `new-mechanic-entries` (changed) — `row 1`. EN: the compiler refuses a new kind at each listed place that concerns it. PL: kompilator odrzuca nowy rodzaj w każdym miejscu z listy, które go dotyczy.

**Problems observed:** none.
