# Executor report — slice 32 "The menu bar in one line where it fits"

**Status:** done with concerns

- The concern: the walk did not see the wrapped state between 800 and 1279 px, because that state needs a long "Wróć do przejścia" entry, which I did not compose. The fit check at 800, 1000 and 1279 px was measured in the one-line state only.
- The concern: the fix now uses a measurement in `menu-bar.tsx` (see choices below), a change of mechanism the orchestrator should know about.

## Commits and files

- `dd66ccdc` fix: the menu bar stands in one line between 800 and 1279 px where its name, items and „Konto” fit, and wraps only where they do not, with „Konto” on the line of the name at 360 px (slice 32, D-396)
  - `src/browser/styles.css`: +13 −15 (the phone-layout block: the grid replaced by flex, classes `.menu-bar-stacked`, the block comment rewritten)
  - `src/browser/view/menu-bar.tsx`: +51 −2 (`fitsOnOneLine` and the measurement of the bar in `MenuBarView`, class `menu-bar-stacked` on the nav when the bar does not fit on one line)
- Working tree after the commit: clean.

## What changed and why

- Before: in the phone block (`@media (width < 1280px)`) the bar was a two-row grid (name and „Konto” on row 1, items on row 2). That kept two rows at every width in 800–1279 px, and kept a row gap even for the name alone (the bar of the waiting screens was 4 px higher than before the „Konto” fix).
- Now: the bar is a flex row. It stays one row, with the items between the name and „Konto” at its right edge. The nav gets `menu-bar-stacked` only when name + items + „Konto” do not fit in its width; then, in the phone block only, `.account-menu` takes `order: 1` and `.menu-bar-items` takes `order: 2; flex-basis: 100%`, so „Konto” sits on the line of the name at its right edge and the items take the line under.
- `fitsOnOneLine` measures the links of the items (their widths do not depend on the wrap), the name, the account button and the gaps from computed style. It runs in `useLayoutEffect` after each draw (deps `[props]`) and on each `ResizeObserver` callback. It returns true when the bar has no items or account (the name-only bar), and when `ResizeObserver` is absent the first measurement still runs. The class is state, so React owns the `className`.

### Choices

- **Measured class instead of pure CSS.** Pure flex and grid cannot both put „Konto” on the first line at narrow widths and at its right edge after the items at wide widths: the wrap order is the visual order, and the wrap cannot test for fit. The alternatives I rejected:
  - a width breakpoint in `@media` for the stacked state: the styleguide forbids any width threshold other than 1280 px (rule "Two layouts and one threshold between them", D-396);
  - a container query: the same objection, a new threshold;
  - a fixed reserved width for „Konto” with absolute positioning: needs a new pixel token with a source that I may not invent (rule "Every value with its source").
  - Cost of the chosen way: one measurement per draw and per resize, and a React state change on each crossing of the threshold; if a browser has no `ResizeObserver`, the bar is measured only at each draw.
- The breakpoint was not moved: the 1280 px threshold and the phone block stay as they are; the desktop block (≥1280 px) is unchanged (the stacked class has no rule outside the phone block).

## Checks

- `npx prettier --write src/browser/styles.css src/browser/view/menu-bar.tsx` — exit 0 (unchanged content for styles.css; menu-bar.tsx reformatted once, then checked).
- `npx prettier --check src/browser/styles.css src/browser/view/menu-bar.tsx` — exit 0.
- `npx eslint src/browser/view/menu-bar.tsx` — exit 0 (run after the last edit).
- `npm run typecheck` (the project's script, `node scripts/build.mjs --check`) — exit 0. A bare `npx tsc --noEmit -p .` I ran earlier exited 1; it is not the project's check, and I did not investigate it.
- `npm test -- tests/view/menu-bar.test.mjs`:
  - first run, after the first version of the measurement: exit 1, with `ReferenceError: getComputedStyle is not defined` in `fitsOnOneLine` (under jsdom the global is missing) — the failing tests were the ones that render the bar with an account; fixed by reading `getComputedStyle` from `bar.ownerDocument.defaultView` and returning true when there is no view;
  - second run, after the fix: exit 0, 32 tests, 32 pass (log `.runs/executor-32/menu-bar-test.log`).
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0, 4 tests OK (log `.runs/executor-32/token-test.log`). No new value was added (no px, no colour).
- Test-first: no new test was written. The change is layout; the jsdom suite has no layout. The behaviour is checked in the browser (walk below). I did not write an invariant test.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 12 errors, none in my files:
  - `guidelines/styleguide-browser-view.md` (7 errors);
  - `tests/sim/condition-marks.test.mjs` (5 errors: „the quotation stands in no binding sentence of `D-491`”, „does not begin a sentence of `D-300`”).
  - I did not check these on the base; they are in files I did not change (later slices' per the handoff).
- Not run: the full suite (`npm test` with no file) — held back by the handoff.

## Walk through the running product (walkthrough.md, ui_check.md, loop2-play)

Started with `npm run local` at `https://127.0.0.1:51615` (stopped at the end, `npm run local:stop` reported 1 start stopped). The browser was Chromium through Playwright CLI 0.1.22; the default config (no touch) at 1000, 1279, 800, 600, 500, 420 px; the phone config (360 × 740, touch) at 360 px. Account made through the login card with a made-up address `agent@example.test`.

Verdict per case:

| Case | By what | Verdict |
|---|---|---|
| 1000 px, signed in: name, items and „Konto” on one line; „Konto” at the right edge | Chromium, `getBoundingClientRect` of the bar, its name, its links and „Konto”; screenshot | pass — bar class `menu-bar`, one row (links and „Konto” top 8 px, name centred), „Konto” right edge 992 of 1000, no sideways scroll; screenshot `.../slice32-bar-1000-one-line.png` |
| 1279 px | Chromium, same measurement | pass — one row, „Konto” right edge 1271 (nav content right edge 1271), class `menu-bar` |
| 800 px | Chromium, same measurement | pass — one row, „Konto” right edge 792, class `menu-bar` |
| 600 and 500 px | Chromium, same measurement | pass — one row, class `menu-bar` (no sideways scroll) |
| 420 px and 360 px (phone config, touch) | Chromium, touch phone config, same measurement | pass — class `menu-bar menu-bar-stacked`; name and „Konto” on the first row („Konto” top 8, right edge 352 of the 360 px page; nav content right edge 352), the four items on the second row (top 60, the nav 116 px high); no sideways scroll; screenshot `.../slice32-bar-360-stacked.png` |
| Going back from 360 to 800 px, and 420 to 800 px | Chromium, resize steps | pass — the class drops to `menu-bar` and the bar is one row again |
| Name alone (waiting and login cards) | Chromium; the bar is measured after making the page `header` visible in the browser (not a code change) | pass with a note: the bar is 39.8 px high = name 23.8 px + 2 × 8 px padding, with no row gap; this is the height the flex bar had before the „Konto” fix (computed from the CSS, not measured on a base build). See observation 1 |
| Phone layout at 360 px: no sideways scroll, no text across its frame (beyond the expected ones), no control smaller than 48 px | `.playwright-cli/phone-measure.js` (the one of loop2-play) run on the Siedziba screen | pass — `scrollsToTheSide: false`, `controlsSmallerThan48: []`; `contentWiderThanItsBox` lists the tab bar (4 px room for the focus ring, expected per loop2-play), the camp picture (cropped by the frame, D-349/D-389) and the headquarters host (348 vs 344 px, the same 4 px tab room); `outsideTheWindow` lists the camp background and an image (cropped picture, expected) |
| Console | saved with `playwright-cli --raw console debug` to `.runs/checks/edycja-reguly-s32-console.txt` and `...-console-files.txt` | no `uncaught` line |

### Not checked

- The stacked state at 800–1279 px (the case that needs the wrap at a width where the bar does not fit in one row). It needs a long „Wróć do przejścia · {mapa} · minuta {m}” entry, which needs a map run; I did not compose one (loop2-play "Compose a game state" would allow it). Not checked in the browser.
- The open menu „Konto” in the stacked state; Firefox and Edge (manual, D-396); the phone's own Chrome.
- The name-only bar was measured with the header made visible in the browser only, not as the page shows it (see observation 1).
- Base-build comparison of the 4 px: not run (no base build).

### Observations (not changed)

1. On the login card the page's `header` carries the `hidden` attribute, so the bar with the name alone is not shown there in this build. The styleguide and the handoff say the login card shows the bar; I did not check whether that is the page's intent (no decision read for it).
2. The bar's „Wróć do przejścia” entry, when present, is the one way the bar can wrap at 800–1279 px; it is the case not covered by the walk above.

## Searches (other places that state what changed)

- Searched the tracked files (excluding `.the-way`) for the phrases about the bar's first line, the grid, `menu-bar-stacked`, and „Konto” on a line of its own: `guidelines/styleguide-browser-view.md` lines 1342–1343 (phone layout: name and „Konto” on the first line, items under, „Konto” broke onto its own line at 360 px before the fix) — still true as a rule; not changed (outside my Change). The rule does not state the 800–1279 behaviour; the orchestrator may want the styleguide to say it, which is a guideline change, not mine.
- `src/browser/styles.css` lines 1613–1623 (the touch-target block) mention the items of the bar — still true; not changed.
- No other file states the grid of the bar.

## Unread material

- `guidelines/styleguide-browser-view.md`: I read lines 1–1418 in full (the menu bar rule ends at 1411); lines 1419–1746 not read. The handoff asks for the whole file.
- `styles.css`: read lines 60–170, 280–340, 1595–1625, 1698–1752; not the rest.
- `guidelines/testing.md`: not read (I wrote no test).
- `tests/invariants/test_browser_view_token_values.py`: run, not read.
- `tests/view/menu-bar.test.mjs`: read only through its grep for bar and „Konto” lines, not whole.
- `foundations/decisions.md` D-396: read whole (lines 5706–5721); D-280, D-262 and D-285 read only as quoted in the styleguide and the tests.

## Searches not found or unclear

- I could not find in the styleguide any statement of the one-line rule for 800–1279 px; the rule describes only the phone layout (lines 1338–1363 of `guidelines/styleguide-browser-view.md`).
- The header is hidden on the login card in this build (`header[hidden]`): I did not find where the page sets it, and whether it is intended.
- The `ReactButton` for „Konto” has a height of 48 px in the phone layout (measured); I did not find a rule that says so explicitly for the bar.

## Working copies

- `.playwright-cli/` (session files, snapshots, the phone-measure script): removed.
- Screenshots: copied to the screenshot repository working copy, pushed, then the original files removed from `.playwright-cli/`.
- The screenshot clone `.runs/executor-32/screenshots`: removed; checked that the path no longer exists.
- `.runs/executor-32/bar-measure.js`: removed.
- Kept (outputs, not working copies): `.runs/executor-32/menu-bar-test.log`, `.runs/executor-32/token-test.log`, `.runs/executor-32/foundation-check.log`, `.runs/executor-32/local-start.log`; `.runs/checks/edycja-reguly-s32-console.txt` and `.runs/checks/edycja-reguly-s32-console-files.txt` (kept until the end of the cycle, per the skill).
- No worktree was made.

## Screenshots (shown to the human, D-418 place)

- 360 px, stacked bar:
  `![Menu bar at 360 px: name and Konto on the first line, items under](https://github.com/mariusznazar/screenshots/blob/365dc90b8a0ebe61a784f8a73640f8f63b180aae/loop2/edycja-reguly/slice32-bar-360-stacked.png?raw=true)`
- 1000 px, one-line bar:
  `![Menu bar at 1000 px: name, items and Konto on one line](https://github.com/mariusznazar/screenshots/blob/365dc90b8a0ebe61a784f8a73640f8f63b180aae/loop2/edycja-reguly/slice32-bar-1000-one-line.png?raw=true)`

Pushed to the branch `loop2/edycja-reguly` of `mariusznazar/screenshots` (the branch existed with an earlier check; fast-forward `4f28c6d..365dc90`).

## Questions

- None blocking. For the orchestrator: is the measured class (`menu-bar-stacked`, set by a layout measurement in `menu-bar.tsx`) acceptable, given that pure CSS cannot give the required layout without a width threshold? My recommendation is yes, with the styleguide rule for the bar stating the 800–1279 behaviour in a later slice.
