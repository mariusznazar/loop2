done with concerns

# Slice 7 report — ekran-wyprawy

Base: 99b9da7d. Commit: e46f243b (one commit, task branch, no push of the task branch).

## Files changed (added/removed lines)

- `src/browser/styles.css` 66/15
- `src/browser/kitchen-sink/run-control-samples.tsx` 42/4
- `src/browser/kitchen-sink/card-samples.tsx` 5/2
- `tests/view/shared-controls.test.mjs` 2/2 (outside the slice's *Change*, see Concerns)
- `tests/view/body-row-cells.test.mjs` 11/11 (outside the slice's *Change*, see Concerns)

What the stylesheet now does: `.button.value-cell` is a card (padding `--space-s` / `--body-card-padding-inline`, gap `--body-card-gap`, no own background, frame as before in `control-border`); `.value-cell-number` in `text-strong` at `--font-size-body`; bar and scale `calc(var(--bar-width) * 3)` high, track in `highlight`, `border-radius: calc(var(--bar-width) * 1.5)` and `overflow: hidden` on `.value-cell-bar`; `.button.filter-pill` frame named `control-border`, `.button.filter-pill.selected` frame and (when not disabled) text in `selected`; `.tab-description` in `text-secondary` (also `text-disabled` while the tab is disabled); in the phone block `.tabs > .button.tab, .tab-bar.dense .button.tab { height: var(--touch-target-min) }`; new shared class `.part-name` (13 px `--font-size-label`, `text-label`, no belt, margin 0). Kitchen-sink: two rows of tabs with a description (unchosen with description; chosen with counter and description) in `run-control-samples.tsx`, and `part-name` in the card sample.

## Checks (command, exit code)

Failing run on the slice base (Slice 4's cases): `npm test -- tests/view/shared-controls.test.mjs` exit 1 on the base, 5 failures (bar three times thick, card, filter pill, tab description, tab one height).

After the change:
- `npm test -- tests/view/shared-controls.test.mjs` exit 0 (171 pass)
- `npm test -- tests/view/body-row-cells.test.mjs` exit 0
- `npm test -- tests/view/tabs-area.test.mjs` exit 0
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py` exit 0
- `npx eslint src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/card-samples.tsx` exit 0
- `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/card-samples.tsx` exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 0 (0 errors)
- Extra: `npm test -- tests/view/{body-row-motion,end-window,knowledge-screen,rule-editor,trip-plan}.test.mjs` all exit 0 (they mention the classes I touched).
- Not run: the full gate (`npm test` with no file), held back by the handoff.

Two tests failed after my first edit and passed after the second (both runs): `shared-controls` "a picked filter pill…" exit 1 (frame of an unpicked pill read as the shorthand `var(--frame-width) solid var(--control-border)`, the case wants `var(--control-border)`), then exit 0 once `.button.filter-pill` named `border-color: var(--control-border)` (and `.selected` names its own `selected`, since the pill rule comes later than `.button.selected` and would otherwise override it). `body-row-cells` "only the number below its threshold…" exit 1 (number now `text-strong`), then exit 0 after the test followed the requirement.

## Tests changed (not in the *Change* list, named cause)

- `tests/view/shared-controls.test.mjs` case "the health cell is a button of the kind of a cell of the body row…": expected padding-top `var(--space-2xs)` → `var(--space-s)`, padding-left `var(--space-s)` → `var(--body-card-padding-inline)`. Cause: To do 8 / Settlements row 14 (card padding); the case compares the health and satiety cells with each other and with the old literals. It passed on the base and fails after the change if untouched.
- `tests/view/body-row-cells.test.mjs` case "only the number below its threshold stands in danger…": the expected role of a number not in danger `text` → `text-strong` (To do 8, projected D-40). Its quoted `decision: D-178` sentence ("in the role `text` at every value of the energy") is now stale in wording; I did not touch the decision.

## Own-work check (WAY-164)

Requirement most likely missed: the body-row card keeps the heights of health and energy cards "as today" (cards with a note beside them) and the bar/scale thickness change does not break the temperature scale; and a tab keeps one height with a counter and without in the phone layout without clipping. Checks: in Chrome at 1280 x 720 the four cards were all 73.4 px high, bars 6 px, radius 3 px on bar tracks, temperature scale 6 px (`radius 0`, scale zones unchanged); at 360 px touch the cards stand two by two (155 px wide), pair partners equal height (73.4 / 73.4 and 50.2 / 50.2). For the tab I injected a `.tab-counter` into the Kronika tab at 360 px: height 48 before and after, content 46 in a 46 px client box (fits); with a counter plus a description the content is 59 px, so a description on a phone tab would clip. The task puts descriptions only under the computer tabs (To do 14), which have no fixed height; so no failure, but the limit is real (see Concerns).

## Walk (walkthrough.md)

Altered what a user sees: yes. Where: Chrome via Playwright CLI, `https://127.0.0.1:<port>` of `npm run local` in this worktree, 1280 x 720 without touch and 360 x 740 with touch (`.playwright/cli.phone.config.json`). Made-up account at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| Body row stands as four cards, number in `text-strong` 15 px, name `text-label` 13 px, note `text-secondary` 13 px, frame `control-border`, no background (To do 8) | computed styles read by `eval`, desktop and phone | right: numbers rgb(251,244,234) = `--text-strong`, names rgb(163,145,124), notes rgb(184,169,150), no background |
| Card padding 8 / 10 px, gap 5 px | computed styles | right |
| Bars 6 px, ends rounded 3 px, track `highlight` | computed styles | right; the temperature scale is 6 px and keeps its unrounded zones |
| Two rows of two on the phone; health and energy equal height to their partner | box measurements at 360 px | right |
| Cards in a running state and a paused state | desktop minute 13 to 25 running, phone paused | right |
| Cards in an alarm state (number in `danger`), after a blow, with temperature frames | not walked: needs a long run or a composed state | unchecked; the number role in `danger` is covered by the `body-row-cells` case, the frames by an unchanged rule |
| Filter pills: picked one text and frame in `selected`, others `control-border` and `text` (To do 11) | computed styles and a tap on "Odkrycia" at 360 px | right (`selected` and `text-strong` hold the same value `#fbf4ea`, so the picked pill looks the same white as before; the difference is in the role, not in the hue) |
| Phone: nothing scrolls to the side, nothing under 48 px beyond the known cases | `phone-measure.js` at 360 px | `scrollsToTheSide` false; the lists hold only the known items of the skill (`world-area`, `tab-bar` 4 px) plus the sprite `scene-sheet` and the collapser "Zwiń grupę" 40 px (own touch field, not mine) |
| Description under a tab, name of a part over a part | page of all states built by the test (`test_application_build_kitchen_sink`); not looked at in a browser | unchecked in a browser (the page needs `npm run kitchen-sink`; not run); the game has no description or part name yet (Slices 12 to 13) |
| Side observation | — | the `Kronika` tab has no counter yet and `Teren` no description (later slices); console had one error on the login page (a 401 of the first load, I did not diagnose it) |

Screenshots (made-up account, no address visible), pushed to `github.com/mariusznazar/screenshots`, commit `82851c1b9903c3ed7495304565a3db826875858c`, branch `loop2/ekran-wyprawy`:
- `![the body row as cards, computer layout](https://github.com/mariusznazar/screenshots/blob/82851c1b9903c3ed7495304565a3db826875858c/loop2/ekran-wyprawy/slice-7-body-cards-desktop.png?raw=true)`
- `![the body row as two rows of two, phone layout](https://github.com/mariusznazar/screenshots/blob/82851c1b9903c3ed7495304565a3db826875858c/loop2/ekran-wyprawy/slice-7-body-cards-phone.png?raw=true)`
- `![the filters of the chronicle, picked one, phone layout](https://github.com/mariusznazar/screenshots/blob/82851c1b9903c3ed7495304565a3db826875858c/loop2/ekran-wyprawy/slice-7-filters-phone.png?raw=true)`

Left to later slices: the counter "+{n} nowe" and the description "tabela odkrytych kafelków" in the game's tabs (points 13, 14, 17), the names over the pack, the gear and the map drawing (point 15, Slice 13).
Errors outside the task's scope: none found. I did not save the console or the chronicle (nothing else was asked for).

## Other places that state what changed

Searched: `podwojon`, `twice --bar-width`, `doubled`, the number's role in a body-row cell (any whitespace, via `rg -U` over git-tracked files except `.the-way`).
- Changed: comment of the `value-cell` rules in `src/browser/styles.css` (bar thickness, card, number role), the comments of the headings, the tab and the pill.
- Named, not changed (outside my *Change*, written by Slices 26 and 27 per the handoff): `guidelines/styleguide-browser-view.md` States of shared controls, "przycisk komórki wiersza ciała": says the number stands in `text` (line ~541) — now `text-strong`; and the "Main button…" rule line ~1118 on filter pills ("text 12 px", no role named) is silent about `selected` text; the Roles table `text` row.
- Named: `foundations/decisions.md` D-178 sentence "in the role `text` at every value of the energy" and the quote of it in `tests/view/body-row-cells.test.mjs` (the number is now `text-strong`); D-337 and D-509 may carry the same wording (I did not read them).
- `src/browser/run-screen.css:1255` (`--bar-width` doubled) belongs to the progress bar over the head, not to the cell, and is unchanged.
No code was taken over from other code.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1318 whole; lines 1318-1658 (menu "Konto" and the screen sections) not read; they name no rule of the cards, pills or tabs that I know of.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`: not read (cost; the slice changes a stylesheet and kitchen-sink samples and the existing cases' expected values).
- `foundations/decisions.md` D-40, D-42, D-343, D-509 (ranges in the handoff): not read; I worked from the quotes of the task and of the tests.
- `src/browser/styles.css`: read 340-800, 1170-1315, 1420-1707 (all of the *Read* ranges but 535-650 in full, which I read inside 520-800).
- `tests/view/shared-controls.test.mjs`: read 840-1060, 1530-1700, 4640-4790.
- Mock-up `przejscie.html`: only lines 39, 82-89, 124, 130-132.

## Searches not found or unclear

- The handoff says the guideline sentence "podwojonego `--bar-width`, jak pasek wprawy drzewa" is stale; I did not find that phrase in the part of the styleguide I read (it may stand in the unread tail or in a screen section).
- The plan's *Read* line for the stylesheet says 699-790; the file's value-cell rules start at line 699 but my edits shifted later ranges.

## Concerns

1. Two tests outside the *Change* list were edited (see "Tests changed"); both pass on the base and fail after the requirement they assert changed.
2. A fixed `height` on a phone tab clips a tab that carries a counter and a description at once (59 px content in 46). The task has no such tab on the phone; if a later slice adds one, `height` must become another rule.
3. `.part-name` has margin 0; the spacing over a part is the screen's (Slice 13). Its name does not collide with `.map-page-part-name`, which is a different thing (the heading of a map-page part drawn with `.section-heading`).
4. The kitchen-sink page was built only by `test_application_build_kitchen_sink`, not opened in a browser.

## Working copies

All stood under `.runs/` of this worktree and were removed before returning: `.runs/slice-7/` (scripts, screenshots, the log of `npm run local`), `.runs/slice-7-out.txt`, `.playwright-cli/`, `.runs/screenshots/` (the clone of the screenshots repository). The start was ended with `npm run local:stop` ("Local starts stopped: 1") and the browser closed with `playwright-cli close`.
