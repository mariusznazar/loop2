# Executor 6 — An action at the camp ends in effect, or in nothing

**Status:** done

## Files and commits

- `src/browser/sim/camp-landing.ts` (new, 169 lines): `campLanded(store, character, camp)` returns `{ store, character, camp, made: ItemId | null, practice: Practice, reason: CampStop | null }`; `camp.current` must hold an action, and comes back `null`. `camp.stop` is not touched.
- `src/browser/sim/camp-pick.ts`: exports `campView`, `lackOf`, `lightingRefusal`, type `Refusal`; new exported `materialsRefusal(store, item)` split out of `makingRefusal` (same order: leave, full, missing).
- `tests/sim/camp-landing.test.mjs` (new, 17 tests).

Commits: `0006cb6e` (code and tests), `e6db9e88` (assertions added for mutation survivors, comment rewrap). Lines added/removed from `8e4bfdea`: `camp-landing.ts` +169/-0, `camp-pick.ts` +20/-5, `camp-landing.test.mjs` +372/-0.

## How it works

The effect is `finishUse` of `landing.ts` run on the camp seen as a map run (`campView` plus the generators), so pieces, flint wear and its spare draw, satiety and branches, and piece numbers follow the map's code with nothing copied and `landing.ts` unchanged. The camp then sets its own campfire minutes (`CAMP.lightMinutes`; `CAMP.fuelFactor` times what a map feeding adds), drops the warm meal, and keeps the chest object where no count differs.

## Checks

- Failing run first (stub `campLanded`): `npm test -- tests/sim/camp-landing.test.mjs`, exit 1, 16 of 17 failed. The one that passed ("a meal at the camp gives no warm meal") was vacuous; I rewrote it after the code existed, so the rewritten form was not seen failing.
- `npm test -- tests/sim/camp-landing.test.mjs`: exit 0, 17/17.
- `npm test -- tests/sim/camp-pick.test.mjs`: exit 0, 21/21.
- `npm test -- tests/sim/rules.test.mjs`: exit 0. `npm test -- tests/sim/simulation-randomness.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npm run typecheck`: exit 0.
- `npx eslint` and `npx prettier --check` on the changed files: exit 0 at the end. One intermediate eslint run failed (exit 1, unnecessary type assertion in `camp-landing.ts`), fixed by removing the cast.
- Mutation of `camp-landing.ts`, through the heavy queue, in three ranges of 24, 14 and 21 mutants (59). **The config was a copy of `stryker.config.json` whose test files were `tests/sim/camp-landing.test.mjs` alone** (fast, and light on a shared computer; it can only report more survivors, not fewer).
  - Two survivors were real gaps, `default: return before` in `campfireAfter` and `made: true ? ...`; both are asserted now, and each range was rerun after its assertion and killed them.
  - Left, both equivalent: `burningItems: []` (no action passed to `finishUse` here reads it) and `asked: []` of `finishUse` (a made-up item name matches no made item).
  - Ranges `40-99`, `101-113`, `114-166` are of the file before the final comment rewrap (+3 lines).
  - `camp-pick.ts` was not mutated (the slice asks for `camp-landing.ts`).
- Not run: the full gate (`npm test`), by the handoff.

## Own-work check

Requirement: "Everything is checked again now and taken only now." Likeliest gap: the flint the player's setting holds back, taken at the end anyway. Added that case to "a lighting that lacks its sticks, flint or energy"; it passes (no use taken, reason `fire`).

## Walk

None: the slice alters no behaviour a user sees, since nothing calls `campLanded` yet.

## Foundation: parts Verification calls unchecked that a test now holds

Lines `decision:` in `tests/sim/camp-landing.test.mjs`; no entry changed.

- D-1003: practice added at once, to the character that did the action.
- D-1004 (row 3): ingredients leave only when the making ends (the taking at the end); neither hunger nor a dead fire spoils an action under way. Not the "starts no next one" half.
- D-1007 (row 6): 12 times the fuel's minutes, branch included; a lighting gives 480.
- D-1008 (row 7): the camp leaves at least the number set.
- D-22 (row 8): camp draws from the camp's own generators, one for each kind.
- D-560 (row 14): the flint of the camp from the chest; every character feeds, the practice to one with the skill. Who *has* a skill of lighting is cut by `campProgramFor`, not here.
- D-1006 (row 5): **no line**. `campLanded` is not given the Understanding, so no test of it can break that sentence; it stays unchecked.
- Also quoted, outside the rows: D-193, D-63, D-69.

## Choices

- Reuse of `finishUse` through a synthetic map run. Rejected: a camp copy of the flint use, the meal and the making (a repeat of `landing.ts`). Cost if wrong: a new field `finishUse` reads, or a map-only effect added to one of these actions, would reach the camp; the object is cast by structure only.
- `practice` holds only skills the character has (a feeder without the campfire skill gets `{}`), so a report line cannot name practice never paid. Rejected: returning what the action would grow.
- An action no camp program holds (a loaded save may carry one) ends in nothing with `reason: null`, no throw.
- A lighting that lacks sticks, flint or energy at its end gives the reason the start gives: `{ kind: "fire", noEnergy }`.
- Nature energy above the cap is paid from as it stands (150 gives 140), as `finishUse` does on a map; satiety above the cap reads as full through `eatenBody`. Rejected: clamping energy first. Cost if wrong: one line.
- The craft numbers test compares with `drawPiece` of the map (the relation "as on a map"), not with literals.

## Reach beyond the dispatch

For names, numbers and shapes used by the code and tests: `data/camp.ts`, `data/campfire.ts`, rows of `data/items.ts` and `data/skills.ts`; `saved-game.ts` `action`/`campAction` and the start of `checkAction` in `program-check.ts` (what a loaded action may be); `Action` in `types.ts`; `camp-state.ts`; `tools.ts`, `mending.ts` `backpackPieceUsed`, price functions of `program.ts`; `tests/sim/camp-pick.test.mjs` whole (how its cases are built); `stryker.config.json`; `src/browser/AGENTS.md`.

## Working copies

`.runs/executor-6/` (edit scripts, logs, Stryker config and report): removed. No `.stryker-tmp` left.

## Other places that state what changed

- Named, not changed, outside my *Change*: the table "Files of this kind" in `guidelines/coding-simulation-module.md` lists `camp-programs.ts` but neither `camp-landing.ts` nor `camp-pick.ts` nor `camp-state.ts`.
- Comment of `campView` in `camp-pick.ts` updated to say the end of an action reads it too.
- Repeat, named only (`camp-pick.test.mjs` is outside my *Change*): the helpers `character`, `flint`, `store`, `entry` and the deep `frozen` of `tests/sim/camp-landing.test.mjs` repeat those of `tests/sim/camp-pick.test.mjs` (`flint` differs: its argument is the wear, there the shortening; `entry` takes the action under way). `frozen` also stands in other files of `tests/sim/`. Merge way: a `tests/sim/camp-fixture.mjs`.

## Unread material

none (the probe sketch and `types.ts` were read by the ranges the slice names, or wider).

## Searches not found or unclear

none
