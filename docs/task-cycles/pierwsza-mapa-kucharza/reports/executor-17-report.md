# Report — executor of slice 17

**Status:** done with concerns (the concerns: places outside *Change* that still state the old thing; `foundation_check.py` and one test of `scene-picture.test.mjs` fail on the base too).

## Commits and files

- `2ae1a741d` feat: :sparkles: draw the wanderers fed and hungry on the scene and on the page of drawings

| File | + | - |
|---|---|---|
| `src/browser/drawings/drawings-list.ts` | 74 | 22 |
| `src/browser/view/scene-picture.ts` | 22 | 0 |
| `src/browser/view/scene-timeline.ts` | 6 | 0 |
| `src/browser/view/stage-light.ts` | 11 | 4 |
| `src/browser/view/scene-depth.ts` (comment) | 2 | 2 |
| `src/browser/view/scene-actions.ts` (outside *Change*) | 11 | 4 |
| `src/browser/view/scene-sprite.ts` (outside *Change*) | 3 | 1 |
| `tests/view/scene-fed.test.mjs` (new) | 192 | 0 |

## Checks

- `npm run build` — exit 0.
- Written first, failing: `node --test --test-concurrency=2 tests/view/scene-fed.test.mjs` — before the code 9 tests, 7 failed, 2 passed (the two that say nothing changes where no wanderers are shown). After the code 9 of 9 passed. One build in between failed on a type error (`placedOf` asked for a whole `SceneSpot`), fixed in `scene-sprite.ts`.
- One `node --test --test-concurrency=2` run through the heavy queue of `scene-fed`, `drawings-page`, `drawings-motion`, `drawings-list`, `drawings-unit`, `scene-furnace`, `scene-depth`, `scene-timeline`, `scene-timeline-moments`, `scene-stage-landscape`, `scene-picture`, `scene-pictures`, `fed-pictures` (all `tests/view/*.test.mjs`) — 308 tests, 307 passed, 1 failed (the shell's exit code was that of the `grep` after it).
  - Failed: `scene-picture.test.mjs` „the badge shows the icon of the action, the file of the rule's row, for each action” (`TypeError: Cannot read properties of undefined (reading 'name')` in `badgeWords`). On the base 62685f781, built in a working copy: the same test fails with the same TypeError. Not this slice's.
  - `drawings-list.test.mjs` passes whole, although the plan's *Goal* leaves it to slice 23; its hand-written page did not turn red here.
- `python -B -m unittest tests.quality.test_function_and_file_size` (heavy queue) — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, run again after the commit: 2 errors, `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, „the quotation stands in no binding sentence of `D-466`”. The same 2 errors on the base 62685f781. Not this slice's.
- `npx eslint` on the changed files — exit 0. `npx prettier --write`/`--check` on them — clean.
- Not run: `npm test` (forbidden here); Stryker (the reviewer's).

## Own-work check

The requirement most likely to be missed: „The character stands beside them, facing them, only while it is on its tile; elsewhere it stands where it stands today”. The files of *Change* could not meet it, since where the character goes is decided in `scene-actions.ts`. Check: the three cases of `scene-fed.test.mjs` for the goal on their tile (wait, feed, gather), off their tile (equal to the goal with no wanderers), and a character coming back from the right edge that stops at column 144 facing right. All passed.

## Walk

The change alters what a user sees only on a map with those fed, and no map of the game holds them yet, so no case of the scene can be walked in the running game. All requirements of the scene (the log and the wanderers at their place, the pictures of each, the character beside them, light, weather, depth, reduced motion) are left to slice 26, which walks it.

The page of drawings (developer's page, `npm run drawings -- --build-only`, served on 127.0.0.1, headless Chromium, 1280 × 720, Windows):

| Case | By what | Verdict |
|---|---|---|
| The group „wędrowcy” lists the log and each wanderer fed and hungry at their places, in the light of the chosen map | browser, screenshot and text of the group | passed: five rows, the fed and hungry pictures differ, no page error (map „Skraj lasu”) |
| side observation | the same | nothing noticed |

What I did not check: the scene itself in a browser (no map yet), the page in the phone layout and under other maps.

Screenshot: inspected and not kept (removed with the working directory); I pushed nothing to the screenshots repository. The screenshot for the request belongs with the walk of slice 26.

## Other places that state what changed

Searched: phrases listing what stands on the scene and its order (`piec, ognisko`, „the furnace, the campfire”, „the fire and the furnace”, „props, the fire”, „props, the furnace”), and uses of `SCENE_FED`, `SCENE_FURNACE`, `furnace` in the view and the drawings.

Changed, inside *Change*: the comment of `scene-depth.ts`, the comments of `stage-light.ts`.

Named only, outside *Change*:

- `guidelines/styleguide-browser-view.md:1308` — the order of the layers of the scene („rekwizyty, piec, ognisko, …”) does not name those fed; they lie after the furnace and before the campfire.
- `src/browser/view/stage-things.ts:2` — the header lists what stands in the scene („the props, the furnace, the campfire, …”) without those fed.

Repeats of code:

- The test of hunger `satiety < BALANCE.body.starvingBelow`: the new one in `src/browser/view/scene-picture.ts` (`fedOf`), one in `src/browser/view/fed-lines.ts` (`fedLines`) and `isHungry` in `src/browser/sim/fed.ts` (not exported). The merge is to export `isHungry` and use it in both; `fed.ts` and `fed-lines.ts` are outside *Change*, so not merged.
- In `drawings-list.ts` the row of one still frame is now one function, `frameRow`, used by the furnace and by those fed.

## Choices and adaptations

- **`scene-actions.ts`, outside *Change*:** on their tile, where the character would wait at the clearing or stay (feed, eating, craft with no furnace, any action without a place of its own) it goes to `SCENE_FED.mageAt`; gathering, campfire, furnace and leaving keep their places; combat, death and completion stay as before. Rejected: every action on their tile beside them (it would gather a stick from the log's side); only „Nakarm” beside them (waiting would not turn to them). Cost if wrong: a few lines of `goalOf`.
- **`scene-sprite.ts`, outside *Change*:** `placedOf` now asks only for `picture` and `place`. Rejected: a second copy of it in `scene-picture.ts`.
- **Labels of the page:** „pień”, „Starzec, najedzony / głodny”, „Dziewczynka, najedzona / głodna”. The word of hunger comes from the data; „najedzony/najedzona” and „pień” are constants of `drawings-list.ts`, as „zimny/płonie” of the furnace are. Rejected: new fields in the simulation's data (outside *Change*).
- **Drawing of the scene:** `SceneDrawing.fed` is a list, empty where nothing shows. Rejected: a nullable record.
- `stage-light.ts`: those fed enter `PLACED`; they are lower and nearer than the furnace, so the fog and the fit of the shadows keep their numbers.

## Observations (not corrected)

- `goalOf` names no case for `walkToWanderers`, so on the way to them the character does not go to the right edge as on „Idź” (`walkTo`); I found no play of `walkToWanderers` or `feed` in `movements-doings.ts` either. The styleguide (`:1321`) says „Idź — wędrowcy” goes in the ordinary step. Whether a later slice holds this I cannot see from my section.
- In a fight on their tile the creature stands beside the character and lies over the wanderers (the fixed order of layers).

## Reach beyond the dispatch

- `.claude/skills/loop2-scene-art/SKILL.md` whole — AGENTS.md asks for it before a change of a picture of the scene.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` — as the method asks.
- `scene-actions.ts`, `scene-sprite.ts`, `scene-thing.ts`, `fed.ts`, `fed-people.ts`, `fed-lines.ts` and several `tests/view/fed-*`, the fixtures of the timeline and `laid-map.mjs` — to find how the character's place is decided and how to lay a map with those fed.

## Working copies

- `.runs/executor-17/base` (worktree of 62685f781, with its own `npm ci`) — removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-17/` (screenshot script and image), `.runs/executor-17-edit.py`, `.runs/executor-17-edit2.py`, the two logs — removed.

**Unread material:** none of what the dispatch names; `tests/view/drawings-list.test.mjs` and `src/browser/sim/data/scene.ts` were read by the ranges named and around them, `foundations/decisions.md` by the range of D-1097.

**Searches not found or unclear:** no map of the data holds those fed (`forestCrossroads` is not in the data yet), so the tests lay them on `forest`.
