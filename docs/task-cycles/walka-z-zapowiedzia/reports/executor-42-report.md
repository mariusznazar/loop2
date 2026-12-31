# Slice 42: report of the executor

## Status

done with concerns. The concerns are under "Problems"; the first one is serious and is not of this slice.

## Files changed and commits

Base of the slice `393b2ab62`. Commits:

- `1f6e6db33` feat: :sparkles: show what each side has left in the minutes of a fight
- `40b16e915` style: :lipstick: set the creature's two values apart so a number does not read with the next name

| File | Added | Removed |
|---|---|---|
| src/browser/view/fight-strength.ts (new) | 152 | 0 |
| src/browser/view/opponent-row.tsx (new) | 78 | 0 |
| src/browser/opponent-row.css (new) | 52 | 0 |
| src/browser/index.html | 1 | 0 |
| src/browser/view/world-area.tsx | 9 | 1 |
| src/browser/view/body-row.ts | 59 | 14 |
| src/browser/view/body-row-cells.tsx | 51 | 6 |
| tests/view/fight-strength.test.mjs (new) | 143 | 0 |
| tests/view/opponent-row.test.mjs (new) | 123 | 0 |
| tests/view/body-row-archetype.test.mjs | 61 | 1 |
| tests/view/world-area.test.mjs | 1 | 1 |

The change does change behaviour: in the minutes of a fight the body row shows health of the turn shown and, for a character that fights with stamina, the cell „Wytrzymałość”; the creature's row stands under it.

## Checks

Failing first (empty stubs of the two new files, the rest at the base): `node --test` of fight-strength, opponent-row and body-row-archetype: 10 failed, 5 passed; the passing ones are the four earlier cases of body-row-archetype and "there is no strength outside a fight", which the stub meets by returning null. The first build of the stub failed with TS2872 and was fixed before the run.

| Command | Result |
|---|---|
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` of the eight view files of the slice | 89 tests, 89 pass |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"` | 7 OK, run again after the CSS fix |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 2 OK, run again after the CSS fix |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 8 errors, none in a file of this slice (saved-game-spells, chronicle-game, gear-words, program-editor, scene-timeline-fight, spell-trees, tabs-area twice: quotations) |
| `npx eslint` on the changed files, `npx prettier --check` | clean |

Not run: the full gate and the other tests (CI on the request). The eight view files were not run again after the CSS fix, which changes one gap.

In between, one case failed on a slip in my own expected sentence („Odskocz” 10 for „po 10”), and two `decision:` quotations did not begin a sentence; both corrected, no assertion weakened.

Nothing ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely unmet: "the values of both sides follow the turn the scene shows" in a real fight, the last turn included. Read in the running game every 100 ms through six fights in each layout: values change turn by turn, the creature's health reaches 0 and is on screen before the row leaves, the health cell after the fight equals the last value shown.

## Walk

Running game (`npm run local`), one headless Chromium with `--use-angle=d3d11`, renderer `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU ... Direct3D11 ...)`, 18 GB free. Saved games composed with the simulation's own functions: mage and craftsman, wolf (forestPack), bear (wastelandDen), fox (forestDeep), paused at the minute of the first attack, account `agent@example.test`. The six fights were played before the CSS fix; the four screenshots, the two fights they show, after it.

| Case | By what | Verdict |
|---|---|---|
| Values turn by turn, both sides, six fights, 1280 px | page text read every 100 ms | pass |
| The same at 360 px | the same | pass |
| Fox has health alone; mage keeps „Energia natury” and has no stamina cell | the same | pass |
| End of fight and death: row and stamina cell gone | the same | pass |
| Scene and „Zakończ” do not move at start and end, 1280 px | top of elements: scene 137, button 56 throughout | pass |
| The same at 360 px | scene 324 while paused, 287 while running, in both the fight and outside it by the header's „(pauza)”; body row 132 px constant | pass, the 37 px are the header's |
| Buttons under the row, page scrolled past it, 360 px | „Nowy program” stayed at the same place of the window through the end of a fight (scroll anchoring) | pass |
| Buttons under the row, page not scrolled | they move by the row's height (76 px and the gap) at start and end | within "no more than the row's own height"; see Problems |
| Explanation of stamina opens by a tap | screenshot and text | pass |
| 360 px: nothing scrolls sideways, no text over a frame, touch targets | phone-measure.js, at the end of a fight and mid fight with the explanation open | pass, all lists empty |
| Which row is whose, creature in the style of the character | screenshots | pass, see below |
| Desktop: a number not read with the next name | screenshot | failed first („24 Wytrzymałość” with 8 px between), gap raised to `--space-xl`, pass on the new screenshots |
| side observation | console, reading the pages | no `uncaught`, `saved-game-load` or `scene-not-drawn` line; the banner of a damaged save, see Problems |

Not checked: the focus leaving with the stamina cell only in jsdom, not in the browser; how close the change of a value is to the hit frame of the scene; 2× and faster paces; a screen reader; the fox and craftsman wolf after the CSS fix.

## Screenshots

In `.runs/task-cycles/walka-z-zapowiedzia/screenshots/` (the slice's text also names `reports/`; the handoff's `screenshots/` is the one used):

- elementalMage-forestPack-desktop.png
- elementalMage-forestPack-phone.png
- craftsman-wastelandDen-desktop.png
- craftsman-wastelandDen-phone.png

What reads badly:

- The character's row carries no name. It is told from the creature's by place, by the four framed cells and by the creature's card holding a name and an icon. That reads at first sight to me, but only the creature's row says whose it is.
- The creature's values stand in one card without frames of their own, unlike the character's cells. Deliberate: they are not buttons.
- A stamina of 0 is an empty, very faint track; the number carries it.
- At 360 px no name or number is cut or broken. The creature's row ends just above the tabs; in a taller state of the header (paused) it falls below the first screenful.

## Reaches beyond the dispatch

None in files. `CELL_NAMES` of body-row.ts is now exported (was `NAMES`) for the creature's row.

## Working copies

No worktree and no copy of the repository was made; `.runs/executor-42/` was not created. Temporary scripts and composed saves stood in the worktree's `.playwright-cli/`, removed. `.runs/executor-42-fc-after.txt` (output of the foundation check) removed. Left on purpose: `.runs/checks/slice42-{desktop,phone,scroll}-console.txt`. The chronicle was not saved. The local starts are stopped, the browser closed. `dist/` was patched once for a stack trace and rebuilt afterwards.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -n -i "three cells|three values|trzy (komórki|wartości)|under it, on a map|body row \(below\)|right under (it|the body row)|under the body row"`, and `fed-row` for the places that list the screen's stylesheets.

Changed: the header of body-row-cells.tsx, the comment in it on three cells, the headers of world-area.tsx, body-row.ts's doc of `bodyRowCells`, the header of body-row-archetype.test.mjs.

Only named (outside the Change):

- `src/browser/run-screen.css:26`: the parts of the world area, without the creature's row.
- `src/browser/run-screen.css:994`: "A character without nature energy has three cells", true only outside a fight.
- `src/browser/fed-row.css:3` and `src/browser/view/fed-row.tsx:2`: "right under the body row"; in a fight the creature's row is between.
- `guidelines/styleguide-browser-view.md:1311`: the files of the screen do not name opponent-row.tsx, opponent-row.css, fight-strength.ts.
- `guidelines/styleguide-browser-view.md:1338`: the cards of the body row are three for a character without nature energy; in a fight they are four, health with stamina.

## Unread material

The styleguide's section of the screen of a map run (lines 1311-1344) was read after the change, not before it; line 1338 above is what it turned up.

## Searches not found or unclear

None.

## Choices

- A turn's values show from 0.75 of the turn (`LANDED_SHARE`), because the steps of a turn stand at its end. Rejected: at the start of the turn (the bar tells the blow before the scene); at the end of the turn (the last turn's result is never seen, the row leaves with the fight). Cost: a value may lead or lag the drawn blow by up to about a quarter of a second.
- The health cell of the body row follows the shown turn during a fight, not only the stamina cell. The run's own health changes only when the fight resolves.
- The creature's row stands after the body row's open explanation and before the row of those fed. Neither D-1264 nor D-311 orders it against them.
- The stamina bar takes the role `text-strong`, as nature energy does. Rejected: a new token role.
- The focus of a cell that leaves the row goes to the health cell.
- Between the creature's two values the gap is `--space-xl`.

## Problems

1. A saved game with a finished fight of this branch does not load. `src/browser/sim/saved-game.ts` (version 46) reads an exchange by exact keys `creatureAction`, `characterAction`, `creatureEffects`, while the record now also holds `announced`, `defends`, `strengths`, so `loadSavedGame` refuses with `shape`. Evidence: six composed fights, each refused at the minute the fight resolved; the stack goes `combatResult > exchanges > exchange > fields`; in the browser the next sign-in showed „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.”. This slice touches no file of the simulation. The handoff says the task takes version 47; if no later slice reads these fields, one must.
2. At the start and the end of a fight the tabs and the buttons under the creature's row move by its height when the page is not scrolled past it. The goal asks both that they not move under the finger and that the jump be no more than the row's height; a row right under the body row (D-311) cannot do better without keeping its place empty outside fights.
