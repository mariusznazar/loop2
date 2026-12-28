# Executor of slice 13

- **Status:** done with concerns
- **Commit:** `3cdfad09` feat: :sparkles: add the skill „Praca przy piecu” with its three branches that have a number (base `9a928f82`)

## Concern

`tests/sim/counter.test.mjs`, "in every tree the points of all the levels buy less than the whole tree" (D-493),
passes on the base and fails after this slice. The tree of „Praca przy piecu” holds three branches costing
4 + 2 + 3 = 9 points, and its nine levels give 9. The plan sets these costs and leaves the other 5 points to
slices 15 and 16 („Żar pod popiołem” 2, „Przekucie” 3), so the test should pass from slice 15 (11 points). The
slice's *Goal* does not announce this red test. I changed neither the numbers nor the test.

## Files

| File | + | - |
|---|---|---|
| src/browser/sim/data/branches-of-furnace.ts (new) | 42 | 0 |
| src/browser/sim/data/skills.ts | 15 | 0 |
| src/browser/sim/data/actions.ts | 2 | 2 |
| src/browser/sim/data/archetypes.ts | 2 | 0 |
| src/browser/sim/data/branch-effects.ts | 1 | 0 |
| src/browser/sim/furnace.ts | 11 | 5 |
| src/browser/sim/landing.ts (outside *Change*) | 1 | 1 |
| tests/sim/furnace-tree.test.mjs (new) | 153 | 0 |
| tests/sim/data.test.mjs | 22 | 8 |
| tests/sim/tiers.test.mjs | 5 | 0 |
| tests/sim/skills.test.mjs (outside *Change*) | 7 | 6 |
| tests/sim/archetypes.test.mjs (outside *Change*) | 3 | 2 |
| tests/sim/former-names.test.mjs (outside *Change*) | 4 | 0 |
| tests/sim/spells-data.test.mjs (outside *Change*) | 5 | 4 |

## Checks

- First failing run: `npm test -- tests/sim/furnace-tree.test.mjs`, exit 1, before any code (assertions on the blows,
  the fuel, the minutes, the practice and the tree). After the code: 7 of 7, exit 0.
- `npm test -- tests/sim/<file>.test.mjs` for tiers, data, tree-entry, furnace-discovery, action-targets,
  repertoire: exit 0.
- `npm test -- tests/sim/skills.test.mjs` and `archetypes.test.mjs`: exit 1 first (the list of the craftsman's trees
  and predispositions lacked `furnaceWork`), exit 0 after the expectations were extended (run with `node --test`
  after `npm run build`).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 once (my `decision:` quotation of D-998 did not
  begin a sentence), then exit 0, "0 errors".
- `node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"`
  through the heavy queue, about 8 minutes: 7783 tests, 21 failed, exit 1.
  - 17 fail on the base too (same names, run on a checkout of `9a928f82`): movements, held things, weapon in the
    hand, the pick of actions and conditions. Not this slice's; list in `executor-13-base-fail.txt`.
  - 4 passed on the base: D-493 (above); the register of `former-names.test.mjs`, the spell-trees count and the
    count of inflecting preview units in `spells-data.test.mjs`. The last three are fixed and their files pass.
  - The batch was not run again after those three test fixes; only their files and the neighbouring ones were.
  - Head list before the fixes: `executor-13-head-fail.txt`.
- `npm run typecheck`, ESLint, Prettier on the changed files: exit 0 (Prettier reformatted one new test once).
- `tests/quality` and the full gate: not run (the cycle's run). Balance measurement: none, no map changes.

## Own-work check

Requirement judged most likely to be missed: everything done at a furnace practises `furnaceWork` and no other
skill, and the sword takes its maker's level bonus from it. Checks: the test of the five pairs (`practiced` gives
`{furnaceWork: 1}` for each), the uniqueness of the pairs in `data.test.mjs`, and the range of damage and blows of
a sword at level 4 (19–23 and 53–59). All pass.

## Walk

None. The tree reaches the screens Wiedza and Postać, and the walk of this is left to slices 26 and 27.

## Choices

- „Hartowanie” needed no code in `src/browser/sim/skills.ts` (named in *Change*): `pieceNumberBonusOf` already
  reaches the sword once `furnaceWork` grows its making. `skills.ts` is unchanged.
- `fedFurnace` now takes the character's skills of the run (those the map lets act), so `landing.ts` passes them:
  a one-line change outside *Change*. Rejected: adding the bonus in `landing.ts`, which would split the furnace's
  minutes over two files. Cost if wrong: one signature.
- Effect kind `furnaceFuel` for „Oszczędny ogień”.
- Player-facing texts written by me (names are the task's): „Krótsze wytwarzanie miecza i przekuwanie”, „Dłuższe
  palenie każdego opału dołożonego do pieca”, „Wytwarzany miecz znosi więcej ciosów — stopień dodaje je przy
  wytworzeniu”; previews „min skrócenia”, „min dodatkowego palenia”, the existing „dodatkowych ciosów” forms.
- Until slices 15 and 16, `rekindleFurnace` and `reforge` come with the tree but no branch gates them.
- Changed expectations of existing tests, cause in the requirement: the reveal of `rekindleFurnace` and `reforge`
  (D-998), and the lists and counts that now include the new skill, its pairs and branches. `lightFurnace`,
  `feedFurnace`, `rekindleFurnace` and `reforge` left the list of actions no skill grows.
- The mage can no longer carry out the furnace's actions: the skill is the craftsman's alone, as the *Goal* says.
- Left failing by slice 7, the tests of `action-targets` and `repertoire`: both pass now.

## Reach beyond the dispatch

- `src/browser/sim/landing.ts`, `pieces.ts`, `understanding.ts`, `saved-game.ts` (the skills of a character),
  `carried-team.ts`: by search, to see who calls the furnace functions, gives the maker's level, reveals a tree and
  reads the skills of a save.
- `tests/sim/furnace-fire.test.mjs`, `tree-entry.test.mjs`, `furnace-discovery.test.mjs`: patterns for the new test.
- D-998 (given by the handoff only by its range), for the reveal.

## Working copies

- `.runs/executor-13/base`, a worktree of `9a928f82` with a junction to this worktree's `node_modules` (first, by
  mistake, to the main checkout's for a moment; removed with `rmdir`, which drops the link only). Removed:
  junction, worktree (`git worktree remove --force`, `prune`), the directory `.runs/executor-13/`.
- Logs and one-off edit scripts `.runs/executor-13*`: removed.

## Other places that state what changed

- Searched: "thirteen/five trees/22 skills" phrases in both languages, `branches-of-extraction`, the lists of
  skills, predispositions, branches and free actions in the tests.
- Changed: the test files above.
- Named, not changed (outside *Change*): `guidelines/coding-content-data.md`, table "Files of this kind", has no row
  for `src/browser/sim/data/branches-of-furnace.ts`; it has none for `src/browser/sim/data/furnace.ts` (an earlier
  slice) either.
- D-495 says "twenty-two character skills" and then adds the twenty-third; the tests that quote it stay valid.

## Unread material

- `tests/sim/data.test.mjs:2084-2380`: read. `foundations/part_map.md:37-53`: read. D-472 (row 17) was not named
  with a range and I did not read the entry; the draw I used is stated in `pieces.ts`.

## Searches not found or unclear

none
