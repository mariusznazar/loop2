done with concerns

# Correction 1 — task `siedziba-i-postac`, after the human's remarks

Worktree `the task's worktree`, branch `task/siedziba-i-postac`, base head `3003a081`. Not pushed. Tree clean.

## Commits

- `7a33b8a3` fix: give the tabs the side padding of the mockup of their screen and, in the phone layout, equal parts of the bar, and the cells of the gear pick the fill of panel (also: the three stale assertion messages, the line `decision: D-44` of the case of the chest tiles)
- `3d517b75` fix: no gap between the tabs that share the bar in the phone layout (found by the walk, see Walk)
- `af029dee` docs: the styleguide gives the side padding of the tabs of each screen, the equal parts of the bar in the phone layout and the fill of the cells of the gear pick

## The remarks and how each was met

Remark 2, tabs — „zakładki: szerokość jak w makietach, a w układzie telefonu zakładki rozciągnięte na równe części paska … sprawdź w przeglądarce każdy ekran z zakładkami (Siedziba, Postać, karta logowania, ekran przejścia) w obu układach”. Met:
- The shared bar reads the side padding from the property `--tab-padding-inline` of the bar (`src/browser/styles.css`, `.tabs > .button.tab`, fallback `var(--space-l)`, i.e. 16 px, today's value). Each screen gives it to its own bar in its own stylesheet, for each layout, through a token with its source (`src/browser/tokens.css`): Siedziba 28 px / 2 px phone (`siedziba.html` lines 182, 153–154), Postać 20 px / 4 px phone (`postac.html` lines 123, 125), the screen of a map run: default 16 px (`przejscie.html` line 122) / 2 px phone (line 123). The login card has no mockup of its tabs and keeps the default. The kitchen-sink page keeps the default.
- In the phone layout (`@media (width < 1280px)` in `styles.css`) the tabs share the bar in equal parts: `flex: 1 0 0%`, `min-width: max-content` (no tab narrower than its own text, so a bar whose tabs do not fit still scrolls; verified in the kitchen-sink sample of four tabs), no gap between them, and the room the container keeps for the ring of focus reaches out of the bar by `margin-inline: calc(-1 * var(--space-xs))`.
- Height 52 px (48 px phone, 46 px dense), colours, the underline and the counters are as they were.
- No other screen has `ReactTabBar` (searched: `headquarters.tsx`, `character-screen.tsx`, `account-card.tsx`, `tabs-area.tsx`, `kitchen-sink/control-samples.tsx`).

Remark 2, pick cell — „komórka wyboru przedmiotu: wypełnienie jak w makiecie”. Met for the item pick of Postać: `.button.pick-cell` reads `background: var(--pick-cell-fill, transparent)`; the box of the gear pick (`.gear-pick-place`) gives `--pick-cell-fill: var(--panel)` (`postac.html` line 81: the cell on `panel` in the block on `panel2`, which is `highlight`). The text role and the frame are as they were. Hover (the background `highlight`) still wins over the fill, and a greyed cell under the pointer keeps its place's fill (rule `.button.pick-cell.greyed:hover` now reads the same property). The pick cells of the rule panel and the program editor stay as they were: see Choices.

Remarks 1, 2 (archetype and „Kieszeń”), 4, 6.–11.: no change asked of me.

Remark 3 — the three stale assertion messages and the missing line:
- `tests/view/accounts-screen.test.mjs:363` (the file is `accounts-screen`, not `account-screen`): now says D-275 gives the secondary action to an action under a form and to the link „Autorzy grafiki” alone.
- `tests/view/character-gear.test.mjs:718`: now says the column of the lines of wear stands beside the tiles in the computer layout and under them in the phone layout.
- `tests/view/character-screen.test.mjs:262` („left area”): now says „no card of the character's state apart from the header card”.
- `tests/view/headquarters-screen.test.mjs`, the case of the chest tiles: the line `decision: D-44 "The screens build from the shared controls as well the tile of a slot of the gear (D-461), …"` (the whole sentence of D-44 that names the item tile of the chest, copied from the line `shared-controls.test.mjs` already holds). No assertion changed. Foundation check exits 0.

Remark 5 is another agent's.

## Failing case first

- `tests/view/shared-controls.test.mjs`, case „a tab takes the side padding its place gives the bar, 16 px where it gives none, and in the phone layout the tabs share the bar in equal parts …”: red run `npm test -- tests/view/shared-controls.test.mjs`, exit 1, `expected "var(--tab-padding-inline, var(--space-l))", got null`; green after the rule. A second red, `expected "0", got "var(--space-s)"` (the gap), before the walk's correction; green after.
- `headquarters-screen.test.mjs` (Siedziba), `character-screen.test.mjs` (Postać), `tabs-area.test.mjs` (screen of a map run): each case red with the three screen stylesheets set back to the base (`npm test -- tests/view/<file>`, exit 1 each, one failing case each), green after.
- `shared-controls.test.mjs`, case „a pick cell reads the fill its place gives and is see-through where the place gives none”: red `expected "var(--pick-cell-fill, transparent)", got "transparent"`; `character-gear-pick.test.mjs`, case „the cells of the gear pick stand on panel in the block of the pick on highlight”: red `expected "var(--panel)", got undefined`; both green after.
- A test changed because the requirement changed (cause: remark 2): `shared-controls.test.mjs`, „the stylesheets draw a chosen greyed pick cell …”: the expected background of the cell was `transparent`, it is now `var(--pick-cell-fill, transparent)` (the same no-fill where no place gives one); it caught the greyed-hover rule, which I changed to read the property too.
- New helper `tests/view/rule-reading.mjs` (`declarationsOf`): the declarations of a property that the rules matching an element write, with the media block of each, since jsdom's computed style leaves media blocks out.

## Checks (command, exit code)

- `npm test -- tests/view/shared-controls.test.mjs` 0 (141 pass); `headquarters-screen` 0 (66); `character-screen` 0 (47); `tabs-area` 0 (16); `character-gear` 0 (21); `character-gear-pick` 0 (15); `accounts-screen` 0 (26); `account-screen` 0 (135) (the last four from the run before the gap commit, the three stylesheets it did not touch; `shared-controls`, `headquarters-screen`, `character-screen`, `tabs-area` rerun after it, 0).
- `npm test -- tests/invariants/test_design_token_contrast.py` 0; `test_design_token_sources.py` 0; `test_browser_view_token_values.py` 0 (rerun after the last code commit).
- `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors, rerun after the last commit).
- `python -B .the-way/instruction-files/check_instructions.py` 0 (0 errors, 1 warn that was there before).
- `npx prettier --check src/browser/*.css tests/view/*.mjs` 0. `npx eslint` on the changed test files 0.
- `npx prettier --check guidelines/styleguide-browser-view.md` exits 1 (the markdown table at the top is not prettier's format); this holds on the base, which is outside what the invariant `prettier-source-format` scopes — a defect left, below.
- Not run: the full gate (`npm test` with no file), by the cycle's start argument; the tests of the Python quality and of other parts.

## Own-work check (WAY-164)

Requirement most likely not met: "the shared control keeps one default and the screen sets its own value; a bar whose tabs do not fit still scrolls and no tab is cut in the phone layout, and the touch target of D-396 holds". Check: the walk in a real browser on the kitchen-sink sample of four tabs in a narrow frame (`SAMPLE_TABS`) at 360 px with touch, and the phone measurement of each screen. Showed: four tabs 70, 81, 83, 91 px, the bar scrolls with the chevron, no tab cut; on the real screens every tab is 48 px high and at least 149 px wide; the only control under 48 in the measurement is „Zwiń grupę” 40 × 40 (the collapser, D-500, on the base too). A tab narrower than 48 px in the phone layout could occur only for a bar that does not fit and holds a name under about 44 px: no such tab exists today. Second check: the walk found 164 px for each of two tabs at 360 px, where the mockup draws 172 (the gap and the container's padding); corrected with a test (commit `3d517b75`).

## Walk — real browser (Playwright CLI, Chromium), made-up account `agent1@example.test` of a local start at `https://127.0.0.1:64541`; computer 1280 × 720 without touch, phone 360 × 740 with touch (`cli.phone.config.json`)

The mockups read over a static server of their folder (file: is blocked in the browser) and the same measurement run on them at 1280 and in their own phone mode (the `.phone` class their button sets).

| Case | Measured (page area, tab: width, padding) | Mockup | Verdict |
|---|---|---|---|
| Siedziba, computer | bar 1248; Drużyna 118, Skrzynka 119.7; padding 28/28; height 52 | `siedziba.html`: padding 28/28, height 52 (width 119.6 / 119.7, the same fonts; Drużyna differs 1.6 px by its counter's text) | padding and height match |
| Siedziba, phone | bar 344; Drużyna 172, Skrzynka 172; padding 2/2; height 48; no gap | `siedziba.html` phone: padding 2/2, three tabs of 114.7 in the same bar (the mockup has a third tab the game does not have) | equal parts of the bar; two tabs are halves, as `postac.html` draws two |
| Postać, computer | bar 1248; Wyposażenie 133.3, Umiejętności 129.2; padding 20/20; height 52 | `postac.html`: 133.3 and 142.2 (the counter of the second reads another text), padding 20/20 | match (first tab to 0.1 px) |
| Postać, phone | bar 344; 172 and 172; padding 4/4; height 48 | `postac.html` phone: 172 and 172, padding 4/4 | match |
| Screen of a map run (Kronika / Teren), computer | Kronika 84.8, Teren 69.4; padding 16/16; height 46 | `przejscie.html`: padding 16, height 46 | match |
| Screen of a map run, phone | bar 318; 159 and 159; padding 2/2; height 48 | `przejscie.html` phone: padding 2/2, equal parts (three tabs of 114.7 in a bar of 344) | equal parts, padding matches |
| Login card, computer | bar 358; Zaloguj się 107.4, Załóż konto 111; padding 16/16; height 52 | none draws it | default kept |
| Login card, phone | bar 298; 149 and 149; height 48 | none | default padding, equal halves |
| Kitchen-sink page, both layouts | computer: natural widths, padding 16; phone: a one-tab bar fills its sample cell (173 and 240 px), the bar of four tabs scrolls with the chevron | — | as designed; see Choices |
| Pick cell of the gear pick, computer and phone | cells on `rgb(28,24,20)` (`panel`) in the block `rgb(41,34,28)` (`highlight`); cells 48 px high in the phone layout; under the pointer `rgb(41,34,28)` (`highlight`) | `postac.html` line 81 | match |
| Pick cell of the rule panel (phone, window of „+ reguła”) | no fill on the `panel` of the window, as before | `program.html` line 120 draws `panel2` | unchanged by choice, see Choices |
| Console | only the expected 401 before sign-in and the favicon 404 of my own static servers | — | no error of the game |

Side observation: the phone measurement now lists `div.tab-bar content 348 > box 344` and its ancestors (`main.app-main`, `div.game-view`, the host of the screen, the screen, `div.character-tabs`, `div.headquarters-tabs`), 4 px each, and `div.tab-bar content 322 > box 318` on the run screen. This is the room for the ring of focus (4 px) that the container now holds outside the bar by the negative margin; it lies in the side padding of the page (8 px) and of the card, the page does not scroll to the side (`scrollsToTheSide: false`) and nothing is cut; it is a sign that the skill's measurement lists, not a fault, but a reader of that list will see it. The other lines of the list (`world-area`, `scene-sheet`, `character-figure`, „Zwiń grupę”) are on the base.

Screenshots (public repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`, commit `8d707523df23f7a0594baecfb4fc237683e206e3`, made-up account only; none shows an address or a token):
- ![Siedziba, computer](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-pc-siedziba.png?raw=true)
- ![Postać with an open pick, computer](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-pc-gear-pick.png?raw=true)
- ![Login card, computer](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-pc-login.png?raw=true)
- ![Siedziba, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-siedziba.png?raw=true)
- ![Postać, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-postac.png?raw=true)
- ![Postać with an open pick, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-gear-pick.png?raw=true)
- ![Login card, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-login.png?raw=true)
- ![Screen of a map run, tabs under the world, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-run-tabs.png?raw=true)
- ![Kitchen-sink page, a bar of four tabs that does not fit, phone](https://github.com/mariusznazar/screenshots/blob/8d707523df23f7a0594baecfb4fc237683e206e3/loop2/siedziba-i-postac/correction1-ph-kitchen-tabs.png?raw=true)

Not checked: the computer layout of the tabs under the world on the screen of a map run by screenshot (measured, not shown); hover and keyboard focus of the tabs at the edges of the bar in the phone layout (the ring fits by construction, not looked at); a greyed pick cell under the pointer in the browser (held by a test only); Firefox and Edge.

## Return step (record's order)

- Compared with the code: D-276 (the look of the tab, the bar), D-44 (the shared controls), D-461 (the pick standing beside and under the tiles), D-395 (a shared control knows no screen: the bar reads a property the screens give, the pick cell reads one the place gives), D-396 (touch target: see own-work check). None states a tab's side padding, its width or the fill of a pick cell, so none needs a change; the glossary, the part map (`tests/view/**` covers the new helper), invariants and environment facts need none.
- Entries written: none. Why: the requirements are rules of the look of the product (the questions of the template's "Where it goes", 2: guidelines), which the human's remark settles and the styleguide holds, so no decision was edited and no pair or `tests:` clause changed.
- Guidelines changed (by `maintain-styleguide`'s rule of adding a sentence to the rule that governs it, no passage a test quotes altered; foundation check 0): `guidelines/styleguide-browser-view.md` — the rule "Main button, secondary action and tab" (the bullet of the tab's side padding in the list of sizes of the computer layout; the paragraph of the phone layout gives the equal parts, the padding of the phone layout and the absence of a gap), the entry of the pick cell in "States of shared controls" (the fill from the place, `panel` on Postać, the greyed cell under the pointer), the cells in the rule "The screen Postać" and the Good example of that rule.
- Left: the pick cells of the rule panel and the program editor (human let through the other differences).

## Other places that state what changed

Searched, over the files git lists outside `.the-way`: the old tab padding and the natural width in the phone layout (`natural width`, `padding`, `own width`, `szerok*`, `odstęp*`, `równe części` near tab/zakładka) and the pick cell without a fill (`no fill`, `transparent`, `see-through`, `bez tła`, `bez wypełnienia`, `przezroczyst` near pick cell/komórka). Found: nothing else stated the old values (the hit at `styleguide-browser-view.md:525` is the value-cell button). Changed: `src/browser/styles.css` (the comment of the bar; the comment of the gear pick place; the greyed hover rule), the three screen stylesheets' comments, the styleguide passages named above. D-276's *Rationale* and *Rejected* name no width. None named only.

## Reaches beyond the handoff

- `.the-way/elements/decisions/template.md`, `skill/SKILL.md`, `read.md`, `decide_entry.md`, `task-cycle/skill/foundation_step.md`: to judge whether an entry was due (it was not: question 2 of "Where it goes").
- `guidelines/styleguide-browser-view.md` ranges 395–540 (states), 985–1120 (the rule of the tabs), 1620–1860 (Postać), 2695–2735 (Siedziba); `foundations/decisions.md` D-275, D-276 whole, D-44 paragraphs 1–3 and D-461 paragraphs 1–2 with their fields; the mockups `siedziba.html`, `postac.html`, `przejscie.html`, `samouczek.html`, `wiedza.html`, `program.html` by the lines of their tabs and cells (handoff named them).
- `scripts/kitchen-sink.mjs --build-only` and two read-only static servers (ports 8765, 8766, stopped by their process numbers): the mockups cannot be opened by `file:` in the browser and the kitchen-sink script opens the default browser by itself.
- `tests/view/rule-reading.mjs` is a new file of the part `test-helpers`' kind inside `tests/view/**`.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-browser-module.md` (searched only for tab/pick passages), `src/browser/AGENTS.md` (read), `guidelines/styleguide-browser-view.md` (3169 lines: read the ranges above, searched the rest by the words of the rules), `guidelines/testing.md` lines 166–510 (read 1–165 and searched the rest), `.the-way/elements/common/way_of_working.md`, `rules.md`, `.the-way/product-guidelines/styleguide/*` (the method of `maintain-styleguide`: not read; I added sentences to existing rules and kept every quoted passage), `foundations/decisions.md` D-395, D-396, D-461's *Rationale*/*Rejected*, D-44's later paragraphs: not read whole.
- `.runs/task-cycles/siedziba-i-postac/task.md`, `plan.md`, `executor-17-report.md`, `executor-19-report.md` (the last only for the way the screenshots were pushed).

## Searches not found or unclear

- The handoff gave `tests/view/accounts-screen` at `:363` as `account-screen`; the file is `accounts-screen.test.mjs`.
- The handoff said the cell's fill takes the shared control's default; the mockup `program.html` line 120 draws the cells of the rule panel on `panel2` on a `panel` block (the opposite of Postać's); `postac.html` is the mockup the remark names, so the fill is the place's, see Choices.
- `npx prettier --check guidelines/styleguide-browser-view.md` fails on the base too (not in the invariant's scope); I did not format the file.

## Choices (with the way rejected and its cost if wrong)

1. The padding of the tabs is a property of the bar (`--tab-padding-inline`) that the screen sets, not a class on the tab, as `.gear-pick-place` does for padding of the pick cell. Rejected: a rule per screen on `.tabs > .button.tab` (the screens would know the inner structure of the control). Cost if wrong: renaming one property in four stylesheets.
2. The fill of the pick cell is the place's (`--pick-cell-fill`, set on the gear pick's box), not a new default of the shared control. Rejected: `panel` as the control's default — it would show a lighter cell on `page` in the kitchen-sink page and a cell identical to the window in the rule panel, where the mockup draws the other colour. Cost if wrong: the rule panel's cells stay without the `panel2` fill of `program.html` (a difference the human let through).
3. In the phone layout no gap and a negative margin of 4 px on the container, to make each tab exactly the half of the bar the mockup draws (172 px). Rejected: keep the gap and the padding of the container (164 px, 8 px less than the mockup per tab, found by the walk). Cost if wrong: the 4 px of the margin stand in the lists of the phone measurement as signs (see the walk).
4. The computer layout keeps the 8 px gap between the tabs (the mockups draw none): the remark asks for the width of the tab, and the gap only moves tabs.
5. `min-width: max-content` in place of the touch minimum for tabs in the phone layout, so a bar that does not fit scrolls instead of cutting a name. Rejected: keep `--touch-target-min` (a tab is cut). Cost if wrong: a name under 48 px (none today) is narrower than the touch target.
6. No decision edited (see Return step). If the human wants the width of the tabs to be a decision, it is one sentence of D-276.

## Defects left uncorrected

- The mockup `przejscie.html` draws „Program”, „Kronika” and „Plecak” as three tabs in the phone layout of the screen of a map run (`.phtabs`), where the game stands them as three areas in one column with the tabs „Kronika” and „Teren” under the world; not this correction's, and it decided the check of the equal parts here on two tabs.
- `guidelines/styleguide-browser-view.md` fails `prettier --check` at the table of colours on the base; outside the scope the invariant `prettier-source-format` checks.
- The program editor and the rule panel draw their pick cells without a fill where `program.html` line 120 draws `panel2` on `panel` (human let it through).

## Working copies

`.runs/correction-1/` (the composed state, the scripts of the walk, a clone of the screenshots repository, the screenshots before they were pushed, backups of three stylesheets): removed by its full path `.runs\correction-1`, with `.playwright-cli/`. The local game ended with `npm run local:stop` (1 start stopped); the two static servers stopped by process number. `.runs/local-start/` is the product's own.

# Changed after the review of the reading

Source: `reports/reading-findings.md` (the reviewer read `3003a081`; each finding checked against the head `af029dee` before I changed it: all still stood). Commits: `78d9732c` (foundation), `adf8e8b8` (styleguide and the source of `--tab-height`), `73c14e1f` (tests). Not pushed.

- **B1** — `foundations/decisions.md`, D-499 *Verification*: „on the screens Siedziba, Postać, Wiedza and Mapy, in the region headers …” now reads „on the screens Wiedza and Mapy, in the region headers …”; nothing else of the entry changed. `78d9732c`. No test changed; D-499's binding sentences untouched.
- **B2** — D-40 *Rationale*: „the field of a picture” → „the field of the picture in the header card of the screen Postać”; after the sentence that holds it and its frame passage („… or no frame.”) I added: „The field of the picture on the card on Siedziba keeps `panel`, as D-446 gives it.” (placed after „Its frame keeps … or no frame.” and not between the two, so that „Its frame” still follows the thing it speaks of). *Rejected*: „the field of a picture” → „the field of the picture in the header card”. `78d9732c`. The 600-word limit counts binding sentences only: D-40's five binding paragraphs are untouched (599 words); *Rationale* and *Rejected* are no part of that count, so nothing was cut. No test quotes the changed passages.
- **m4** — D-421 *Verification*, complies: now „the rules of the folded credits of the login card and of the window „Autorzy grafiki” over Siedziba in `src/browser/credits.css`”. `78d9732c`. Binding sentences untouched.
- **m1** — `tests/view/character-gear.test.mjs`: the message at `:280` („no line of the sentence at the top: the figure with the tiles and the second column only”), `:637` („the sentence at the top of the tab, then the figure with the tiles, then the second column”), `:718` (the message of remark 3, below), the test names at `:605` and `:665`, and the comments at `:4` and `:603`: all say the sentence at the top of the tab / the second column. Assertions unchanged. The `decision:` lines (D-287's „under the heading „Wyposażenie”” quotation, which the entry still holds) and the messages that speak of the heading of the pick (`character-gear-pick-heading`, a real element) are left. `73c14e1f`.
- **m2** — `tests/view/character-screen.test.mjs` (the case of the header card): the line `decision:` now quotes D-446 „At the top of the screen Postać, under „← Siedziba”, stands across the content the header card of the character”; assertions unchanged. `73c14e1f`.
- **m3** — `guidelines/styleguide-browser-view.md` (rule „The section „Drużyna” of Siedziba”, the plaque): „ramkę w `accent` D-499 daje temu, czego szczegóły stoją otwarte obok jego listy albo nad nią, jak kaflowi skrzynki albo wierszowi listy, a plakietka nie stoi w liście.” `adf8e8b8`.
- **m5** — not yet folded into my tab work; done: the sentence of the sizes now reads „zakładki mają 52 px na ekranach Siedziba, Mapy, Postać i Wiedza …”, and the source of `--tab-height` in `src/browser/tokens.css` adds „siedziba.html line 163 (`.tv-line .ptabs button`, `min-height:52px`)”; the value is unchanged. `adf8e8b8`.
- **m6** — not changed, as the orchestrator said: the rewritten rules repeat values and decisions against `.the-way/product-guidelines/template.md`, and the whole file keeps that convention, so the only cost is drift when a token changes. It goes to the request's list.

The three stale messages of remark 3, as fixed in `7a33b8a3`:
- `tests/view/accounts-screen.test.mjs:363` — „„Wróć” of the confirmation is no secondary action: D-275 gives that to an action under a form and to the link „Autorzy grafiki” alone”.
- `tests/view/character-gear.test.mjs:718` — „…: the sentence stands at the top of the tab, then the column of the figure with its tiles, then the column of the lines of wear, beside the tiles in the computer layout and under them in the phone layout, which holds the stick's blows left”.
- `tests/view/character-screen.test.mjs:262` — „no card of the character's state apart from the header card” (the old „in the left area”).

Checks (exit codes): `python -B .the-way/elements/common/foundation_check.py` 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` 0; `npm test -- tests/view/character-gear.test.mjs` 0 (21 pass); `npm test -- tests/view/character-screen.test.mjs` 0 (47 pass); `npm test -- tests/invariants/test_design_token_contrast.py` 0, `test_design_token_sources.py` 0, `test_browser_view_token_values.py` 0; `npx prettier --check` on the changed test files and `tokens.css` 0; `npx eslint` on the two test files 0.

One-line result: all findings B1, B2, m1–m5 fixed, m6 left by the orchestrator's word; every check above ran and passed; nothing failed or stayed unrun beyond the full gate.
