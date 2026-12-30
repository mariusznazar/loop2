PASS 66c7890bba9ceee5ea586ca2a459a64114129f41

# Review of the fix of the whole change, range 54460ee1c..66c7890bb

Findings of the file: 14 fixed, 0 remain. New in the fix diff: 0 Critical, 0 Important, 1 Minor.

## Findings of the findings file

**1 (blocking). The free lantern of the cook against D-1098 — fixed**, way (a). `foundations/decisions.md:15514-15524`: D-1098 says the instrument gives the cook one lantern for each map, as the meeting leaves it (D-541), and makes each further one from the maps before. `givenTo` (`balance/craftwork.mjs:115`) does that. *Rationale* of D-1098 and of D-477 agree, the relation to D-541 stands, and the citations in both copies of the `loop2-balance` skill (lines 258-261), `character.mjs`, `craftwork.mjs` and `stock.mjs` say the same. *Verification* `none` is right: four cases of `tests/balance/craftwork.test.mjs` hold the parts. Item 15 of the task is so met another way than its words, and only the human settles that: the request has to say it.

**2. *Verification* of about 39 entries — fixed.** I read the new field of all 41 changed entries against their new sentences and the tests that quote them. Where a field now reads `none` or leaves a part out, a test holds that part; what no test holds is still named (D-131 the discard, D-318 the walk to the edge, D-344 the replaced dish, D-455 the gear, D-1006 the camp, D-1090 the tile, D-1091 the branches). One suspicion checked by a break: the price at the bare cell of „Nakarm” (D-363) is held by `tests/view/rule-pick-view.test.mjs`.

**3. Headers saying no map holds those fed — fixed.** All the named places changed; a search of `tests`, `balance`, `src`, the skills and the guidelines finds no other.

**4. "nineteen maps of Las" — fixed**, `tests/view/catalog-lines.test.mjs:126`.

**5. The row of the tile list never drawn — fixed.** The new case of `fed-terrain.test.mjs` fails with the name taken out of the built `tile-table.js` (6 pass, 1 fail).

**6. The restating comment — fixed**, removed.

**7. Overlong comment lines — fixed** in both files.

**8. The title wider than its test — fixed.** That work at the camp reveals no recipe stays with no test, and D-1006 names it as unchecked.

**9. First number and unit of „Sytość wędrowców” — fixed.** Each breaks its own test: 40 in place of 50 fails `rule-picks` (16 pass, 1 fail), "pkt" in place of "%" fails `rule-editor`. The second closes the gap the fix report left open.

**10. The event of a portion — fixed.** With the event given for any action the new case of `feed-skill.test.mjs` fails (3 pass, 1 fail).

**11. The refusal of a recipe of no dish — fixed.** With that check off the case fails (6 pass, 1 fail).

**12. The rule of hunger three times — fixed.** `isHungry` is exported and used by `fed-lines.ts` and `scene-picture.ts`; `lanternFire` is imported.

**13. Ore of a later cook's map — fixed.** `charactersOf(...).gives` is asked at the candidate, at its feed and at the test whether anything is measured. With `gives` always true the new case fails (16 pass, 1 fail). In `takenBefore` the function gives what the former condition gave, and no map of the cook in the data lays ore, so no measurement of today changes.

**14. Two walked places with no verdict — fixed.** The fix report gives a verdict for both; its script is kept as `fix-whole-walk.test.mjs`. I read it as a report and did not walk again.

## The fix diff

- **Minor, new.** Some rewritten headers are broken unevenly, with lines past their neighbours: `tests/sim/feed.test.mjs:3`, `tests/sim/feed-skill.test.mjs:1-2`; short stubs in `fed-goal`, `chronicle-fed`, `scene-fed`. Only the look of a comment.

No assertion was weakened: the only changed expectation (`/recipe/` to `/no dish/`) is narrower, the retitled case is unchanged inside, and the product changes besides finding 13 keep the behaviour.

## Declined to judge

Whether the human accepts item 15 met by a given lantern.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on the changed test files and `scene-picture`, `terrain-picture`, `action-suggestion`, `doing-movements`, `scene-props` | 0 | 455 pass, 0 fail |
| `python -B -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables` | 0 | 4 tests |
| ESLint and Prettier `--check` on the changed code files | 0 | |
| `foundation_check.py` | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 errors, 0 warnings |
| Eight breaks on trial, each with its own test files (`review-whole-fix-trial.mjs`; 11 and 13 on a copy) | | each caught |

Not run: `npm test`, by the rule of this computer. **The GitHub gate has not run on this head:** `gh` shows no check for it; the last success is on `54460ee1c`. It has to run before the merge.

No check took more than 15 minutes.

## Reaches beyond the dispatch

The list of runs and checks of the branch on GitHub.

## Working copies

`.runs/review-whole/` under the worktree, removed. The build in `dist/` was broken on trial and put back.

## Unread material

`cycle.md`, `plan.md`. The walk script was not read.

## Searches not found or unclear

None.
