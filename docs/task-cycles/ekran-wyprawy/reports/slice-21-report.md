done with concerns

# Slice 21 report — the look of the backpack, the gear and the drawing of the map

Base: `45820993`. Commit: `48d0aa45` on `task/ekran-wyprawy` (no push of the branch). Tree clean after it.

## Files changed

- `src/browser/run-screen.css` +66 −1: the block "backpack with the gear and the drawing" replaces the two old rules `.world-drawing` and `.tile-line` at the end of the file.
- `tests/view/world-goods-look.test.mjs` +308 (new).

## What the change does (CSS only)

- `.world-goods`: grid `minmax(0, 1fr) 220px`, gap `--space-m`, margin-top `--space-m`; phone block `@media (width < 1280px)` one column `minmax(0, 1fr)`. The cards stretch to the taller one (mock-up grid has no `align-items`).
- `.world-pack`, `.world-map`: framed blocks (`--frame-width solid --divider`, `--radius-card`, padding `--dense-card-padding`, `panel` + `text`, `min-width: 0`), no `card` class.
- `.item-badges`: flex, wrap, gap `--item-badge-gap`. `.world-goods .part-name`: margin-bottom `--space-xs`; the second name of the pack gets margin-top `--space-m`. `.gear-nothing`: margin 0, `text`.
- `.world-drawing .terrain-drawing`: `margin-inline: auto` (a narrower drawing stands in the middle). `.tile-line`: centred, as the mock-up (line 225).
- Not touched: left column `706px minmax(0, 1fr)`, `.item-badge` (styles.css), `.part-name` (styles.css), `.terrain-drawing` (`max-width: 100%`, `height: auto`).

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/world-goods-look.test.mjs` (first run, before the CSS: 5 of 6 cases failed on assertions, for the expected reasons; the 6th, a guard of the left column, passed at once) | 1 |
| `npm test -- tests/view/world-goods-look.test.mjs` (after) | 0 |
| `npm test -- tests/view/world-goods.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npx eslint tests/view/world-goods-look.test.mjs` | 0 |
| `npx prettier --check src/browser/run-screen.css tests/view/world-goods-look.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (first run: 4 errors, the quotations of my `decision:` lines were not binding sentences of D-311; fixed by quoting the whole sentence "The world shows all its parts at once…", then 0 errors) |
| extra: `npm test -- tests/view/world-look.test.mjs`, `npm test -- tests/view/run-screen-phone.test.mjs` | 0, 0 |

No test outside my Change broke; no failing test, so no base measurement needed. The full gate was not run (held back).

## Own-work check (WAY-164)

Requirement most likely missed: "the drawing shrinks evenly in a 220 px column and nothing is cut; badges with long wear words break inside their column and nothing scrolls to the side, also at 360 px". Check: the real game in Chromium, state composed with a club in the main hand (`Tłuk — 14/20 ciosów, 12 obrażeń`), two toporki and a bandage in pockets, a backpack of four kinds, on „Las — matecznik”, 28 of 36 tiles revealed. Result 1280 × 720: cards 440 px + 220 px + gap 12 = 672 px, equal height 284; drawing 186 × 158 from 278.2 × 236 (67 %, as the task counted); `scrollWidth` = `clientWidth` = 1280. Result 360 px with touch: `scrollsToTheSide` false, the club badge broke into two lines inside its card (34..326 px, card inner edge 326), every other badge inside; nothing of my elements in `contentWiderThanItsBox` or `outsideTheWindow`.

## The walk (walkthrough.md)

The change alters what a user sees, so the walk was done. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` (the HTTPS address printed at start), made-up account at `example.test`, composed state sent by `PUT /api/saved-game` as `loop2-play` gives (working copy `.runs/slice-21/compose.mjs`, validated by `loadSavedGame`). 1280 × 720 with the ordinary session (no touch); 360 × 740 with `.playwright/cli.phone.config.json` (touch 1, `phone` true), tab „Plecak” picked by tap.

What I did not check: the page areas between 360 and 1280 px (1100 px etc.), Firefox and Edge, a map of 4 or 5 tiles wide (only the 6-wide „Las — matecznik”), the hover over a tile and a tap on a tile of the drawing (not changed by me), long names of the gear beyond the club and toporki, a classic scrollbar. Side observation: the game opens a hint frame over the body row at the first view of the screen (not mine).

| Case | By what | Verdict |
|---|---|---|
| Computer: backpack + gear left, drawing right in a 220 px column, the left column of the screen 706 px, the program 526 px | 1280 × 720, `getBoundingClientRect` | passes: cards at x 33/485, widths 440/220, areas 706/526 |
| Computer: heading „Plecak 11/15” over the badges, one badge per kind „n × name”, „Wyposażenie” with the main hand first, then pockets, each toporek on its own, „Rysunek mapy” over the drawing, the three at 13 px `text-label` with no belt | same + screenshot | passes (names read `Plecak 11/15`, `Wyposażenie`, `Rysunek mapy`); screenshot looked at |
| Computer: badges break into rows within their column, none crosses its card | same | passes: the 4th backpack badge wrapped to row 2; the three long gear badges (310, 286, 288 px) stand one per row inside the 406 px of the card |
| Computer: the drawing of „Las — matecznik” (6 tiles) shrinks evenly to 186 px, the line of a tile under it | same + element screenshot | passes as to size (186 × 158 of 278.2 × 236 = 67 %, as the task counted); the line of the tile wraps to two lines, centred |
| Computer: the icons of the six-wide drawing recognisable | screenshot at 1x, my reading | stick, berry bush and moss are told apart on tiles with one or two icons; on tiles with three the glyphs crowd but each stays distinct; the fibre icon is the smallest to read. This is my reading of a picture, not a measurement; the human should look at `slice21-drawing-six-wide.png` |
| Phone 360: the two cards one under the other, the badges breaking in the card, the drawing at its own 278 px (the card holds 292) | 360 × 740, tap on „Plecak”, measure of `loop2-play` | passes: cards 318 px wide at y 847 and 1153; the club badge broke into two lines |
| Phone 360: nothing scrolls to the side, nothing crosses its frame, controls ≥ 48 px | `phone-measure.js` | `scrollsToTheSide` false; `controlsSmallerThan48` empty; `contentWiderThanItsBox` lists only the known `div.world-area`/`div.now-frame` 330 > 318 (the scene's place, documented in the skill), `div.scene-sheet` and `div.tab-bar` 322 > 318 (the bar of tabs scrolls in its frame, allowed); `outsideTheWindow` lists only the scene's `img` |
| Phone 360: the table of revealed tiles under the drawing | same + screenshot | does NOT fall as the task words it: the table is under the drawing, but the program card with the tab bar „Program / Kronika / Plecak” stands between them (drawing at y 1188–1424, bar, table from y 1649). This is the structure of Slice 20 (the bar is in the program area; the table is in the area under it), not a CSS matter; see Questions |
| side observation | — | console of the check: 2 lines, no `uncaught`; a screenshot of the console is `.runs/checks/slice21-console.txt` |

What fell wrong and what I corrected: the cards first stood at their own heights (`align-items: start`, 284 px and 239 px); I set them to stretch like the mock-up's grid and re-walked (both 284 px). No test for it (a look no assertion of mine reads; a break is not a bug of behaviour). Left to a later slice: none named in my section.

Screenshots shown (repository `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `2362ce1dbfd616b5ef41f63599850efbc296ae34`, nothing in this repository):

- ![goods at 1280 px](https://github.com/mariusznazar/screenshots/blob/2362ce1dbfd616b5ef41f63599850efbc296ae34/loop2/ekran-wyprawy/slice21-goods-1280.png?raw=true)
- ![drawing of Las — matecznik, six tiles wide, at 186 px](https://github.com/mariusznazar/screenshots/blob/2362ce1dbfd616b5ef41f63599850efbc296ae34/loop2/ekran-wyprawy/slice21-drawing-six-wide.png?raw=true)
- ![goods at 360 px, one card under the other](https://github.com/mariusznazar/screenshots/blob/2362ce1dbfd616b5ef41f63599850efbc296ae34/loop2/ekran-wyprawy/slice21-goods-phone-360.png?raw=true)

(The 1280 px screenshot shows the first-view hint over the body row and the scene paused with no rule; the character has no rules, the state is composed.)

## Choices made

- **Cards without a `card` class.** The task and the plan say "two cards"; the styleguide ("no card in a card") and the comment in `world-area.tsx` say the world is a card already. I framed the two sections in `divider` with the card radius and padding and gave them no `card` class, as the cells of the body row are bordered blocks in the card. Rejected: the `card` class (needs a change of `world-area.tsx`, outside my Change, and puts a card in a card); no frame (the task asks for cards beside each other, the mock-up has them framed). Cost if wrong: a frame to remove in one rule.
- Padding `var(--dense-card-padding)` (16 px / 12 px on the phone), so the drawing column is 220 − 2 × 16 − 2 × 1 = 186 px as the task counts. Rejected: `--card-padding` (20 px).
- Gaps under headings `--space-xs` and before „Wyposażenie” `--space-m`: the mock-up's 6 px and 10 px are not steps of the scale. Rejected: new tokens.
- `.tile-line` centred and the drawing centred, as the mock-up (line 225); the task is silent.
- The `gear-nothing` „nic” in `text`, size of the text (task: „nic” is the content of the part).

## Cases of the test and what each catches

Six cases in `tests/view/world-goods-look.test.mjs`: the grid of the two cards and its phone column (catches a column of another width, the cards in the other order, two columns kept on a phone); the frame of each card (no frame, another role, another padding); the badges wrapping and a long wear breaking inside its badge (catches `nowrap`, an ellipsis, a fixed height, `overflow-x` auto or scroll anywhere); the three names of parts (a belt, another colour or size, no step of the scale); the drawing's `max-width`, `height: auto`, centring and the centred line of a tile; a guard of the left column 706 px. Two `decision:` lines of D-311 (the whole sentence "The world shows all its parts at once, from the top…"). Mutation in my head: `220px` → `200px` fails case 1; dropping `flex-wrap` fails case 3; a `white-space: nowrap` on the badge fails case 3; each caught. Not caught by a test: the equal height of the cards and the 186 px (the walk's).

## Other places that state what changed

Searched the repository (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`) for `world-goods|world-pack|world-map|world-drawing|tile-line|gear-nothing|item-badges`. Found only the component `src/browser/view/world-area.tsx` (class names; its comment already says "the first with the backpack and the gear … the second with the drawing of the game map", true after my change, "carry no `card` class" still true), the tests `tests/view/world-goods.test.mjs`, `world-area.test.mjs`, `run-screen-phone.test.mjs` (structure, unchanged and passing) and `tests/invariants/test_terrain_drawing_numbers.py` (an unrelated `aria-labelledby` string). Nothing states the old look (`.world-drawing { margin-top }`, `.tile-line` left-aligned). `none` to change.

Code taken over: my test copies the helpers `rulesUnder` and `declared` of `tests/view/world-look.test.mjs` (the plan names no shared helper). The repository already holds other, differently shaped copies of this stylesheet-reading helper: `tests/view/body-row-motion.test.mjs:95` (`rulesUnder`), `tests/view/character-gear-pick.test.mjs:385`, `tests/view/character-gear.test.mjs:894`, `tests/view/character-screen.test.mjs:167`, `tests/view/condition-window.test.mjs:196`, `tests/view/end-window.test.mjs:170`, `tests/view/over-screen.test.mjs:746` (`declared`), `tests/view/hints-maps-screen.test.mjs:121` and `tests/view/map-page.test.mjs:121` (`declaredBy`). Not merged: the files lie outside my Change, and the copies differ (some take a sheet, some a selector, one reads a media setting). Named for the orchestrator: a shared helper in `tests/view/` would merge them; my copy is the one of `world-look.test.mjs` word for word except that `declared` here has the same signature.

## Questions and concerns (none stops the slice)

1. The phone „Plecak” tab: the table of revealed tiles stands under the drawing but behind the program card with the bar of tabs (Slice 20's structure). The task (point 10/12 as the plan words it) wants the table "under the drawing" inside „Plecak”. Recommended: leave it, since the tab bar must stay at the top of the tabs and the order world, program, tabs is D-282/D-311; if the human wants the table right under the drawing, the structure of `run-screen.tsx` has to change in a later slice. Needs the orchestrator's decision.
2. "Cards" vs "no card in a card": see Choices. Recommended: keep as done.

## Reaches beyond the dispatch

- Read `src/browser/styles.css` ranges 270–350, 340–410, 1445–1510, 1780–1830 (the card, `.part-name`, `.item-badge`, `.terrain-drawing`), `src/browser/run-screen.css` 610–665, 836–900, 2200–2257 (the world's frame, body row, old rules), `src/browser/view/world-area.tsx` and `tabs-area.tsx`, `src/browser/view/run-screen.tsx` 330–420, `tests/view/world-look.test.mjs`, `tests/view/world-goods.test.mjs` 1–200, `tests/view/game-stylesheets.mjs`, `tests/invariants/test_browser_view_token_values.py` 1–60, `.claude/skills/loop2-play/compose-state.mjs`, `tests/sim/understanding-fixture.mjs`, `src/browser/tokens.css` (space and card tokens), `maps.ts` (`forestLair`): to place the rules, to copy the pattern of a look test and to compose the state. D-311 I read whole.

## Unread material

- `src/browser/run-screen.css:220-241` and `:793-803` read (they hold the trip-result lines and the rows „Teraz”/„Potem” in the phone layout; both are context only). Everything the handoff names was read; the guideline files `guidelines/styleguide-browser-view.md`, `coding.md`, `coding-browser-module.md`, `testing.md` and `src/browser/AGENTS.md` whole. `.claude/skills/loop2-play/SKILL.md` was read in full except lines 626 on (none exist). `ui_check.md` and `walkthrough.md` whole.
- The mock-up read at lines 36–40, 88–94, 136, 208–226, 250–256 of `przejscie.html`.

## Searches not found or unclear

- The plan says "the table of revealed tiles under the drawing" in the phone layout; the code holds it in another area behind the tab bar (Questions 1).
- The plan and the task say "cards" for the two parts while `world-area.tsx` says they carry no card class (Choices).
- The `decision:` quotation rule (a quotation must begin a sentence of the entry and stand in a binding sentence, not in *Verification*) is not in the files I read for the method; I found it by the foundation check failing.

## Working copies

All removed before returning: `.runs/slice-21/` (compose script, enter script, local-start log) — removed; `.playwright-cli/` (state files, screenshots, measure script) — removed; `.runs/screenshots/` (clone of the screenshots repository) — removed; my output files `.runs/slice-21-*.txt` and `.runs/s21-*.txt` — removed; the local start stopped (`npm run local:stop`, 1 stopped), the browser closed. Left: `.runs/checks/slice21-console.txt` (the saved console of the check, as the skill says it stays until the end of the cycle; no line of the game's own failure).
