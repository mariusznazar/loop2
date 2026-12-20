# Report of the executor of slice 19 (the card beside the grid and the sheet on the phone)

**Status:** done with concerns (two concerns, below)

**Commit:** `a2fbc6de` on `task/wiedza` (base `18c0ef77`).

Files changed:
- `src/browser/view/knowledge-kind-tab.tsx` (+151/-?, rewritten): the tab holds the tile picked, the layout, the sheet.
- `src/browser/knowledge-screen.css` (+32): card beside the grid, sticking.
- `tests/view/knowledge-kind-tab.test.mjs` (+316): 16 cases (the old "a click changes nothing" case is replaced: the task changes that behaviour, its cause is this slice).

## Checks
| Command | Exit |
|---|---|
| `npm test -- tests/view/knowledge-kind-tab.test.mjs`, before the code (new cases written first, the module existing): assertions failed | 1 |
| the same, after the code: 16 pass | 0 |
| `npm test -- tests/view/knowledge-view.test.mjs` (11 pass) | 0 |
| `npm test -- tests/view/over-screen.test.mjs` (27 pass) | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1: 2 errors, both `tests/view/knowledge-lines.test.mjs:68` and `:110` "stands in no binding sentence of D-416", the expected ones of Slice 18; none in my files (my first run showed 11 "does not begin a sentence" errors in my test; fixed by quoting each sentence of D-416 and D-535 from its beginning) |
| `npx prettier --check` and `npx eslint` on the three files | 0 |
| full gate (`npm test` with no file) | not run, held back |

No check is "unchecked" except the full gate.

## Own-work check
Requirement most likely missed: "the first tile picked at each entering of a tab" while the view keeps one instance of the tab component across a change of tab (the view does not key it). Check: case "at each entering of a tab the first tile stands picked, though another was picked there before" (tab updated to another kind and back) and, in the real browser, Czynności -> pick "Zbierz" -> Przedmioty -> Stworzenia -> Czynności showed "Eksploruj" picked. It held.
Second: the card sticking under the bar at a distance taken from the bar's height. Measured at 1280 x 300: with the bar pinned at 0..56 px the card stood at top 68 px = 56 + the gap `--space-m`; before scrolling it stood at its place beside the grid.

## Walk (walkthrough.md)
The change alters what a user sees (the card beside the grid, the sheet), so the walk was made. Where: Chromium via Playwright CLI 0.1.22, `npm run local` (https://127.0.0.1:53428, since stopped), a made-up account at example.test; Windows 11. The Understanding was enriched by a PUT of the account's own saved game through the page (all actions, all items with the campfire, all creatures, four trees), because a new game holds one tile; `knowledgeSeen` was set low to get "nowe" and the dots, and reset once more to reach the first-entering state.

| Case | By what | Verdict |
|---|---|---|
| 1280x720, no touch: the card beside the grid in each tab (Czynności, Przedmioty, Stworzenia) | browser, DOM readings | passed: card 380 px wide at the right, grid 856 px with 6 columns, no overflow of the card; first tile framed `accent` 2 px (rgb 232,168,56), card of it shown at entering of each tab |
| each kind of thing: action, item, campfire, creature | browser | passed: Eksploruj/Zbierz (Czas), patyk (Skąd + base values), ognisko (with plaque "nowe", Skąd, base values), wilk (Skąd, Łup); screenshot of the campfire card looked right |
| click on another tile picks it; a second click changes nothing | browser | passed in all three tabs (state identical before and after the second click) |
| re-entering a tab: first tile again | browser | passed (see own-work check) |
| card stuck under the bar while the grid scrolls | browser at 1280x300, scrollY 0/60/100/140 | passed: card top 68 px at the bar's 56 px bottom (gap 12 px); the bar's measured height, 56 px, equals `--knowledge-bar-height` (52 + 4) |
| 360x740 with touch: no tile framed, no card, no sheet before a touch; 3 columns | browser | passed |
| touch on a tile: sheet from the bottom, `panel`, 1 px `accent` frame at the top, no shadow, transparent layer over the whole screen, only that tile framed | browser | passed (`box-shadow: none`, layer rgba(0,0,0,0) 360x740, sheet bottom 740) |
| sheet height at most 80 % of the window; content scrolls in it | browser at 740 and at 300 px high | passed: 217/347 px of 740; 240 px = 80 % of 300, content 294 > 187 and scrolling inside, `✕` 48x48 in place |
| closings: `✕`, Escape, touch on the layer, second touch of the open tile (at the tile's coordinates, which the layer takes), touch on another tile while open, touch on a tab while open, page scroll, scroll inside the sheet (must not close) | browser | passed: each closes (scroll inside does not); no tile framed after; a touch on a tab while open only closed the sheet |
| focus after the sheet closes; after a change of tab | browser | passed: the tile that opened it holds the focus after `✕`, Escape and the layer; after a tap on a tab the tab keeps it |
| change of width across 1280 px with a sheet open: to 1400 and back to 360 | browser | passed: sheet closes, tile touched last stands picked with its card beside the grid; back to phone: no card, no sheet, no tile framed |
| first-entering state at 360 px (tabs with dots, "nowe" on tiles, first tab with something new) and the phone measurement | browser, `phone-measure` of loop2-play | passed: no scroll to the side, no control under 48 px, with and without the sheet; the lists of "content wider than its box" and "outside the window" hold only the bar of tabs (4 px room for focus ring; 4 tabs scroll sideways inside their frame, by design) |
| plaque "nowe" in the card (computer and sheet) | browser + test | passed |
| side observation | | the facts of a card in the 380 px card are set by the shared `ThingDetails` as a narrow second column ("Bazowo, bez wprawy i umiejętności" value column breaks into many short lines, see the campfire card); not this slice's file; the console showed 1 error on the login page of the first load (before login) that I did not diagnose |

Left to a later slice: none of the requirements of the slice; the six D-416 citation errors of the foundation check stay as the handoff says (now two remain, both in `knowledge-lines.test.mjs`).
Not checked: the card beside the grid in a window between 1280 and about 1400 px wide with very long facts (only 1280 and 1400 tried); the real mouse hover and keyboard walk (Tab / Enter on tiles); Firefox. Errors outside the task's scope: none found besides the side observation.

## Choices
1. The tab infers the thing of a tile from its key (`knowledge-kind-tab.tsx`, `cardThing`): `campfire`, else a key of `ACTIONS`, `ITEMS`, `CREATURES`. I checked in the data that the three lists share no key and that the campfire's id is in none. Rejected: a `kind` prop from the view (`knowledge-view.tsx` is not in my *Change*). Cost if wrong: a new thing whose id repeats across lists would show the wrong card; a test or a `kind` prop would be the fix.
2. "First tile at each entering": the view keeps one tab instance when the player changes between kinds, so the tab resets its pick when the kind of its first tile changes (render-time reset, the React way). Rejected: `key={current.kind}` in the view, which is simpler but outside my *Change*. Cost if wrong: two tabs whose first tiles are of one kind would not reset (cannot happen: each kind has its own tab).
3. Width of the card: `var(--map-side-column-width)` (380 px; the same mockup value, `mapy.html` line 102 and `wiedza.html` line 64). Rejected: a new token `--knowledge-card-width` in `tokens.css` (outside my *Change*, and a token needs its source settled with the human). Cost if wrong: a change of the map column's width would silently change the card's.
4. The bar's height for sticking: `--knowledge-bar-height: calc(var(--tab-height) + var(--space-xs))` in `knowledge-screen.css`, the same sum `styles.css` gives as `--tab-bar-height` in the phone layout only (nothing defines it for the computer layout); measured equal (56 px). Cost if wrong: if the bar's makeup changes, the two sums drift.
5. A sheet and the card beside the grid are two separate renderings of `KnowledgeCard` (not one moved element); only one stands at a time.

## Questions (none blocking; with the answer I recommend)
1. Add a token `--knowledge-card-width: 380px` to `tokens.css` and read it from the rule of the card? Recommended: yes, in the orchestrator's next step of the foundation (a one-line change with the mockup line as its source), then the rule takes `var(--knowledge-card-width)`.
2. Define `--tab-bar-height` for the computer layout in `styles.css` too, so the tab need not keep its own sum? Recommended: yes, later; no slice needs it now.

## Reach beyond the dispatch
- `foundations/decisions.md`, D-416 (whole), D-535 (whole) found by heading, to quote their sentences in test lines; D-534 and D-499 found and read in part (first 12 lines of D-499) to check the accent rule. Why: the dispatch gives the decisions' identifiers only through the plan's "Foundation entries, rows 5, 11, 12", which carry no text.
- `.runs/task-cycles/wiedza/task.md` lines 30-32, 120-125 and 160-162 as named; and `.runs/ui-makiety/wiedza.html` lines 55-100 (mockup of the codex) for the card's look.
- `guidelines/coding.md` read lines 1-260 only; `src/browser/tokens.css`, `styles.css` (tab bar, `.card`, thing tile) and `item-details.css` (head) in parts; the `loop2-play` skill whole for sections named.

## Other places that state what changed
Searched (any whitespace between words, over git-listed files, `.the-way` left out) for: "does nothing yet", "not yet drawn", "brings no card", "no card exists", "Slice 19", and for the names `knowledge-kind-tab`, `knowledge-card-beside`, `knowledge-kind-body`.
- Found and changed: the old case "a click on a tile changes nothing while no card exists yet" and the top comments of `knowledge-kind-tab.tsx` and of `tests/view/knowledge-kind-tab.test.mjs`, which said a click does nothing yet; rewritten in the files of my *Change*.
- Named, not changed (outside my *Change*): `src/browser/view/knowledge-view.tsx:3-6` says the content under the bar is "the grid of a kind, or the skill trees"; it now also holds the card of the tile picked (a small wording gap). `src/browser/view/knowledge-card.tsx:5-6` says "the window around it stands with the screen that shows it", which is still true.
- Repeated code taken over: none (the phone/computer layout hook is new; `OverScreen` and `phoneLayout` are used as they are).

## Unread material
- `guidelines/coding.md`: lines 261-432 not read (logging, other kinds); `guidelines/styleguide-browser-view.md` read only at the rules named (`No value in place of a design token`, `The screen Wiedza`, a few sections by search), not whole; `guidelines/coding-browser-module.md` and `guidelines/testing.md` read whole.
- `.the-way/product-guidelines/reading.md` not opened; Foundation entries "rows 1, 5, 11, 12" read through the task's text of those rows (the handoff gave rows 1, 2, 4, 5 and the plan text), `foundations/invariants.md` (`understanding-order`) not read (no order is changed).
- `.claude/skills/loop2-play/SKILL.md` lines 281-598 not read (screenshots, console save, other topics).

## Searches not found or unclear
- The handoff names "Foundation entries, rows 5, 11 and 12" for decision lines in the tests; rows 11 and 12 of the task's *Settlements to record* are the guideline and the foundation-change rows, not decisions with sentences to quote. I quoted D-416 and D-535 (and D-503 for the closings) instead. Unclear which sentences the plan meant for the sheet's closings by the layer, the scroll and the 1280 px change: no decision sentence found says them; they stand in the module comment of `over-screen.tsx` and the task, so those cases carry no `decision:` line.
- No token for the card's 380 px width and no custom property for the bar's height in the computer layout (choices 3 and 4).

## Working copies
`.runs/executor-19/` (scripts, screenshots, JSON of the Understanding, log of `npm run local`) and `.playwright-cli/` stood in the worktree root; both removed. The local game start is stopped (`npm run local:stop`, 1 start); the browser is closed. Its database stays under `.runs/local-start/` (ignored, as the skill says).
