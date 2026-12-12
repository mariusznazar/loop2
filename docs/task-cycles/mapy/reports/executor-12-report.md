# Executor report — slice 12 of task `mapy` („the top of the screen Mapy, its tabs and the strips in „Krainy””)

**Status:** `done with concerns` (the concerns are under *Questions and concerns*: the faint condition under a padlock on the lit strips, the foundation check that still reports other entries in `maps-screen.test.mjs`, and two places outside my *Change* that still state the old screen).

## Commits (branch `task/mapy`, after base `b75e759f`)

- `66cab942` — `test:` the cases first: `tests/view/map-catalog.test.mjs` rewritten (13 cases), four cases of `tests/view/maps-screen.test.mjs` rewritten or added, three assertions and one case added in `tests/view/region-strips.test.mjs`. Every case that changed failed on an assertion (red run: `reports/executor-12-red-run.txt`).
- `df0f4842` — `feat:` the screen: `src/browser/view/map-catalog.tsx` rewritten, `src/browser/view/maps-screen.tsx`, `src/browser/maps-screen.css`, `src/browser/tokens.css`.
- `1daa304a` — `style:` the search field 260 px wide as the mockup draws it (found in the walk, see *Walk*).

## Files changed (`git diff --stat b75e759f..HEAD`, three commits)

- `src/browser/view/map-catalog.tsx` — rewritten (the title, the search, `ReactTabBar` with the counters, the strips in „Krainy”, the two lists; the tab and the text are the screen's, given as props).
- `src/browser/view/maps-screen.tsx` — keeps the tab and the text; under `#/mapy` draws the catalog, under `#/mapy/{map}` the link „← Mapy” over the card and „Kto idzie”; „Wybierz mapę z listy.” and the second area are gone.
- `src/browser/maps-screen.css` — the new top, one column, „← Mapy”, the tab bar's layer and padding, the shadow, ring, glyph size and label colour and shadow of a circle from tokens; the rules of the views as buttons, the fold row, the picked row and „Wybierz mapę…” removed.
- `src/browser/tokens.css` — +9 tokens, each with its `Source:` (see *Measured against the mockup*).
- `tests/view/map-catalog.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/region-strips.test.mjs`.

I did not change `src/browser/view/region-strips.tsx`: the widening of the handoff (the shadow, the ring, the label colour and its shadow, the glyph size) lives in the stylesheet and the token file, since the part writes class names only.

## Checks (command → exit code)

- Test first: `npm test -- tests/view/map-catalog.test.mjs` → 1 (13 of 13 failing), `…/maps-screen.test.mjs` → 1 (4 failing, the other cases of the file stayed green), `…/region-strips.test.mjs` → 1 (4 failing); each on an assertion on a value (`expected […], got []`, `the bar of tabs holds no tab „Postęp”`, `expected "var(--map-node-label-colour)", got "var(--text-strong)"`), none on a missing module. Kept: `reports/executor-12-red-run.txt`.
- After `1daa304a`: `npm test -- tests/view/map-catalog.test.mjs` → 0 (13 of 13); `tests/view/maps-screen.test.mjs` → 0; `tests/view/region-strips.test.mjs` → 0; `tests/view/screen-address.test.mjs` → 0 (the case „a map off the list of open maps gives Siedziba: a map whose opening map is not solved” passes unchanged); `tests/invariants/test_browser_view_token_values.py` → 0 (it failed once on the way: `flex: 1 1 260px` is no layout dimension of D-43; I wrote `min-width` instead); `tests/invariants/test_design_token_sources.py` → 0; `tests/invariants/test_design_token_contrast.py` → 0; `tests/quality/test_function_and_file_size.py` → 0; `npm run typecheck` → 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the 7 changed files → 0; `node node_modules/eslint/bin/eslint.js` on the 2 changed `.tsx` and the 3 test files → 0 (ESLint does not lint `.css`).
- Also run, not in my *Checks*: `tests/invariants/test_browser_view_focus_outline.py`, `tests/view/{character-parts,condition-window,end-window-game,hints-maps-screen,item-details,over-screen,scene-frost-contrast,strip-lines,catalog-lines}.test.mjs` → each 0.
- Announced failing, as the *Goal* says: `tests/view/account-screen.test.mjs` → 1 (2 cases that go through the old catalog: „a reload at #/mapy/forest stays on Mapy with Las picked…” and „…goes from Siedziba through „Mapy”, the row of Skraj lasu and „Wejdź”…”; Slice 22), `tests/view/maps-record.test.mjs` → 1 (7 cases that read the record in a row of „Dokąd”; Slice 26). I did not measure them on the base: the *Goal* announces them.
- `python -B .the-way/elements/common/foundation_check.py` → 1, 157 errors (185 on the base, `.runs/fc-base.txt` before my first commit). No new error. In `tests/view/map-catalog.test.mjs` 14 → 0, in `tests/view/region-strips.test.mjs` 0 → 0; in `tests/view/maps-screen.test.mjs` 94 → 80: none of the 80 quotes D-325, D-331 or D-149 (rows 1, 4, 5); they quote D-327 (14), D-328 (4), D-133 (2), D-134 (1), D-329 (15), D-243 (16), D-217, D-287, D-440, D-170, D-180, D-188, D-274, D-244, D-441, D-489, D-490 and D-53, entries of other rows and slices. The *Checks* line „no report about the two test files” therefore cannot be met by this slice; see *Questions and concerns*.
- Not run: the full `npm test`, the CI run and `gate_times.py` (held back by the handoff; the *Checks* name none); ruff and shfmt (no Python or shell file changed).
- No command ran longer than a few minutes.

## Own-work check (section 3)

- **Requirement most likely unmet:** „The tab and the text live while the screen stands, under both of its addresses, and the screen opens on „Krainy” with no text” (task To do 6, D-325), together with the page keeping the width of the window now that the strips stand on the screen (D-396), and the strips sitting under the bar of tabs, which stays at the top while the page scrolls.
- **Checks:** the case „the tab picked and the text typed live while the screen stands, under both addresses, and a screen built anew opens on „Krainy” with no text” in `maps-screen.test.mjs` (tab and text kept across `update` to `#/mapy/forestDeep`, to `#/mapy/forest` and back; `dispose` and a new screen start from „Krainy” and ""); in the real browser, at 1280 × 720 and at 360 × 740 with touch: „Postęp” and „wata” typed, a click on „Las — wataha”, „← Mapy”, and the tab and the text stood; „Siedziba” and „Mapy” again opened „Krainy” with an empty field; `scrollWidth > clientWidth` of the page, the measuring script of `loop2-play`; a scroll of 150 px at 360 px with the strips under the bar.
- **Showed:** all right. The page did not scroll to the side at either size (the strips' own scroll boxes stand in `contentWiderThanItsBox`, and so does the bar of tabs with its 4 px of negative margin, which the same measure gives on Siedziba, where I read it too), no control under 48 px at 360 px, the bar of tabs stayed at the top with the circles scrolling under it. The walk found one difference from the mockup (the search field was 360 px wide and not 260), corrected in `1daa304a`.
- Mutations I thought of, each caught: tab or text kept by the catalog alone (the screen test: they vanish when the page stands in its place); the layout read once and not at a resize (the resize case); „{n} czeka” standing at none or in `text-label` (the counters case); a counter that counts the padlocks as waiting (6 vs the data); the search dimming the circle it finds or a padlock (the dimming case); „← Mapy” leading anywhere but `#/mapy` (`href`); the catalog and the card standing together; a missing token (the case that reads the token file, since a missing custom property voids the whole `box-shadow` silently).

## Walk (`walkthrough.md`)

**What the change alters, in the user's words:** under `#/mapy` the player sees one screen on the page itself: the title „Mapy”, the search at the right of it, three tabs with a counter each, and under „Krainy” every region as a strip with its picture, a dashed way and the maps as circles (solved with „✓”, waiting with the creature's icon and a glow ring, padlocks with their conditions); typing dims the circles that do not match; a click on a circle opens the page; the views „Dokąd” and the buttons of the views are gone. Under `#/mapy/{map}` „← Mapy” stands above the old card of the map and „Kto idzie”, and „Wybierz mapę z listy.” is gone. Shared code the change touches: the shared bar of tabs and the shared text field (used by Siedziba, Postać, the card of login), the strips' rules (slice 11), the `.screen` grid of `styles.css`, and `catalogLines` which „Co daje” and „Postęp” still use.

**Where:** the game of `npm run local` of this worktree on Windows 11, Chromium of Playwright CLI 0.1.22, `https://127.0.0.1:<port>/#/mapy` (the port the start picked), at 1280 × 720 with a mouse and at 360 × 740 with touch (`.playwright/cli.phone.config.json`); one made-up account at `example.test`. States: a new game (Skraj lasu waits, everything else a padlock) and a composed one (`reports/executor-12-compose-state.mjs`: two characters, five Las maps solved, sent by the save request as the skill gives). Console saved before each close: `.runs/checks/executor-12-console-computer.txt`, `…-console-phone.txt`, `…-console-files.txt` — only the ordinary `401` for `/api/account` before sign-in; no line `uncaught` or `saved-game-load`.

| Case | By what | Verdict |
|---|---|---|
| Title „Mapy” 24 px `text-strong`, the search at its right with the magnifying glass, label and hint as today | 1280 and 360: computed style and screenshot | right; the search was 360 px at 1280 (the mockup: 260), **corrected** (`1daa304a`), 264 px now |
| Bar of tabs „Krainy”, „Co daje”, „Postęp”, opening on „Krainy”, no text | DOM read at both sizes | right |
| Counters: „1 czeka” (new game), „6 czeka” (composed) in `accent` rgb(232,168,56), „lista po zasobach” and „0 z 29” / „5 z 29” in `text-label` rgb(163,145,124) | computed colours and text | right |
| Tab 52 px high, side padding 22 px at 1280, tabs sharing the bar at 360, the bar sticky with a layer over the strips | computed style; scroll of 150 px at 360 | right |
| Strips of the three regions with heading, counter („… rozwiązanych” at 1280, „m z n” at 360), bar, picture | screenshots, DOM | right |
| Solved, waiting (icon of the wolf, „●” at Skraj lasu) and padlock circles, the padlock conditions | DOM classes, screenshots | right; the conditions are faint on the lit strips (see concerns) |
| A strip of padlocks (Zbocze and Pustkowie of a new game): darker picture, padlocks in full colour, no opacity | computed `opacity` of every circle `1`, screenshots at both sizes | right |
| Dimmed circles while text is typed: „wata” left „Las — wataha” and „Las — wataha II” lit, 9 dimmed, no padlock dimmed, no opacity, dimmed frame `color(srgb 0.7498 0.5459 0.1914)` = `accent` 80 % over `panel` | computed colours, screenshot | right |
| A click on a circle opens `#/mapy/forestEdge`; a tap on a padlock at 360 opens nothing | `page.click`, `touchscreen.tap` on the padlock, URL read | right |
| Page of a map: „← Mapy” above the old card and „Kto idzie”, no catalog, no „Wybierz mapę z listy.”, one card | DOM, screenshot at 1280; measure at 360 | right |
| „← Mapy” back: the tab, the text and the dimming stand | DOM read | right |
| Leaving to Siedziba and coming back opens „Krainy” with no text | DOM read | right |
| „Co daje” and „Postęp” hold today's lists; text typed narrows them | screenshot of „Postęp” at 1280 | right |
| Phone: no scroll to the side, no control under 48 px | measuring script, 360 × 740, with the catalog and with the page of a map | right: `scrollsToTheSide` false, `controlsSmallerThan48` `[]`; `contentWiderThanItsBox` lists the three strips' own scroll boxes (content 1456, 592, 784 > box 342) and the bar of tabs (348 > 344, its 4 px of negative margin by design; Siedziba lists the same) |
| Side observation | — | the card of the map under „← Mapy” stands at the full width of the page at 1280 (old two-column card in one area), which is the interim the *Goal* names; the page opens at scroll 0 and the menu bar stays above it at 360, so „the page opens at the top of the window with the picture in sight” is Slice 13's and 16's |

**What I did not check:** a scroll of the page at 1280 (the sticky bar over the strips at the computer size; checked at 360 only); `Tab` through the strips with the keyboard; a real hover on the rows of the lists; the lists „Co daje” and „Postęp” at 360 and the sentence of nothing found in the browser (the cases of `map-catalog.test.mjs` hold them); a resize of the window while the screen stands in the browser (the case holds it in jsdom); a screen read aloud. 
**Requirements left to a later slice:** task To do 5 — the scrolling of a strip by arrows and by a drag, the fades, the counter „jeszcze {n} →”, where a strip opens and keeps its place, the vertical place after „← Mapy” and the opening of the page at the top of the window (Slice 13, row 2 and 8 of *Settlements to record*); To do 7 — the new look of „Co daje” and „Postęp” (Slice 14, row 17); To do 8–13 — the page of a map and the card (Slices 15 on); the record in a row of „Co daje” (Slice 14).
**Errors outside the task's scope:** none seen.

**Screenshots shown to the human** (public repository `mariusznazar/screenshots`, branch `loop2/mapy`, commit `6820329a2522d2000e721cefdb976f4883e3f64c`, directory `loop2/mapy/`; looked at before the push, they show only the made-up account of the start, none shows an address):

- `![the tab Krainy at 1280 × 720 with five solved maps of Las, the circle of a map that waits, padlocks and their conditions, search at 260 px](https://github.com/mariusznazar/screenshots/blob/6820329a2522d2000e721cefdb976f4883e3f64c/loop2/mapy/executor-12-krainy-1280-composed.png?raw=true)`
- `![the tab Krainy at 1280 × 720 in a new game: Skraj lasu waits, the strips of Zbocze and Pustkowie are strips of padlocks](https://github.com/mariusznazar/screenshots/blob/6820329a2522d2000e721cefdb976f4883e3f64c/loop2/mapy/executor-12-krainy-1280-new.png?raw=true)`
- `![the tab Krainy at 360 × 740 with touch, the strip of Las scrolled to its padlocks and their conditions](https://github.com/mariusznazar/screenshots/blob/6820329a2522d2000e721cefdb976f4883e3f64c/loop2/mapy/executor-12-krainy-360-padlocks.png?raw=true)`
- `![the tab Krainy at 360 × 740 in a new game, scrolled so that the bar of tabs stays at the top over the strips of padlocks of Zbocze and Pustkowie](https://github.com/mariusznazar/screenshots/blob/6820329a2522d2000e721cefdb976f4883e3f64c/loop2/mapy/executor-12-krainy-360-locked.png?raw=true)`

The two 360 px screenshots were taken before `1daa304a`: the search field there is 266 px wide, not 264, which no one sees.

**What I saw of the condition under a padlock on the open strips** (the handoff asks; D-42 judges it by eye, so I changed nothing): at 1280 „? · po: Las — głębiej III” and „? · po: Zbocze” read, but only with effort; the text is a grey-brown on a dark blue-grey picture, the dark shadow thins it where it crosses a tree, and the longest condition („? · po: Las — głębiej III”) breaks into two lines under its circle. At 360 the conditions are a little clearer (11 px, the same colour). On the strip of padlocks (the darker layer 0.3) the same text stands well. The screenshots above show it; the judgment stays the human's.

## Measured against the mockup (mockup M:38–66, 221–231, and the circles' lines 151–209 the orchestrator named)

Read from the game's computed style and compared with the values in M:
- title: 24 px weight 500 `text-strong` — M `--fs-title` 24 px (phone 22 px, the task makes it 24 px at both) — equal;
- tab: 52 px high, side padding 22 px (4 px at 360, equal parts of the bar) — M line 61 and 63 — equal; counter under the name in the label size, `accent` or `text-label` — M lines 64 and 225 — equal;
- search: 264 px wide at 1280 and at 360 (M: `min-width:260px`) — the field's own text and padding add 4 px; the glass 16 px at the left;
- circle: drop shadow `0 2px 6px rgba(0,0,0,.6)` (M line 160), glow ring `0 0 0 4px rgba(232,168,56,.25)` over it on a circle that waits (M line 162), glyph 20 px (16 px at 360; M lines 159, 169), label `#fff` with `0 1px 3px #000, 0 0 2px #000` (M line 165): all equal to the computed values `rgba(232,168,56,.25) 0 0 0 4px, rgba(0,0,0,.6) 0 2px 6px`, `20px`, `rgb(255,255,255)`, `rgb(0,0,0) 0 1px 3px, rgb(0,0,0) 0 0 2px`.
- Not equal to M, with the reason: the glyph's weight is 500 and not M's 700 (the game has the Geist faces 400 and 500 only, and a weight is a token of its own that no one gave); the label under a padlock is `text-label` and not M's `#aaa` (D-149); the circle of a padlock is `panel` framed in `divider`, not M's dark fill (D-149); the picture and its darkening are slice 11's.

The nine new tokens (`--map-node-label-colour`, `--map-node-label-shadow`, `--map-node-shadow`, `--map-node-ring`, `--map-node-glyph-size`, `--map-node-glyph-size-phone`, `--tab-padding-inline-maps`, `--tab-padding-inline-maps-phone`, and none for the weight) carry the same `Source:` as the neighbours: Mariusz's choice from the review of the mockups of 2026-12-11 with the line of `mapy.html`.

## Choices (way rejected; cost if wrong)

- **The tab and the text are state of `MapsView` in `maps-screen.tsx`, and `MapCatalog` is controlled** (props `tab`, `query`, `onTab`, `onQuery`). Rejected: the catalog keeping its state and standing hidden under the address of a map (it would draw the whole of „Krainy” for nothing and make two pages in the document). Cost if wrong: the screen holds two more `useState`.
- **A map named by the address but off the list of open maps draws the catalog** (no card, no „← Mapy”), where the old screen drew the catalog and a sentence. Rejected: a blank screen. In the product the address of such a map gives Siedziba before it reaches the screen (`screen-address.ts`).
- **The layout is read from the page area with `phoneLayout()` of `over-screen.tsx` and a `resize` listener in the catalog**, passed to the part as the prop it already has. Rejected: `@media`, which could disagree with the geometry the TypeScript computes (slice 11's choice). Cost if wrong: one effect; a window resized across 1280 px redraws the strips.
- **The counters of the tabs come from `stripLines(…, "computer").counters`**, which do not depend on the layout. The words „lista po zasobach” stand in `map-catalog.tsx`, since no module holds them.
- **`.screen.maps-screen { grid-template-columns: minmax(0, 1fr) }` in `maps-screen.css`** overrides the two columns that `styles.css` still gives the screen (two selector lists, lines 253 and 265). Rejected: editing `styles.css`, which is outside my *Change*; named below.
- **The line `maps-catalog-counter` of „Co daje” and „Postęp” stays** („5 rozwiązanych z 11 poznanych”, „4 zasoby w zasięgu”): the *Goal* says the lists are today's. Cost if wrong: one line the tab counter partly repeats; Slice 14 drops it in one place.
- **`catalogLines` is still called with `unfolded: []`, `foldedInSearch: []` and `selected: null`**: the view „Dokąd” and its fold live on in `catalog-lines.ts`, outside my *Change* (Slice 14 removes them).
- **The record case no longer asserts that „Co daje” holds no record**: the new D-325 says the number stands in the row of both lists, so that assertion would pin the old behaviour; Slice 14 adds it.
- **„← Mapy” is a link in a class of its own, `maps-back`**, as „← Siedziba” is on Postać, with `--back-link-height` and the touch target at 360. Rejected: the shared button, which a link to an address is not.
- **Search field 260 px** (`min-width`, `flex: 0 1 auto`, at the right of the row): the first version grew to 360 px; the mockup says 260.
- **The label colour of a circle is one token for the name and for the condition under a padlock** (`--map-node-label-colour`, `#fff`); the dimmed label mixes that token with `panel`. A dimmed label thus mixes white and not `text-strong` with `panel`; the dimmed-circle case in `region-strips.test.mjs` was changed with it.
- **Tests I changed in other cases:** the case „the name under a circle…” (colour and shadow now read the tokens), the dimmed case (label token), the padlock case (shadow token) and the phone case (glyph tokens) of `region-strips.test.mjs`; each is forced by the mockup values the orchestrator ordered, not by a sentence of a decision. The case that reads the token file is new.

## Questions and concerns

1. **The *Checks* line „`foundation_check.py` (no report about the two test files)” cannot be met by this slice**: `maps-screen.test.mjs` still has 80 reports for D-327, D-328, D-133, D-134, D-329, D-243, D-217, D-287, D-440, D-170, D-180, D-188, D-274, D-244, D-441, D-489, D-490, D-53, which the *Goal* gives to rows 1, 4 and 5 only. I rewrote every line that quotes D-325, D-331 or D-149 (none is reported now) and replaced the D-134 and D-149 lines of the cases I rewrote. Recommended: the orchestrator reads the line as „no report of rows 1, 4 and 5” or gives the rest to the slices of those entries (it names 15, 16, 17 and 25 as quotation slices).
2. **The condition under a padlock on the open strips is faint** (see *Walk*); judged by eye, the human decides. My recommendation as in slice 11: leave it for the human to see in the screenshots above.
3. **`src/browser/styles.css` still names `.screen.maps-screen` in two lists of selectors (lines 253 and 265) and says in its comment (line 236) „the list of maps and the card of the map picked”**, while the styleguide rule „A stylesheet of its own…” (written by Slice 1) says it holds no columns of Mapy. No slice of the plan has `styles.css` in its *Change* for this. I overrode the columns in `maps-screen.css`. Recommended: a slice that has `styles.css` removes the two selectors and the sentence.
4. **The old card of a map stands in one area at the full width of the page** until Slice 16 (as the *Goal* says); at 1280 it looks wide. Nothing to do now.
5. **The first screenshots of the 360 layout were taken at 266 px of search** (negligible).

## Reaches beyond the dispatch (section 1)

- `guidelines/styleguide-browser-view.md:649–694` and `695–779` („A stylesheet of its own…”, „Every value with its source”): to add tokens with their sources and to see what stays in `styles.css`.
- `src/browser/view/over-screen.tsx:1–80` (the layout), `src/browser/view/headquarters.tsx:290–360` and `src/browser/character-screen.css:30–80` (how another screen sets its bar of tabs and its back link), `src/browser/styles.css` (the rules of `.screen`, `.card`, `.tabs`, `.tab-counter`, the phone block of the touch target), `src/browser/view/controls/react-button.tsx` (`TabCounter`), `src/browser/view/catalog-lines.ts` whole, `src/browser/view/strip-lines.ts` whole, `src/browser/view/screen-address.ts` (the kinds of address): to write the part and the tests.
- `foundations/decisions.md`: D-499 whole (named in the handoff), and the sentences of D-325, D-331 and D-149 for the `decision:` lines. D-272 not opened: its sentence reaches me only through the quotation already in `region-strips.test.mjs`.
- `tests/view/page-document.mjs:1–80`, `tests/view/game-stylesheets.mjs`, `tests/invariants/test_browser_view_token_values.py:1–80`, `.the-way/elements/common/foundation_check.py:66–95` (what a quotation may be), `tests/quality/eslint-size-rules.mjs:1–80` (thresholds 200 and 800 lines).
- Mockup M:75–145 and 232–314 beyond the ranges named: the circles' CSS and the drawing code, as the orchestrator's note asks.

## Other places that state what changed (section 1 search)

I searched the tracked files outside `.the-way`, with `\s+` between words, for: `Wybierz\s+mapę\s+z\s+listy`, `maps-list-area`, `maps-catalog-views`, `maps-catalog-fold`, `maps-card-empty`, `Dokąd`, `three\s+views`, `CATALOG_VIEWS`, `row\s+„Skraj\s+lasu”`, `screen\.maps-screen`, `maps-screen\.css`, `list\s+of\s+maps`, `catalog\s+of\s+maps`, `map-catalog`, and by single words (`picked`, `fold`, `views`) in the files of my *Change*.

- Changed, inside my *Change*: the head comments and rules of `src/browser/maps-screen.css` (the two areas, the views as buttons, the fold row, the picked row with its bar, „Wybierz mapę z listy.”, the label shadow „of the page's dark”), the head comments of `src/browser/view/maps-screen.tsx` and `src/browser/view/map-catalog.tsx`, the heads of the three test files.
- Named, outside my *Change*, not changed:
  - `src/browser/styles.css:236` (comment „the list of maps and the card of the map picked”), `:253` and `:265` (`.screen.maps-screen` in two selector lists) — concern 3.
  - `.claude/skills/loop2-play/SKILL.md:94` and `:442`, and the copy `.agents/skills/loop2-play/SKILL.md:94` and `:442` — „Click „Mapy” in the bar, then the row „Skraj lasu” in the list”: after this slice the map is opened by its circle on the strip (the row exists only in „Co daje” and „Postęp”). The plan has a Choice „skill to play” and no slice I could name for it; the two copies are a twin pair (`twin_pairs`).
  - `src/browser/view/catalog-lines.ts:2, 30–37, 68, 111, 113` (the view „Dokąd”, its fold arguments, `CATALOG_VIEWS`) and `tests/view/catalog-lines.test.mjs:8, 134–138, 669` — Slice 14.
  - `tests/view/account-screen.test.mjs:4352, 4387–4388, 4619, 4644–4645` (the sentence „Wybierz mapę z listy.”, `maps-card-empty`, the old catalog's rows) — Slice 22.
  - `tests/view/maps-record.test.mjs` (the record in a row of „Dokąd”) — Slice 26.
  - `src/browser/view/credits.ts:385` and `tests/view/icons.test.mjs:309` call the magnifying glass „the search field of the catalog of maps”: still true, no change.
  - `guidelines/coding-browser-module.md`, the table „Files of this kind”: has no row for `map-catalog.tsx` or `region-strips.tsx`, as for no module added after its last audit (it says so itself).
- Found no other place that states the old two areas, the views as buttons or the sentence „Wybierz mapę z listy.” in the tracked files outside those named.

## Unread material

- `tests/view/maps-screen.test.mjs` (3,035 lines before my change; I changed it): read lines 1–358, 770–870 and 940–1070 (before my edit) and 3000–3035; the cases in between I did not read; the six `decision:` lines of D-325 and the one of D-149 that I replaced in cases outside those ranges I changed by pattern after seeing the lines with `grep`, and ran the whole file after (exit 0). The case at the old line 1636 of the judging button I saw by its head only.
- `tests/view/region-strips.test.mjs`: read 1–115, 225–262, 340–720 and 760–854; not read 115–225, 262–340 and 720–760.
- `src/browser/tokens.css`: lines 205–295 and the lines `grep` gave (tab padding, font weights, `--back-link-height`, `--touch-target-min`); the rest of the file not read.
- `foundations/decisions.md`: D-325, D-331, D-149, D-499 read whole. **D-276 (row 39 of the Foundation entries) not read**: I took what the tabs need from the styleguide rule and from D-499; the counters „{n} czeka” and the rest come from M:225 and the plan's Choices, not from a sentence of D-276.
- `guidelines/styleguide-browser-view.md:1359–1558`: read whole (with `allow_large`); the rest only where named in *Reaches*.
- `.runs/task-cycles/mapy/task.md`: lines 1–100 and 250–254 (the ranges named lie in them). `plan.md`: lines 1–200, 501–700 and 1177–1200; the rest not read.
- `guidelines/testing.md`: read whole in three reads; its table of trust boundaries (lines 173–249) only in passing, which this slice does not touch.
- `foundations/invariants.md:1408–1417`: read.
- Mockup M: 1–75 and 145–314 (the ranges named, and the circles' CSS and drawing code); the rest of the file not read. The notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` and the sample pictures not read: no value of them was needed.

## Searches not found or unclear

- The *Checks* line „no report about the two test files” of the foundation check — see concern 1; unclear whether it means the rows of the *Goal* or every report.
- The handoff names *Foundation entries* row 39 (D-276); no sentence of D-276 was needed, and I did not open it.
- No slice of the plan removes `.screen.maps-screen` from `styles.css` or the sentence of its comment, though the styleguide rule says Mapy has no columns there (concern 3).
- No plan slice for the two copies of `loop2-play/SKILL.md` that still say „the row „Skraj lasu” in the list” (the plan has the Choice „skill to play”, no slice number I could find in the ranges I read).
- The measuring script of `loop2-play` is written to `.playwright-cli/phone-measure.js` by a heredoc the skill gives; the file did not exist in this worktree (as in slice 11), so I wrote it from the skill's text.
- Whether the lists' counter line („5 rozwiązanych z 11 poznanych”) stays: the *Goal* says the lists are today's, so it stays.
- The task's „title, beside it the search” says nothing of the search's width; the mockup says `min-width:260px`; I followed the mockup.
- No weight token for the glyph in a circle (M: 700); none added, since the game has no 700 face of its font.

## Working copies

- `.runs/executor-12/` (`compose.mjs` and its state files, `send-state*.js`, `measure-top.js`, the screenshots, `local.log`): stood at `.runs/executor-12`; removed before I returned. Kept in `reports/`: `executor-12-compose-state.mjs` (the probe that builds the composed state), `executor-12-measure-top.js` (the probe that read the computed style), `executor-12-red-run.txt`.
- Temporary files I made directly in `.runs/` (`fc-base.txt`, `fc-1.txt`…`fc-3.txt`, `red-*.txt`, `g-*.txt`, `o-*.txt`, `c.txt`): removed.
- `.runs/screenshots/` (the clone of `mariusznazar/screenshots` for the push): removed after the push.
- `.playwright-cli/` (the CLI's pages, console files and the measuring script): removed. The browser sessions are closed (`playwright-cli close`) and the game stopped (`npm run local:stop` → „Local starts stopped: 1”, twice). Kept, as the skill says: `.runs/checks/executor-12-console-computer.txt`, `…-console-phone.txt`, `…-console-files.txt` (a few lines each, git ignores them).
- No worktree or clone of a commit was made. The screenshots the CLI wrote were taken with `--filename` into my directory, so no file stayed in a session directory of the tool.
