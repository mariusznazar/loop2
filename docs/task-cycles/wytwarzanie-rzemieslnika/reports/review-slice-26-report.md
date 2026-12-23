FAIL 422f80d4680a971bd07fb32b52d1d829845ae8e2

# Review of slice 26: „Naostrz — {narzędzie}” (a8eddb77..422f80d4)

The behaviour of the slice agrees with point 12, point 14, D-561, D-469 and D-380. One blocking finding: the new test file breaks the foundation check.

## Findings

### Critical

None.

### Important

1. **`tests/sim/mending.test.mjs:159`: the decision quotation does not begin a sentence of D-561, so the foundation check fails.**
   The line quotes `"it is not carried out until that hatchet has lost at least 10 uses, nor with no hatchet in a pocket."`. That is the tail of the sentence that begins "Outside combat it sharpens the hatchet of the pockets…" (quoted whole at line 183).
   - `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` exits 1 with `tests/sim/mending.test.mjs:159: the quotation does not begin a sentence of `D-561``.
   - It is one of the slice's own checks, and the one command runs the foundation check, so the gate cannot pass with this line.
   - The author's report gives exit 0 for this command. That does not hold at the head commit.
   - Fix: quote the whole sentence, as line 183 does.
   - Contradiction: no

### Minor

2. **`src/browser/view/scene-gathering.ts:50-64` (`USES_BACKPACK`) does not hold `sharpen`** (by reading the code, not run).
   The list names the actions whose end takes pieces out of the backpack. „Naostrz” takes a stone, and stone is gathered. A reading that carries the end of a stone gathering and the end of a sharpening sees a net change of 0 and would show the dust of a miss for a hit. It needs both ends in one reading, so it is rare. „Napraw” is also absent, but rope is never gathered.
   The view is outside this slice's *Change* list (the author says slice 33 owns the view). I did not open the plan, so check that a later slice covers it. The same applies to `src/browser/view/knowledge-facts.ts:142`, which writes „Napraw oddaje …” for an item and has nothing for the mark of sharpening, while point 12 says the other places that name actions follow „Napraw”.

3. **`guidelines/coding-simulation-module.md`, table "Files of this kind", has no row for the new `src/browser/sim/mending.ts`.** The table lists the simulation modules one by one. The file is outside the slice's *Change* list.

## What was checked and holds

- The action's row: after „Napraw” in group `crafting`, 10 minutes, the description of point 12, revealed with `toolCrafting`, the icon of „Napraw”.
- The branch: tier 4, price 3, the plan's description. D-496 does list „Ostrzenie” 4, although the author's report says it does not, so the line added to `tests/sim/tiers.test.mjs` has its source.
- The mark stands on the hatchet alone (1 stone, 10 uses), and the code names no item.
- The refusal order is pocket, wear, stone, then the unbought branch.
- Probe: a sharpening ending on wear 12 leaves wear 2, takes the stone and adds 1 to the `toolCrafting` practice. One ending on wear 9 changes nothing and adds no practice. A combat choice does not take „Naostrz”.
- Trust boundary `program-check.ts`: `__proto__`, `constructor`, `toString`, `flint`, an empty string, `null`, a number, an array and an object as `item` are each refused with `ProgramCheckError`.
- The helpers moved to `character.ts` keep their bodies. No import cycle with `program.ts`, no re-export.

## Declined to judge

- The two red assertions of `tests/sim/actions.test.mjs`: the handoff gives them to later slices.
- The second error of the full foundation check (`craftsman-first-maps` cited by no test): the diff does not touch it; not measured at the base.
- „which no test holds yet” in D-561, D-469 and D-380, now partly untrue: the cycle's foundation step.
- The full `progression` measurement: a branch with a new tier and price falls under the rule of `AGENTS.md` before the merge; the cycle's to run.
- The mage's greyed cell, the price at the target and the other view places of point 12: the view slice (finding 2 notes the two I saw).

## Checks

All in my detached worktree of 422f80d4.

| Check | Result |
|---|---|
| `npm test -- tests/sim/mending.test.mjs` | exit 0, 12/12 |
| `npm test -- tests/sim/tiers.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/former-names.test.mjs` | exit 0, 17/17 |
| `npm test -- tests/sim/actions.test.mjs` | exit 1, 33/35, the two known assertions |
| `npm test -- tests/sim/hatchet.test.mjs` | exit 0, 7/7 |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6/6 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 6/6 |
| `python -B -m unittest tests.quality.test_function_and_file_size` | OK, 2 tests |
| `foundation_check.py --skip-test-citations` | **exit 1**, finding 1 |
| `foundation_check.py` | exit 1, finding 1 and the `craftsman-first-maps` error |
| `node .runs/review-slice-26/probe.mjs` | results above; copy in `reports/review-slice-26-probe.mjs` |

Not run: the full gate and the `progression` measurement (handoff), a browser (handoff), StrykerJS (belongs to the whole-change review). CI and a full `npm test` remain unchecked.

## Reaches beyond the dispatch

- D-496, D-562 (by search), D-443 and D-470, D-471 (printed beside the named entries): tier, price and pieces.
- `landing.ts`, `program-check.ts` `checkTarget`, `program.ts` `chooseCombatRule`: callers of the new action.
- `view/scene-gathering.ts`, `view/knowledge-facts.ts`: found by searching for `repair` and `craft`.

## Working copies

- `.runs/worktrees/review-slice-26` (detached, `.the-way` populated, `node_modules` a junction): the junction was removed first, then the worktree, then `git worktree prune`. The source `node_modules` is intact. The probe and the logs stood in its `.runs/review-slice-26/` and went with it.

## Unread material

- `guidelines/testing.md`: read lines 1-154, 208 and 282-563, the ranges the slice's section names. The rest was not read.
- D-145: read its first paragraphs (wear of weapon and tool, „Naprawa”); the rest of the entry was cut off in the output.
- D-290: not opened; the order in the group was judged from the task passage.
- The other guideline files named were read whole. `src/browser/sim/wear.ts`: only `lessWorn`. `src/browser/sim/tools.ts`: not read.

## Searches not found or unclear

- none
