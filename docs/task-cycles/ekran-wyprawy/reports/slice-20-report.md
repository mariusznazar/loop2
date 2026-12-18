done with concerns

# Slice 20 — the look of the frame „Teraz / Potem”, of the body row and of the badge over the mage's head

Worktree `the task's worktree`, branch `task/ekran-wyprawy`, base `73eb69fe` (the `HEAD` when I started). `.the-way` untouched.

## Commits and files

- `45820993` feat: :sparkles: the top of the world area gets its look … (one commit: the test and the code that makes it pass; the red run of the test is recorded below, not committed on its own, so that no commit of the branch stands red).

| File | Added / removed |
|---|---|
| `src/browser/run-screen.css` | 245 changed lines (net rewrite of the rules of the rows, the body row, the badge; two lines of the motion rule) |
| `src/browser/view/now-lines.ts` | `nowProgress(line, carryMs = 0)` adds the carried fraction of a minute; `PART_SEPARATOR` exported |
| `src/browser/view/now-rows.tsx` | `nowProgress` called with `state.realMsCarry`; `ActionBar` keyed by the start minute of the action; `RightText` draws each part of the text at the right in its own element |
| `tests/view/world-look.test.mjs` | new, 453 lines, 10 cases |

Totals of the commit: 4 files, 684 insertions, 70 deletions. The tree is clean.

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/world-look.test.mjs` before the code (the test written first) | 1, nine of its cases failing on assertions (the stylesheet had none of the rules, `nowProgress` ignored the carry: e.g. `expected 0.275, got 0.25`, `expected "var(--highlight)", got null`) |
| `npm test -- tests/view/world-look.test.mjs` after the code | 0, 10 cases passing (the red run had nine cases; the case of the stack of hints and the assertions on the right text came in the walk) |
| `npm test -- tests/view/world-area.test.mjs` | 0 |
| `npm test -- tests/view/scene.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npx eslint tests/view/world-look.test.mjs src/browser/view/now-rows.tsx src/browser/view/now-lines.ts` | 0 |
| `npx prettier --check src/browser/run-screen.css tests/view/world-look.test.mjs src/browser/view/now-rows.tsx src/browser/view/now-lines.ts` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of the new file) | 0, printed `0 errors` (a run before the fix of the `decision:` lines printed 9 errors: the quotations did not begin a sentence of the decision; fixed). Run again after the last edit, with `npm test -- tests/view/world-look.test.mjs` (0, 10 cases), eslint (0) and prettier (0) |
| other tests that read the stylesheet or the rows, run one by one with `npm test -- <file>`: `tests/view/now-frame.test.mjs`, `now-lines`, `body-row-cells`, `body-row-motion`, `body-row-clothing`, `body-row-explanation`, `gear-words`, `hints-run-screen`, `run-screen-phone-acts`, `run-screen-phone`, `run-screen`, `scene-badge-words`, `status-row`, `world-goods`, `tests/sim/fox.test.mjs` | each 0 |

Not run: the full gate (`npm test` with no file) — the orchestrator's, WAY-160. No check of mine ran over 15 minutes (each file about 20 to 40 seconds including the build).

No test file outside the slice's *Change* broke, so I asked nothing and edited none.

## The own-work check (WAY-164)

The requirement I judged most likely unmet: To do 4, "Cykl sprawdza w przeglądarce, że dwie linie i pasek mieszczą się na telefonie" together with "numer reguły i minuty po prawej się nie kurczą" — and the second most likely, that the two bars of one action part.

- Check 1 (browser, 360 px, touch): it **failed** on the first build. With the right text on one line (203 px) the action got 45 px: `Eksploruj` showed as `E…`, `Zbierz — Jagoda` was unreadable. Corrected (see "What fell wrong") and rechecked: the action gets 117.6 px, `Zbierz — Patyk` stands in one line and `Wytwórz — ognisko`, `Zakłada kaftan z włókna` in two (measured by writing the text into the row: heights 21 / 42 / 42, row 52 px, bar 4 px under it, nothing clipped); a text of three or more lines is clipped by the row (none of the actions' words is that long).
- Check 2 (browser, 1280 px, 12 samples 70 ms apart at 1×): share of the bar of „Teraz” against share of the bar over the head: `0.0116/0.0113, 0.0151/0.0148, 0.0188/0.0187, 0.0225/0.0223, 0.0263/0.0262` — they grow together within 0.0003; under reduced motion (`emulateMedia({ reducedMotion: 'reduce' })`) both stand still between readings and jump together (`0.0538/0.0535` repeated, then `0.0644/0.0641` repeated).
- Mutation by hand: I removed the `key` of `ActionBar`; the case "the bar of Teraz shows the same share … and a new action starts a new bar" failed (`npm test -- tests/view/world-look.test.mjs`, exit 1); restored, passing again. A `nowProgress` that ignores the carry fails the same case on `0.275` (the red run above).

## The walk (`walkthrough.md`)

Where: Windows 11, Chromium through Playwright CLI 0.1.22 (the MCP failed to connect, so the CLI), `npm run local` of this worktree over HTTPS at `https://127.0.0.1:<port>` (made-up account `agent@example.test`); 1280 × 720 px without touch and 360 × 740 px with touch (`.playwright/cli.phone.config.json`, taps by `page.tap`). States were composed by the game's own functions as `loop2-play` gives (a character with a program of `explore` / `gather` / `wander`, a state of a fight, an empty program), sent by `PUT /api/saved-game`; death came by playing at 16× to minute 243.

**What the change alters, in the user's words.** Under the scene the lines „Teraz” and „Potem” now show their words in capitals, spaced, blue and green; „Teraz” shows a blue bar under its action that fills with the minutes; the four cards of the body stand in one line (computer) or two lines of two (phone); the badge over the mage's head shows icon, words and bar side by side. Shared code touched: `nowProgress` (called by `NowRows` only), the rules of `.body-cells`, the motion rule that also holds the bar over the head.

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | The scene stands whole in the card at 360 px | phone, `getBoundingClientRect` | passed: scene 336 × 152 at x 12..348 in a place 342 wide; the rows' text starts at x 21 (the card's padding) |
| 2 | The words „Teraz” and „Potem”: capitals, 12 px, spacing, `running` / `positive` | `getComputedStyle`, both layouts | passed: `uppercase`, `0.96px`, `12px`, `rgb(0,166,244)` and `rgb(0,188,125)` |
| 3 | The lines in a grid; the action of „Potem” under that of „Teraz” | geometry, 1280 | passed: both actions at x 90.5; right texts at x 501.5; gap of 6 px between the lines |
| 4 | The bar of „Teraz” while an action runs: 4 px thick, ends rounded by 2 px, fill `running` on a `highlight` track | computed style + screenshot, both layouts | passed (`4px`, `2px`, `rgb(0,166,244)` on `rgb(41,34,28)`); the badge's bar 6 px / 3 px |
| 5 | The bar grows smoothly with the clock like the bar over the head | 12 samples, 1280 | passed (Check 2) |
| 6 | The bar jumps under reduced motion | `emulateMedia`, 1280 | passed (Check 2); computed `transition` is `width 0.2s linear` on both bars normally |
| 7 | No bar while waiting, in a fight and after the end; the row keeps one height | rects, both layouts | passed: row 31 px high (computer) / 52 px (phone), `Potem` and the first card at the same top in an action, a wait and a fight; after a death (window closed with its ✕) the row reads „Mag zamarzł”, same top and height, no bar. At 360 px the end-of-run window hides the world, so the row after the end was read at 1280 only |
| 8 | Longer text: ellipsis on a computer, wrap in two lines on a phone, number and minutes whole | text written into the row, both layouts | computer passed (ellipsis, row 31 px, number at x 502); phone passed after the correction below |
| 9 | The four cards in one line (computer), two lines of two (phone), pairs kept | rects | passed: 1280 cells at x 33/203/373/543, 162 px wide each, no text crossing (widest head 132 of 140 px); 360 cells 155 px in two lines |
| 10 | The badge: icon, words in `text-strong`, bar; one size at both sizes; „Eksploruj” / „Zbierz · jagoda” | rects + screenshot | passed: badge 139.8 × 24.8 px at both 1280 and 360 (`Eksploruj`) |
| 11 | The badge at the edge of the scene moves inward | 360, mage at the berry bush | passed: `translate -56px`, badge 168..335.7 of a frame 336 wide |
| 12 | A stack of hints under „Teraz” moves nothing | rects with a hint standing (empty program), 1280 | **fell wrong at first** (see below), passed after the fix: `Potem` stays at 488 with and without the stack |
| 13 | The phone measurement of `loop2-play`: no scroll to the side, `outsideTheWindow` | measurement | passed: `scrollsToTheSide` false; see "Notes" for the entries |
| 14 | Console | `console error` | 0 errors |
| 15 | Side observation | — | see "Problems observed" |

**What I did not check:** the row after the end at 360 px (the end window covers the world there, by design); hover and keyboard focus of the rows at 360 px; the window at 1100 px (the right text breaks into two lines there too, since the rule is the phone layout's); Firefox and Edge; a real phone; the pace 16× for the smoothness of the bar (only 1×); a badge at the left edge of the scene (the moss case stood inside the frame, 32..193 of 336); „Czeka — pauza” (task 6); the contrast of the new bar colours by measurement (the pairs are the ones `design-token-contrast` already tests: `running` on `highlight`).

**Requirements left to a later slice:** none named by my section. „Czeka — pauza” belongs to task 6.

**What fell wrong, what I corrected, with which test:**
1. The right text of „Teraz” on one line left the action 45 px at 360 px. Corrected: the text at the right is drawn as one element per part and, in the phone layout, breaks at „ · ” into two lines, each part whole (`width: min-content`). Test: the case "Teraz keeps one height …" in `tests/view/world-look.test.mjs` (the parts, the width and the no-break of each part). This bends "numer reguły i minuty po prawej się nie kurczą": they are never cut or shrunk in size, but they stand on two lines on a phone — a question for you below.
2. A stack of hints under „Teraz” moved „Potem” down by 6 px (a negative margin does not take back a gap of a grid, measured 488 vs 494). Corrected: the stack stands in the row of „Teraz” at its bottom edge. Test: "a stack of hints under Teraz stands in the row of Teraz at its bottom edge …".

**Errors outside the task's scope:** none found. (`button.button "Zwiń grupę" 40 x 40` stands on `controlsSmallerThan48` and `div.tab-bar content 322 > box 318` on `contentWiderThanItsBox`; both stand on the base `13b1327b` too.)

### The `div.scene-sheet` of 256 px in a 64 px box

On the base `13b1327b`, built in a working copy and run at 360 px (the screen of a map run, an empty program): `div.scene-sheet "" content 256 > box 64` stands on `contentWiderThanItsBox` there too, and `.scene-sheet` of the mage measured `256x64 box 64x64` (the sheet of four frames of 64 px in a clipped box of one frame), the other `384x64 box 64x64`. So it does **not** come from this change: it is the sheet of the mage's frames, clipped by `.scene-sheet { overflow: hidden }`, by design. The base also listed `img "" spans -36..220` on `outsideTheWindow`; with this change the same kind of entry stands (`img "" spans 108..364`), the image being inside the clipped sheet. Also on this change: `div.now-frame` joins `div.world-area` with `content 330 > box 318` (the place of the scene, 342 px wide, reaching into the padding of the card — the same cause `loop2-play` gives for `div.world-area`), and `div.scene-badge-carrier "…" content 112 > box 64` (the badge, wider than the mage's box by its words; I did not measure it on the base, where the badge was narrower).

### Screenshots (public repository, commit `200f48c6adcc2d4fe32a70950170e5e82c0fcc4a`, branch `loop2/ekran-wyprawy`)

I looked at each before pushing: only the made-up account of the start, no address, no token.

- ![1280 px: Zbierz — Mech running, Teraz with its bar, Potem, the four cards, the badge](https://github.com/mariusznazar/screenshots/blob/200f48c6adcc2d4fe32a70950170e5e82c0fcc4a/loop2/ekran-wyprawy/slice-20-run-gather-1280.png?raw=true)
- ![1280 px: Walczy z wilkiem — no icon, no bar, the same height](https://github.com/mariusznazar/screenshots/blob/200f48c6adcc2d4fe32a70950170e5e82c0fcc4a/loop2/ekran-wyprawy/slice-20-run-fight-1280.png?raw=true)
- ![360 px with touch: the scene whole, the badge moved inward at the edge, the two-line action and the two lines of two cards](https://github.com/mariusznazar/screenshots/blob/200f48c6adcc2d4fe32a70950170e5e82c0fcc4a/loop2/ekran-wyprawy/slice-20-run-gather-edge-360.png?raw=true)

## Choices (way rejected, cost if wrong)

- **The lines of the frame share columns by `subgrid`** (each row `grid-template-columns: subgrid`). Rejected: a fixed width for the word column — it needs a token with no source and breaks when the font changes. Cost if wrong: a browser without `subgrid` (Chromium before 117) loses the alignment of the two actions, not the content.
- **The frame is the existing card of the world (`run-world`), not a card of its own.** The plan says "the frame is the card of the world's top, no title"; `world-area.tsx` and the styleguide say no card stands in another card, and `now-frame.test.mjs` fixes the frame as the first block of the world. The padding of the card is the existing one; at 360 px the scene reaches over it by the existing `margin-inline: calc(-1 * var(--space-m))`. Cost if wrong: the mock-up's separate card of padding 10 px is not drawn.
- **The stack of hints stands in the row of „Teraz”** (`grid-row: 2; align-self: end`) with every part of the frame given its row. Rejected: a negative margin (measured to leave a 6 px shift). Cost: the rows are placed by number, so a fourth child would need its own row.
- **The bar of „Teraz” transitions only in the world area whose scene goes on** (`.world-area:has(.scene[data-standing="going"]) .now-bar-fill`), so it does what the badge's bar does at a stop. Rejected: an ungated transition — at a stop the carry falls to 0 and only the „Teraz” bar would run backward over 200 ms. Cost: needs `:has` (Chromium 105); jsdom reads it too.
- **`ActionBar` keyed by `run.current?.startMinute`**, as the scene keys the badge. Cost: two actions starting in the same minute share a bar (the scene has the same limit).
- **The share of „Teraz” adds `realMsCarry / 1000` through an optional second parameter** of `nowProgress`, default 0, so `now-lines.test.mjs` and `now-frame.test.mjs` pass unchanged. Taken over code: see the section below.
- **The right text breaks at the separator on a phone** (one element per part, `width: min-content`). Rejected: leaving it on one line (unreadable action, measured), `max-width` in `em` (breaks inside a part), moving it under the action (changes what the row holds: two lines of text plus the bar). Cost if wrong: the numbers stand on two lines at every width of the phone layout (also at 1100 px), where there would be room for one.
- **The body row: `min-width: max-content` of the cells dropped** (`min-width: 0`), pairs `flex: 1 1 0`, cells `flex: 1 1 0`, `flex-direction: column` in the phone layout. The old rule let the row wrap by width; the plan wants the layout to decide. At 1280 px each cell is 162 px, the widest head 132 of 140 px. Cost: a longer number or name than today's would wrap in its head (never cross the frame, `.value-cell-name` has `min-width: 0`).
- **The badge: icon one line of the words high (`1lh` of `--font-size-scene-badge`), 16.8 px, where it was 32 px; the bar 40 px wide** (the mock-up's width, a layout dimension). The plan gives no size for the icon; the mock-up has 14 px. Chosen by viewing the scene at 336 and 672 px. Cost if wrong: a one-line change; the styleguide sentence in "Other places" below.
- **The badge's own rules gained no rule in any narrower window**; the test reads the rules of `(width < 707px)` and of the phone layout and finds none that sets a size of any part.

## Problems observed

- The track of the bar of „Teraz” is `highlight`, and a row that names a rule takes `highlight` under the pointer (D-40, D-334), so under the pointer the track disappears and only the fill shows (screenshot of the hover at 1280, looked at). The body cards avoid it by not taking a hover background. Not changed: both are written in decisions; the player sees a fill with no track while the pointer is on the row. A decision of yours if it matters.
- The mock-up's phone text at the right is shorter (`reguła 2.1 · 3 z 5 min`) than D-334's `reguła 2.1 · zostało 3 z 5 min`, which is why the mock-up fits on one line and the product does not.

## Other places that state what changed

Searched, with the method of `SKILL.md` section 1 (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`), for: `too\s+narrow\s+for\s+four`, `two\s+rows\s+of\s+two`, `two\s+pairs`, `32\s+px`, `icon.s\s+side`, `rozmiar\s+ikony\s+w\s+plakietce`, `now-bar`, `body-cell-pair`, `bar.{0,30}(\*\s*2|doubled)`, and by the words of the rule (`badge`, `bar`, `thick`) in the comments of the stylesheets.

- Changed in the files of my *Change*: the comments of `src/browser/run-screen.css` that said the rows wrap by width, that the badge stacks the icon over the bar, that its icon is 32 px and its bar `--bar-width` doubled, and the bullet of the motion rule about the bar's fill (now names the bar of „Teraz” too); the doc comments of `nowProgress` and `ActionBar`.
- **Outside my *Change*, named, not changed:**
  - `src/browser/view/body-row-cells.tsx:6` — the module comment says "so that a row too narrow for four breaks into two rows of two (run-screen.css)"; the layout now decides (computer: one line, phone: two lines of two).
  - `guidelines/styleguide-browser-view.md:148` — "rozmiar ikony w plakietce jest wymiarem układu, który stoi w `src/browser/run-screen.css`, w rozmiarze własnym" — the icon of the badge now has the height of one line of the badge's words (no length in the stylesheet); the sentence holds for the badge's own size, not for a layout dimension of the icon.
- Code taken over (WAY-420): `badgeOf` in `src/browser/view/scene-picture.ts:429-448` computes the progress `(run.minute - current.startMinute + state.realMsCarry / 1000) / length` clamped to 0..1, and `nowProgress` now computes the same from `minutesLeft` and `minutes`. The two are not merged: `scene-picture.ts` is outside my *Change*, and their inputs differ (a `GameMapRun` and a `NowLine`), so a shared function would need the line's `minutes`, which the badge does not read. The `nowProgress` test compares the two bars' shares on one state, which holds them together until a merge. Drift between the two: none.

## Reaches beyond the dispatch

- `src/browser/styles.css` ranges 300-345, 695-810, 1453-1460, 2005-2050 (`.card`, `.dense-place`, `value-cell`, `.icon-mask`, `.hint-place`): to know what the body cards, the card padding and the hints already did.
- `src/browser/view/world-area.tsx`, `src/browser/view/scene.tsx` (badge, `keepInFrame`, the keying of the badge), `src/browser/view/scene-picture.ts` (`badgeOf`), `src/browser/view/body-row-cells.tsx` (head), `src/browser/sim/now-next.ts`, `src/browser/sim/game.ts` (`passRealTime`), `src/browser/tokens.css` (the tokens of slice 1), `src/browser/run-screen.css` outside the ranges (1-120, 1800-2010): the DOM that slices 9 and 10 left and the unit of the carry.
- `tests/view/now-frame.test.mjs`, `body-row-motion.test.mjs`, `headquarters-screen.test.mjs` (a helper), `game-stylesheets.mjs`, `page-document.mjs`, `tests/sim/understanding-fixture.mjs`, `program-fixture.mjs`: the way the stylesheet is read in tests and the fixtures.
- `.claude/skills/loop2-play/SKILL.md`, whole, and its `compose-state.mjs`: the walk.
- The mock-up `przejscie.html`: lines 1-30, 60-90, 160-166, 196-212, 248-254 (the plan names 69–89, and 164, 199-204, 251 through the task).

## Working copies

- A worktree of the base `13b1327b` at `.runs/slice-20/base` (with a junction to `node_modules`), built and run for the `scene-sheet` comparison: removed (`git worktree prune` clean; `node_modules` of the task worktree intact).
- Scripts, composed states, logs and the red/green logs in `.runs/slice-20/` and `.runs/slice-20-*.log`, the browser's `.playwright-cli/` with its screenshots, and the clone of the screenshots repository `.runs/screenshots/`: removed. The local game start was stopped (`npm run local:stop`).
- Pushed, outside the repository: the three screenshots above, in `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `200f48c6adcc2d4fe32a70950170e5e82c0fcc4a`.

## Unread material

- The mock-up `przejscie.html` beyond the line ranges above (the plan named 69–89; I read the lines listed under "Reaches").
- `.runs/task-cycles/ekran-wyprawy/` files other than this handoff and this report (not named).
- `guidelines/testing.md`, `styleguide-browser-view.md`, `coding.md`, `coding-browser-module.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `src/browser/AGENTS.md`, `loop2-play/SKILL.md`, `change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole. D-320, D-334, D-335, D-349: whole entries. `src/browser/run-screen.css`: the ranges 611-830, 1030-1099, 1240-1320 as the plan names, plus the parts I changed and the header and motion comments (1-120, 1800-2010); not the other ~1,100 lines.
- None of the "Read" items was skipped.

## Searches not found or unclear

- "The frame is the card of the world's top, no title" — no element of the frame is a card; the card is `run-world` (see Choices). Unclear whether the plan meant a card of its own.
- "Numer reguły i minuty po prawej się nie kurczą" against "dwie linie i pasek mieszczą się na telefonie": not both satisfiable at 360 px with the right text on one line (measured). I read "nie kurczą" as "none is cut, none gets smaller type"; unclear whether you meant one line.
- No size for the icon of the badge in the plan, the task or D-320 (the mock-up has 14 px); no source for the 40 px bar width beyond the mock-up's `.pb` (`width:40px`, line 73), which is the mock-up and not a token.
- The test helper for the stylesheet reads `document.styleSheets[0]` only; I found no `getComputedStyle` that resolves `var()` in jsdom, so the cases compare the declared text of the rules.

## Questions for the orchestrator (status is `done with concerns`, nothing blocks)

1. The right text of „Teraz” on a phone stands on two lines („reguła 1.1 ·” over „zostało 9 z 10 min”). Recommended: keep it — the alternative leaves the action with 45 px, measured. If the task meant one line, the task's two requirements conflict at 360 px and the owner of the task should say which wins.
2. Should the track of the bar of „Teraz” stay visible under the pointer? Recommended: leave as is (the cost is one frame of an absent track under the mouse; a fix needs another colour for the hover or no hover on the row).
3. The two places outside my *Change* (`body-row-cells.tsx:6`, the styleguide line 148) need a change in the slice or step that owns them.
