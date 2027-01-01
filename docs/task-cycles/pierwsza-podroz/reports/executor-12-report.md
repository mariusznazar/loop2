# Report — slice 12 (executor)

**Status:** done

## Files and commits

Commit `41ecb9f1f4039cb010dbe628dcd2cee4517b77ca` on `task/pierwsza-podroz-s12` (base `55c95576e`), not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/map-landscape.ts` | 20 | 1 |
| `src/browser/view/scene-actions.ts` | 4 | 4 |
| `src/browser/view/scene-fight.ts` | 6 | 5 |
| `src/browser/view/scene-moments.ts` | 14 | 13 |
| `src/browser/view/scene-picture.ts` | 33 | 19 |
| `tests/view/journey-scene.test.mjs` | 137 | 0 |

## What was made, and what Slices 13 and the run entry need

- New export `sceneMapOf(run: ShownRun): MapId` in `map-landscape.ts`: a map run's `mapId`; on a journey the first map in `MAPS` whose `kind` equals the id of the land of the character's tile (`forest`, `wasteland`, `deadZone`). `mapLandscape(MAPS[sceneMapOf(run)])` gives the layout, and `MAPS[sceneMapOf(run)]` the hour and weather.
- **Slice 13** (`scene-host.ts`): `drawing.follow` and `deps.readLook(MAPS[id])` need `sceneMapOf(run)` in place of `run.mapId`; that is what makes the canvas change at the border.
- **Slice that changes `run-entry.ts`** (plan.md, line 711): `sceneOfRun.stillPicture` still reads `MAPS[run.mapId]`, which a journey does not have; it needs `sceneMapOf(run)`.
- `momentBegins("completed", …)` and so `endEffectBegins` now also take `returnedToCamp`, the event of a return.
- `sceneDrawing` reads `shownRun`; `creatureEffect` reads `shownRun` of both states. On a journey: props are the resources of the revealed tile, no warmth, nobody fed.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/journey-scene.test.mjs`, before the code (`sceneMapOf` as a stub returning `run.mapId`) | 6 of 6 failed, each for the missing behaviour; exit code not captured (output piped) |
| `npm test -- tests/view/journey-scene.test.mjs`, after the code and after the Prettier fix | 6 pass, 0 fail |
| `npm test -- tests/view/scene-picture.test.mjs` | exit 0, 88 pass |
| `npm test -- tests/view/map-landscape.test.mjs` | exit 0, 5 pass |
| `npm test -- tests/view/scene-fight-end.test.mjs` | exit 0, 19 pass |
| `npm run typecheck` | no error printed |
| `npx eslint` on the six files | exit 0 |
| `npx prettier --check` on the six files | first run exit 1 on the new test; after `--write`, clean |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, 0 over a threshold (a first wrong invocation, `npx eslint -c` on that script, exited 2 and checked nothing) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors (run before the commit, with the files added) |

Not run: the whole suite and `tests/quality` (the cycle's run); `tests/view/drawings-*.test.mjs`, although the drawings page imports `map-landscape.ts`, which now also imports `journey-tiles.ts` and the map data (not in the slice's *Checks*; CI covers it).

No command ran over 15 minutes. No long measurement is needed.

## Own-work check

Requirement most likely unmet: "with the layout, the hour and the weather of the first map of that kind in the data, and changes at once at the border". Checked by the tests with literal map ids per land and one real step over a forest–wasteland border through `advanceJourney`. It holds for the data of the scene; the canvas itself changes only once Slice 13 makes the host follow `sceneMapOf`.

## Walk and screenshot

The change alters what a user will see on a journey, and nothing on a map. Not walked: the plan's Goal leaves the walk to Slice 25. Left to it: task To do 6 whole (the background per land, its change at the border, no warmth, the end after a return with the whole gold, the end after a death). Screenshot unchecked: no journey screen is reachable in the running game at this base.

## Reaches beyond the dispatch

- `sim/outing.ts`, `journey-tiles.ts`, `journey.ts`, `journey-world.ts`, `surroundings.ts`, `data/lands.ts`, parts of `types.ts`, `run.ts`, `fed.ts`: the types and the events of a journey.
- `tests/sim/journey-fixture.mjs`: the fixture of the new test.
- `plan.md` and `task.md`: searched for the slices that own the host and the run entry. `task.md` came out whole as a saved output, of which only its first 2 KB were read.
- `scene-host.ts`, `scene-view.tsx`, `run-entry.ts`, `scene-readings.ts` (in part): the callers.

## Working copies

A probe script and an edit script stood in `.runs/slice-12/.runs/executor-12/`; the directory was removed.

## Other places that state what changed

Searched for "scene of the/a map run", "landscape of the map", "tło mapy", "krajobraz mapy" over the tracked files without `.the-way`. Changed in my files: the headers of `map-landscape.ts`, `scene-moments.ts`, `scene-actions.ts` and the doc of `SceneDrawing` and `sceneDrawing`.

Only named, all outside my *Change*:
- `src/browser/view/scene-fight-shown.ts:2`, `stage.ts:2`, `scene-memory.ts:2`, `scene-gathering.ts:2`, `scene-thing.ts:2`, `scene-timeline.ts:2` say "the scene of a map run"; `scene-view.tsx:5` and `src/browser/run-screen.css:1284` say "the landscape of the map's kind".
- `foundations/decisions.md`: D-550 (line 461) speaks of the scene of a map run; D-551 (line 15592) of "the still picture of the landscape of the map's kind", which for a journey is that of the land's kind.
- `.claude/skills/loop2-scene-art/SKILL.md:10,28` and `.claude/skills/loop2-play/SKILL.md:274` (and their copies in `.agents/skills/`) say "the scene of a map run".
- `src/browser/view/chronicle-entries.ts:599` takes `mapRunCompleted` only; the chronicle slice owns the return.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–800 of 1431 (roles, general rules, shared controls, layouts); the screen sections after line 800 were not read.
- `task.md`: only the passage the handoff copies and the first 2 KB of the file.
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`, `slice.md`: read whole.

## Searches not found or unclear

none

## Choices

- The map of a land is found by `MapDef.kind === LandId`, the ids being the same words. Rejected: a table land to kind, a second copy of what the ids already say. Cost if wrong: a land added with another id throws on its first tile.
- One function gives the map, not the landscape, so that the host takes layout, hour and weather from one id. Rejected: a function returning `StageLandscape` only, which leaves the hour and weather to be looked up a second time.
- The props of a journey come from `revealedTile`, still filtered by `stockHere`. Rejected: all resources of the land, which the stock filter would reduce to the same list with an extra read of the land.
