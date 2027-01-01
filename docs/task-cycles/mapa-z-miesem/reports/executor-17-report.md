# Report — executor of Slice 17

- **Status:** done
- **Slice base and HEAD:** c59f9109f4ad1da74f836a880b5fd43ab6cf42a9. No commit: the slice changes no file of the product, and `git status` is clean.
- **Faults that belong to a slice:** none found.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | built |
| `npm test -- tests/sim/fed-program-kept.test.mjs` | 0 | 4 of 4 pass |
| `npm test -- tests/sim/uprooted-map.test.mjs` | 0 | 5 of 5 pass |
| `phone-measure.js` on the run screen, the rule editor, the wykrot and rozstaje pages, the end window and the fight | 0 | nothing to the side, no text over its frame, no small touch target |
| the same with the sheet of the stew open | 0 | lists the controls under the sheet's invisible layer, which closes the sheet by design |

Free memory was about 16 to 17 GB at the start, before the browser and before the second start of the game; it was not read again before each test. The tests ran one file at a time. Not run: the full set and the directories (rules of this computer).

## Where

Windows 11, headless Chromium through Playwright CLI 0.1.22, `npm run local` (https://127.0.0.1:65494, and :58676 for the last two phone cases). Computer 1280 x 720; phone 360 x 740 with touch. States were composed with the game's own functions (the cook's branches, gear and program from `forestUprootedMeat`) and sent by the ordinary save request, with made-up accounts at `example.test`. The game before the change was made with the built code of `main` at cfd1bea36 (version 50).

## Walk

| Case | By what | Verdict |
|---|---|---|
| A version 50 game with „Idź — wędrowcy” and „Sytość wędrowców” loads; the program reads „Idź — podopieczni”, „Sytość podopiecznych” | screen Programy, computer | passed, with „Gra ma nową wersję…” |
| That program on „Las — rozstaje” walks, feeds and reports „już przy podopiecznych”, „Starzec zjadł jagodę” | run, computer | passed |
| The same program behaves as before (AC 4) | supplementary, outside the running product: the v50 document carried on with `main` and with the branch, same send seed | same 93 events over 230 minutes; the states differ only in the new `stew` count, the save and made moments and the program's `contentRevision` |
| „Las — rozstaje” keeps its words and drawing | page, header, body rows, scene with the log | passed; page in both layouts, run in the computer layout |
| Wykrot page before solving: „Nagroda: przepis na gulasz”, „2 rysie”, „Najedzone rysie” | page, both layouts | passed |
| Editor: „Idź — podopieczni”, „Sytość podopiecznych”, „Nakarm — Mięso” | editor: rozstaje (computer), wykrot (computer „Nakarm”, phone all three) | passed |
| „nie ma tu podopiecznych” | wykrot away from the lynxes (computer); „Las — wataha” (phone) | passed |
| „już przy podopiecznych” | rozstaje (computer), wykrot (both) | passed |
| „tego tu nie jedzą” | „Nakarm — Mięso” at the wanderers (computer), „Nakarm — Jagoda” at the lynxes (phone) | passed |
| „brakuje 1 × mięso” | at the lynxes with no meat (phone) | passed |
| The cook on wykrot from minute 0 to the end: wolf, „Opraw”, feeding, „Rysica zjadła mięso”, „Rysiątko jest głodne” | run at 16x from the entrance, computer; chronicle saved | passed: solved at minute 581 |
| „Poznano przepis: gulasz.”; the page then reads „· poznany” | end window (both), page (computer) | passed |
| Warning „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.” and sending in spite of it | card, both layouts | passed, the mage entered in both |
| The stew cooked and eaten on a map with mushrooms | „Las — wataha”, browser run and its chronicle, computer | passed |
| The stew cooked at the camp | camp program, save stamped 45 minutes back; report on Siedziba, both layouts | passed: „zrobione gulasze ×2” |
| „gulasz 92 min” under health in a fight, its explanation, and the blow | composed fight, both layouts; blows read in the computer layout | passed: the wolf goes from 24 to 2 in one „Uderz” |
| Lynx drawings, fed and hungry, and the layout of the place | scene, computer; fed and one hungry kitten also on the phone | passed (look judged by eye) |
| Icons: stew (chest tile, card), lynx head (drawing of the map), bowl with arrow (rule row, pick, badge, „Teraz”) | screen | passed (look judged by eye) |
| Longer labels on the phone wrap without cutting | screen and `phone-measure.js` | passed |
| Side observation | console and screens | only the 401 before sign-in; no line `uncaught`, `saved-game-load` or `scene-not-drawn` |

## What I did not check

- The napis „Idzie do podopiecznych” was not seen on any screen: „Teraz” read „Idź — podopieczni”. By reading the code (not a verdict of the walk) `startWords` in `now-lines.ts` uses the action's sentence, and the `status` field is used only for „Załóż” and combat lines.
- Phone layout: the rule editor on „Las — rozstaje”, a whole solving played from minute 0, and the cooking action itself on a map or at the camp.
- The stew eaten at the camp (satiety alone).
- A measurement of the maps (AC 1 to 3), which is not this walk.
- Firefox, Edge, a real phone, a screen reader.

## Observations, not changed (none judged a fault of a slice)

- Computer layout, chest item card: the values of „Skąd” and „Bazowo…” stand in a narrow column, one or two words a line. „zupa jagodowa” looks the same on this build, so it is not the stew's; not compared with `main`.
- The card that warns the mage still reads „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” (named by Slice 9). On the phone the bottom bar says only „nie wykona 3 z 31 reguł”, not that the map cannot be solved; the card above it does.
- In the computer layout a rule row cuts „już przy podopiecznych” to „już przy podopieczny…”. D-1371 and the styleguide give this cut; the editor shows the reason whole.

## Screenshots

Public repository, branch `loop2/mapa-z-miesem`. Links:

- the page of wykrot before solving, computer: ![page before solving](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-page-before-solving.png?raw=true)
- the same, phone: ![reward on the phone](https://github.com/mariusznazar/screenshots/blob/84426ce04c4ff5814c5ef4a3e7dea696ee7df352/loop2/mapa-z-miesem/slice17-page-before-solving-phone.png?raw=true)
- the layout of the place with both lynxes fed, at the end of the run: ![layout and fed lynxes](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-layout-lynxes-fed.png?raw=true)
- both lynxes hungry (satiety set to 20 by hand in the composed save): ![hungry lynxes](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-lynxes-hungry.png?raw=true)
- the run on the phone, the kitten hungry while it is fed: ![run on the phone](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-run-phone.png?raw=true)
- icon of the stew, chest tile and card: ![stew icon](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-icon-stew.png?raw=true)
- icon of the lynx head on the drawing of the map: ![lynx icon](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-icon-lynx.png?raw=true)
- icon of „Idź — podopieczni” in the badge and „Teraz”, phone: ![walk icon](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-icon-walk.png?raw=true)
- the end window with the recipe: ![recipe learned](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-recipe-learned.png?raw=true)
- the row under health and its explanation in a fight: ![stew in a fight](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-stew-in-fight.png?raw=true)
- the warning for a mage, phone: ![mage warning](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-mage-warning-phone.png?raw=true)
- the reasons on „Las — rozstaje”: ![reasons at the wanderers](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-rozstaje-reasons.png?raw=true)
- the stew cooked on a map: ![cooking on a map](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-cooking-on-map.png?raw=true)
- the camp's report of the stew: ![cooking at the camp](https://github.com/mariusznazar/screenshots/blob/3b42d1fe73e9e9e3e914cdfe31e79174f90706f6/loop2/mapa-z-miesem/slice17-cooking-at-camp.png?raw=true)

## Choices

- The whole solving was played from a composed save at minute 0 whose send seed (2) was picked with the simulation, so that the run solves and the kitten goes hungry once. Rejected: a send by the button with a random seed, which can end in a death and show no hunger. Cost if wrong: none for the product.
- The camp was passed by stamping the save back, since a camp minute is a real minute (D-1002).

## Reach beyond the dispatch

- `compose-state.mjs`, `balance/character.mjs`, `balance/engine.mjs`, `tests/sim/reference-programs.mjs`, `uprooted-map.test.mjs`: to compose states.
- `map-rows-cook.ts`, `fed-people.ts`, `fed.ts`, the dish and meat rows, `types.ts`, `game.ts`, `carried-save.ts`, `opened-save.ts`: to compose states and carry the version 50 game.
- `now-lines.ts`, `actions.ts` (by search), `program-panel.css`: the „Idzie do…” words and the cut reason.
- `src/server/saved-game-access.ts` (by search): whether the server takes a version 50 document.
- Reports of Slices 8, 9, 14 and 16 and of merge 1 (parts): what earlier walks saw.

## Working copies

- `.runs/executor-17/` (worktree `main` of cfd1bea36 with its `node_modules`, compose scripts, screenshots, clone of the screenshots repository): the worktree removed with `git worktree remove --force` and pruned, the directory deleted.
- `.playwright-cli/`: deleted. The browser is closed and the local starts are stopped.
- Kept: `.runs/checks/slice17-*` (chronicles and console), as the play skill gives.

**Other places that state what changed:** none; no file of the product changed.

**Unread material:** `guidelines/styleguide-browser-view.md` — not read whole (a deviation): only lines found by search, among them 855, 939-949, 1018-1026 and 1325; D-344 — only its opening lines and the sentences about those fed; `.runs/task-cycles/mapa-z-miesem/task.md` was read whole.

**Searches not found or unclear:** where the words „Idzie do podopiecznych” are shown to the player: no place found on the screens walked.
