# Report of slice 26 — the walk of the whole change

**Status:** done with concerns (one fault outside this slice's *Change*, named under "The walk", for the orchestrator to carry: the phone's program tab grows wider than the screen with a long program name).

## Files and commits

Slice base `0c2e4a280`.

| Commit | File | + | − |
|---|---|---|---|
| `9c49b7c00` | `tests/view/end-window.test.mjs` (leftover 1) | 1 | 0 |
| `6f02b0605` | `balance/craftwork.mjs` (leftover 2, a comment) | 3 | 2 |
| `b8381afaf` | `tests/view/fed-terrain.test.mjs` | 35 | 4 |

No product code changed: the walk found no fault of look or drawing in the *Change* files, so `terrain-picture.ts`, `terrain-drawing.tsx`, `fed-row.css` and `fed-row.tsx` are untouched.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/end-window.test.mjs`, before the fix | 1 | 17 pass, 1 fail |
| the same, after the fix | 0 | 18 pass |
| `node --test tests/balance/craftwork.test.mjs` | 0 | 40 pass |
| `node --test tests/view/fed-terrain.test.mjs` with the window's `fed` broken on trial in `dist` | 1 | 5 pass, 1 fail: expected `another note of the author's backlog`, got `[]`; `dist` restored |
| `npm run build` (through `heavy.py`) | 0 | |
| `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs tests/view/fed-row.test.mjs tests/view/terrain-picture.test.mjs tests/view/world-area.test.mjs` | 0 | 56 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

The new test did not fail first: the large drawing already showed the wanderers, since the window reuses `TerrainDrawing`. The run on trial above is the proof that it catches the fault.

Not run: `npm test` and `tests/quality` whole (forbidden on this computer; ESLint and Prettier ran on the files changed). No check ran longer than 15 minutes.

**Own-work check.** Requirement: every item left to this walk seen in the running game in both layouts. Check: the walk below. It showed every item as required, with one fault outside the slice.

## The walk

Windows 11, Playwright CLI with headless Chrome, one browser at a time, `npm run local` at `https://127.0.0.1:59248`, account `agent@example.test`. Renderer: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)`, the scene not in its still form. Computer 1280×720; phone 360×740 with the phone setting. Every state was made by functions of the game (`send`, `advanceMinutes`, `startLoop`, `catchUp`), passed `loadSavedGame` and was sent to the game's own `/api/saved-game`. Skills, chest and earlier solved maps of the characters were composed. The console held no error besides the 401 of `/api/account` before signing in.

| # | Case | Computer | Phone |
|---|---|---|---|
| 1 | Map page before the recipe: „Nagroda: przepis na grzyby z jagodami”, two bars, „Do nakarmienia: 2 wędrowców”, „wędrowcy — widać od wejścia”, „Na tę mapę nie wniesiesz: …” | OK | OK |
| 2 | Map page after: „… · poznany” | OK | OK |
| 3 | Catalogue row „4 h · 240 min najedzeni wędrowcy · bez ognia 57 min”, in „Co daje” and „Postęp” | OK | OK |
| 4 | Send card refers no one to the cook because of this map | OK | the card's lower part not read on the phone |
| 5 | First minute, by entering from the page: „Odkryto: Idź — wędrowcy, Nakarm. W regułach można teraz sprawdzić: Sytość wędrowców.”; the lantern is in the backpack | OK | OK |
| 6 | Walk to the wanderers over unrevealed tiles (3,1) → (2,1) → (2,2), none revealed on the way | OK | OK (from the neighbouring tile) |
| 7 | Refusals „nie ma tu wędrowców”, „już przy wędrowcach” | OK | OK |
| 8 | Feeding with a berry: the one with the lowest satiety, 55 → 80 %; chronicle „Starzec zjadł jagodę” | OK | OK |
| 9 | Feeding with a soup: 0 → 50 %, „zupa 180 min”; chronicle „Starzec zjadł zupę jagodową” | OK | OK |
| 10 | Hunger of one, and of both: number and „głoduje” in red, bent figures on the scene; chronicle „Dziewczynka jest głodna” | OK | OK |
| 11 | At hunger the count of those fed goes to 0 while the streak goes on (47/240 and 0/240 at minute 117) | OK | OK |
| 12 | Values of both before the arrival, under the body row; on the phone in Program, Kronika and Plecak | OK | OK |
| 13 | Tile of the wanderers in the small drawing, before it is revealed, and in the list of tiles | OK | OK |
| 14 | The same tile in the large drawing of „Powiększ” | OK | not there: the button is of the computer layout alone (D-1100) |
| 15 | Header with both bars, text inside the frame | OK | OK |
| 16 | Pick of „Nakarm”: „7 w plecaku”, „brak w plecaku — reguła poczeka”; the new dish absent before its recipe | OK | OK |
| 17 | Game saved mid-run and loaded: minute, both counts, satiety and minutes of the soup the same | OK | OK |
| 18 | Loop on the map: 1 run completed in 60 h, the second under way | OK | OK |
| 19 | Completion: „najdłuższa passa 892/240”, „najdłużej najedzeni wędrowcy 291/240”, „Poznano przepis: grzyby z jagodami.” once, no „Odkryto: …” | OK | OK |
| 20 | New dish cooked on a map | OK | the cooking under way seen; the portion in the backpack looked at on the computer only |
| 21 | New dish cooked at the camp („zrobione porcje grzybów z jagodami ×2”) and eaten there by a mage („grzyby 161 min”) | OK | OK |
| 22 | Mage eats the dish on a map: „grzyby 175 min” under „Energia natury” | OK | OK |
| 23 | Camp program: no „Idź — wędrowcy”, „Nakarm”, „Sytość wędrowców” | OK | OK for the condition; the actions were looked at on the computer only |
| 24 | Lantern without minutes: „1 × latarenka”, nothing of minutes | OK | OK |
| 25 | Item 16: a cooking whose campfire goes out (minute 105 of a cooking to 110) shows „teraz” and no reason; at minute 111 „tu nie płonie ognisko” is back | OK | OK for „teraz” without a reason; the return was looked at on the computer only |
| 26 | Item 17: at most two significant digits: 0,026, 0,035, 0,037 and 0,5 °C na minutę | OK | OK |
| 27 | Side observation | see below | see below |

**Error outside the slice's *Change*, not corrected.** On the phone, with the tab „Program” open, the page grows wider than the screen when the name in the select „Program:” is long: 392 px with „Zupy dla wędrowców — niezapisane zmiany”, 410 px with „Jagody dla wędrowców — niezapisane zmiany”, on a 360 px screen. The clock, the „⋯” button and the right cards run off the edge. It is not of the row of those fed or of this map: hiding that row leaves 410 px, limiting the select to 200 px brings 360 px, and „Skraj lasu” with a long name gives 396 px. The branch changed only comments in `run-screen.css` and nothing in `program-head.tsx`. Verified cause: the width of `select.select-list` sets the least width of the column of `.run-screen-areas`. Without a repair a player who edits a program with a name of about 18 letters or more scrolls sideways on a phone.

**Not checked:** a real phone (touch and its fonts); a player reaching the map with no composed state.

## Screenshots

Looked at before the push; only the made-up account's game shows. Branch `loop2/pierwsza-mapa-kucharza` of `mariusznazar/screenshots`.

![The map Las — rozstaje on the scene, the cook feeding the wanderers with a berry](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/map-on-scene.png?raw=true)

![The wanderers fed](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-fed.png?raw=true)

![The wanderers hungry](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-hungry.png?raw=true)

![The header of the map run on a phone](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/run-header-phone.png?raw=true)

## Reaches beyond the dispatch

Read to understand or to make states: `tests/view/end-window.test.mjs`, `src/browser/view/map-card.tsx`, `over-screen.tsx`, `program-head.tsx` (history only), `src/browser/run-screen.css` (diff), `src/browser/sim/cooking.ts`, `data/item-rows-dishes.ts`, the fixtures of `tests/sim/` and `tests/browser/known-game.mjs`, and the author's rules for scripts and for git that a hook asked for.

## Working copies

`.runs/executor-26/` (scripts, logs, a copy of one built file) and `.runs/screenshots/` (the clone), both under the worktree, removed. My files in `.playwright-cli/` removed; five files that were there before stay. The console is in `.runs/checks/slice-26-console.txt`. The local game and the browser are stopped.

## Other places that state what changed

Searched: „holds those fed yet” over `tests/`. Corrected in `tests/view/fed-terrain.test.mjs`. Only named, outside my *Change*, each now untrue since the map exists: `tests/sim/fed-goal.test.mjs:2`, `tests/sim/map-recipe.test.mjs:2`, `tests/view/fed-end-window.test.mjs:2`, `tests/view/fed-header.test.mjs:2`, `tests/view/fed-map-lines.test.mjs:2`, `tests/view/fed-row.test.mjs:3`, `tests/view/scene-fed.test.mjs:3`, `tests/view/chronicle-fed.test.mjs:3`, `tests/view/fed-pictures.test.mjs:83`.

## Unread material

None.

## Searches not found or unclear

- The handoff names save version 42; the branch has 43.

## Choices

- States were composed rather than played from an empty account; if wrong, a fault of the way to the map stays unseen.
- The too wide phone page was reported, not repaired: its files are outside *Change* and the fault is there on another map. If wrong, it costs one more small correction.
