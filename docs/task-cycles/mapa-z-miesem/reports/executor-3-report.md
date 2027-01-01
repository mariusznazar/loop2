# Executor 3 — Slice 3: those fed carry what they eat, and „Nakarm” gives raw meat

**Status:** done with concerns

## Concerns

1. **The drawings page reads „Rysiątko, undefined” for the fed kitten.** `src/browser/drawings/drawings-list.ts:280-281` holds `FED_WORDS` for `masculine` and `feminine` alone, and line 646 casts the gender to those keys, so the compiler stays silent for the new neuter person. The four drawings test files pass all the same. The file is outside my *Change* and I did not touch it. Fix: add `neuter: "najedzone"` to `FED_WORDS` and a case in `tests/view/drawings-list.test.mjs`. Probe output: `Rysica, najedzona | Rysica, głodna | Rysiątko, undefined | Rysiątko, głodne`. The same group of that page is titled „wędrowcy” (`names.fed: FED_GROUP`, line 183) and now holds the lynxes too.
2. `tests/view/scene-pictures.test.mjs` fails (2 pass, 12 fail), as the *Goal* announces until Slice 6. Checked: with `fed-lynx` and `fed-lynx-kitten` added to its list of the common set (line 38), all 14 pass; the edit was reverted. So the two files are the only cause.
3. `tests/view/icons.test.mjs` fails in one case (46 pass, 1 fail) for `stew`, as Slice 2 announced until Slice 4.
4. `tests/sim/data.test.mjs`, which the *Goal* allows to fail until Slice 10, passes (94 of 94). `tests/view/action-coverage.test.mjs` reads `itemTargets.property` alone, so its loop does not reach „Nakarm — mięso”; a probe showed that `choiceOf("feed", "meat")` plays a movement. The test is outside my *Change*.

## Commits and files

- e87f1d50d2eee98d3ccd412b95054b54406ca311 `feat(sim): give the lynxes what they eat and „Nakarm” raw meat` (slice base f180135f6)

| File | + | - |
|---|---|---|
| `src/browser/sim/action-targets.ts` | 4 | 2 |
| `src/browser/sim/data/actions.ts` | 5 | 3 |
| `src/browser/sim/data/fed-people.ts` | 32 | 3 |
| `src/browser/sim/data/item-rows-meat.ts` | 2 | 1 |
| `src/browser/sim/data/items.ts` | 8 | 1 |
| `src/browser/sim/data/map-checks.ts` | 5 | 2 |
| `src/browser/sim/data/scene.ts` | 20 | 5 |
| `src/browser/sim/fed.ts` | 39 | 14 |
| `tests/sim/feed.test.mjs` | 83 | 0 |
| `tests/view/fed-pictures.test.mjs` | 16 | 1 |

## What later slices read

- `fed.ts`: `fedGroupOf(map): FedGroupDef | null` and `portionSatiety(group, item): number | undefined`. `fedPortion(fed, item, satiety)` now takes the satiety; `feedLanded` needs `mapId` in its state.
- `data/fed-people.ts`: each person has `group`; each group has `eats` (`"asTheCharacter"` or a table of satiety by item); `FedGroupId`; `FED_REASONS.uneaten`.
- `data/scene.ts`: `SCENE_FED.log.group === "wanderers"` is what Slice 6 reads to leave the log out.
- `data/actions.ts`: `itemTargets.secondProperty`; the row of „mięso” has `animalFood: true`.

## Checks

Free memory 15.1 to 17.2 GB before the test batches; `LOOP2_INVARIANT_PROCESSES=2`.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/feed.test.mjs` (written first) | 1 | 22 pass, 7 fail |
| `npm test -- tests/view/fed-pictures.test.mjs` (written first) | 1 | 2 pass, 3 fail |
| `npm test -- tests/sim/feed.test.mjs` (after, and again after the last comment change) | 0 | 29 pass |
| `npm test -- tests/sim/{fed,fed-goal,fed-program-kept,program-closed-lists,import-cycles,data,action-targets}.test.mjs`, one at a time | 0 each | 17, 8, 4, 5, 3, 94, 25 pass |
| `npm test -- tests/view/{fed-pictures,action-coverage,chronicle-fed,drawings-list,drawings-page,drawings-unit,drawings-motion,scene-picture}.test.mjs` | 0 each | 5, 1, 5, 35, 13, 30, 18, 88 pass |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 | 40 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | 1 | concern 2 |
| `npm test -- tests/view/icons.test.mjs` | 1 | concern 3 |
| `npx eslint` on the changed files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold |
| `npx prettier --write` / `--check` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

I ran `scene-pictures` and `icons` on my change only, not on the base: both failures are announced by the *Goal*s of Slice 3 and Slice 2. Not run: the full set, `tests/quality` as a test run, browser tests. No check ran longer than 15 minutes. No long measurement.

## Own-work check

- Requirement most likely unmet: „mięso” as a target of „Nakarm” with every reader of `itemTargets.property` still working, and no character eating raw meat.
- Check: a probe on the built game. `itemTargets("feed")` = `berry, driedBerry, mushroom, berrySoup, mossBrew, mushroomsWithBerries, meat, driedMeat`; `itemTargets("eat")` has no `meat`; `actionPrice("feed", {}, "meat")` = one piece of meat; the movement is shown. The probe of the drawings page found concern 1.

## Walk

The change alters what a user sees: „Nakarm” offers „mięso” in the pick of the rule panel, and on „Las — rozstaje” a rule with it is refused with „tego tu nie jedzą”. The *Goal* leaves the walk of To do, 2 and 3 to Slices 5 and 17, so no case ran in a browser.

| Case | By what | Verdict |
|---|---|---|
| side observation | — | concern 1 |

What I did not check: every screen, in any browser; the lynxes in the running game (no map has them yet).

## Choices

- `eats` is `"asTheCharacter"` or a table of items. Rejected: a table of every food for the wanderers, which each new food would have to join. Cost if wrong: a change of one field.
- The property of „mięso” is `animalFood`, named in the action's row as `secondProperty`. Rejected: `property` as a list, which would change every reader of `itemTargets.property`. Cost if wrong: a rename.
- The log of the scene says its group with `group: "wanderers"`. Rejected: a flag on the group row in `fed-people.ts`, since the *Goal* asks `SCENE_FED` to say it.
- `feedLanded` leaves the run as it is for a thing those on the map do not eat, as it does with no portion.
- The description of „Nakarm” („Podaje porcję jedzenia …”) is unchanged, though raw meat is food for the lynxes alone.

## Reaches beyond the dispatch

`src/browser/sim/cooking.ts` (`dishEaten`), `waited-things.ts` and `camp-pick.ts` (readers of `food`), `data/map-defs.ts` (the shape of `fed`), `landing.ts` (the call of `feedLanded`), `drawings/drawings-list.ts`, `tests/view/drawings-modules.mjs`, `tests/view/drawings-list.test.mjs` (head), `tests/view/scene-pictures.test.mjs` (the list, for concern 2), `tests/sim/data.test.mjs` (the rows of the actions), `.the-way/task-cycle/change/{slice,walkthrough}.md`, `src/browser/AGENTS.md`, the report of Slice 1.

## Working copies

`.runs/executor-3/` held a probe script, a backup and a log for concerns 1 and 2; logs `.runs/executor-3-*.log` and `.runs/x.py` held edits and check output. All are removed. The probe of concern 1 needs only `drawingsList(GAME_DRAWINGS, [])` from the modules `tests/view/drawings-modules.mjs` compiles.

## Other places that state what changed

Searched with `rg -U` over tracked files without `.the-way`: `nobody eats`, `no one eats`, `raw meat`, `surowe mięs`, `items that are food`, `sitting on it`, `two of them`, `Nakarm`, `their log`.

- Changed: the header of `data/item-rows-meat.ts` („Nobody eats raw meat” became „No character eats raw meat”), the comment of the row of `feed` in `data/actions.ts`, the comment of `SCENE_FED`, the comments of `fed.ts`, `items.ts` and `action-targets.ts`.
- Named only, outside my *Change*: `foundations/decisions.md:12081` („a chest full of raw meat, which nobody eats (D-1310)”, a *Rationale*, left as it is); `drawings/drawings-list.ts:639` („their log”, true of the wanderers alone, see concern 1).

Code taken over: none.

## Unread material

`guidelines/testing.md`: read after the tests were written, not whole: lines 1-140 and 330-717, and of 140-330 (mostly *Trust boundaries*) only the first 2 KB; this slice changes no file of a trust boundary.

## Searches not found or unclear

none
