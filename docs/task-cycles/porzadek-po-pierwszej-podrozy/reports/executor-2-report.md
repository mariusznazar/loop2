# Executor of slice 2 — report

**Status:** done

**Commit:** `55faecc80` on `task/porzadek-po-pierwszej-podrozy--slice-2` (base `62b15e56e`), not pushed. Saved-game version stays 52; no new decision.

## What was made

- (a) `journey-tiles.ts`: `journeyStanding(journey)` gives `{ land, temperature, tilesToCamp }`; `tilesToCamp(at)` is the distance alone, which `journeyStanding` calls and which `game.ts` (farthest, once a game minute) uses without drawing the tile. The header, end window, team lines, menu-bar return, `surroundingsHere` and `journeyOf` call `journeyStanding`.
- (b) `journey-opening.ts`: `JOURNEY_LESSONS` (actions and conditions), `withJourneyLessons(understanding, solvedMaps, lessons)`, `opensJourneys(mapId)`. `map-recipe.ts` announces whatever the list added, actions and conditions in data order; load of an older save and reset call `withJourneyLessons`; the end window asks `opensJourneys`. `WAY_TO_CAMP` and `withWayToCamp` are gone.
- (c) `JOURNEY_LANDS` is in `data/lands.ts`; views import it from there, no re-export.
- (d) `outing.ts`: `OUTING_FIELDS: Record<keyof GameJourney & keyof GameState, true>`, type `OutingFields`, helper `outingFields`. `journeyIn`, `journeyShown`, `besideJourney` and `journey-store.ts` (`withoutRun`) use it. The pace stays explicit: it is `journeyPace` on the game state, not a field both have.

## Files (added / removed)

carried-save.ts 3/3 · data/lands.ts 6/0 · game.ts 2/3 · journey-opening.ts 37/11 · journey-tiles.ts 20/0 · map-recipe.ts 42/15 · outing.ts 29/22 · reset-scope.ts 3/3 · saved-game.ts 5/2 · surroundings.ts 2/2 (all `src/browser/sim/`) · end-window-lines.ts 6/7 · journey-page.tsx 1/2 · journey-store.ts 13/5 · journey-strip.tsx 6/2 · map-card.tsx 2/2 · run-header.tsx 3/5 · screen-address.ts 2/2 · team-lines.ts 2/2 · tile-list.ts 1/7 (all `src/browser/view/`) · tests/sim/journey-opening.test.mjs 58/1 · tests/sim/journey-tiles.test.mjs 21/0

`journey-store.ts` is in my *Change*; all other files are too.

## Checks

- Failing run first, on stubs: `npm run build` exit 0, then `node --test --test-concurrency=2 tests/sim/journey-tiles.test.mjs tests/sim/journey-opening.test.mjs` — 21 pass, 4 fail, the four new tests, each on an assertion.
- `npm run typecheck` exit 0.
- `npm run build` exit 0.
- The 12 sim files of *Checks*, through the heavy queue: exit 0, 315 of 315 pass.
- The 11 view files of *Checks*: exit 0, 193 of 193 pass.
- `python -B tests/invariants/test_simulation_isolation.py`: exit 0, 6 tests.
- Extra: ESLint on the changed files exit 0; Prettier `--check` on the changed files exit 0 (after one `--write`); `node tests/quality/eslint-size-rules.mjs` through the queue exit 0, 0 over a threshold; `python -B .the-way/elements/common/foundation_check.py` 0 errors.
- The first `npm run build` of the session failed (exit 1): `scripts/build.mjs` looks for the compiler in `node_modules` of its own root, and Node's upward resolution does not apply. I made a directory junction `slice-2/node_modules` → the task worktree's `node_modules` (nothing installed) and removed the junction with `rmdir` after the commit; the target is intact. A later agent that builds in a slice worktree meets the same.

## Long measurement left to the orchestrator

The acceptance criterion "wynik `sweep` przed zmianą i po niej jest identyczny" is **not checked**. This slice changes `game.ts`, `surroundings.ts` and `map-recipe.ts`, which map runs play.

- Command: `npm run --silent balance -- sweep --map <map> --program <program> --seeds 1-500 <flags> --out .runs/<side>/<program>.json`, for every reference program, on base `62b15e56e` and on the change, with the flags and overlays as `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation", gives them.
- It has to show: each pair of files identical under `cmp`.
- No code of enchanted things is touched. It is best run once, on the merged task branch.

## Own-work check

- Requirement most likely unmet: (b) "adding an entry to the list is enough", for the load of an older save and for the reset. The new tests pass a list of their own only to `withJourneyLessons` and `withRecipe`; `carriedSave` and `resetByScope` read the game's list and take none.
- Check: a probe that resets „Odkrycia” and carries a version-51 save of a game with the opening map solved, run with the list as it is and with `temperatureBelow` added to the built `dist/browser/sim/journey-opening.js` (no source change).
- Result: as it is, reset `walkToCamp` true, `temperatureBelow` false, and the same for the older save; with the entry, both true in both. A first try with `healthBelow` proved nothing for the older save (the carry gets it by another route) and was replaced. `dist` was rebuilt afterwards.
- (d): with `discovery: true` removed from `OUTING_FIELDS`, `npm run typecheck` fails with TS2741 "Property 'discovery' is missing"; restored, no error.

## Walk

The change alters no behaviour a user sees: it moves where four answers are given, and the list of what the journeys teach holds today's one entry.

## Reach beyond the dispatch

- `scripts/build.mjs`: why the build did not find the compiler.
- `src/browser/sim/completed-understanding.ts` and parts of `understanding.ts`, `data/actions.ts`, `data/conditions.ts`: how the Understanding is completed, and the data order for the announcement test.
- `tests/sim/journey-opening.test.mjs`, `journey-tiles.test.mjs`: to extend them.
- `.claude/skills/loop2-balance/SKILL.md`, "A rebuild of the simulation": the command of the measurement.

## Working copies

`slice-2/.runs/executor-2/` (the probe and two test logs): removed. The junction `slice-2/node_modules`: removed. Two one-off edit scripts went to the session's scratchpad, outside the directory the handoff names; they are no copy of the repository.

## Other places that state what changed

Searched the repository (without `.the-way`, `node_modules`, `dist`, `.runs`) for `withWayToCamp`, `WAY_TO_CAMP`, `JOURNEY_LANDS`, `openedBy`, „Idź — obóz” and `tile-list.ts`. The old names are left nowhere. The hits for „Idź — obóz” in `foundations/decisions.md`, the two skills, the styleguide and the code comments state behaviour, which is unchanged; `data/actions.ts:112` names `journey-opening.ts` and stays true. Repeats taken over: none; the repeated field lists of `outing.ts` and `journey-store.ts` are merged, as (d) asks (`newGame` and the send in `game.ts` set the same fields to their start values and are left, being outside (d)).

## Unread material

- `guidelines/styleguide-browser-view.md`: only its first lines. My view edits change imports and which rules function is called, not what is drawn.
- `guidelines/coding-content-data.md`: the Rules and Examples; the table of files only at its start.
- `guidelines/coding-browser-module.md`: Rules, Examples and Where in code; not the table of files.
- `foundations/part_map.md:3-58`, D-1040, D-1471, D-1472: printed in one call each; I saw only part of that output (D-118 and the three invariants I read).
- The *Read* ranges of `game.ts`, `saved-game.ts`, `carried-save.ts` and `types.ts`: read, by ranges close to those given. Files of my *Change* over a few hundred lines (`game.ts`, `saved-game.ts`, `carried-save.ts`, `map-card.tsx`, `run-header.tsx`, `end-window-lines.ts`, `screen-address.ts`, `team-lines.ts`, `reset-scope.ts`) were read by the places searched for, not whole.
- `guidelines/testing.md`: read after the tests were written; they needed no change.

## Searches not found or unclear

- The handoff says `node_modules` resolve from the parent directory; `npm run build` and `npm run typecheck` need them in the worktree's own root.

## Choices

- `journeyStanding` also returns the temperature, so `surroundingsHere` draws its tile once. Rejected: land and distance only, with a second `journeyTile` call there.
- A separate `tilesToCamp(at)` for the callers that need the distance alone. Rejected: `journeyStanding` in `game.ts`, which would draw the tile each game minute for nothing. `saved-game.ts` uses `journeyStanding(...)`, as the goal names the check of `journeyOf`.
- `withRecipe` takes the list as an optional last argument, so a test can show the announcement. Rejected: a mutable global list. Cost if wrong: one parameter.
