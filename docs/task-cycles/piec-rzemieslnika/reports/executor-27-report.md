# Report: executor of slice 27

**Status:** done with concerns

The concern: one test outside *Change*, `tests/view/scene-look.test.mjs`, fails because of the new map and the plan does not announce it. It is reported below with the row that repairs it, not repaired here.

## Files and commits

Commit `0848d41d` (base `45b14ce6`), 291 lines added, 5 removed:

| File | + | - |
|---|---|---|
| `src/browser/sim/data/map-rows-furnace.ts` (new) | 44 | 0 |
| `src/browser/sim/data/maps.ts` | 3 | 0 |
| `src/browser/sim/data/landscape-words.ts` | 1 | 0 |
| `src/browser/sim/data/landscape-slope.ts` | 40 | 0 |
| `tests/sim/furnace-map.test.mjs` (new) | 192 | 0 |
| `guidelines/coding-content-data.md` | 3 | 0 |
| `balance/engine.mjs` | 2 | 1 |
| `tests/sim/understanding-fixture.mjs` | 3 | 2 |
| `tests/invariants/program_fixture.py` | 3 | 2 |

`src/browser/sim/data/scene-landscape.ts` stands in *Change* and needed no change: it takes every layout of the kind over from `SLOPE_LAYOUTS`.

Screenshots for the request, 16 files in `docs/task-cycles/piec-rzemieslnika/screens/`: `craftsman-sword-` and `mage-sword-` with `standing`, `walking`, `striking`, and `furnace-cold`, `furnace-burning`, each with `-computer.png` and `-phone.png`.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/furnace-map.test.mjs`, before the map | 1 | 5 of 5 fail: „precondition: the map stands in the data”, „no map slopeFurnace” |
| the same, after the map | 0 | 5 pass |
| the same, with the three refusals of `furnace()` in `src/browser/sim/saved-game.ts` taken out for a moment | 1 | the test of the refused save (invariant `save-version`) fails on the furnace on another tile, 4 pass; the file was restored with `git checkout` |
| the same, restored | 0 | 5 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 27 pass; two earlier runs with `node --test` failed on the place of the ledges (they touched the paths of the specks, then left the frame), until the ledges stood at 60, 112 |
| `npm test -- tests/sim/map-run-layout.test.mjs` | 0 | pass |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 6 pass; the reader of the changed `program_fixture.py` |
| `npm run build` | 0 | |
| all of `tests/sim` and `tests/view`, `node --test` in 6 processes through `heavy.py` | 1 | 7488 tests, 7462 pass, 26 fail, 419 s; see below |
| all of `tests/balance`, `node --test` in 4 processes through `heavy.py` | 0 | 371 pass |
| `npm test -- tests/view/scene-look.test.mjs` | 1 | 10 pass, 1 fails; on the base commit 11 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `prettier --check` on the changed files, `ruff format --check` and `ruff check` on `program_fixture.py` | 0 | |

The 26 failures of `tests/sim` and `tests/view`: 25 lie in files the plan announces for a later slice (content-identifiers, data, former-names, map-run-tiles, order-data, ore-maps, catalog-lines, map-catalog, map-lines, strip-lines, region-strips, maps-screen, scene-frost-contrast, end-window-lines, drawings-list). Announced and not failing: kept-out-items, maps-scroll, rule-faults-reference.

**The one not announced:** `tests/view/scene-look.test.mjs:184`, „every pair of a time and a weather that a map uses joins into one light”: „no case holds Zbocze — stary piec”. The table `JOINED` of the test lacks the pair `morning` with `overcast`. The row, to stand before the row of `morning` with `fog`:

    ["morning", "overcast", 0x505028, 6, 6, 0.2, 1, 0.1],

With it, in a copy of the test, 11 of 11 passed. Recommendation: put the file into *Change* of the slice that takes the other tests of the maps over.

**Not run:** the full gate, `npm test` with no file, forbidden by the handoff; `tests/quality` as a whole, only its tools on the changed files as above; `check_instructions.py`, no instruction file changed; the short check of the new map with the balance instrument, which belongs to slice 28.

No check ran longer than 15 minutes.

## Check of my own work

The likeliest requirement to be unmet: a lit furnace passed by the catching up of time away ends as in the open game, also when it goes out on the way. The test compares the two whole states after 60 minutes (still burning) and after 180 minutes (burnt out): equal. In the browser a loop left for 60 minutes came back at minute 60 with „wprawa do odebrania: Praca przy piecu +1”.

## The walk

**What I did not check:**

- Whether the map is fit to play: how often it is solved and how often the character dies. That is slice 28. My rough program solved it with 5 of 200 seeds, with 177 deaths; it was made to reach states, not to play well.
- A real phone and other browsers; „Odnów” of the mage was checked only through the shared list of targets of „Napraw” and the test of an earlier slice.
- Losing the sword or the ore at the entrance with full hands; only the words that name them and the list of what is brought in.

**Where:** Windows 11, Chromium headless with the graphics card (NVIDIA GeForce RTX 3070 Ti through Direct3D 11, moving scene), the local game at `https://127.0.0.1` from `scripts/local-start.mjs`. Computer: 1280 × 720. Phone: 360 × 740, touch, scale 2; `phone-measure.js` of the skill `loop2-play` ran on it. The browser was driven by a script with the pinned `playwright-core` and not by Playwright CLI, which the skill gives first, since the walk needed prepared saves for some forty cases; the CLI's own snapshots were not used.

**States:** made by the functions of the game (`sendTeam`, `advanceMinutes`, `startLoop`), written with its own save and accepted by its own strict load before the server got them. The save the game itself made and read back: the run of the first walk, reloaded at minute 22.

Every case was done in both layouts unless it says otherwise.

| Case | By what | Verdict |
|---|---|---|
| Mapy: the map stands after „Zbocze — żleb II”, with its goal, texts, „Na tę mapę nie wniesiesz: miecz, ruda.”, „piec — widać od wejścia”; the list of things to bring holds no sword and no ore | a click from Mapy to the entrance | as required |
| Entrance: „Odkryto: Idź — piec, Rozpal — piec, Rozdmuchaj — piec, Przekuj, Piec, drzewo umiejętności Praca przy piecu… Czas palenia pieca, Piec tutaj.” | fresh Understanding | as required |
| Kuba walks to the furnace, lights it in 5 minutes with 2 sticks; „Odkryto: Dołóż do pieca, Miecz.”; practice +1 | program played | as required |
| Reload of the page with the furnace lit | the save of the game itself | run, minute and warmth came back, paused |
| Refusals of the sword: „nie ma tu pieca”, „piec jest zimny”, „piec zgaśnie za wcześnie”, „brakuje 6 × ruda” | four states | as required |
| Sword made in 40 minutes, „Zrobione tutaj: miecz 1/1”, 16 damage and 37 blows at practice 0, by the draw of the piece and against 18 and 40 of a base sword, the figure works at the furnace with a hammer | program played | as required |
| Feeding: „Dołóż do pieca — Patyk”, the fire grows longer, practice +1 each | program played | as required |
| Furnace goes out: „Piec wygasł” in the chronicle, no practice, the character cools | program played | as required |
| Rekindling from embers with „Żar pod popiołem”, without a use of flint; without the branch „gałąź niewykupiona” | program played | as required |
| „Przekuj — Miecz”: of two swords, wear 5 and 25 of 40, the worn one became ore, the other stayed | program played | as required |
| Furnace and campfire on one tile: „przy ogniu”, „Piec wygasł” and „Ognisko wygasło” told apart | program played | as required |
| Explanation of the temperature names the campfire and the furnace, 0,5 °C each | the bar of the temperature | as required |
| Teren: icon of the furnace on the drawing, also as the fourth icon of a tile with ore, stick and berry; the table says „piec — zimny” | a state with the four | as required, nothing over its frame |
| Program editor: „Idź — piec” under Ruch, three actions under Ogień, „Przekuj” under Wytwarzanie, two conditions under Teren; for Ala „robi to rzemieślnik” | Kuba and Ala | as required |
| Wiedza: cards of „piec” and „miecz” with the origin „Wytwórz (6 rud, 1 sznur) przy płonącym piecu”, cards of the actions | the tabs of Wiedza | as required |
| Postać: tree „Praca przy piecu” with five branches and prices, points to spend; Ala has no such tree | Umiejętności | as required |
| Postać: the sword from the chest put into the main hand, drawn in the figure's hand | Wyposażenie | as required |
| Completion at the minute of the solution: „Zbocze — stary piec rozwiązane”, „Do skrzynki: miecz 1.”, „w drodze 16 min” | the last minutes of a solved run | as required |
| Ala with a brought sword and a streak of 243: „miecz 0/1”, no completion | program played | as required |
| Ala enchants the sword in her hand with „Płomyk” | program played | as required |
| „Napraw” offers the club and the spear, not the sword; with a sword in the hand „w ręku: miecz” | editor and rule | as required |
| Loop on the map caught up after 60 minutes away | the home page and Postać | as required |
| Save of version 34: message of the new version, team, chest and programs kept, the run ended, saved back as version 35 | the document of the test, given to the page in place of the server's answer, since the server refuses to store an old version | as required |
| Credits name „Furnace icon” and „Broadsword icon” | Autorzy grafiki | as required |
| Sword in both characters' hands standing, walking, striking; the wolf takes the blow | the 16 screenshots, a series of 50 frames of each fight | held by the hilt, no gap to the hand |
| Phone: page scrolls to no side, no text over its frame, no touch area under 48 px | measured on about 20 screens | clean; the list of covered buttons under an open card in Wiedza is the layer of the card, as designed |
| side observation | | on a walk the figure holds its staff and the sword together, and in some frames the staff covers the sword; this is how every weapon walks today |

**What fell wrong:** nothing of the product. **Corrected:** nothing. **Errors outside the task's scope:** none met. **Requirements left to a later slice:** the measurement of the map, slice 28.

## Reaches beyond the dispatch

A worktree of the base commit, `.runs/executor-27/base`, to see that `scene-look.test.mjs` passes there. `src/browser/sim/saved-game.ts` was changed for one run of a test and restored; it is in no commit.

## Working copies

All in `.runs/executor-27/`: the worktree `base` (removed with `git worktree remove --force`, then `git worktree prune`), the scripts of the walk, their screenshots and the outputs of the tests. Removed. The leftovers of two starts of the local game, `.runs/local-start/22636-65110-6ab2f99c64f52efe` and `.runs/local-start/45052-59474-f2b7d74862f182b9`, removed. No process of mine is left.

## Other places that state what changed

Searched for `slope7`, `map-rows-ore`, `CAMPFIRE.id`, „no map holds a furnace” in the repository. Changed: the places in the table of files. Named only, outside *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:588` and its copy `.agents/skills/loop2-scene-art/SKILL.md:588`: „`slope1` to `slope7` each belong to a map” and the list of taken pairs, without `slope8` and `morning` with `overcast`.
- The same two files at line 554 to 556, and `.claude/skills/loop2-balance/SKILL.md` about line 557: the list of files with rows of maps, without `map-rows-furnace.ts`.
- `tests/view/scene-look.test.mjs`, table `JOINED`, as above.
- Comments that no map of the game holds a furnace yet, no longer true: `tests/balance/trace.test.mjs:123`; in `tests/sim/`: `furnace-conditions.test.mjs:11`, `forge.test.mjs:24`, `furnace-fire.test.mjs:18`, `furnace-discovery.test.mjs:3`, `furnace-embers.test.mjs:17`, `furnace.test.mjs:2`, `reforge.test.mjs:21`, `furnace-walk.test.mjs:2`; in `tests/view/`: `furnace-terrain.test.mjs:2`, `furnace-pick.test.mjs:3`, `furnace-status.test.mjs:2`, `scene-furnace.test.mjs:2`.

Code taken over: none; `map-rows-furnace.ts` has the shape of `map-rows-ore.ts` and repeats no value of it.

**Unread material:** none

**Searches not found or unclear:** none

## Choices and adaptations

- The unannounced failure is reported and not repaired, since the dispatch keeps files outside *Change* closed. Rejected: adding the row here. Cost if wrong: one red test until the next slice of the tests.
- `slope8` stands on the pictures the kind has: a tall rock at the left, a pine at the right, two flat ledges, the place of the furnace clear. Rejected: a nearer copy of `slope7`, which would make the two maps look alike. Cost if wrong: one row of data.
- The walking screenshots are the frames in which the staff does not cover the sword.

No invariant test was changed; one was added, the refused save, marked `invariant: save-version`.

## Problems as observed

- Saves made in the first minutes reach the server only at the next interval of saving or on leaving the screen; a read of the server right after the lighting still showed minute 1. The reload brought the right state back.
