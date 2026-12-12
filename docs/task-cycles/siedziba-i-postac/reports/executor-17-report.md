done with concerns

# Report of executor 17 — slice 17, every state of Siedziba and Postać beside the mockups

## Summary

I walked Siedziba and Postać in a real browser (Chromium through Playwright CLI) at 1280 × 720 px with a mouse and at 360 × 740 px with touch, in every state the loop2-play skill lets one compose, and compared each with `siedziba.html` and `postac.html` (variant P-C), served read-only over a local HTTP server because the browser blocks `file:`. I compared by measured values (bounding boxes and computed styles in the game and in the mockup) and by screenshots. The earlier slices matched the mockups nearly everywhere (tile 56/30/6/11, details window 300/8/14×16, sheet 16/20×16×24/handle 40×4, plaque, cards, bar, band, credits window and sheet). I found and fixed **eight faults in the two files of *Change*** (plus one new pair of tokens and the tests of the faults, named as reaches), and I name **differences outside my files** below for the orchestrator.

## Commits

- `d9668f0f` test: the tests of the faults (red on the base, see "Failing runs").
- `86685003` style: the fixes in `src/browser/character-screen.css`, `src/browser/headquarters.css` and two tokens in `src/browser/tokens.css`.

Files changed (`git diff --stat d66a39a4..HEAD`): `src/browser/character-screen.css` 98 lines changed (the move of the header's phone block counts as removed and added), `src/browser/headquarters.css` +11, `src/browser/tokens.css` +2, `tests/view/character-gear-pick.test.mjs` +24, `tests/view/character-gear.test.mjs` +43, `tests/view/character-screen.test.mjs` +56, `tests/view/headquarters-screen.test.mjs` +21; 7 files, 217 insertions, 38 deletions. Nothing under `.runs/` is committed; the tree is clean.

## Faults found and fixed (file of *Change*, screen, what, test)

1. **Postać, tab „Wyposażenie”, both layouts: the figure with its tiles stood 272 px wide, not 340 px** (`character-screen.css`, `.character-gear-body`). A grid with `margin: 0 auto` in a cell of another grid shrinks to its content, so the tiles stood 4 columns of the mockup closer to the figure (mockup `.doll`, `postac.html` line 67: as wide as its column up to 340 px). Fix: `width: 100%` beside `max-width: 340px`. Test: `character-gear.test.mjs`, "the tab stands in two columns…" (new assertion `width` 100%).
2. **Postać, both layouts: a sticky bar of tabs drawn under the content that scrolls beneath it** (`headquarters.css` for Siedziba, `character-screen.css` for Postać). The cards of the characters (`position: relative`) and their buttons (`z-index: 1`) stand later in the page and were drawn over the bar; seen in the browser at 360 px (the tabs „Drużyna / Skrzynka” overlapped by „Przejście: Skraj lasu…” and by „Wybierz mapę”) and `elementsFromPoint` at the bar's middle after the fix gives the tab. Fix: `.headquarters-tabs .tab-bar` and `.character-tabs .tab-bar` get `z-index: 1`; `.team-member` gets `isolation: isolate` so its button's layer stays inside it. Tests: `headquarters-screen.test.mjs` "the bar of tabs has a layer above the content…", `character-screen.test.mjs` "the name stands flush…" (bar `z-index`).
3. **Postać, tab „Wyposażenie”: pick of a slot** (`character-screen.css`). Cells stood in a grid of two equal columns (a short cell stretched to half the block; 4 px between); the mockup (`postac.html` lines 78–81) has a wrapping row, each cell at the width of its words, 8 px between them, the block 12 px under the lines of wear (was 8), the heading 8 px over the cells (was 4). Fix: `display: flex; flex-wrap: wrap; gap: var(--space-s)`, `max-width: 100%` on a cell, `margin-top: var(--space-m)`, heading and empty-sentence margin `var(--space-s)`. Checked greyed „Zdejmij” with the reason „skrzynka pełna” at 360 px: the cell keeps its words and reason inside its frame. Test: `character-gear-pick.test.mjs` "the cells of the gear pick stand in a row that wraps…".
4. **Postać, lines of wear** (`character-screen.css` + tokens): 8 px between icon, slot name and words (mockup line 76 `gap:10px`) and 8 px between the sentence and the first line (mockup line 75 `margin:14px 0 0`). New tokens `--gear-wear-gap: 10px` and `--gear-wear-list-offset: 14px` in `tokens.css` with `Source:` comments of the neighbouring tokens (lines 75–77 are the lines the task cites for the wear lines). Test: `character-gear.test.mjs` "the sentence how to choose stands 14 px over the lines of wear…".
5. **Postać, header card: 4 px under the name** (`character-screen.css`, `.character-screen h2` margin `0 0 4px`; the mockup has the line of facts right under the name). With it removed the header is 138 px high, as the mockup's (it was 140.8). Test: `character-screen.test.mjs` "the name stands flush over the line of facts…".
6. **Postać, header card in the phone layout: 16 px between picture, facts and button and 16 px under the card** (mockup `--gap` 12 px at `postac.html` line 15). The existing phone block stood *before* the rule `.character-header`, which therefore overrode its `margin-bottom` (a latent fault: the block's 12 px never applied). Fix: the phone block moved after the rule and given `gap: var(--space-m)`. The width of the facts at 360 px is now 206 px, as the mockup's. Test: same test as 5 (value 12 px and the order of the block after the rule; seen failing for the order, see "Failing runs").
7. **Postać, row of a tree:** the name at weight 400 (mockup `.tree .nm` 500, line 87), „poziom {p}” at 13 px (mockup 15 px, line 88), „{k} pkt” at 15 px/400 (mockup `.num` 13 px in `<b>`, lines 91 and 313). Fix: `font-weight: var(--font-weight-emphasis)` on the name, the level without its own size, the points at `--font-size-detail` and the emphasis weight. Test: `character-screen.test.mjs` "the row of a tree names the tree in the weight of emphasis…".
8. Comments in `character-screen.css` that stated the old shapes (the two-column pick, the row of a tree) are updated.

## Differences from the mockups that I did NOT fix (outside my *Change*, for the orchestrator)

Each is a value read in the browser; none is an agreed change that I could find, except where noted.

- **Tabs, shared `src/browser/styles.css` (task 1):** horizontal padding of a tab is 16 px; `siedziba.html` line 182 gives `4px 28px` (computer), `postac.html` line 123 `10px 20px`, so the bar is narrower than the mockups'. In the phone layout both mockups stretch the tabs to equal halves (`flex:1`, `padding:6px 4px`, `siedziba.html` lines 153 and 181, `postac.html` line 125); the game keeps natural widths at the left. Height 52 px (48 on a phone) matches (slice 9's taken value agrees with the mockup).
- **Plaque of the resurrection, `src/browser/styles.css` `.button.explain`:** at 1280 px it is 32 px high (`min-height: var(--control-height-small)`); the mockup's chip has no least height on a computer (about 23 px, `siedziba.html` lines 85–87; the 32 px is the phone's, which the task replaces by 48). On a phone it is 48 px as agreed.
- **Pick cell, shared `.button.pick-cell` (styles.css):** the mockup's cell has `background: var(--panel)` and text in `text-strong` (line 81); the game's is transparent on the `highlight` block with text in `text`.
- **Details of an item, `src/browser/item-details.css` and tokens `--item-details-icon-size`/`-padding`:** in the mockup `.itempop .hd img` (line 134) is 40 × 40 px in total (border-box with padding 5 px and a border), so the icon is 28 px in a 40 px square; the game draws a 52 px square with a 40 px icon (the token comments read the 40 px as the side of the icon). The task's words ("icon 40 × 40 px in a square… with spacing 5 px") allow both readings; it is visible.
- **Name and archetype on the card of Siedziba in the phone layout (`headquarters.css`, not changed):** the name link holds the 48 px touch target, its text at the middle, so the archetype stands about 12 px under the name; the mockup puts it directly under (`siedziba.html` lines 98–102). This is the D-396 minimum that the existing rule states; I left it as an agreed difference and name it.
- **Content:** the pocket tiles read „Kieszeń” where the mockup has „Kieszeń 2/3” (`postac.html` line 279); „+1 pkt czeka w pętli” has no „ · ” before it (mockup line 312); the mockup's `line-height: normal` against the game's 1.4 shifts text by 1–3 px everywhere (task 1).
- Mockup Siedziba/Postać page padding 48 px against the game's 16 px is task 1's.

## Open points of the orchestrator's note, answered

- **Slice 6 tokens**, compared by measured values in the browser: item tile 56 px, icon 30 px, radius 6 px, count 11 px at 4/2 px from the corner; explanation button padding 2/10 px, 48 px high on a phone; slot tile 64 px, icon 34 px, name 12 px; dashed tile 150 px (computer, the row's height where the neighbours are higher) and 56 px (phone). **No value differs** except the plaque's 32 px height on a computer (above).
- **Overflow of the figure and the scene sheet on Postać at 360 px:** the measurement lists `div.character-figure content 192 > box 128` and `div.scene-sheet`. **It predates the task:** at base `c5ae2f43` `.character-figure` already has `overflow: hidden` with the sprite sheet wider than its box (read in `git show c5ae2f43:src/browser/character-screen.css`, lines 193–201); the sheet is a strip of frames cropped by design, and nothing scrolls (`scrollsToTheSide` false, no text crosses its frame). I did not build the base for a browser measurement (reading of the CSS only).
- **Slice 9 values:** tab height 52/48 px = the mockup's; the sentence under the title: 4 px under the title block (mockup 6 px) gives the same text distance, 32 px between the two baselines in both (measured); credits window 400 px with the radius of the end window, padding 14×16, 80 % high — as the task; the sheet 16/20×16×24, handle 40×4, border only on top, no shadow, measured.
- **Slice 13:** the header card is `panel` with a frame in `divider`, radius 4 px, padding 20 px — equal to the mockup's `.card`; „Zatrzymaj” at the ordinary 40 px height has no mockup (the mockup has no loop state); main button 52 px/17 px as agreed (mockup 48 px/16 px).
- **Slice 14:** the sentence and the wear lines were the 8 px / 8 px of fault 4 above (the mockup 14 px and 10 px). The sentence is hidden while the tiles are locked (Bartek in a manual map run), as To do 10 says.
- **Slice 19:** the content of a tab of Postać stands with no card (mockup), the tabs of Siedziba in a card (mockup).

## Checks (command, exit code)

| Check | Exit |
|---|---|
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 |
| `npm test -- tests/view/character-screen.test.mjs` (46 cases) | 0 |
| `npm test -- tests/view/character-gear.test.mjs` | 0 |
| `npm test -- tests/view/character-gear-pick.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (`0 errors`; no error or warning reported) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (`0 error, 0 warn, 116 info`) |
| `npx prettier --check` on the four changed test files and the two stylesheets | 0 |
| `npm ci` | not run: `node_modules` stood in the worktree |
| the product's full gate (`npm test` with no file) | not run, as the handoff says |

### Failing runs (tests first, on the base CSS, command `npm test -- tests/view/<file>.test.mjs`)

The tests were written before the CSS and run with the CSS at the base (`git checkout --` of the three files), each failing on an assertion: `headquarters-screen` exit 1 (`expected "1", got null`: no `z-index` on the bar); `character-screen` exit 1 (`expected "var(--font-weight-emphasis)", got null`; `expected "0px", got "0 0 var(--space-xs)"`); `character-gear` exit 1 (`expected "100%", got "auto"`; `expected … "var(--gear-wear-list-offset)", got "0 0 var(--space-s)"`); `character-gear-pick` exit 1 (`expected "flex", got "grid"`). The order test of fault 6 was run on the first version of the fix (phone block before its base rule) and failed with `the phone block comes after the rule it changes: expected a true value, got false` (exit 1), then passed with the block moved (exit 0). Two expected strings were first written as `0px 0px …` and corrected to jsdom's `0 0 …` serialisation; those two failures were of the test's own wording, found when the tests first ran green on the fixed CSS.
These tests read declared CSS in jsdom, as the existing tests of these files do; jsdom paints nothing, so the layer, the width and the wrapping are also checked in the browser below.

### Own-work check (WAY-164)

The requirement most likely unmet: the acceptance criterion 2, "no state shows an element in the old look", and criterion 1's "no more difference than the agreed ones". Check: every state composed and measured against the mockup's value for the same element (the faults above came from it), the phone measurement of loop2-play on each phone screen (`scrollsToTheSide` false; `contentWiderThanItsBox` only the scene's sprite sheets, the camp clearing and the figure's sheet, which the styleguide names as signs, and `controlsSmallerThan48` only the 40 px collapsers whose row holds 48 px), and the screenshots below. It showed the eight faults, now fixed, and the differences listed above that are outside my files. What the check could not show: the whole of the shared look (task 1), see "Differences".

## Reaches beyond the handoff

- `src/browser/tokens.css` (+2 tokens, `--gear-wear-gap`, `--gear-wear-list-offset`): not in my *Change*; the fault 4 needs them (a length in px may stand only there, `src/browser/AGENTS.md`). Their `Source:` comments name the mockup lines the task cites for the lines of wear, the form of the neighbouring tokens. If the orchestrator reads a value that the task did not name as not agreed, these two (and nothing else) are the part to revert.
- The four test files above: not in my *Change*; the walkthrough requires "a test at the lowest level that catches the error" (WAY-408).
- Read beyond the handoff: `src/browser/styles.css` (rules of `.tab`, `.tab-bar`, `.button.explain`, `.button.tile`, `.button.pick-cell`, `.card`) and `src/browser/item-details.css` (by `rg`/`sed`, not whole), `src/browser/tokens.css` lines 100–185, `reports/executor-9-report.md` "Values taken" (the handoff names it), `foundations/decisions.md` D-27/D-389/D-502/D-503 (rows 1 and 14 and neighbours as named), `guidelines/styleguide-browser-view.md` lines 667–712 and 1733–1830 (to find the places that state what I changed), `src/browser/sim/*` signatures to compose states. Why: to compare values and to compose the game states.

## Walk (`walkthrough.md`)

The change alters what a user sees, so the walk was performed. Where: Chromium via Playwright CLI 0.1.22 on Windows 11, `npm run local` (HTTPS, address of the start), made-up account at `example.test`; computer 1280 × 720 without touch, phone 360 × 740 with touch (`.playwright/cli.phone.config.json`, `tap`); mockups served from `http://127.0.0.1:8765/` (a read-only `python -m http.server` in the mockups folder, stopped). States were composed with the simulation's own functions and sent by the ordinary save request (a script in my working directory, removed).

| Case | By what | Verdict |
|---|---|---|
| Siedziba from the top: band, title and sentence, report, tabs with counters, content, „Autorzy grafiki” last | screens at both layouts | as the task; no difference except the shared ones above |
| Empty team: sentence, open tile with the archetype, the field and „Załóż” | desktop and phone screens | as the task |
| Team of four: card in camp, in a manual map run (paused and going, „minuta 3” after 3 s), in an earning loop with „Zatrzymaj”, stopped („Pętla zatrzymana”), a long name breaking in the card | both layouts, measured values | as the task; fault 2 found here |
| Plaque with 1 of 3 and with 2 of 3 uses, its explanation open (8 px under, 300 px, accent frame, no shadow) | both layouts | as the task |
| „+ nowa postać” open with a typed name beside the cards | both layouts | as the task |
| Report from absence (6 h) in the row and in the card, „Odbierz” (line leaves the card, the row stays), „Zamknij” (row leaves) | both layouts, clicked on the computer | as the task |
| Chest: bar, tiles 56 px (58 px at 360 px, five in a row), counts, empty chest | both layouts | as the task |
| Details of an item: window beside the tile (computer), sheet from the bottom (phone), accent frame on the tile | both layouts, measured | as the task; differs from the mockup in the icon square (above) |
| Credits window (computer, 400 px) and sheet (phone, 80 %, handle) | both layouts | as the task |
| Postać header card in camp, manual map run, earning loop („Zatrzymaj”, full width on the phone), stopped (line of the stop under „W obozie”) | both layouts | faults 5 and 6 found here |
| Tab „Wyposażenie”: figure and tiles, wear lines, pick open on a hand with a club, on a head, greyed „Zdejmij”; tiles locked with the sentence of D-287 | both layouts | faults 1, 3, 4 found here |
| Tab „Umiejętności”: tree rows with a collapser, level, bar, numbers, points, „+1 pkt czeka w pętli”, one tree open | both layouts | fault 7 found here |
| Scroll under the sticky bar | phone, Siedziba | fault 2 |
| Side observation | — | console of the last session: no line `uncaught` or `saved-game-load`; the consoles of the earlier sessions of this walk were closed before I saved them, so only the last session's console is saved |

**What I did not check:** a manual map run that ended or completed (the composed run paused at a discovery at minute 84 and could not be taken further without a program; the paused and the going states were walked); the open tile on a phone with the report standing (walked separately); Firefox and Edge (the styleguide leaves them to a person); keyboard focus order beyond the checks of the tests; mail.  A manual map run going was not photographed on a phone (walked on the computer, 3 s of play). Requirements left to a later slice: none named in my section.

**Not reached by earlier executors and walked here:** „Odbierz” and the report in a real browser; the open „+ nowa postać” on a phone; a manual map run going; a character in an earning loop with „Zatrzymaj” and „+n pkt czeka w pętli”; the wear line and an open pick with a club.

## Screenshots shown to the human

In the public repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`, directory `loop2/siedziba-i-postac/`, pushed commits `0b196e7f18105fe1fe8bd6839bb6965db8f3689f` (first 28 files) and `2c58b2533b4518c117f609e4f1ac90850ceb27ae` (three more). I looked at each before pushing: only the made-up account of the start. Link form: `https://github.com/mariusznazar/screenshots/blob/<commit>/loop2/siedziba-i-postac/<file>?raw=true`. The commit `0b196e7f…` holds the first 28; the three of `2c58b253…` are marked.

Pairs for the acceptance criteria (game / mockup):

- Siedziba „Drużyna”, computer: `slice17-game-s-team-desk.png` / `slice17-mockup-s-team-desk.png`
- Siedziba „Skrzynka” with open details, computer: `slice17-game-s-chest-details-desk.png` / `slice17-mockup-s-chest-desk.png`
- Siedziba phone, „Drużyna”: `slice17-game-s-team-phone.png` / `slice17-mockup-s-team-phone.png`; „Skrzynka” with the sheet: `slice17-game-s-chest-sheet-phone.png` / `slice17-mockup-s-chest-sheet-phone.png`
- Postać „Wyposażenie” with an open pick, computer: `slice17-game-p-gear-pick-desk.png` / `slice17-mockup-p-pick-desk.png`; phone: `slice17-game-p-gear-pick-phone.png` / `slice17-mockup-p-pick-phone.png`
- Postać „Umiejętności” with an open tree, computer: `slice17-game-p-skills-desk.png` / `slice17-mockup-p-skills-desk.png`; phone: `slice17-game-p-skills-phone.png` / `slice17-mockup-p-skills-phone.png`

States (game only): `slice17-game-s-empty-team-desk.png`, `slice17-game-s-chest-empty-desk.png`, `slice17-game-s-plaque-desk.png`, `slice17-game-s-add-open-desk.png`, `slice17-game-s-credits-window-desk.png`, `slice17-game-s-credits-sheet-phone.png`, `slice17-game-s-plaque-phone.png`, `slice17-game-p-loop-desk.png`, `slice17-game-p-run-desk.png`, `slice17-game-p-stopped-desk.png`, `slice17-game-p-run-phone.png`, `slice17-game-p-stopped-phone.png`; in `2c58b253…`: `slice17-game-s-run-going-desk.png`, `slice17-game-s-empty-team-phone.png`, `slice17-game-s-chest-empty-phone.png`.
Note: the full-page shots have the sticky bar of tabs at the scroll position of the capture (a capture artefact, not a fault); the mockup shots show the mockup's own state and its example content („Ala”, „Bartek”, 51/60).

## Other places that state what changed

Searched: the phrases and words of the changed values in `guidelines/`, `foundations/decisions.md` and `src/` (`rg -U` with `\s+` over the files git lists, outside `.the-way`): „two to a line”, the columns of the pick, the wear lines' 5 px and 8 px, the row of a tree's roles and sizes, the tab bar's layer.
- `guidelines/styleguide-browser-view.md` lines 1820–1822 (rule "The screen Postać", row of a tree): says the name in `text-strong`, „poziom {p}” in `text-secondary` and „{k} pkt” in `text-strong` with no size or weight; now the name has the emphasis weight, the level the body size and the points the detail size in emphasis weight. Outside my *Change*; not changed.
- `guidelines/styleguide-browser-view.md` lines 1735–1738 (wear lines) and 1770–1782 (the pick): do not state the 10 px between the parts of a line, the 14 px under the sentence, the 12 px over the block of the pick, nor the wrapping row of the cells; they do not contradict them. Outside my *Change*; not changed.
- `src/browser/character-screen.css`: the three comments that stated the old shape are updated (inside *Change*).
- Nothing else found; the tests of other files that read these rules passed (the four files above).

## Unread material

- `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` outside lines 793–982, 3137–3155 and the parts named above: not read (my section's *Read* names `guidelines/coding.md`, `src/browser/AGENTS.md` and those two ranges, all read whole; the handoff's general line lists the other two "where the section names them", and it does not).
- Foundation entries rows 1 and 14: read whole (D-502 at lines 11798–11821, D-389 at 11723–11797). Invariants lines 478–516 read whole.
- `task.md` passages named in my *Read* (27–73, 107–110, 402–408): read whole. Both mockups: read whole.
- `.claude/skills/loop2-play/SKILL.md`: read whole.
- The `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.

## Searches not found or unclear

- The "agreed" status of the mockup values that the task did not state (the 14 px and 10 px of the wear lines, the 12 px of the pick's margin, the weights and sizes of the tree row, the header's 12 px gap): unclear whether the human meant them as agreed or left them as unreviewed; I took the mockup as the reference (criterion 1 forbids unagreed differences) and fixed them; the two new tokens are the part to revert if not wanted.
- The icon square of the item details (40 px icon vs 40 px box): the task's words allow both; left as the task's literal reading.
- A manual map run that ended: not reachable with an empty program within the time I spent (stopped at a discovery); no path found in `loop2-play` to a completed run.

## Choices (with the way rejected)

1. **Fix wear gap 10 px and offset 14 px with two new tokens** (rejected: `calc(var(--space-s) + var(--space-2xs))`, which hides the source; rejected: leave as a named difference, which the acceptance criterion forbids). Cost if wrong: two tokens to delete and two rules to put back.
2. **Pick cells as a wrapping row** (rejected: keep the grid of two columns, which a previous slice chose for the phone because a reason word did not fit a third column; with natural widths and `max-width: 100%` the greyed cell with its reason fits, checked). Cost if wrong: a long cell name on a narrow phone breaks inside its cell (it still does not scroll).
3. **Layer of the bar by `z-index: 1` in the two screens' stylesheets and `isolation: isolate` on a card**, not a `z-index` in the shared `styles.css` (outside my files). Cost if wrong: another screen with a sticky bar and positioned content has the same fault; a rule in `styles.css` would fix them all at once — I name it for the orchestrator.
4. Header gap and margin of the phone layout placed in a second block after the rule they change (rejected: raising the specificity of the early block).

## Working copies

All stood in `.runs/executor-17/` of the worktree (the composing script, saved states, screenshots, the clone of the screenshots repository at `.runs/executor-17/screenshots/`, the measuring scripts and the test outputs) and `.playwright-cli/` (its session files); I removed `.runs/executor-17/` and `.playwright-cli/` by their full paths at the end, stopped the local start (`npm run local:stop`, 1 start), closed the browsers and stopped the mockup server. `.runs/checks/executor-17-console.txt` (the console of the last session, 2 lines) stays until the end of the cycle, as the skill says. I started no worktree of the base; the overflow question was answered by reading `git show c5ae2f43:…`.
