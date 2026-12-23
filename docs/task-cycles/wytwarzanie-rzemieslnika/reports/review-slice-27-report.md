PASS bee8b376

# Review of slice 27: „Załataj — {ubranie}” (range cac5e6a9..bee8b376)

## Findings

### Critical
None.

### Important
None.

### Minor

1. **The tests never patch a piece outside the torso.** `tests/sim/mending.test.mjs`, the „Załataj” block: the `wearing` helper always puts the clothing in `gear.torso`, and every refusal and effect case targets `fiberTunic`.
   - What is wrong: the requirement "patches the piece the character wears in that clothing's place" is held for the torso only. With `wornPlace` in `dist/browser/sim/mending.js` replaced by `return "torso";`, all 24 tests of the file still pass, although „Załataj — czapka” and „Załataj — nogawice” would then be refused.
   - Why it matters: a later change of how the place is found (`src/browser/sim/mending.ts`, `wornPlace`) could break two of the five targets with no red test.
   - The code at bee8b376 is correct: a run probe patched `fiberCap` on `head` and `fiberLeggings` on `legs` from 300 to 190 minutes of wear (300 + 10 worn - 120), with 2 fibre taken and practice grown.
   - Evidence and how to repeat: after `node scripts/build.mjs`, replace the statement `return gearSlots().find(...)` in `dist/browser/sim/mending.js` with `return "torso";` and run `node --test --test-concurrency=3 tests/sim/mending.test.mjs` (exit 0, fail 0). A case with a cap on `head` closes it.

## What was checked and holds

- Data: branch `patching` (tier 5, costs `[3]`, the description, no preview), action `patch` right after `sharpen` (group crafting, 10 minutes, icon of „Napraw”, description, `treeDiscovered` on `clothingCrafting`), mark `{2 fiber, 120}` on the five pieces of clothing and none on the shield, five `grownBy` pairs.
- Refusal order and words: `na sobie: nic`, `na sobie: {rzecz}`, `za małe zużycie: {n} z 120 min`, `brakuje {ile} × włókno`, all before „gałąź niewykupiona”.
- Break during patching (full 10-minute activity on `fiberCap` of 480 minutes): at 475 minutes of wear (breaks mid-action) and at 470 (breaks in the last minute) the fibre stays 2 and no practice comes; at 469 the piece survives, ends at 359, the fibre is taken and practice grows.
- `patch` stands at every place in `src/browser/sim` where `sharpen` does (types, program-check, program price and refusal, run, landing, data).
- Trust boundary (`program-check.ts`): `patch` with `hideShield`, `stoneHatchet`, `club`, `__proto__`, `constructor`, `toString`, `null`, `1`, an array, an object and `undefined` as the target is refused; `fiberCap` with an extra key is accepted by `checkProgram`, as the shared `return { kind, item }` of the neighbouring kinds does.
- The new tests can fail, although the author never saw them red. Mutations of the built code that `mending.test.mjs` catches: `borne < minutes` to `<=` (3 failures), fibre not taken (3), the landing returning a copy of the state where the patching is null (1, the practice assertion of the break test), the landing having no effect (1), no world refusal (1), no price (1). Survivors: the place mutation (finding 1) and the removal of `case "patch":` in `run.js` (the tests inject the running activity; in TypeScript that removal leaves `minutes` unassigned for the kind, which I expect the type check to reject; not run).
- Edits of existing tests (`tiers.test.mjs`, `former-names.test.mjs`): each adds the new identifier to a hand-written list, as the data require; no assertion is weakened.
- The author's walk: it says the change is visible to a player and left unchecked, the view being slice 33 and no browser allowed. That matches the change.
- Guidelines: `coding.md`, `coding-simulation-module.md`, `coding-content-data.md` (the former-names register is updated) and the testing guidelines show no departure with a consequence.

## Declined to judge

- The view's handling of the new action (knowledge card line such as „Załataj oddaje …”, price at the target, step lists): outside this slice, whose *Change* list holds no view file.
- Foundation entries D-561, D-469 and D-380: the range writes none; their "no test holds yet" wording belongs to the return step.
- The full `progression` measurement that AGENTS.md asks before the merge after a change of branch tiers and prices: a matter for the cycle before the merge, not for this slice.
- `tests/sim/mending.test.mjs:164` foundation-check error: from slice 26, named in the handoff as being corrected.
- Tests red at both base and head (below): inherited, outside this slice.

## Checks

All run in a detached worktree of bee8b376.

| Check | Result |
|---|---|
| `npm test -- tests/sim/mending.test.mjs` | exit 0, 24 pass |
| `npm test -- tests/sim/clothing.test.mjs` | exit 0, 17 pass |
| `npm test -- tests/sim/tiers.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/rules.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/former-names.test.mjs` | exit 0, 17 pass |
| `foundation_check.py --skip-test-citations` | exit 1, one error: `mending.test.mjs:164` (inherited) |
| `foundation_check.py` | the same error and `craftsman-first-maps` with no citing test (not from this range) |
| `prettier --check` and `eslint` on the changed files; `eslint-size-rules.mjs` | clean; 0 over a threshold |
| `node --test`, one file at a time, on every `tests/{sim,view,balance}` file that names `clothingCrafting`, `durableSeams` or enumerates `ACTIONS`, `BRANCHES` or `ITEMS`; failing files repeated at base cac5e6a9 | the sets of failing test names at base and head are identical: no new failure |
| Mutation and run probes, as above | as above |

Failing at both base and head: `tests/sim/actions.test.mjs`, `catalog-loot-weapons`, `data`, `discovery`, `program-closed-lists`, `rule-pick-data`, `saved-game`, `tree-entry`, and `tests/view/icons`, `program-editor`, `scene-picture`. The handoff names only part of these as known; they predate this slice. While `saved-game.test.mjs` is red, the load of a saved game holding a `patch` rule or activity is not covered by any passing test (the plan ties that red to slice 28).

Not run: the full gate (forbidden by the handoff), the StrykerJS run (hand mutations instead), a browser, the full `progression` measurement. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/SKILL.md` (the method).
- `tests/sim/program-fixture.mjs`, imported by the run probe.
- The test files listed under Checks, run at head and base: to find regressions from the new action and branch.
- `grep` of `repair` and `sharpen` over `src/`: to find places that name actions by kind.

## Working copies

- `.runs/review-slice-27/wt` (bee8b376, `.the-way` initialised, `node_modules` as a junction; the two probe scripts lived in it): removed.
- `.../.runs/review-slice-27/base` (cac5e6a9, junction): removed.
- The junctions were removed first, `git worktree prune` run, and the directory `.runs/review-slice-27` with its logs removed. Nothing remains.

The task worktree's HEAD had moved to d96dcd49 by the end of the review (another agent writes it); this review covers bee8b376 only.

## Unread material

None. Of `guidelines/testing.md` the slice's selection was read (lines 1-154, 208 and 282-563); the other lines are outside it.

## Searches not found or unclear

None.
