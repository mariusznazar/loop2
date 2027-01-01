# Author report, return step: porzadek-po-mapach-kucharza

**Status:** done

Taken on 2e7396ff3; head after the step: b4e85b812 (not pushed).

- b4e85b812 test(view): hold that the sentence of the herb broth follows the percent of the dish (`tests/view/broth-and-pemmican.test.mjs`, +11 -2)

## What was compared

- Entries the change writes: D-376, D-1027, D-1352. They match the code.
- Entries the task names: D-376, D-387, D-1027, D-1023, D-213, D-1352, D-242, D-554; invariants `map-run-repeatability`, `simulation-randomness`, `simulation-isolation`, `program-closed-lists`. D-387 still matches: `healthRegainOf` is unchanged. Nothing else to correct.
- Own search by the names and words the code adds (`healthRegainOfDish`, `couldEverDo`, the range 480, the dressing on a suppressed map): D-120, D-450 and D-1023 match the code.
- Part map: no new file and no moved file; the foundation check reports no unclaimed file.

## Corrected

The test of the health explanation changed only the base rate in the data, so a view holding the broth's percent as its own number would have passed, while D-1027 has *Verification* `none` and says the number follows the game's data. The test now changes the dish's percent too.

## Written, and where nothing was written

- Settlement 1 went to the decisions log (D-376), in the foundation step. This step adds no entry.
- The choices of the code that hold after the merge are already stated: the instrument asks the game's rules (`guidelines/coding-balance-instrument.md`, "Przejście mapy jak w grze"), one place for a rule (`guidelines/coding.md`, the rule on repeated code), the order of the clock (the skill `loop2-play`, both copies), the range against the longest dish (the data and its test).
- No environment fact: the behaviour of Playwright's `clock.install` that the skill describes is named by no decision's *Based on* and no invariant's *Rests on*, and a fact stands only while one names it (WAY-73).
- No glossary term and no change of the part map.

## Parts and their checks

- D-376, the altered sentence:
  - range 0 to 480, step 1, first number 1: `tests/sim/dish-condition.test.mjs`
  - reads the minutes left to the working dish, 0 where none works: `tests/sim/dish-condition.test.mjs`, `tests/sim/mushrooms-with-berries.test.mjs`
  - every character has it: `tests/view/program-editor.test.mjs` (the pick of conditions)
- D-1027, no binding sentence altered; the part whose unchecked mark the change removed (the number follows the data): `tests/view/broth-and-pemmican.test.mjs`
- D-1352, the altered sentence:
  - the cook's run brings the carcass out beside the list of its program: `tests/balance/meat-stock.test.mjs`
  - not where the map suppresses the dressing: `tests/balance/meat-stock.test.mjs`, "on a map that suppresses the dressing ..."
  - the instrument dresses the carcasses into meat before it cooks: `tests/balance/craftwork.test.mjs` (the program of Pustkowie — rozbity wóz)
- Invariants taken away from a part: none.

## Checks

- `node --test tests/view/broth-and-pemmican.test.mjs` with the view holding the percent 400 as its own number: exit 1, the changed test failed (the deliberate break, undone with `git checkout`).
- The same command on the code of the head: 6 passed, 0 failed.
- `npx prettier --check` and `npx eslint` on the file: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Not run: the whole test set (forbidden by the handoff, CI on the request). Nothing ran longer than 15 minutes.

**Reaches beyond the dispatch:** read only, the environment-facts skill, template and decide file of the-way.

**Working copies:** none left; one output file under `.runs/`, removed.

**Other places that state what changed:** none (the step alters a test only).

**Unread material:** none. `return_step.md` and `foundation_step.md` read whole; D-213, D-242 and D-554 read and found matching (the load admits the wider range without a new version, the clock behaviour is unchanged, the scene gets no switch).

**Searches not found or unclear:** none
