# Executor report — slice 25: „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”

**Status:** done with concerns

**Commit:** `a8eddb77` on `task/wytwarzanie-rzemieslnika`, on top of the slice base `cc4b3ec4` (no rebase, no amend).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 25 | 0 |
| `src/browser/sim/data/items.ts` | 19 | 7 |
| `src/browser/sim/landing.ts` | 56 | 5 |
| `src/browser/sim/program-check.ts` | 3 | 0 |
| `src/browser/sim/program.ts` | 43 | 12 |
| `src/browser/sim/run.ts` | 6 | 2 |
| `src/browser/sim/tools.ts` | 57 | 18 |
| `src/browser/sim/types.ts` | 4 | 0 |
| `src/browser/view/item-target-pick.ts` (outside *Change*) | 4 | 1 |
| `src/browser/view/knowledge-facts.ts` | 3 | 2 |
| `tests/sim/flint.test.mjs` (new) | 267 | 0 |
| `tests/sim/former-names.test.mjs` (outside *Change*) | 2 | 0 |

## What the slice holds

- Action kinds `flintCampfire` and `flintItem`, right after `lightItem`. Status texts are those of „Zapal” („Zapala ognisko”, „Zapala”); the task gives none.
- `serves` is now `{ verb: ActionId | ActionId[]; target?; from?: "backpack" }`. The hatchet's data row is unchanged. The flint serves both verbs from the backpack.
- `ActionPrice` has an optional `toolUse`, present only where a use is taken, so existing `deepEqual` checks of prices hold. The flint row has a new `genitive: "krzesiwa"` for „1 użycie krzesiwa”.
- The break of a flint gives `pieceBroke` in the landing minute.
- Comments in `program.ts` that cited D-380 for words or conditions it no longer states are reworded.

## Outside the slice's Change

- `view/item-target-pick.ts`: `priceText` writes the third component. Without it the price would not show the words the *Goal* asks for.
- `tests/sim/former-names.test.mjs`: the two ids added to `REGISTER.actions`, as `guidelines/coding-content-data.md` requires in the same change.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/flint.test.mjs`, before product code | 1 | 0 pass, 12 fail on assertions (red run) |
| the same, after | 1 | 11 pass, 1 fail: the test's own set-up (`send: map forest is not available`), fixed with `withEdgeSolved` |
| the same, final | 0 | 12/12 |
| `npm test -- tests/sim/hatchet.test.mjs` | 0 | 7/7 |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 15/15 |
| `npm test -- tests/sim/campfire.test.mjs` | 0 | 36/36 |
| `npm test -- tests/sim/rules.test.mjs` | 0 | 6/6 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | 6/6 |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 0 | 5/5 |
| `npm test -- tests/sim/former-names.test.mjs` | 0 | pass |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors |
| `npm run typecheck` | — | no error printed (exit hidden by a pipe); the build for the tests passed |
| `npx eslint`, `npx prettier --check` on changed files | 0 | clean |

The full gate, `tests/balance/` and the browser were not run.

### Wider run

`node --test --test-concurrency=3` on the sim and view files that name `lightItem`, plus the neighbouring files of pieces, saved game, understanding and Knowledge: 1006 tests, 48 fail. The same files on the base `cc4b3ec4` (without `flint.test.mjs`): 994 tests, 8 fail.

- **8 fail on the base too:** 5 in `tests/sim/repertoire.test.mjs` (known) and 3 in `tests/view/program-editor.test.mjs` („a known resource the map of the map run lacks…”, „the pick of the target of „Wytwórz” and „Opatrz”…”, „a second item with a recipe and a healing property…”). The handoff names only the repertoire ones.
- **40 new, 30 in `tests/sim/saved-game.test.mjs`:** announced until slice 28. A probe that added `flintCampfire: 0, flintItem: 0` to the fixture's record made the current-version document load (`false` before, `true` after).
- **40 new, 10 elsewhere:** announced until slices 31 and 33, since each lists actions by hand: `data.test.mjs` (groups; skill pairs; the table of revealing rows), `program-closed-lists.test.mjs`, `rule-pick-data.test.mjs`, `program-editor.test.mjs` (every program passes `setProgram`; the six groups), `rule-pick-view.test.mjs`, `rule-picks.test.mjs`, `scene-picture.test.mjs` (the badge test builds `flintItem` with no item, from its hand list of targets).

## Own-work check

Requirement most likely missed: the flint shortens both actions, the one with no target too, and the game's pick uses it. Check: the case „the first flint of the backpack shortens both lightings…”, which runs `actionMinutes` and `pickActivity` for a campfire. It passes.

## Walk

Not made here: no browser. The actions are not reachable on screen as the view slices leave them; the walk is left to slice 33.

## Concerns

1. **A lighting by flint does not reveal „Zasil”.** `understanding.ts` (around line 770) gives the `lit` event only when the practice of `flameSpell` rises, and only for `lightCampfire` and `lightItem`. A craftsman that lights with the flint therefore never learns „Zasil” from it. The file is outside this slice's *Change*, and no sentence of the slice asks for it. Slice 28 (practice) or the orchestrator should settle it.
2. **The mage can use both actions until slice 28:** no skill grows them yet, so no archetype rule excludes them.
3. **View places for slice 33:** `goalOf` in `view/scene-actions.ts`, the work and backpack-use sets in `view/scene-gathering.ts`, and `TAKE_FROM_BACKPACK` in `view/rule-picks.ts` do not name the two kinds yet, so the scene and the pick notes do not treat them like „Zapal”.

## Other places that state what changed

Searched: „serves no action”, „names no action”, „then the nature energy”, „shortens a gathering”, „verb and target”, „pieces and nature energy”.

- Changed: the comment of the flint row (`data/items.ts`), the `priceText` comment (`view/item-target-pick.ts`).
- Named only, outside *Change*:
  - `src/browser/sim/pieces.ts`, comment of `rowOfKind`: „A tool that shortens nothing in the data names no action it serves yet” is no longer true of the flint. The check itself still holds.
  - `tests/sim/pieces.test.mjs`, comment at line 409: „the flint, which serves no action yet”.
  - `src/browser/view/program-editor.ts`, comments of `actionTime` („the toporek … shortens a gathering”) and `actionPriceText` („the pieces it uses up, then the nature energy”).
- Code taken over: none copied. „Skrzesaj” shares the landing, refusal and price branches of „Zapal”.

## Reach beyond the handoff

`understanding.ts`, `gathering.ts`, `skills.ts`, the view files named above, D-560, D-561, D-562, D-145, D-380, D-363, D-443, and the existing tests of the campfire, the hatchet and encounters: to fit the code and judge the failures.

## Unread material

`foundations/invariants.md` (`action-duration-minimum`, `nature-energy-range`, `function-and-file-size`) was not read; the size limit is held by the quality test, which was not run. D-63, D-72, D-374, D-451, D-23 were printed in a long output of which only part was shown (D-451 and D-560 read whole). The plan's *Foundation entries* were not written by this slice.

## Searches not found or unclear

`npm run build` output in `dist/` was missing once after the wider run; the next `npm test` rebuilt it. Cause not checked.

## Working copies and process

- `.runs/executor-25/` held a worktree of the base (with a `node_modules` junction) and a probe script. Removed, and `git worktree prune` run. The fixture edit of the probe was reverted with `git checkout`.
- A hook blocked one command that created the base worktree, while the background command issued with it started in the wrong directory. It was stopped at once; `git status` showed no stray change and no test process was left.
- Logs `.runs/executor-25-*.log` and `.txt` remain under the ignored `.runs/`.
