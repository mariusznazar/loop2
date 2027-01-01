# Report — slice 14 (executor)

**Status:** done

## Commits and files

`c2b4e283b` feat: :sparkles: show the body, the meal and the fight of a journey (branch `task/pierwsza-podroz-s14`, not pushed).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/body.ts` (outside *Change*) | 21 | 16 |
| `src/browser/view/body-row-cells.tsx` | 9 | 8 |
| `src/browser/view/body-row.ts` | 28 | 14 |
| `src/browser/view/fed-lines.ts` | 4 | 4 |
| `src/browser/view/fed-row.tsx` | 4 | 3 |
| `src/browser/view/fight-followed.ts` | 9 | 8 |
| `src/browser/view/fight-strength.ts` | 3 | 3 |
| `tests/view/journey-body.test.mjs` (new) | 122 | 0 |

## Adaptation: one file outside *Change*

`needNotes` in `src/browser/sim/body.ts` took `Pick<MapRun, "mapId" | ...>` and `map: MapDef`, so the body row could not pass a journey to it and compile. I widened the signature only, to `Standing & Pick<MapRun, ...>` and `MapDef | null`, and its doc comment. No runtime change. The plan names `sim/body.ts` in no slice's *Change* (searched `plan.md` for `sim/body.ts` and `needNotes`: no hit), so no concurrent slice should conflict.

## Checks

Failing run of the test written first, before the code:

- `npm test -- tests/view/journey-body.test.mjs`: exit 1; 3 passed, 1 failed ("the explanation of satiety in a journey speaks of lands, not of maps": got „na każdej mapie”). The other 3 cases passed on the base: the rows already ran on a journey at runtime and only the types and this sentence were wrong. They are regression cover, not failing-first tests.

After the change, each `npm test -- tests/view/<file>.test.mjs`, exit 0:

- the slice's *Checks*: `journey-body` (4/4), `body-row` (26/26), `body-row-cells` (9/9), `fed-row` (8/8), `fight-strength` (7/7);
- further tests of the changed view code, beyond *Checks*: `body-row-explanation`, `body-row-warm-clothing`, `body-row-clothing`, `body-row-otulina`, `body-row-dish`, `body-row-archetype`, `body-row-motion`, `fight-clock`.

After the last edit (one comment line in `fed-row.tsx`, one reflow in `body-row.ts`) I ran again `journey-body`, `fed-row`, `body-row`: exit 0.

- `npx tsc -p tsconfig.browser.json --noEmit`: exit 0 (again after the last edit).
- `npx tsc -p tsconfig.sim.json --noEmit`: exit 0.
- `npx eslint` on the changed files: exit 0. `npx prettier --check src/browser/view`: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, 0 functions and files over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.

Not run: the `tests/sim` files that call `needNotes` (`body`, `clothing`, `dish-effect`, `otulina`, `warm-meal`), since they are neither in *Checks* nor changed and the change there is of types only; `tests/quality`, the full suite (left to CI).

## Own-work check

Requirement most likely missed: what a row takes from map data comes from the land of the character's tile, the temperature first. Check: the case "the temperature cell of a journey speaks of the land of the character's tile": on a tile of Pustkowie (−19 °C) the note is „bez ognia 26 min” (by hand: 39 × 0.0004 + 39² × 0.00004 = 0.07644 a minute, 2 degrees) and the explanation names −19 °C; on a tile of Martwa strefa (37 °C) „nie stygnie”. Passes. The frame of the cell is not asserted on a journey; it reads the same `surroundingsHere` call.

## Walk and screenshot

The change alters what the player will see on the screen of a journey (the rows and one sentence); nothing changes on a map. The screen of a journey does not stand yet (Slice 22), and the plan leaves the walk to Slice 25, so all requirements of this slice are left to Slice 25: the body row, its explanations, no row of those fed, the creature's row and the turns of a fight on a journey. No browser was used, as the handoff says; the screenshot is unchecked for that reason. States were checked in the jsdom cases only.

## Choices

| Choice | Way rejected | Cost if wrong |
| --- | --- | --- |
| In a journey the satiety explanation ends „tak samo w każdej krainie.” (task To do 7: strings that speak of a map speak of a land). It is a branch on `"world" in run`, which reads no map data, beside the plan's "its branch for a journey stands only where data of a map were read" | Keeping „na każdej mapie” | One string and one branch to change |
| „a passa się zeruje” stays in a journey | Dropping it: a journey has a streak, and To do 4 removes only the practice line and the rule panel's words | Two sentences to branch |
| `fedLines` and `FedRow` take `ShownRun` and give nothing for a journey | Relying on `fed` being null: the type would still not allow `MAPS[run.mapId]` | none to the player |
| `WarmedRun` is `Standing & Pick<MapRun, ...>` | `ShownRun`: a wider demand on callers of `bodyExplanation` than it reads | one type |

## For later slices

- `world-area.tsx` still reads `state.run` as typed (a map run) and passes it on; it is not in this slice's *Change*. The rows now accept what `shownRun` gives.
- `followFight` and `heldBackMs` read the pace from `state.pace`; on a journey that relies on `journeyShown` carrying `journeyPace` there, which the plan gives Slice 3.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `tak\s+samo\s+na\s+każdej\s+mapie` and `needNotes`. Found: `src/browser/view/body-row.ts` (changed), `tests/view/body-row-explanation.test.mjs:102` (the map's wording, still true), the callers and tests of `needNotes` (still true). Changed in the *Change* files: the doc comments that said "map run" where a journey now holds too; `needNotes`' comment in `sim/body.ts` (outside *Change*, with its signature). No code was taken over, so there is no repeat.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: as the method directs.
- `src/browser/sim/outing.ts`, `sim/types.ts` (run types), `sim/body.ts`, `sim/journey-tiles.ts`, `sim/data/lands.ts`: signatures and the data of the test.
- `tests/sim/journey-fixture.mjs`, parts of `tests/sim/outing.test.mjs`, `journey-run.test.mjs` and existing view tests: to build a journey in the test.
- `plan.md` passages of Slices 2, 3, 24, the *Choices* table and the titles of slices, and row 10 of the task's settlements: to see who owns `sim/body.ts`, the pace and the wording.

## Working copies

`.runs/slice-14/.runs/executor-14/` (two edit scripts and test logs): removed. No other copy was made; `node_modules` was not touched.

## Unread material

none (`coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`, `src/browser/AGENTS.md` and `surroundings.ts` read whole).

## Searches not found or unclear

- `outing.ts` is named in the plan without a path; it is `src/browser/sim/outing.ts`, not a file of the view.

## Problems observed

- A hook of this computer refused two Bash calls once each to show its rules (scripts, git); both calls were repeated as the rules allow.
