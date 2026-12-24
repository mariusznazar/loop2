# Report — executor of slice 15

**Status:** done with concerns (the foundation check named in *Checks* exits 1 on six stale quotations in `tests/view`, outside this slice's *Change*; they stood before this slice's edits).

## Files and commits

Commit `704905d5` on base `968fca9a` (+131 / -12):

- `tests/sim/discovery.test.mjs` (+85): three tests of the first crafting. Stone knife, spear, fang knife; the five pieces of clothing; the other kind after the first, and a second one of a kind.
- `tests/sim/team.test.mjs`: `enchanting` in the new mage's skills, last; not held by a craftsman (`decision: D-790`).
- `tests/sim/spells-discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`: the first club brings the three enchanting actions and the tree beside „Odnów”; test names and `decision: D-121` follow.
- `tests/sim/tiers.test.mjs`: tiers 1 to 5 of the new tree and two tier openings; three D-495 quotations say „twenty-one”.
- `tests/sim/tending.test.mjs`: two D-495 quotations say „twenty-one”.
- `tests/sim/tree-entry.test.mjs`: unchanged, it passed as it was.

## Checks

| Command | Exit / result |
|---|---|
| `npm run build` (before the edits, 8.6 GB free) | finished, output showed no error |
| Base state of the seven files, `npm test -- <file>`, before any edit | failures: `team` 1, `spells-discovery` 1, `craft-and-tend` 1; `tending`, `discovery`, `tree-entry`, `tiers` passed |
| `npm test -- tests/sim/team.test.mjs` | 0 (28/28) |
| `npm test -- tests/sim/tending.test.mjs` | 0 (8/8) |
| `npm test -- tests/sim/discovery.test.mjs` | 0 (74/74) |
| `npm test -- tests/sim/spells-discovery.test.mjs` | 0 (4/4) |
| `npm test -- tests/sim/craft-and-tend.test.mjs` | 0 (36/36) |
| `npm test -- tests/sim/tiers.test.mjs` | 0 (6/6) |
| `npm test -- tests/sim/tree-entry.test.mjs` (on the base only, file unchanged) | 0 (5/5) |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs"` through `heavy.py`, in the background | 0, 2519/2519; under 15 minutes |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1, six errors, all in `tests/view` |
| `python -B .the-way/elements/common/foundation_check.py` | 1, the same six errors |

The six errors: `tests/view/character-skills.test.mjs:27`, `tests/view/spell-trees.test.mjs:34` and `:81` (D-495); `tests/view/rule-pick-view.test.mjs:864`, `tests/view/rule-picks.test.mjs:220` and `:400` (D-306). Before this slice's edits the check showed 11 errors: these six and five in `tending` and `tiers`, which are repaired.

No check was skipped for memory. `npm test` whole was not run (handoff). The tests of the other directories were not run.

## Own-work check

- Requirement most likely unmet: every weapon that can be enchanted, not the club alone, brings „Zaklnij płomykiem” (task, point 2, D-121).
- Check: remove `enchantable` from `fangKnife` in the built `dist/browser/sim/data/items.js` and run `node --test tests/sim/discovery.test.mjs`. Exit 1, the weapons test fails (73 pass, 1 fail). Restored: exit 0.
- Two earlier runs of the same check passed and showed nothing: the first went through `npm test`, which I infer rebuilt `dist` over the edit (not verified); the second set `enchantable: false`, which changes nothing because `craftingsOfAny` (`src/browser/sim/understanding.ts`) counts the property's presence, not its value.
- The new tests were written against code of earlier slices, so they were not seen failing before the code; the mutation above is the only one run.

## Behaviour a user sees

None altered: tests only. No walk.

## Foundation entries

Not edited. Two sentences now have tests while the entry says none holds:

- D-121 *Verification*: „No test holds yet what brings the four actions „Zaklnij”.” Held by the new tests in `discovery.test.mjs`, the club tests in `spells-discovery.test.mjs` and `craft-and-tend.test.mjs`, and `enchanting-tree.test.mjs` of an earlier slice.
- D-495 *Verification*: „No test holds yet the thresholds of „Zaklinanie przedmiotów”.” Held by `tests/sim/enchanting-tree.test.mjs` and `tests/sim/skills.test.mjs` of earlier slices, and in part by the two new rows of `tiers.test.mjs`.

## Choices

- „The points of the new tree buy 6 of its 9, with thresholds 1, 3, 6, 10, 16, 24” is already held by `enchanting-tree.test.mjs` and `skills.test.mjs`; I added no second copy. Rejected: repeating it in `tiers.test.mjs`. Cost if wrong: one test to add.
- The lists of revealed actions are compared in the data's order, as the neighbouring discovery tests do. Rejected: comparing sorted lists. Cost if wrong: a reorder of the data rows fails the tests.
- Adaptation: none. `tree-entry.test.mjs`, named in *Change*, needed none.

## Reach beyond the dispatch

- `tests/sim/enchanting-tree.test.mjs`, the test names in `enchanting.test.mjs` and `skills.test.mjs`: to avoid writing tests that earlier slices hold.
- `src/browser/sim/data/items.ts`, `data/actions.ts`, `understanding.ts`: recipes and rows for the new cases, and why the mutation survived.
- D-790 and D-793 in `foundations/decisions.md`: the sentence for the new mage and the tiers.

## Working copies

`.runs/executor-15/` (edit script, logs, a copy of the built `items.js`): removed. The built `items.js` was restored from that copy before the removal.

## Other places that state what changed

Searched `twenty\s+character\s+skills` and `brings\s+Odnów\s+with\s+its\s+tree` over tracked files. Found and only named, outside my *Change*: `tests/view/character-skills.test.mjs:27`, `tests/view/spell-trees.test.mjs:34` and `:81`. No code was taken over.

## Unread material

The plan's rows of *Settlements to record* and *Foundation entries* were read as the handoff copies them. Task points 1, 2 and 7 were read with the rest of *To do* (lines 30 to 100). Everything else *Read* names was read.

## Searches not found or unclear

- The D-306 quotations in `tests/view` are stale and the handoff names no slice for them; I did not check whether a later slice holds them.
- D-121 *Scope* is `simulation`, and *Read* gave the invariants without their tests; `first-exploration-discovery` and `new-account-first-pass` passed within the whole `tests/sim` run.
