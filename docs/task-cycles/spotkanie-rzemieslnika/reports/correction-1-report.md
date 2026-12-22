# Correction 1 after the human's remarks

**Status:** done

**Commit:** `8eb90e6e` — `fix: :lipstick: give the three cards of a character without nature energy equal width on the computer` (on `task/spotkanie-rzemieslnika`, base `1d9176f5`, not pushed).

**Files changed**

| File | Added | Removed |
|---|---|---|
| `src/browser/run-screen.css` | 5 | 5 |
| `tests/view/body-row-archetype.test.mjs` | 14 | 0 |

## The remarks, as made

1. **Cap colour stays light brown.** Changes nothing; nothing done. Moving it in the description from the questions to the settled matters is the request's text, not part of this handoff.
2. **Two cases in a real browser.** Both hold; nothing changed for them (below).
3. **Craftsman's health card 4 px wider.** Fixed: `.body-cells.three > .body-cell-pair:first-child` has `flex: 2 1 var(--space-s)` in place of `flex: 2 1 0`. The pair of two starts from the gap it holds and takes two shares of the rest to health's one. The comment above the rules says so now. The mage's cards are not touched by the rule.
4. **Part of the decisions read only in changed lines.** Changes nothing; nothing done.

## Case a: the meeting with reduced motion on — holds

- `page.emulateMedia({ reducedMotion: "reduce" })` before the account was made and before any run; `matchMedia("(prefers-reduced-motion: reduce)")` read `true` at the start of the run, at the stop and at every sample after it.
- Chromium (Playwright CLI) on `npm run local`, `https://127.0.0.1:50209`, 1280 x 720. Account `agent@example.test`. State composed: a mage "Agent", Las — głębiej solved, a program "explore, then wander", sent by `PUT /api/saved-game`; the run on Zbocze started with "Wejdź jako Agent".
- At minute 20 the run stopped with "Poznano: rzemieślnik"; the craftsman stood in the scene right of the mage (screenshot below, taken after closing the tutorial hint "Odkrycie").
- After "Wznów": the clock ran 22, 25, 28, 31, 34; only the mage was in the scene (no `.scene-figure`). The mage stood until "Wędruj" was discovered at minute 34, which stopped the run (with the hint "Postać marznie"); after "Wznów" the clock ran 36 to 58 and the mage moved on the map drawing from tile (3, 0) to (2, 1) at minute 42.
- The 300 ms for which the departing craftsman stands still under reduced motion was not timed; the first reading, 3 s after "Wznów", showed him gone.

Screenshot (only the test character "Agent" is visible, no address):
![The meeting on Zbocze with reduced motion on: the craftsman beside the mage](https://github.com/mariusznazar/screenshots/blob/8433561d3d7381ed70048a9cbc8df7f69a516865/loop2/spotkanie-rzemieslnika/correction-1-reduced-motion.png?raw=true)

## Case b: a second run of Zbocze after the meeting — holds

- Same game, after "Zakończ" of the meeting run: Mapy, Zbocze, "Wejdź jako Agent", 4x to minute 23.
- The entrance of this run was tile (3, 4) (the entrance of Zbocze differs from run to run). It was explored ("Wprawa w tym przejściu: Eksploracja +1") and carried `herbs-bundle` alone; the drawing's markup held no `anvil` anywhere. No "Poznano: rzemieślnik", no craftsman in the scene.

## Measured widths (CSS px, map runs on Las, Skraj lasu and Zbocze)

| Page area | Character | Cards |
|---|---|---|
| 1280 | craftsman "Kowal" | Temperatura 230, Sytość 230, Zdrowie 230, one line |
| 1600 | craftsman | 230, 230, 230 |
| 1280 | mage "Agent" | 170.5, 170.5, 170.5, 170.5 (the same before and after: the rule is for `.three`) |
| 360 | craftsman | Temperatura 168 x 73.38 and Sytość 168 x 73.38 on one line, Zdrowie 344 x 50.19 under them; no side scroll |
| 360 | mage | two lines of two, each 168 wide (73.38 and 50.19 high) |

At 360 the craftsman's row was measured again with the old rule injected into the page: the same boxes and positions, so the phone layout is as before. These 360 measurements used a resized window without touch; no tap was needed, since no control changed.

The craftsman was made through "+ nowa postać", "Rzemieślnik", after the meeting.

The console saved at the end (`.runs/checks/correction-1-console.txt`, `correction-1-console-files.txt`) holds no line with `uncaught` or `saved-game-load`. The game was stopped (`npm run local:stop`, "Local starts stopped: 1") and the browser closed.

## Checks

| Check | Result |
|---|---|
| New case, before the CSS change: `node --test tests/view/body-row-archetype.test.mjs` | exit 1: `expected "2 1 var(--space-s)", got "2 1 0px"`, 3 pass, 1 fail |
| After the change: `node --test tests/view/body-row*.test.mjs tests/view/world-look.test.mjs` | exit 0, 75 pass |
| The view tests that read the stylesheets or the styleguide by name (character-parts, condition-window, end-window-lines, item-details, maps-record, over-screen, region-strip*, resurrection-plaque, run-header-look, scene-frost-contrast, shared-controls, run-screen-phone-look) | exit 0, 331 pass |
| All 44 `tests/**/*.test.mjs` that import `game-stylesheets` or name `run-screen.css` (run after the commit, no edit since) | exit 0, 943 pass |
| `python -B tests/invariants/test_browser_view_focus_outline.py`, `..._token_values.py`, `test_design_token_contrast.py`, `test_design_token_sources.py` | exit 0 each (3, 4, 5, 2 tests) |
| `npm run build` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npx prettier --check` on the two files | exit 0 |

Not run: the full `npm test` and `progression` (handoff); `eslint` alone on the test file (not on the handoff's list). No check ran longer than a minute or so.

**Own-work check.** Requirement most likely unmet: equal widths in the laid-out page, which the jsdom case cannot show (it reads the declaration). Check: the browser measurement above; 230 / 230 / 230.

## Choices

- `flex-basis` equal to the gap, over making the two pair wrappers `display: contents` or laying the row out as a grid: the smaller change, and the phone rules stay untouched. Cost if wrong: the basis and the pair's `gap` must stay the same token; the new case reads both.
- The new case asserts the declaration, as `world-look.test.mjs` does for the four cards: jsdom lays nothing out. Cost: another correct way of laying the row out would have to change the case.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/testing.md` (AGENTS.md asks for them before changing code and tests).
- `.claude/skills/loop2-play/compose-state.mjs` and `reports/executor-21-compose-zbocze.mjs`, `executor-21-report.md`: how to compose a state that meets the craftsman.
- `tests/view/stylesheet-rules.mjs`, `world-look.test.mjs`, `body-row-archetype.test.mjs`.

## Working copies

- `.runs/correction-1/` (composer, state document, send script, the clone of `mariusznazar/screenshots`): removed.
- `.playwright-cli/`: removed.
- `.runs/checks/correction-1-console*.txt`: kept until the cycle ends, as the skill `loop2-play` gives.
- The screenshot is commit `8433561d3d7381ed70048a9cbc8df7f69a516865` on the branch `loop2/spotkanie-rzemieslnika` of `github.com/mariusznazar/screenshots`, one file.

## Other places that state what changed

- Searched the tracked files (without `.the-way`) for `two thirds`, `dwie trzecie`, `2 1 0`, `trzy karty`, `three cards/cells`, and the styleguide for the body row. Changed: the comment in `src/browser/run-screen.css`. Read and left, still true: the comment in `src/browser/view/body-row-cells.tsx` ("the width of its two cells"), the header of `tests/view/body-row-archetype.test.mjs`, and `guidelines/styleguide-browser-view.md`, section "The screen of a map run" (three cards in one line evenly; "każda para bierze tyle szerokości, ile ma kart").

## Defects left uncorrected

none

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-905 (roles, general rules up to "Two layouts"), 906-1069 (the rest of that rule, scrolling, touch, both layouts) and "The screen of a map run" (1683-1724). Not read: lines 1070-1682 and 1725-1765 (buttons and tabs, bars, menus, hints, the other screens, the list of accounts, examples), except single lines a search showed.
- `cycle.md`: not read, as the handoff says.

## Searches not found or unclear

- The handoff names `.claude/skills/loop2-play/SKILL.md` for composing a state; its composer makes a mage who has no way to Zbocze, so a composer of its own was written from executor 21's.
