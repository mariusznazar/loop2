PASS 8351689ce7c77c1e722abd475d6e78a238f44431

Review of the merge of `origin/main` (`4cd1e2ac5`) into the task branch (`e4e5ff523`), merge base `62b15e56e`. The two sides hold together.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

## What was compared

- **The two conflicts.** I recomputed the merge with `git show --remerge-diff`. `map-landscape.ts` takes the land from main's `journeyStanding(run)` and its map from the task's `LANDS[land].shownAs`. `journey-strip.tsx` takes `JOURNEY_LANDS` from `data/lands.js`, where main moved it, and keeps the task's `regionOfLand`. Nothing of either side is lost, and no marker is left.
- **The one change beyond the conflicts.** `MAPS_OF_LANDS` now follows `JOURNEY_LANDS` in place of the keys of `LANDS`. The maps and their order are the same (forest, wasteland, deadZone); the host's tests of the shares and of the opened landscapes hold the order.
- **Main's fight on the scene of a journey against the task's passage.** Main made the memory read the fight of the shown run, so a journey now gets a fight plan and the closer camera. The task split the time of a change out of `scene-closer-view.ts` into `scene-going.ts`. Main did not touch that file, and its `viewRead` still gets the same arguments. The passage is kept apart from the memory, so a fight does not cut it. Every land's place draws the same things at the same pixels, the creature included.
- **Main's move of `startsRun`** to `scene-fight.ts`: no importer on the task side reads it from the old place (the type check passes).
- **Other places that state what changed.** I repeated the search for `landOfMap`, `shownAs`, `JOURNEY_LANDS`, a search of a map by its kind, and `journeyTile`. Only tests read `landOfMap`, as its comment says. No screen holds a second search for a land's first map. The uses of `journeyTile` left in `src` read a tile's resources, save one in `saved-game.ts` that checks the count of them.
- **Foundation.** Main's changes to decisions.md concern the journeys' list of what they teach, the reasons of a rule, and weighed ways. None contradicts D-1490, D-1491 or the task's changes to D-532, D-551, D-552 and D-622. No identifier stands twice.
- **The added test** (a fight in the middle of a passage) asserts real behaviour. The merge report says it was never seen to fail; I broke the built code in two ways and it failed both times (below).
- **The author's own-work and browser walk:** its judgment that the merge alters no view a player can reach agrees with the code, since no rule brings an attack on a journey.

## Declined to judge

- How a fight looks while two lands are laid over each other: no rule of the game brings a fight on a journey today, so no player sees it.

## Checks

In a worktree of `8351689ce`, with `.the-way` at `05c7b2724` and `npm ci` through the shared queue:

| Check | Result |
|---|---|
| `npm run build` | 0 |
| `npx tsc --noEmit -p` for the five tsconfig files | 0 each |
| `node --test --test-concurrency=2` on journey-scene-host, journey-scene, scene-passage, scene-stage-weather, journey-picks, journey-body (`tests/view`), land-bounds, journey-opening, journey-tiles, data (`tests/sim`) | 0, 191 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| Probe 1: in the built `scene-memory.js`, `combatUnderWay` made to return null on a journey, then journey-scene-host and journey-scene run | 2 fail, the added test and main's test of the fight, as they should |
| Probe 2: in the built `scene-readings.js`, `const passes = !run.activeCombat && ...`, same two files | 1 fails, the added test, as it should |
| Both files restored, same two test files | 21 pass |

Free memory before the tests: 11.0 GB. No command ran longer than 15 minutes.

Not run: the full test set, the full gate, ESLint and `tests/quality` (CI runs them; the handoff excludes the full runs); the browser (the handoff says none is needed).

## Reaches beyond the dispatch

- D-322, whole save the middle of its rationale and rejected ways: what moves at a stop, against the passage.
- D-349, its binding sentences: the camera of a fight, which main brings to a journey.
- The changed passages of D-310, D-532, D-551, D-552 and D-622 in the diffs of the two sides: whether the two sides' entries agree.
- `guidelines/testing.md`, its first part: for the added test.

## Working copies

`.runs/review-merge/head`, a worktree of the merge commit: removed and pruned, its empty parent directory too.

## Unread material

- D-22, D-165: not opened, save that the diff of main shows no change in their text; they concern randomness and the identity of programs, not the scene.
- D-363: read up to its rationale, which was cut short in my output; it concerns the prices of actions.
- `guidelines/testing.md`: read in part only, to "Test inputs and expected values".

## Searches not found or unclear

none
