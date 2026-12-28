# Executor of slice 2: two moves out of a full file and a full function

- **Status:** done
- **Commit:** f34f99de4a9738a4fa66e84e9818e1acf3c932b2 `refactor: :recycle: move the combat pieces and the campfire cases out of full places` (base 3e1849b5)

## Files changed (added / removed)

- guidelines/coding-simulation-module.md 1/0
- src/browser/sim/character.ts 6/0 (`shortOfOne`, now exported)
- src/browser/sim/combat-pieces.ts 106/0 (new)
- src/browser/sim/combat.ts 1/3
- src/browser/sim/landing.ts 47/20 (`campfireUse`, `using`)
- src/browser/sim/program.ts 9/105
- src/browser/sim/rule-faults.ts 1/1
- src/browser/view/combat-line.ts 1/1
- src/browser/view/scene-turn-looks.ts 1/1
- tests/sim/pressure.test.mjs 1/1

Sizes after the move (ESLint size rules, blank lines and comments skipped): `program.ts` 732 lines, `landUse` 114, `campfireUse` 94.

## Checks

All exit 0:

- `npm test -- tests/sim/<f>.test.mjs` for f = actions, combat, pressure, throw, campfire, flint, and besides the section's list gear-combat and simulation-inputs
- `python -B -m unittest tests.quality.test_function_and_file_size` (2 tests)
- `python -B tests/invariants/test_simulation_isolation.py` (6 tests)
- `python -B .the-way/elements/common/foundation_check.py` (0 errors; run before the commit, with the new file staged)
- `tsc -p tsconfig.sim.json --noEmit --noUnusedLocals --noUnusedParameters`, `npm run build`, ESLint on `src/browser/sim` and `src/browser/view`, Prettier check of the changed code files

One failed run that passed after a change of the command: `python -B -m unittest tests.invariants.test_simulation_isolation`, exit 1, `ModuleNotFoundError: loop2_invariant_support`. It is the form of the call; the file run as a script passes. The base was not measured for it.

Not run: the full gate (the handoff rules it out).

## Proof of no change of behaviour (`sweep`)

- All 59 reference programs, seeds 1-500, before on a detached worktree of 3e1849b5 and after on f34f99de, 6 processes through the queue. 0 failed runs on each side.
- `cmp`: the result files are identical except `slopeFlintCamp.json`, which differed in line 17 only, the echoed absolute path of its overlay file (`before\overlay-slope.json` against `after\overlay-slope.json`). With that path segment replaced by the same word on both sides, `cmp` exit 0. The skill asks for overlays at the same relative path; I put one in each output directory, which is why the path differed.
- The runner is kept beside this report as `executor-2-sweeps.mjs` (`node executor-2-sweeps.mjs <checkout root> <out dir> <jobs>` after `node scripts/build.mjs`). It takes the flags as the skill gives them: map from `REFERENCE_PROGRAM_MAPS`, ranks from `REFERENCE_PROGRAM_NEEDS` plus the action branches of the rules at the highest rank, gear in the first free fitting slot, chest from the take list, the `measuredBy: "craftsman"` overlay for a craftsman program on a map the mage measures.
- Time: the after side took 2 minutes. The first attempt on the base failed at once (the checkout had no `node_modules`, MODULE_NOT_FOUND); the second ran `npm ci` in it first.

## Own-work check

Requirement most likely to be missed: "the new file imports nothing from `program.ts`" and "no re-export". Read the import block of `combat-pieces.ts` (character, data/actions, data/gear, data/items, skills, types only) and `program.ts` (imports the five functions, exports none of them again); a search over tracked files for the moved names shows each importer pointing at the new place. Holds.

## Choices

- `missingInCombat` and `otherInHand` became exported (`combatRefusal` stays in `program.ts`); `pieceSlots` stays private.
- `campfireUse` holds craft, light (both ways), dismantle and feed of the campfire and both ways of lighting a thing. `landUse` reaches it through its `default` branch, and `campfireUse` returns the state for every other action. Rejected: listing the six kinds in both switches. Cost if wrong: a few lines in one file.
- The local closure `using` of `landUse` became a function of `landing.ts` with the character as its first argument, since both functions use it. Rejected: a copy of the closure in each.

## Walk

The change alters no behaviour a user sees: it moves code, and the `sweep` results are the same.

## Reaches beyond the dispatch

- `tests/sim/simulation-inputs.test.mjs` (parts of it) and the test run of it and of gear-combat: it names exports of simulation modules, and the moves changed the exports.
- `balance/cli.mjs`, `balance/engine.mjs`, `tests/sim/reference-programs.mjs` (parts): to build the flags of the sweep.

## Working copies

- `.runs/executor-2/` of the worktree (the detached worktree `base`, the sweep results of both sides, scripts, test logs): removed, `git worktree prune` run.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for `program.ts`/`program.js` and for the names `combatItem`, `combatPiece`, `shortOfOne`, `healsInCombat`, `landUse`, `pieceSlots`, `otherInHand`, `missingInCombat`. Changed: the importers listed above and the file table of `guidelines/coding-simulation-module.md`. No other place states where these functions lie; the `program.js` entries of `tests/sim/simulation-inputs.test.mjs` name functions that stayed. No repeat taken over.

## Unread material

- `foundations/part_map.md`, D-425 and the invariant: read by the given ranges. `guidelines/testing.md`: the first 2 KB only, as this slice writes no test (one import of a test moved).
- `guidelines/coding.md`: read except lines 1-36 partly (kinds table seen).
- `guidelines/coding-browser-module.md`: its head and the first part of its file table only; the two view files changed by one import line each.

## Searches not found or unclear

none
