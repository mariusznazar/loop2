PASS fc4ebfe9

Review of the return step, `467cec9c..fc4ebfe9` (one commit, three files). HEAD is fc4ebfe9; the tree was clean before and after.

## Findings

### Critical, Important

None.

### Minor

None.

## What I checked of the change

- **D-147, *Verification*.** The weapon a throw takes out of the backpack is now named under `tests:`, and its example left the pair. `tests/view/combat-line.test.mjs:498` asserts the whole sentence, the taking and the throw. With the refill words dropped at a throw (mutant M1) that test fails, alone. The part that lost its example is therefore held by a test (WAY-419). What the entry still leaves to an agent (a second list of instrumentals, wrapping, frozen screen, window after a load) keeps its examples.
- **D-195, *Verification*.** The removed `complies` example was already named under `tests:`. With the entry of a branch's condition with its tree removed from `discover` (mutant M2), `tests/sim/branch-condition.test.mjs:163` fails, alone; `tests/view/discovery-band.test.mjs:156` asserts the band. The remaining lone `violates` is the pair as it stood at the merge base 6f6a61a5.
- **`balance.ts`, comment of `insulationCap`.** Agrees with D-58 and with `coolingTakenAway` in `src/browser/sim/worn.ts:49`, which puts clothing and meal under one cap.
- **`rule-picks.ts`, comment of `TAKE_FROM_BACKPACK`.** Agrees with D-306 („Rzuć” as neither). I compared both lists with every action of `actions.ts` that has `itemTargets`: seven in the constant, eight in the comment, none missing.
- No binding sentence, invariant, invariant test, part-map or glossary entry changed. The diff of `src` is comments only.
- **Entries against the code.** The author's report says it did not reread the binding sentences and rests on the review of the whole change. I compared the numbers and targets of D-58 (50 %, 60 minutes, one cap), D-772 (seven branches, one rank, 3 points, tier 4), D-773 (40 minutes, 30 energy), D-774 (times 3, kept piece by piece) and D-775 (5 minutes, 35 energy, food alone) with the data: they agree. The rest of the binding sentences I did not reread either.
- **Settlements to record.** Rows 3, 8, 10, 11, 12, 13, 14, 15, 16, 19 and the sentence of row 1 stand in D-58, D-772 to D-775, D-147 and D-770. The other rows I did not trace.
- **Other places that state what changed.** I repeated the search in `src`, `guidelines`, `.claude/skills`, `tests` and the foundation, by the words of the cap of clothing, by „Uderz”/„Odnów”/„Napraw” in lists, by a branch opening an action, and by the two removed examples. No statement left untrue. `.claude/skills/loop2-play/SKILL.md:441` names some cells of a group and stays true, as the author says.
- **Walk through the product:** the judgment that nothing a user sees changes is right; the change is comments and *Verification*.

## Declined to judge

- `tests/sim/saved-game-fixture.mjs`, the last fight, which the game cannot make, and the message of e0a8323b that says it can: made and graded Minor in the previous review; the range does not touch it, and the author's report carries it to the request.
- `tests/sim/warm-meal.test.mjs`, the D-71 quotation that also speaks of the wear of clothing: the same.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node --test --test-concurrency=2` on `combat-line`, `discovery-band`, `branch-condition`, `warm-meal`, `rule-picks` tests, on the `dist` present in the worktree | 69 pass, 0 fail |
| `prettier --check` and `eslint` on the two changed `.ts` files | exit 0 |
| Mutants in a copy: base 24 pass; M1 (`character.refill` ignored at `throwWeapon`, `combat-line.js`) 1 fail; M2 (`entersWithTree(revelation)` → `false` for conditions, `understanding.js`) 1 fail | both caught |

Not run: `npm run build` and `npm run typecheck` (comments only; the author's report gives the build as exit 0, which I did not repeat); `npm test` and the whole gate (forbidden; CI is the gate); the `progression` measurement (the human's signal); a browser (nothing on the screen changed). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-58, D-147, D-195, D-306, D-772 to D-775, D-770, D-771, as the entries the step corrects or the change writes.
- `src/browser/sim/worn.ts`, `understanding.ts`, `data/actions.ts`, `data/items.ts`, `data/branches-without-number.ts`, `src/browser/view/combat-line.ts` and the tests named above: to verify the corrected sentences.
- `reports/review-whole-b-report.md`: the author's report rests on it and names it as the source of what was left out.

## Working copies

`.runs/review-return/` (a copy of `dist`, `tests/sim` and `tests/view` for the mutants): removed.

## Unread material

`task.md`: read *Need*, points 1 to 3 and the start of point 4 of *To do*, *Settlements to record* and *Out of scope*; the rest was not read. `guidelines/` were searched, not read: the range changes comments and *Verification* fields only.

## Searches not found or unclear

none
