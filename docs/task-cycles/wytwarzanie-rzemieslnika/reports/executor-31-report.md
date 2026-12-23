# Executor report — slice 31

**Status:** done with concerns. The slice's own tests are green. The whole `tests/sim` run has 5 red tests in files outside this slice's *Change* (see "Red tests outside the slice").

**Commit:** `c7582269aaec869cc3570892dfa8c39916595794` on `task/wytwarzanie-rzemieslnika`, on top of the slice base `1afddb1d`. Test files only; no product code changed.

## Files changed

| File | Added | Removed |
|---|---|---|
| tests/sim/program-closed-lists.test.mjs | 28 | 0 |
| tests/sim/rule-pick-data.test.mjs | 4 | 1 |
| tests/sim/skills.test.mjs | 9 | 6 |
| tests/sim/actions.test.mjs | 7 | 6 |
| tests/sim/archetype-reason.test.mjs | 13 | 3 |
| tests/sim/rule-signs.test.mjs | 1 | 1 |
| tests/sim/drop.test.mjs | 1 | 1 |

Not changed: tests/sim/content-identifiers.test.mjs and tests/sim/data.test.mjs. Both already pass with the four new kinds, so the slice left them alone.

## What changed

- **program-closed-lists:** `ACTION_KINDS` lists `flintCampfire`, `flintItem`, `sharpen`, `patch`. `VALID` holds each of the four with a valid target (`stick` for the flint verbs, `stoneHatchet` for `sharpen`, `fiberCap` for `patch`). New test: a listed verb with a target it does not take is refused (`sharpen` with `stick`, `patch` with `stoneHatchet`, `flintItem` with `club`). The first draft also had `flintCampfire` with an item; the simulation accepts it and drops the item, since the verb takes no target. That is normalisation, not a refusal, so I removed that case.
- **rule-pick-data:** the target-question table holds `flintItem` "Co zapalić?", `sharpen` "Co naostrzyć?", `patch` "Co załatać?"; the test name says eighteen.
- **skills:** curve of `fireStriking` is `[2, 6, 14, 30, 60]`; the craftsman trees are four, `fireStriking` between `clothingCrafting` and `flameSpell`.
- **actions:** the group crafting is `["craft", "repair", "sharpen", "patch"]`; the name of the test says „Naostrz” and „Załataj” come after it. The first stone also reveals `flint` (its data row names the stone, D-560), so the revealed items and the revealed actions (`sharpen` with the toolmaking tree) now include them. Renamed "in the words of D-380" to "in that order". The "Wytwarzanie prostych narzędzi" name the handoff mentioned is not in this file any more; the craftsman's trees are already named there.
- **archetype-reason:** the offer of mage and craftsman together is the union of both offers. The old expectation (equal to the mage's offer) was wrong since the craftsman has the flint trees and the mage has none (`archetypes.ts:65`, D-560). Added asserts: the mage does not offer `flintItem`, the craftsman does.
- **rule-signs:** test name "each refusal of an action gives the reason of its row" (dropped "in D-380").
- **drop:** header comment "refused in the words of its row" now "refused with the reason of its row".

## Checks

Each run was on the working tree as it stood at the time; the table gives the first run of each file and the last one.

| Check | First run | Final run |
|---|---|---|
| `npm test -- tests/sim/program-closed-lists.test.mjs` | exit 1 (ACTION_KINDS tripwire, the new target test as drafted) | exit 0 (5/5) |
| `npm test -- tests/sim/rule-pick-data.test.mjs` | exit 1 (question table lacked the 3 new verbs) | exit 0 (4/4) |
| `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0 (6/6) | — |
| `npm test -- tests/sim/data.test.mjs` | exit 0 (71/71) | — |
| `npm test -- tests/sim/archetype-reason.test.mjs` | exit 1 (mage+craftsman offer equality) | exit 0 (6/6) |
| `npm test -- tests/sim/actions.test.mjs` | exit 1 (2 tests: group list, revealed items) | exit 0 (35/35) |
| `npm test -- tests/sim/skills.test.mjs` | exit 1 (tree order before `flameSpell`) | exit 0 (27/27) |
| `npm test -- tests/sim/rule-signs.test.mjs` | exit 0 (53/53) | — |
| `npm test -- tests/sim/drop.test.mjs` | exit 0 (10/10) | — |
| `npx prettier --check` on the 7 files | exit 0 | — |
| `npx eslint` on the 7 files | exit 0 | — |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, "0 errors" | — |
| `node scripts/build.mjs` then `node --test --test-concurrency=3 tests/sim/*.test.mjs` (whole `tests/sim`, background) | exit 1: 2295 tests, 2290 pass, 5 fail | — |

Notes on the checks:

- `npm test -- tests/sim` (a directory) is refused by the gate: "The selected test file does not exist", exit 2. The whole-set run therefore used the Node command above, with the same test files and `--test-concurrency=3`, after a build. This is not the gate (`npm test` with no argument), which I did not run, as the handoff says.
- Test-first: the failing runs above are the red runs of the edited tests. The new wrong-target test was red once (the flint-with-item case) before I removed that case; the case was wrong, not the simulation.
- Memory: free RAM was about 12.8 GB when the whole-set run started. No browser was opened.
- Not run: the `content-identifiers` and `rules` tests as a pair were not needed, since no `src/browser/` TypeScript changed.

## Red tests outside the slice

All five are in files outside this slice's *Change*, and each one fails on the new actions' data, not on this commit's test edits:

1. `tests/sim/catalog-loot-weapons.test.mjs:196` — "the weapons and their repairs grow the tree of weapons, the toporek and the rope the tree of tools, and the garments and the shield the tree of clothing": the revealed list of the stone-hatchet's tree now also has `sharpen` and `flint`.
2. `tests/sim/discovery.test.mjs:650` — "the first gathered fibre reveals exactly its row of the table, between the finish and the pick": `patch` is revealed on the fibre's list now.
3. `tests/sim/discovery.test.mjs:650` — "the first gathered stone reveals exactly its row of the table, between the finish and the pick": `sharpen` (and the stone's flint row) is missing from the expectation.
4. `tests/sim/spells-data.test.mjs:142` — "the five spell trees stand last in the skills, with their thresholds and pairs": `fireStriking` now stands between the craftsman's trees and `flameSpell`. Its comment at line 152 still says "no slice has added yet", which is stale.
5. `tests/sim/tree-entry.test.mjs:161` — "the tree „Wytwarzanie narzędzi” enters with the rope, its first pair, whether „Wytwórz” is held or comes with the fibre that reveals the rope": `sharpen` and `patch` now appear in the revealed list.

Why I count these as not this slice's fault: this commit changes only the seven test files above. The product data is unchanged from the base, so these five tests get the same result on the base. I did not run them on a base worktree to measure it, to save memory and time; the reasoning is from the diffs. Which slice mends each one: I do not know it. The plan is not mine to open, so the orchestrator must map each to its mending slice. Items 1–3 and 5 look like expectations that the slices adding the new actions (their reveals) should have updated; item 4 is the `fireStriking` ordering that the handoff named for slice 31's `skills.test.mjs`, but it sits in `spells-data.test.mjs`, which is not in my list.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` whole (the handoff's *Read* named the test guideline's range 1-154; I read the whole file). Read `src/browser/sim/data/actions.ts` whole to check the groups and the questions.
- Did not read `guidelines/coding.md`: no product code changed, so it does not bind this slice.
- Did not read the decision entries D-290, D-443, D-121 or the foundation rows 10 and 28; I used the quotations in the handoff and the test comments.

## Other places that state what changed

- Searched `tests/sim` for `D-380` in test names and comments: renamed the two test names and one comment in the change list; `craft-and-tend.test.mjs:702`, `combat.test.mjs:447`, `gear-combat-wear.test.mjs:214` quote D-380 in comments, which are decision quotations; left as they are.
- Searched for "Wytwarzanie prostych narzędzi" and `toolmaking` in `actions.test.mjs`: not found there. The remaining hits in `carried-versions`, `carried-save`, `former-names`, `carried-documents` are the former-name rows of D-563 and stay.
- Named, not changed: `tests/sim/spells-data.test.mjs:152` (stale "no slice has added yet" comment), see red test 4.

## Searches not found or unclear

- "Wytwarzanie prostych narzędzi" in `tests/sim/actions.test.mjs`: not found (already gone from this file).
- Which slice mends each of the five red tests: unclear to me (the plan is not opened by me).

## Working copies

None made. The `.runs/executor-31-*.log` files are run logs in the ignored `.runs/` directory, not copies of the tree.
