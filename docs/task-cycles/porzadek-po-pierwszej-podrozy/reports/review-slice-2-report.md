FAIL 55faecc80a84b38a51f913eb20603cf2f6303b5d

# Review of slice 2 (62b15e56e..55faecc80)

## Critical

None.

## Important

### 1. The scene still works out the land of the journey's character by itself (blocking, in scope)

- **Place:** `src/browser/view/map-landscape.ts:37`, in `sceneMapOf`: `const { land } = journeyTile(run.world.seed, run.character.at);`
- **What is wrong:** point 2 of the task says that one place in the rules says in which land the character of a journey stands and how far it is from the camp, and „Ekrany, zapis i zasady tylko je wołają”. The goal (a) of the slice says the same: "One place ... says in which land the character of a journey stands". `journeyStanding` is that place, and its comment calls itself "The one answer for the rules, the reader of saved games and the screens". The scene, which picks its landscape, hour and weather by that land, does not call it. It holds the same expression this slice removed from the header, the end window, the team lines and the menu bar.
- **Why it matters:** a later change of what "the land the character stands in" means, made in `journeyStanding` as its comment invites, changes every text and leaves the picture behind: the header would name one land while the scene shows another. Nothing is wrong on the screen today.
- **Evidence:** a search of `src` for `journeyTile(`. Of the callers outside `journey-tiles.ts`, this is the only one that asks for the land of the character's tile. The others (`ground.ts`, `journey-world.ts`, `saved-game.ts:2279`, `program-editor.ts:251`) ask for the resources of a tile. The line stands unchanged in the task worktree too, where slices 1 to 3 are merged.
- **Plan:** the plan causes it. Its list of callers and its *Change* leave `map-landscape.ts` out. The executor's search for other places looked for the old names and not for callers of `journeyTile`, so the report does not mention it.
- **Fix:** call `journeyStanding(run)` there and import it in place of `journeyTile`.

## Minor

### 2. The list promises more than it does for a condition that only the journeys teach

- **Place:** `src/browser/sim/journey-opening.ts:11-19` (the comment "An entry added here is learned and announced as this one is" and `conditions: []`), with `newUnderstanding` in `src/browser/sim/understanding.ts:97-113`.
- **What is wrong:** a condition whose data name no `revealedBy` is in the Understanding from the start of a new game. An action has the mark `notRevealedYet` against that; `ConditionDef` has none. So a condition that only the journeys bring, the counterpart of „Idź — obóz”, is known from the start and never announced, although it is on the list. An action of that kind needs the mark in `data/actions.ts` beside its entry on the list, which the comment does not say.
- **Evidence:** `reports/review-slice-2-probe-condition.mjs`: with such a condition on the list, a new game holds `[always, probe]`, and the solving of „Las — głębiej” announces no condition. Entries the data also reveal by an event do work, and the tests and the executor's probe used only those.
- **Why Minor:** the list holds no condition today, and `tests/sim/data.test.mjs`, which requires a revealing event of every condition but „Zawsze”, would stop such an addition before it reached a player. Saying in the comment what the data row needs is enough now.

## Declined to judge

- `src/browser/sim/reset-scope.ts:158-164` and the start values in `game.ts` and `journey.ts` name the pause, the discovery and the carried time one by one. Outside goal (d), which names `outing.ts` and `journey-store.ts`; they end or begin an outing and do not swap one for the other.

## What was checked and holds

- **(a)** Every caller the goal names calls `journeyStanding`, or `tilesToCamp`, which it is built on. See finding 1 for the one it does not name.
- **(b)** The solving, the load of an older save and the reset read `JOURNEY_LESSONS`; the end window asks `opensJourneys`. With a dish alone, `withRecipe` now rebuilds the lists of actions and conditions in the order of the data, which is the order `newlyRevealed` already gives, so the announcement is the same.
- **(c)** `JOURNEY_LANDS` stands in `data/lands.ts`, with no re-export.
- **(d)** A field added to both `GameJourney` and `GameState` and missing from the list is a type error (TS2741 at `outing.ts:14`), tried in a working copy.
- **Trust boundary.** The reader now draws the character's tile before it compares the distance. A crafted place, up to the largest safe integers, makes it throw nothing, and it refuses and accepts as the base does. `screen-address.ts` changed only in the land of the return link; its reading of an address is untouched.
- **Saved game:** version 52, the same documents from base and head.
- **Tests:** the new ones write their expected values out by hand. With the announcement of conditions broken in the built code, the test of the announcement fails. No invariant test was changed. No code made for a test was found.
- **Reserved choice, screenshot files in the range:** none.
- **Executor's own-work check and walk:** the requirement it names is a weak point of (b), but its check used an entry with a revealing event and so misses finding 2. Its judgment that no user-visible behaviour changes agrees with the comparisons below.

## Checks run

All in working copies of head and base, built with `npm run build` (exit 0 both).

| Check | Result |
|---|---|
| `npm run typecheck` on head | exit 0 |
| The 12 sim and 11 view files of the plan's *Checks*, `node --test --test-concurrency=2 <files>` through `heavy.py` | exit 0, 508 of 508 pass, 5 min 9 s with the queue |
| `python -B tests/invariants/test_simulation_isolation.py` | 6 tests, OK |
| `reports/review-slice-2-probe-saves.mjs` on base and head: the full documents, each place of the journey's world, character's tile, farthest distance, counts, marks, pause, discovery and carried time replaced by 21 hostile values, far-away places with a farthest distance just below, at and above the limit, each read by `loadSavedGame` and by `carriedSave` as versions 52, 51 and 40; then acts, play and resets | 6274 lines, identical under `cmp`; 656 loaded, 4554 refused, none threw, every loaded one loads again after a save |
| `reports/review-slice-2-probe-walk.mjs` on base and head: 40 wandering journeys to their death, with events, states, end-window lines, team line and return link | identical under `cmp` |
| A field in both types and not on the list, then `npm run typecheck` | fails with TS2741, as required |
| The announcement of conditions broken in `dist`, then `tests/sim/journey-opening.test.mjs` | 1 test fails, as it should |
| `reports/review-slice-2-probe-condition.mjs` | shows finding 2 |

To repeat a probe, copy it into `tests/sim/` of a built tree and run it with `node` from the tree's root; the probe of saves takes the path of its output as its argument.

**Not run:** the `sweep` comparison before and after, which the handoff gives to another agent. The acceptance criterion on it is unverified here. No browser was opened: the texts were compared as strings.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `understanding.ts`, `completed-understanding.ts`, `data/actions.ts`, `data/conditions.ts`, `tests/sim/data.test.mjs`: how an entry becomes known, for (b).
- `journey-world.ts`, `hex.ts`, `map-landscape.ts`: crafted places, and the other callers of `journeyTile`.
- `tests/sim/saved-game-documents.mjs`, `saved-game-fixture.mjs`, `journey-fixture.mjs`: inputs of the probes.
- `map-landscape.ts` in the task worktree: whether another merged slice had changed the line.

## Working copies

`.runs/slice-2/.runs/review-slice-2/head` and `.../base` (worktrees of 55faecc80 and 62b15e56e, each with a `node_modules` junction), with the probes and logs beside them: all removed, the junctions first with `rmdir`. The target `node_modules` is intact. One temporary copy of a built file in `/tmp` was removed in the same command.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read. The view files change imports and calls only, and the texts they give were compared with the base.
- `guidelines/coding-simulation-module.md`, `coding-content-data.md`, `coding.md`: read but for the rows of their tables of files.
- `guidelines/coding-saved-game.md`: read to the section on functions and their rule numbers; the rest, which the change does not reach, was cut off in the output.
- `guidelines/coding-browser-module.md`: its rules read whole; its last example cut off.
- `guidelines/testing.md`: the rules from the choice of a level to the table of trust boundaries read; the opening only in part, and the rest of the access table and what follows it not read.

## Searches not found or unclear

- The walked games of `review-slice-2-probe-walk.mjs` are refused by `loadSavedGame` after a save, on base and head alike. The fixture's game is refused before any journey starts too, so the slice does not cause it. I did not look for the reason; the full documents of the tests, with and without a journey, do load.
