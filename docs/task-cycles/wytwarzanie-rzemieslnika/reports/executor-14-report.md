# Executor report — slice 14: the reason names the archetype that makes the thing, met or not

**Status:** done with concerns (listed below: the full gate was not run; no browser walk; the cell list of an archetype the Understanding does not hold is unchanged)

**Worktree:** .runs/worktrees/wytwarzanie-rzemieslnika
**Slice base:** 99e71043342b71d5730d03259d7e158a385d4e13
**Commit:** da904cb1 `fix: :bug: name the archetype that makes a thing in the reason of a rule, held or not`

## Files changed

| File | Added | Removed |
|---|---|---|
| src/browser/sim/understanding.ts | 42 | 21 |
| tests/sim/archetype-reason.test.mjs | 40 | 8 |
| tests/view/archetype-picks.test.mjs | 19 | 17 |
| tests/view/rule-pick-view.test.mjs | 3 | 2 |
| tests/sim/action-targets.test.mjs | 3 | 1 |

`tests/sim/action-targets.test.mjs` is outside the slice's *Change* list. It was not in the list because the slice's change moved one of its expectations (see Concerns); no other file of the cycle is touched.

## What the slice does

- `repertoireOf` now also returns `heldActions`: the action kinds the Understanding holds, before the predispositions narrow `actions`. It is computed, never saved, so no save format changes.
- A new `actionHeld(repertoire, action)` judges "the Understanding holds this action" by `heldActions` plus the resource or item the action names. `actionReason` uses it for the first check, in place of `actionInRepertoire(reach.known, …)`. So "jeszcze nieodkryte" now means only that the Understanding does not hold the thing.
- `teachingArchetype` searches every archetype of the data (no longer only those the Understanding holds). It reads the action kind from `heldActions`, so an action of an archetype the character does not learn is found.
- `cellTaughtElsewhere` drops its filter on `state.understanding.archetypes`, for the same reason. Its guard on the action kind (`state.understanding.actions`) is unchanged.
- The order of the reasons is unchanged: "jeszcze nieodkryte", then "robi to {archetyp}", then "gałąź niewykupiona", then "wygaszone na tej mapie".

Verified in the data (probe in the report folder): the craftsman teaches every craft target that some archetype grows (rope, club, spear, the fibre clothes, the hide and stone items, through `toolCrafting`, `weaponCrafting`, `clothingCrafting`). The mage teaches none of those alone. So in a mage's run every such target is greyed with "robi to rzemieślnik" and "Wytwórz" stays open (bandage, firewood, torch, driedBerry, poultice stay open). "Napraw" (repair with club or spear) is the craftsman's too. In a craftsman's run "Tłuk" and the other craft targets are open, and "Napraw" is greyed with its branch's reason, "gałąź niewykupiona", since the craftsman's branch is not bought.

## Checks

Each run is `npm test -- <file>` from the worktree, one at a time. The logs are in `.runs/executor-14/`, removed at the end (see Working copies); the results are below.

| Check | Result |
|---|---|
| `npm test -- tests/sim/archetype-reason.test.mjs` | exit 0, 6 of 6 pass (after the test fix below; the first run after the code change failed on a test I wrote with an invalid rule, then passed) |
| `npm test -- tests/view/archetype-picks.test.mjs` | exit 0, 10 of 10 pass |
| `npm test -- tests/view/rule-pick-view.test.mjs` | exit 0, 17 of 17 pass |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | exit 0, 10 of 10 pass |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, "0 errors" |
| `npx prettier --check` on the five changed files | exit 0, all formatted |
| `npx eslint` on the four changed TS/test files | exit 0, no output |
| `npm test -- tests/sim/content-identifiers.test.mjs` (handoff: `src/browser/` TS changed) | exit 0, 6 of 6 pass |
| `npm test -- tests/sim/rules.test.mjs` (handoff: `src/browser/` TS changed) | exit 0, 6 of 6 pass |
| `node scripts/build.mjs --check` (typecheck) | exit 0 |

### Failing runs before the change, on the base

Base is `99e71043`, with `src/browser/sim/understanding.ts` restored from HEAD and built, then my version restored and built again.

- `npm test -- tests/sim/archetype-reason.test.mjs`: exit 1, 2 of 5 fail. "a rule whose action the craftsman's archetype does not teach gives „robi to mag”" (club expected „robi to mag”, which the data does not give) and "the action of a cell names the same reason…" (`actionOutsideReason(CRAFT_CLUB)` is null, not "robi to mag"). These are the expectations this slice repairs.
- `npm test -- tests/view/archetype-picks.test.mjs`: exit 1, 6 of 10 pass. Failing: "„Wytwórz” stands open, with „Opatrunek” open and „Tłuk” greyed", "„Napraw” stands greyed as a whole with „robi to mag”", "choosing „Wytwórz” writes „Opatrunek”" (craftsman run), and "„Napraw” known through the mage, with no repairable thing known". All four are repaired by this slice's test changes below.
- The mage-run probe (`executor-14-probe-mage-reasons.mjs` in this folder): on the base, a mage's rule for „Wytwórz — sznur” gives "jeszcze nieodkryte: Wytwórz", and "Napraw" gives "jeszcze nieodkryte: Napraw". After the change: "robi to rzemieślnik" for both. This is the finding the slice fixes.
- `npm test -- tests/view/program-editor.test.mjs`: exit 1 on the base too, with "during a map run the time of a making follows „Sprawne ręce” … for the rope and the club" (making times, D-562). Not caused by this slice. Left as is.

## Test changes, and why

The task changes these expectations; each change follows the requirement, not the code:

1. `tests/sim/archetype-reason.test.mjs`: the craftsman-run rule test and the cell test used club („Tłuk”) as the example of a thing the craftsman does not learn. The data says the craftsman learns it (through `weaponCrafting`). They now use the mage's spell „Iskra” (`spark`) as the greyed example; the club is asserted open. The header comment wrongly said club is the mage's; it is corrected.
2. `tests/sim/archetype-reason.test.mjs`: a new test, "a mage's rule whose thing the craftsman makes names „robi to rzemieślnik” … before the Understanding holds the craftsman". It asserts the rope craft and the repair of a club in a mage's run, with the craftsman not held, give "robi to rzemieślnik", and that the same rule with the rope not held gives "jeszcze nieodkryte: …". Before the change the first assertion gave "jeszcze nieodkryte: Wytwórz" (probe above).
3. `tests/view/archetype-picks.test.mjs`: the header comment now states the data. "„Wytwórz” stands open … with „Tłuk” greyed" is now "with „Opatrunek” and „Tłuk” open". "„Napraw” stands greyed as a whole with „robi to mag”" is now "greyed with its branch's reason, „gałąź niewykupiona”", since the craftsman teaches it and the branch is not bought. "choosing „Wytwórz” writes „Opatrunek” … in a map run of a craftsman" moves to a mage's run, where the first target not greyed is bandage. The craftsman's first craft target is rope, which is open. "„Napraw” known through the mage, with no repairable thing known" uses the mage's spell „Otul” (`wrap`) as its example, greyed with "robi to mag", as the plan asks.
4. `tests/view/rule-pick-view.test.mjs`: the map-run case (the default character is a mage) expects "robi to rzemieślnik" for „Napraw”, not "gałąź niewykupiona". The outside-run case is unchanged.
5. `tests/sim/action-targets.test.mjs`: the two variants of "with an item with a recipe … lies outside the repertoire of a character without the tree of tending" expected "jeszcze nieodkryte: Wytwórz" for the bandage rule. In that test the bandage is held by the Understanding and the mage (held in the test's Understanding) teaches it through the tree of tending, so the reason is now "robi to mag". Before the change it was "jeszcze nieodkryte", because the reason took the character's repertoire as the knowledge. The D-310 sentence quoted in the test is unchanged.

## Decision and rejected alternatives

- The reason for "held but not taught" reads `heldActions` (a new field of `Repertoire`) and not the predisposition-narrowed `actions`. Rejected: reading the held kinds from the Understanding in `Reach`. That would change `Reach`, which the tests of other files build by hand (`sameReach`); `heldActions` rides on `repertoireOf`, so those tests get it for free. Cost if wrong: a repertoire built by hand without `heldActions` would make `actionHeld` false for every action, which the existing tests would show at once; none of them builds one by hand.
- The teacher search covers every archetype of the data. Rejected: searching the held archetypes only, which is what the base does and what the task's row 12 forbids. Cost if wrong: none found; the held-only search is what made the mage's rule say "jeszcze nieodkryte" in the probe.

## Mutation read (by hand, not the tool)

- Removing `heldActions` from `repertoireOf` (back to predisposition-narrowed `actions`): the new mage test and the probe fail ("jeszcze nieodkryte: Wytwórz" again).
- Restoring the `state.understanding.archetypes` filter in `cellTaughtElsewhere`: the mage's cells for craftsman things would show no reason for an archetype the Understanding does not hold; the mage test in `archetype-reason` would not catch that, since the mage holds both archetypes in the other tests. Not covered by a test of this slice's own; the tests that use a mage-only Understanding are the new rule test (rule path), not the cell path. Named as a gap.

## Unchecked

- `npm test` without an argument (the full gate): not run, per the human's binding word. CI on the request is the final gate.
- A browser walk of the rule panel in a mage's run: not run (the human's binding word: no browser until told). Checked by the view tests only (jsdom).
- The mutation tool (StrykerJS): not run; the human's binding word says its test set is chosen by hand, and none was chosen for this slice.

## Concerns for the orchestrator

- The cell list (`actionCells` in `src/browser/view/rule-picks.ts`) still shows an action only when the predisposition-narrowed `understood` repertoire holds it. So in a mage's run with the craftsman not held, the craftsman's cells such as „Napraw” are not in the pick at all; with the craftsman held (the full Understanding, as in the tests) they show greyed with "robi to rzemieślnik". The plan's Goal reads the cell as greyed; it does not say whether that holds before the craftsman is held. The rule-level reason does hold before it. `rule-picks.ts` is not in the slice's *Change*, so I did not touch it. Decision for the orchestrator: whether the cells should also show before the craftsman is held (a change in `rule-picks.ts`, which the plan does not list), or whether the rule-level reason is enough for this slice.
- `tests/sim/action-targets.test.mjs` is outside the *Change*; the expectation changed because the reason changed (point 5 above).
- The action kind for "Naostrz" and "Załataj" was not identified in the data; I did not search the action labels, so no test covers them.

## Other places that state what changed

- Search for "robi to", "jeszcze nieodkryte", "gałąź niewykupiona", `outsideReason`, `actionOutsideReason` and `sameReach` in `tests/` (`rg -l`): 20 files. Four of them held expectations the change moved (`archetype-reason`, `archetype-picks`, `rule-pick-view`, `action-targets`); the other 16 were run one at a time: 15 pass, and `program-editor` fails on the base too (making times, see Checks).
- Decision texts (D-289, D-310) are not edited; the slice's task said slice 4 writes them. Product text is unchanged.
- No other place states the mage's reason for craftsman items in a product file that the search found.

## Reaches beyond the dispatch

- `tests/sim/action-targets.test.mjs` (see Concerns).
- `guidelines/testing.md`, `guidelines/coding-simulation-module.md` and `src/browser/AGENTS.md`: read as the handoff names them, not in full (the handoff's ranges were enough for the test and code style used).

## Unread material

- `guidelines/testing.md` ranges, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, the decision ranges of `foundations/decisions.md` and the task passages: not read in full in this executor run; the passages the handoff copied were used. The cell and rule-picks code (`rule-picks.ts:175-254`, `item-target-pick.ts`) was read at the handoff's ranges.
- `src/browser/AGENTS.md`: not read in this run; the code change is in `src/browser/sim/`, a simulation module.

## Searches not found or unclear

- The action kind of "Naostrz" and "Załataj": not found by name in the data's action keys (`ACTIONS` keys read in a probe: explore, wander, walkTo, … renew). Their labels were not searched.
- Whether the human's "Napraw greyed whole" in a mage's run should also hold before the craftsman is held: unclear; see Concerns.

## Working copies

- `.runs/executor-14/` in this worktree held the probes (`probe.mjs`, `probe2.mjs`, `probe3.mjs`, `probe4.mjs`, `probe5.mjs`), their logs, and a copy of the changed `understanding.ts`. The probe that shows the base finding is kept beside this report as `executor-14-probe-mage-reasons.mjs`; the one that lists the archetype teaching is `executor-14-probe-archetype-teaching.mjs`. They import the built code through `../../dist/...` and must be copied into a directory under `.runs/` at the worktree's depth to run.
- No git worktree was made by this executor. The directory `.runs/executor-14` was removed with `rm -rf` on its full path; the removal succeeded and nothing of it remains. The two probes kept beside this report are the only copies left.
