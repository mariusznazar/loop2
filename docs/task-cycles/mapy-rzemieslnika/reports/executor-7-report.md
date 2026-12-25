# Report: executor-7, Slice 7

**Status:** done with concerns

The concern: one test the *Goal* does not name fails from this slice on, `tests/balance/progression-archetype.test.mjs` (1 of its 15 tests), and with it the mode `progression` over the whole game refuses to run until Slice 8 brings a craftsman's program for Zbocze. See *Tests that fail after the slice*.

## Commits and files

- `c3387b4a` feat: add the four order maps of the craftsman with layouts of their own
- `b8288949` fix: bring the pines behind the glade out of the haze
- `b8c8b355`, `3368d823`, `642db931`: comments of eight test files outside my *Change*, see the section on them

| File | + | − |
|---|---|---|
| `src/browser/sim/data/map-rows-orders.ts` (new) | 141 | 0 |
| `src/browser/sim/data/maps.ts` | 8 | 4 |
| `src/browser/sim/data/landscape-words.ts` | 4 | 0 |
| `src/browser/sim/data/scene-landscape.ts` | 35 | 0 |
| `src/browser/sim/data/landscape-slope.ts` | 60 | 1 |
| `src/browser/sim/data/landscape-ridge.ts` | 55 | 1 |
| `src/browser/sim/data/landscape-pack.ts` | 43 | 1 |
| `guidelines/coding-content-data.md` | 1 | 0 |

## Checks

Run on the final state (`b8288949`) unless a line says otherwise.

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `npm test -- tests/sim/order-data.test.mjs` | 0 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 |
| `npm test -- tests/sim/catalog-maps.test.mjs` | 0 |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 |
| `npm test -- tests/view/maps-record.test.mjs` | 0 |
| `npm test -- tests/balance/fingerprint.test.mjs` | 0 |
| `npm test -- tests/scene-stills.test.mjs` (the still pictures still match the data) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npx eslint src/browser/sim/data`; `npx prettier --check src/browser/sim/data/*.ts` | 0; 0 |
| on `c3387b4a`, through the queue: `node --test --test-concurrency=2` with 91 test files that read the maps, the landscapes or the regions | 1: 1609 pass, 36 fail |
| on `c3387b4a`, through the queue: the same with the other 120 test files that import the maps' data or stand in `tests/balance/` | 0: 1842 pass |

No test was written: the slice adds data, and the tests of the data are Slices 10 to 12. The two batches do not make the full suite; it was not run, nor was the rest of `tests/quality`. No balance measurement was made: none is among the slice's *Checks*.

### Tests that fail after the slice

- Announced by the *Goal*, and failing: `tests/sim/` data, content-identifiers, former-names, map-run-tiles; `tests/view/` catalog-lines, map-catalog, map-lines, maps-screen, region-strips, strip-lines, end-window-lines, scene-frost-contrast, drawings-list.
- Announced, but passing: `tests/view/scene-look.test.mjs`. Slice 12 may find nothing to repair there.
- **Not announced, and failing:** `tests/balance/progression-archetype.test.mjs:541`, "a thing program written for another archetype than the one that measures the wall is refused, by the measurement and by the command".
  - On the slice's base `8d881a12` the file passes: 15 pass, 0 fail.
  - The second half of the test runs the real command over the whole order of the maps. Zbocze now opens maps measured by the craftsman, so it is measured by him too, and the data hold no craftsman's program for it. The command stops earlier, with "--programs: no program it names counts on slope, the map measured first without one, each being written for a map after it or for another archetype than the craftsman".
  - Verified that a craftsman's program for `slope` repairs it: in a throwaway copy of the test, with one mage's program entered a second time as the craftsman's for `slope`, the test passes (1 pass, 0 fail). Slice 8 adds such a program, so it should pass after Slice 8 with no change of the test. I changed neither the test nor the instrument, both outside my *Change*. The orchestrator has left it to Slice 8.

## Own-work check

1. The requirement most likely missed: `keepsOut` holds the whole material of the order, half-made pieces included. A script expanded the recipes of each ordered item down to raw materials from the built data and compared the sets: equal on all four maps (fiber; stone, stick, rope, fiber; fiber; wolfFang). `opensAfter` is `slope` and `measuredBy` is `craftsman` on all four.
2. `map-rows-orders.ts` stays out of the fingerprint of the code: with a comment added to its built file the key of a line of `runSeeds` on `forest` stayed the same; with a statement added (the control) it changed.

## Walk of the change

Checked on Windows 11, Chromium of Playwright CLI 0.1.22 without a window, a local start at `https://127.0.0.1:64224`, computer layout 1280 × 720 and phone layout 360 × 740 with touch. The scene was drawn by the graphics card: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, with no still picture in its place. The state was composed: a mage „Agent” and a craftsman „Kowal”, a chest with the materials, a trip plan with one piece each of włókno, kamień, patyk, sznur, kieł wilka and jagoda.

What the change alters for the user: four more maps in the catalog, opened by Zbocze, each with a page, texts, a warning for the mage, a list of what does not go in, and a scene of its own. Shared code touched: the table of maps, read by the whole catalog, so its counters and strips are cases of regression.

| Case | By what | Verdict |
|---|---|---|
| Before Zbocze is solved the four maps are padlocks with no name, two on the strip of Las and two on that of Zbocze, with „po: Zbocze” | „Krainy” in the browser | right |
| Once Zbocze is solved all four wait at once, in the order polana, wilczy trop after Las — wyręb II; rumowisko, przełęcz after Zbocze III (D-466) | „Krainy” in the browser | right |
| The counters count them: Las of 17, Zbocze of 8, „Postęp” 4 z 33 | „Krainy”, „Postęp” | right |
| „Co daje” and „Postęp” give each its facts: 8 × Sznur, 4 × Toporek, komplet, 5 × Nóż z kła „do zrobienia”, 4 h, and stone on rumowisko alone of the four | both tabs | right |
| Each page shows the short sentence, the sentence of the condition, a bar for each ordered item, temperature, step, resources, wolf and „Na tę mapę nie wniesiesz” as the task gives | the four pages, text read from the page and compared with the task | right |
| The card warns the mage by the ordered thing: sznurów, toporków, ubrań z włókna, noży z kła; and does not warn the craftsman | the card on the four pages | right |
| The materials on the list stay behind and the rest goes in | the line „Wejdzie” of the card with the plan above | right |
| A brought rope does not count: the bar stands at „sznur 0/8” | a map run on Las — polana | right |
| The bars of the run: sznur 0/8, toporek 0/4, komplet 0/3, nóż z kła 0/5, Passa of 240 | a map run on each map | right |
| Each scene shows its landscape, its light and the props of its resources, nothing covering a prop or the character, nothing looking like a prop | the scene of a map run on each map, both layouts | fell wrong for Las — polana, corrected; right after |
| Phone: nothing scrolls to the side but the strips, no text over its frame, no touch area under 48 px | `phone-measure.js` on Mapy, the four pages and the four map runs | right, all lists empty |
| Side observation | the console and the screens | no error or warning in the console; nothing else seen |

**What fell wrong and was corrected:** on Las — polana the line of pines at the back of the glade could not be seen, since the haze of clear weather hides what stands at lines 92 to 94. The pines stand now at lines 101 to 103 (`b8288949`). No test was added: how a thing shows through the haze is a matter of the look, which the project judges by eye (D-415, D-554); the rules of a layout held before and after.

**What I did not check, and why:**

- A completion on the four maps and the text after it, `completionText`: left to Slice 13 with the walk of the orders in play, To do, item 4, and the acceptance criteria. The texts were compared with the task in the data only.
- A night, a fight, a campfire and the frost at the edges of the scene on the new maps: not entered; the contrast of the frost is Slice 12's.
- The end-of-run window after solving Zbocze, which now offers four more maps: not opened; its test is Slice 11's.
- „Oceń na 12 ziarnach” and an earning loop on the new maps: not run.

Errors outside the task's scope: none seen.

### Screenshots

On the branch `loop2/mapy-rzemieslnika` of `mariusznazar/screenshots`, commit `e832ce451808b4ee3ff28ba922a393959d338195`; they show only the made-up characters:

- `![Scenes of the four order maps, computer](https://github.com/mariusznazar/screenshots/blob/e832ce451808b4ee3ff28ba922a393959d338195/loop2/mapy-rzemieslnika/slice7-sceny-komputer.png?raw=true)`
- `![Scenes of the four order maps, phone](https://github.com/mariusznazar/screenshots/blob/e832ce451808b4ee3ff28ba922a393959d338195/loop2/mapy-rzemieslnika/slice7-sceny-telefon.png?raw=true)`
- `![Pages of the four order maps, computer](https://github.com/mariusznazar/screenshots/blob/e832ce451808b4ee3ff28ba922a393959d338195/loop2/mapy-rzemieslnika/slice7-strony-komputer.png?raw=true)`
- `![Pages of the four order maps, phone](https://github.com/mariusznazar/screenshots/blob/e832ce451808b4ee3ff28ba922a393959d338195/loop2/mapy-rzemieslnika/slice7-strony-telefon.png?raw=true)`
- `![The screen Mapy after Zbocze is solved](https://github.com/mariusznazar/screenshots/blob/e832ce451808b4ee3ff28ba922a393959d338195/loop2/mapy-rzemieslnika/slice7-mapy-komputer.png?raw=true)`

## Choices

- Keys of the layouts: `forest2`, `slope4`, `ridge4`, `packGround4`, the next number of each kind. Cost if wrong: a rename.
- Time and weather: polana morning/clear, rumowisko sunset/clear, przełęcz noon/overcast, wilczy trop dawn/clear. None has snow, so a tuning of the temperature in Slice 9 breaks no rule of snow; rejected: light snow on wilczy trop, which would bind it to 7 °C or less. Many pairs stay free for every rung, in the forest too.
- The layouts: a glade between two dense groups of trees; fallen rocks with no pine; the notch of the ridge between two needles; paw tracks running across the clearing. All from pictures the kinds already have.
- The comment above `wasteland` says that stone lies on maps of the region Zbocze alone, rather than listing the maps, so that a rung of rumowisko does not make it untrue.
- The headers of the three landscape files I changed say "its maps" in place of "its three maps", so that the rungs do not make them untrue again.

## Changed outside my *Change*

The orchestrator sent me back to these places, which no slice's *Change* holds. Only comments changed; every changed line is a comment line. The new wording says why a case lays an order, a list or a condition of its own, and gives no count, so a rung does not make it untrue.

Commits: `b8c8b355`, then `3368d823` and `642db931`, which only wrap long lines.

| File | What was untrue | `npm test -- <file>`, exit |
|---|---|---|
| `tests/sim/order-run.test.mjs` | no map of the data holds an order | 0 |
| `tests/sim/kept-out-items.test.mjs` | no map of the data holds a list | 0 |
| `tests/sim/made-here-kept.test.mjs` | no map of the data holds an order | 0 |
| `tests/sim/made-here-leaves.test.mjs` | no map of the data holds an order | 0 |
| `tests/sim/made-here-reset.test.mjs` | no map of the data holds an order | 0 |
| `tests/sim/held-items.test.mjs` | no map of the data asks for pieces in the backpack; Zbocze and its rungs do, so it was untrue before this slice too | 0 |
| `tests/view/held-items-bar.test.mjs` | the same | 0 |
| `tests/view/program-editor.test.mjs` | the stone lies only on Zbocze | 0 |

Each file ran alone, one after another, and again after its last change. `npx prettier --check` of the files: 0. `python -B .the-way/elements/common/foundation_check.py`, after each of the three changes: 0, 0 errors.

**Reaches beyond the dispatch:** D-136 whole in `foundations/decisions.md`, for the terms of an order map and `measuredBy`; `balance/fingerprint.mjs`, for what counts as plain data; `balance/progression-refusals.mjs`, `balance/counted-programs.mjs` and `tests/balance/progression-archetype.test.mjs`, for the unannounced failure; Slice 8 of `plan.md` to its *Checks*, and a search of the plan for that test's name, to see whether a later slice repairs it; the recipes in `src/browser/sim/data/items.ts`; `scripts/scene-stills.mjs` and `src/browser/view/scene-depth.ts`, for the sizes of things in a layout; `.claude/skills/loop2-play/SKILL.md:257-390` and `:645-755`, for the console and the place of the screenshots; `.the-way/task-cycle/change/ui_check.md`.

**Working copies:** a worktree of the base at `.runs/executor-7/base`, with a link to `node_modules` taken off first, removed with `git worktree remove --force` and `git worktree prune`; the scripts, stills and logs in `.runs/executor-7/`, removed, also after the second round; a throwaway test `tests/balance/zz-probe.test.mjs`, removed right after its run; `.playwright-cli/` and the clone `.runs/screenshots/`, removed. Left on purpose, as the skill `loop2-play` gives: `.runs/checks/slice7-console.txt` and `.runs/checks/slice7-console-files.txt` until the end of the cycle, and `.runs/local-start/`. The browser is closed and the local start stopped.

**Other places that state what changed:** searched over the files git lists, without `.the-way`: `Zbocze alone`, `only on Zbocze`, `29 maps`, `twenty-nine`, `no map of the data holds|asks|has|lists`, `its three maps`, and in the foundation `no current map`, `29 maps`, `lies on Zbocze`.

- Changed, in my *Change*: the comment above `wasteland` in `maps.ts`; the headers of `landscape-slope.ts`, `landscape-ridge.ts`, `landscape-pack.ts`; the table of `guidelines/coding-content-data.md`.
- Changed outside my *Change*, because the orchestrator sent me back to them: the comments of eight test files, in the section *Changed outside my Change* below.
- Outside my *Change*, only named. "No map of the data holds an order", now untrue and left to later slices: `tests/sim/order-data.test.mjs:3`, `tests/sim/made-here.test.mjs:3`, `tests/view/order-header.test.mjs:4`.
- Outside my *Change*, only named. The number 29 of the maps: `tests/view/map-lines.test.mjs:81`, `tests/view/map-catalog.test.mjs:202` and `:765`; `.claude/skills/loop2-balance/SKILL.md:346`, `:641`, `:676` and its copy in `.agents/skills/`, which describe measurements and samples of output of an earlier state. D-488 in `foundations/decisions.md:15172` gives 29 in the *Rationale*, as the record of a dated measurement, and stays.
- Code taken over: none. The rows repeat the shape of a map's row, and shared constants would turn the file into code for the fingerprint.

**Unread material:** none

**Searches not found or unclear:** none
