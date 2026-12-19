# Executor 18 — slice 18, the reach, the keys and the focus of a step

**Status:** done with concerns

The concerns are three choices the reviewer should weigh: the reach is made by stopping events, not by `inert`; the input "the row to leave light" is dropped; and Escape detects a block the player opened by a fixed list of class names. Each is set out under "Choices" below.

## Files and commits

- Commit `84359a72` — feat: :sparkles: a step of a first visit takes the page out of reach and the focus, a step of a later moment presses „Rozumiem” at Escape
  - `src/browser/view/controls/react-tutorial-step.tsx` +44 −4
  - `src/browser/view/controls/tutorial-reach.ts` +195 (new)
  - `tests/view/tutorial-step-reach.test.mjs` +440 (new)
- Base `68f889c2`. Nothing pushed.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/tutorial-step-reach.test.mjs`, written first, run before the code | 1 | 13 of 16 failed, each on an assertion: role "dialog" where "region" was expected, `aria-modal` null, focus on `<body>` or on a button where the frame was expected, the log `[]` where `["understood"]` was expected, Escape reaching a document listener, presses reaching controls. The 3 that passed before the code test that the step does **not** do something: no scroll event cancelled, the page in reach after the close, the focus left alone at a later step. |
| same, after the code, first run | 1 | 1 failure, a fault in the test: the precondition `page.button.focus()` logged "button focus" into the list the case compared. I fixed the test (an explicit precondition assert and the expected list including "button focus"), not the code. |
| same, final | 0 | 16 pass |
| `npm test -- tests/view/tutorial-step.test.mjs` | 0 | 22 pass |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3 tests OK |
| `npx eslint` on the three files | 0 | — |
| `npx prettier --write` on the three files | — | formatted the test file and `tutorial-reach.ts` before the final runs |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, none in my files: `guidelines/styleguide-browser-view.md:1498` and `:1524` (D-517 withdrawn), `tests/view/tutorial-picture.test.mjs:43`, `:59` (D-389) and `:92` (D-421). The same 5 errors stand on the slice's base `68f889c2`. I ran the check in a detached worktree of the base and it printed the same 5 lines, so they are not this slice's. No error points at my `decision:` lines (D-482, D-529). |

No check ran longer than 15 minutes. As the handoff says, I did not run the full gate.

## Choices

1. **The reach comes from stopping events in the capture phase on the window, not from `inert`.** The handoff left this open; this is my decision.
   - **How it works.** While a modal step stands, `holdOutOfReach` in `tutorial-reach.ts` listens on `window` in the capture phase. It stops `pointerdown`, `pointerup`, `mousedown`, `mouseup`, `touchstart`, `touchend`, `click`, `dblclick` and `auxclick` whose target lies in a part it was given, before any handler of the page hears them. It also cancels the default of the three click events, so a link is not followed and a box is not toggled. A `focusin` into a part sends the focus back to the frame.
   - **Why not `inert`.** I checked it in real Chromium (Playwright MCP, a synthetic page at `about:blank`, 800 × 600):
     - A wheel of 300 px to the side scrolled a plain horizontal strip by 300.
     - Under `inert` on the strip's parent, the same wheel left the strip at 0. Only the page itself still scrolled.
     - D-529 needs the strip of a region to scroll by the wheel under the first step of Mapy (its *Verification*, complies), and that strip is the step's own element, so `inert` would break it.
   - **The same probe with the compiled `holdOutOfReach`** (from `dist/`, run in the same browser):
     - The wheel scrolled the strip by 300.
     - A click on a link in a part was not followed, and the focus went to the dialog.
     - With the focus on the dialog, PageDown scrolled the page to y≈525 and ArrowDown scrolled it on to ≈565.
     - Tab went to „Dalej”. Enter and Space pressed it twice in total. Shift+Tab came back to the dialog and stayed on it.
     - After the reach was given back, a click on a page button reached it.
   - **What it costs.** It adds a list of event types to keep correct. Hover events (`mouseover`/`mouseout`) are deliberately not stopped: hover does not reach a control, and stopping `mouseout` would leave a hover state stuck after the step closes. If the reviewer reads "out of the reach of the mouse" as including hover, those two types have to be added.
2. **The input "the row to leave light" is dropped. This is a small mismatch between the plan and the code.**
   - The control takes `outOfReach` (the parts) and `later`. It takes no input for the light row.
   - The row lies over the dimming through slice 17's stylesheet rule (`styles.css`, `body:has(> .tutorial-step-hole) header .save-line, … .failure-line`), which picks the row by its class, not through any input.
   - With event-based reach the row needs nothing kept in reach, since it holds no control. An input for it would do nothing.
   - Slice 23 (the page) should give only the parts, for example `[header, main]`.
3. **Escape at a later step.** The handler sits on the window in the capture phase, so it runs before any handler of the page.
   - It skips pressing „Rozumiem” if, at that moment, the document holds a block the player opened. The list is fixed in `OPENED_BLOCKS`: `.more-menu-block` (menu „⋯”), `.over-screen` (a block over the screen) and `.account-menu-block` (the menu „Konto”). Each of these closes on that Escape through its own document listener.
   - Matching on class names ties the module to the markup of those three controls, which the module's comment names.
   - The end-of-run window and the editing of a rule are not in the list (see Concerns).
4. **Modal Escape** is stopped with `stopImmediatePropagation` before any handler of the page hears it. A block under the dimming (an open „⋯” or OverScreen) therefore does not close either.
5. **Focus and roles**, following the plan's *Choices*:
   - A modal step is `role="dialog"` with `aria-modal="true"`, named by `aria-labelledby` pointing at its title, and has `tabIndex` −1. It takes the focus on its frame when it first stands visible, and again when it stands at a new element.
   - A later step is `role="region"` with `aria-label="Podpowiedź"` and takes no focus.
   - On close, if the focus was inside the frame or had fallen to the body, it goes to the lit element where that element takes focus, else to the nearest ancestor with `tabindex="-1"` (the screen's host).
   - The focus moves with `preventScroll` and with `focusVisible` only when the focus came from the keyboard, as `screen-registry.ts` does for screens.
   - The reach is given back before the focus returns: both are layout effects, and their cleanups run in hook order.
6. **The shared module** is a hook, `useTutorialReach({ frame, modal, outOfReach, home, stands, onEscape })`, plus the exported `holdOutOfReach`. The window control (a later slice) calls it with `modal: true` and passes the screen it stands over as `home`.
7. **The new prop `later`** marks a step of a later moment; left out, the step is modal. Every existing user is covered: none outside the two test files exists yet.

## Own-work check

- **Requirement most likely unmet:** the scrolling of the page and of the strip by the wheel, a finger and the keys must stay while a modal step stands, and Space and Enter on its button must press it (D-529 third paragraph). jsdom cannot show this.
- **Check:** the real-Chromium probe of the compiled `holdOutOfReach` described in Choice 1.
- **Result:** the wheel scrolled the strip, PageDown and ArrowDown scrolled the page, Enter and Space pressed the step's button, a link in a part was not followed, and the focus stayed with the dialog. The probe also showed why `inert` was rejected.
- **What the probe did not cover:** touch scrolling, which Playwright did not perform, and the real game page.
- **Mutations in my head that no test catches:**
  - the `.account-menu-block` entry of `OPENED_BLOCKS`: no test opens the menu „Konto”, because drawing it needs `createMenuBar` with an account and a client;
  - the `stands` gate before taking the focus: jsdom lets a hidden frame take the focus;
  - `touchend`, `pointerup`, `mouseup`, `dblclick` and `auxclick` individually;
  - the case where the lit element has left the page by the time the step closes, in which nothing moves the focus.

## Walk

- **This change alters no behaviour a user sees in the running product:** no screen draws a step yet, and the page gives the parts only in Slice 23.
- **Left to Slice 24, as the slice's *Goal* says:**
  - task *To do*, item 1, fourth bullet (line 38): the reach, Escape, scrolling, Space and Enter;
  - the fifth bullet (line 40): the frame not on the menu bar or the row of warnings, the focus on stand and on close;
  - Settlements to record, rows 20, 21 and 22.

## Reaches beyond the handoff

- `src/browser/view/over-screen.tsx` (whole) and `src/browser/view/menu-bar.tsx` (lines 150–260 and the class names): to learn how the blocks the player opens close on Escape, and their classes.
- `src/browser/view/screen-registry.ts:100–140`: how screens move the focus to their container.
- `src/browser/view/headquarters.tsx:425–445`, plus a grep of `tabIndex = -1` across `src/browser/view`: what a screen's container is.
- `src/browser/styles.css`, the tutorial step rules (2040–2171) and `.screen` (240–259): how slice 17 lit the row of warnings.
- `src/browser/view/end-window.tsx`, `rule-panel.tsx` and `team-cards.tsx`, Escape handlers only, by grep.
- `.the-way/elements/common/foundation_check.py:927–971` and `foundation_text.py:113`: the rule a `decision:` quotation must meet.
- `foundations/decisions.md`, D-518 to D-530: read while reading D-482 and D-529.

## Other places that state what changed

- **Searched for:**
  - `another\s+slice's`, `takes\s+nothing\s+under\s+it`, `answers\s+no\s+key`, `tutorial-reach`, `aria-modal` and `out\s+of\s+the\s+reach`, over the files git tracks outside `.the-way`;
  - `ReactTutorialStep` / `react-tutorial-step` (its users).
- **Changed, inside my *Change*:** the module comment of `src/browser/view/controls/react-tutorial-step.tsx` (lines 19–23), which said "The step takes nothing under it out of reach, answers no key of its own and takes no focus".
- **Named only, outside my *Change*:**
  - `tests/view/tutorial-step.test.mjs:5–6` says "The reach, the keys and the focus are another slice's". It is still true of that file, since the new file holds those cases, but a reader may take it as "not done".
  - `guidelines/coding-browser-module.md:363–366` (the list of shared controls) and `guidelines/styleguide-browser-view.md`, section "Hints of the tutorial" (1522–1529) and "States of shared controls": neither names the step or its reach yet. The task gives those to later slices (*To do*, items 13 and 14).
  - The kitchen-sink page draws no step yet. That is a later slice's (*To do*, item 1, sixth bullet).
- **Repeated code:**
  - `focusQuietly` in `tutorial-reach.ts:65–69` repeats `focusContainer` in `src/browser/view/screen-registry.ts:126–130`: the same reading of `:focus-visible` on the element that held the focus, and `focus({ preventScroll: true, focusVisible })`. The only drift is that mine reads `activeElement` from the element's own document, not the global `document`. `screen-registry.ts` is outside my *Change*, so I did not merge them. A merge would export one helper, for example from a module both import.
  - `TAKES_FOCUS` plus `closest("[tabindex='-1']")` in `tutorial-reach.ts` is similar to, but deliberately different from, `isScreenHost` in `over-screen.tsx:129–134`. That one tests an element; mine finds a container. I left them apart.

## Concerns (problems as observed, causes not verified)

- **The end-of-run window** closes on Escape through a React `onKeyDown` on its own section (`end-window.tsx:101–103`). It is not in `OPENED_BLOCKS`, so with a later step standing and the focus in that window, one Escape would both close the window and press „Rozumiem”. D-529 names only blocks the player opened, and the end window is not one. Whether a later step can stand together with that window is for the slices that wire the moments to decide.
- **The editing of a rule** has its own Escape handler (`rule-panel.tsx:522–526`). It is not a block over the screen, so an Escape with the focus in the editing would also press „Rozumiem” of a later step. D-529 does not settle this.
- **The strip "by the keys":** the focus cannot enter the strip under a modal step, so the arrow keys scroll the page, not the strip. D-529 lists the strip and the keys in one sentence; I read the keys as scrolling the page. If it means the strip too, a further design is needed.
- **The light row and assistive technology:** `aria-modal="true"` may hide the row of warnings, which lies outside the dialog, from a screen reader while a modal step stands. I did not verify this.

## Working copies

- `.runs/executor-18/`, my directory:
  - it held the logs of the test runs, the probe copy `reach-probe.js` (the compiled module with its React import stubbed), and the detached worktree of the base at `.runs/executor-18/base`;
  - I removed the worktree with `git worktree remove --force .runs/executor-18/base`, then `git worktree prune`, then removed the directory. Nothing remains.
- The Playwright browser is closed.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: I read lines 1–226 and 269–277, which include the named passages 38–40 and 276. Lines 227–268 and 278–390 I did not read, except the headings found by grep.
- "Foundation entries, rows 1, 43, 44, 45": the table is the plan's, which the handoff forbids me to open, so I could not read the rows themselves. I read D-529 whole (Settlements rows 20–22, which the handoff ties to rows 43–45) and D-482 whole (taken as row 1). That mapping is my assumption.
- D-501: I did not read it whole. My tests cite no sentence of it.
- Every other file and entry the handoff names I read whole.

## Searches not found or unclear

- What the plan's "Foundation entries, rows 1, 43, 44, 45" refer to: the handoff gives no table, and the plan may not be opened. I assumed row 1 is D-482 and rows 43–45 are the three paragraphs of D-529.
- The slice's plan text asks that the control be given "the row to leave light", but slice 17 already lights that row by its class in `styles.css`, and with event-based reach the row needs no input. The two disagree; I followed the code and dropped the input (Choice 2).

## Return: the defect of the step found by the walk of slice 24

The orchestrator sent me back for defect 1 of `executor-24-report.md`: at a window of 360 × 480 px, scrolling to the end of the page while step 2 of Postać stood made React stop with error 185 and took the step down. That is the only part of that report I read.

- **Commit** `b4702131` — fix: :bug: the frame of a tutorial step stands in the coordinates of the window, so its place no longer lengthens the page and moves itself again without end
  - `src/browser/view/controls/react-tutorial-step.tsx` (slice 18's list): +20 −13
  - `src/browser/styles.css` (outside slice 18's list, changed because the orchestrator sent me back): +5 −6
  - `tests/view/tutorial-step.test.mjs` (outside slice 18's list, changed because the orchestrator sent me back): +115 −18

### The cause

The cause is verified: the browser reproduction, the jsdom model and the fix all agree on it.

- **What the walk did:** step 2 lights the content of „Wyposażenie”, page 473.78–817.78 px, at the end of a page 818 px high; the frame is 231 px high.
- **What the frame did:** it stood `position: absolute`, in the page's coordinates. Placed under its element, it lengthened the page to 1061 px. The end of the scroll then stood at a fractional offset (580.78), which the browser rounds down.
- **The loop, step by step:**
  - At the rounded offset, the frame under its element ended 0.78 px below the window. That did not count as fitting, so the frame stuck to the bottom of the window (`position: fixed`), which shortens the page back to 818 px.
  - At 818 px the scroll falls back to 338, the stuck frame lies on the element, and the frame goes under it, absolute again, which lengthens the page again.
  - The layout effect that places the frame runs after every render, so this went round synchronously until React stopped.
- **Probe in real Chromium, before the fix** (Playwright CLI, phone settings, touch, `resize 360 480`): the frame's top went from 230.781px to 829.781px and the scroll range from 818 to 1061, then `Minified React error #185` and no step.

### The fix

- The frame stands `position: fixed` on every side, as its hole already did. Its `top`/`left` are window coordinates, and the scroll offset is gone from what is compared.
- It therefore lengthens no page, so its place can no longer move the end of the scroll, and a measurement after its own drawing gives the same place.
- It is placed anew at each scroll inside `flushSync`, so it moves with its element in the same frame the browser paints.
- The `.tutorial-step.stuck` rule (`position: fixed`) is removed as redundant. The class `stuck` stays as the mark of the side.
- The comments of the control and of `styles.css` say why.

### The failing test first

- Test: `tests/view/tutorial-step.test.mjs`, case „a step at the end of the page scrolled to its end stands, its place no longer moving the end of the scroll”.
- Its page model: a frame the game's stylesheet sets `absolute` lengthens the scroll range to its bottom, a `fixed` one lengthens nothing, the offset stands at the end of the range rounded down, and the element's rectangle follows the scroll. It uses the walk's numbers.
- Before the fix: `npm test -- tests/view/tutorial-step.test.mjs` exit 1, this case alone failing with `expected null, got "Maximum update depth exceeded. …"`.
- After the fix: passes, with the scroll at 338 and the frame at 491.5 px.

### Changed tests

Three cases asserted the frame's place in page coordinates or its `absolute` position. The cause lies in the defect, so I changed them with it:

- „the step adds nothing …”: the frame is now `fixed`.
- The case of the frame 12 px under its element: 192 px in window coordinates rather than 492 px in page coordinates. It now also moves the element by a scroll of the page and expects 132 px.
- „the dimming and the frame move with their element when the frame the element stands in scrolls”: 132 rather than 432.

### Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/tutorial-step.test.mjs` (before the fix) | 1 | the new case fails, maximum update depth exceeded |
| `npm test -- tests/view/tutorial-step.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/tutorial-step-reach.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/tutorial-layer.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/tutorial-character.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/tutorial-window.test.mjs` (also run, it shares `styles.css`) | 0 | 10 pass |
| `npm test -- tests/view/shared-controls.test.mjs` (also run, it draws the step) | 0 | 177 pass |
| `npx eslint` on the changed TS/test files; `npx prettier --write` on the three files | 0 | — |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors left, only `guidelines/styleguide-browser-view.md:1498` and `:1524` (D-517 withdrawn), as the orchestrator allows |

### In the browser after the fix

Where I checked: `npm run local`, Playwright CLI with `.playwright/cli.phone.config.json` (touch, phone layout), Chromium, made-up account `agent@example.test`, character „Ala”, screen Postać, step 2 „Wyposażenie” reached by a tap on „Dalej”. In each window size the probe scrolled to 300, then to the end (smooth), then back to the top, then in 60 px instant steps down the page.

- **360 × 480:**
  - no error, and the step stood throughout;
  - at the end (scroll 338, range steady at 818) the frame stood under its element, out of the window, at 492–723 px, as D-529 accepts ("a player may scroll the lit element and the frame off the screen and has to scroll back");
  - back at the top the frame stood at 241–472 px with „Pomiń” and „Dalej” in the window (409–457 px);
  - a tap on „Dalej” led to step 3 „Wyślij ją na wyprawę”;
  - on step 3 the same scrolls and a tap on „Pomiń” closed the steps, with the focus on „Wybierz mapę →”, the lit element.
- **360 × 740:** no error; at the end and back the frame stood in the window, with „Pomiń” and „Dalej” in the window.
- **Console:** saved to `.runs/checks/executor-18-fix-console.txt`. It holds only the ordinary 401 of the account request before signing in.

### Side observation

After „Załóż” of the first character on Siedziba, no step of Siedziba stood in my session. D-520 has them stand right after „Załóż”. I did not investigate; it is outside this return.

### Working copies

- `.playwright-cli/` (the probe script and its output) is removed.
- The local start is stopped and the browser closed.
- The jsdom repro needed no copy.

## Return 2: the frame of a step on the phone bar of the page of a map (slice 28's walk)

The orchestrator sent me back for the concern of `executor-28-report.md` (only that part read). At 360 × 740 on the page of a map, step 2 „Cel mapy” stood at 476–707 px, over the phone bar (667–740 px) with „Wejdź →”. `stepPlace` found no clear side and fell back to "under".

- **Commit** `e61fe235` — fix: :bug: a tutorial step never lays its frame on a zone it keeps clear: it scrolls its element so that the frame stands beside it, and covers the least of the element only where nothing else is left
  - `src/browser/view/controls/react-tutorial-step.tsx` (slice 18's list): +190 −40
  - `tests/view/tutorial-step.test.mjs` (outside slice 18's list, changed because the orchestrator sent me back): +123 −3

### The rule I chose and why

1. **When a step stands, the page scrolls** (`standingScroll`, replacing `scrollIntoView({ block: "center" })`).
   - **Search:** among the scrolls the page can make, keep only those at which the frame stands whole in the window and off every zone kept clear. Of those, the scroll is chosen by these criteria, in order:
     1. it covers the least of the element;
     2. the frame stands beside the element at its 12 px rather than over it;
     3. it leaves the least of the element out of the window;
     4. it is nearest to the mockup's centring scroll.
   - **Zones:** the header and the element move with the page. A zone whose computed position is `fixed` or `sticky` (the phone bar) stays in the window.
   - **Effect:**
     - The element is centred as before where the frame fits there.
     - On the page of a map the page scrolls just far enough (40 px in the walk's numbers) for the frame to stand under „Cel”, off the bar.
     - An element too tall to stand whole with its frame and the zones gets the frame beside it, off the zones, with a part of the element out of the window, which the player scrolls to.
     - Only where no scroll gives the frame room beside the element does it cover the least of the element.
   - The scroll is made once per element (when a step stands at it), never again at the player's scroll and never from a scroll event, so it cannot feed itself. My fix b4702131 stands: the frame is `fixed` and lengthens no page.
2. **While the page stands or the player scrolls** (`stepPlace`):
   - First, under, stuck to the bottom of the window (phone layout) or above, whole in the window, off the element and every zone, as before.
   - Else under or above, partly or wholly out of the window, off both, as before. This keeps D-529's "a lit element taller than the screen of a phone can be read to its end" and its accepted "the player may scroll the frame off the screen and has to scroll back".
   - **New:** where both of those would lie on a zone, the frame stands in the window, off every zone, over the element. It takes the place that covers the least of the element, and of equal places the lowest, so the lower part. This is the side `over`.
   - Where the window has no such room at all, the frame stands under the window, off every zone.
   - The frame never lies on a zone it is told to keep clear.
3. **Why this rule and not "cover the least of the element's lower part whenever the window cannot hold element, frame and zones":**
   - D-482 has the step never cover its element, and D-529 keeps a tall element readable to its end by scrolling.
   - A frame that always covered part of a tall element would hide some of it at every scroll position.
   - So covering the element is the last resort, and for a tall element I chose to let part of the element leave the window (the player scrolls to it) over covering it.
   - I first tried the other rule (cover least whenever the window cannot hold all three). It broke three placement cases that encode D-529's reading-to-the-end (an element taller than the window, framed out of the window), so I reverted to this one. Those three cases stand unchanged and pass.

### The failing tests first

Run against the code before the fix, with `standingScroll` stubbed to `return 0` so the import resolved: `npm test -- tests/view/tutorial-step.test.mjs` exit 1, 5 failures, each on an assertion:

- `stepPlace` with the walk's numbers (element 275–464, header 0–116, bar 667–740, frame 344 × 231, window 360 × 740): expected `{side:"over",left:8,top:436}`, got `{side:"under",left:8,top:476}`. The frame stood on the bar.
- `standingScroll` for the same geometry, the bar staying and the header moving: expected 40, got 0.
- `standingScroll` for an element 600 px tall in 740 px with the bar: the test then expected 200; I later changed it to 376 together with the rule (see below). Got 0.
- The rewritten centring case (now `window.scrollTo`, element 600–680 in a window of 800, page 3000): expected `[{top:240}]`, got `[]`.
- The new case on a page with a sticky bar (360 × 740, scrollY 300): expected `[{top:340}]`, got `[]`.

### Changed tests

- **The centring case:** it asserted `scrollIntoView({ block: "center" })`. The control now scrolls the page with `window.scrollTo` to the computed top, and `recordScrolls` stubs `scrollTo`. The cause is the new requirement: a centring scroll left the frame no room off the bar.
- **The tall-element case:** I wrote it first expecting 200 and the frame over the element, under the rule I first tried. After the reasoning in 3 above, it expects 376: the frame under the element, off the bar, the element's top 176 px out of the window, which is the least any such scroll leaves out.

### Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/tutorial-step.test.mjs` (before the fix, stub) | 1 | 5 fail as above |
| `npm test -- tests/view/tutorial-step.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/tutorial-step-reach.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/tutorial-layer.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/tutorial-map-page.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/tutorial-character.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/tutorial-headquarters.test.mjs` | 0 | 3 pass |
| `npm test -- tests/view/tutorial-maps-catalogue.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/screen-focus.test.mjs` | 0 | 2 pass |
| `npm test -- tests/view/account-screen.test.mjs` | 0 | 135 pass |
| also: `shared-controls`, `tutorial-window`, `tutorial-paths` | 0 | 177, 10, 10 pass |
| `npx eslint` on the two files; `npx prettier --write` on them | 0 | — |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors left, only `guidelines/styleguide-browser-view.md:1498` and `:1524` (D-517) |

### In the browser after the fix

Where I checked: `npm run local`, Playwright CLI, Chromium, made-up account `agent@example.test`, character „Ala”.
- For 360 × 740 and 360 × 480 I used the phone settings with touch and tapped.
- For 1280 × 720 I used an ordinary session with no touch and clicked.
- On Mapy I reached step 1 from the catalogue, then tapped or clicked „Dalej” for steps 2 and 3, each measured after the step's scroll settled (2 s).
- The measurement read the frame's rectangle, the hole (the element) and every `[data-tutorial-clear]` zone and the header.

| Window | Step | Frame (y px) | Element (y px) | On the element | On a zone | Whole in the window |
|---|---|---|---|---|---|---|
| 360 × 740 | 1 Krainy i mapy | 456–732 (stuck) | 240–455 | no | no | yes |
| 360 × 740 | 2 Cel mapy | 435–666 (under) | 234–423 | no | no (bar 667–740) | yes |
| 360 × 740 | 3 Wyślij postać | 80–266 (above) | 278–651 | no | no | yes |
| 360 × 480 | 1 | 196–472 (stuck) | −20–195 | no | no | yes |
| 360 × 480 | 2 | 175–406 (under) | −26–163 | no | no (bar 407–480) | yes |
| 360 × 480 | 3 | 0–186 (above) | 198–571 | no | no (bar 407–480) | yes |
| 1280 × 720 | 1 | 438–706 | 184–426 | no | no | yes |
| 1280 × 720 | 2 | 469–670 | 298–457 | no | no | yes |
| 1280 × 720 | 3 | 108–286 | 298–675 | no | no | yes |

- **What the table means at 360 × 480:**
  - at step 2 the element, its frame and the bar do not fit together, so 26 px of the element's top stands above the window;
  - at step 3, 91 px of the card's bottom stands below the window, under the bar;
  - in both, the frame covers neither element nor bar.
- **Postać step 2 at 360 × 480, touch:** the step stood at scroll 230 with the frame above the element (0.8–231.8 px, element 243.8–587.8 px), off both.
  - Scrolled to the end (338) the frame went out of the window under the element. Scrolled back in 40 px steps it came back above, then stuck at the top of the page. There was no error at any point.
  - „Dalej” then led to step 3.
- **Console:** no `uncaught` line in any session (`.runs/checks/executor-18-place-phone-console.txt`, `…-computer-console.txt`, `…-postac-console.txt`).

### Correction of my earlier side observation

In return 1 I wrote that no step of Siedziba stood after „Załóż”. In this session the step „Samouczek · 1 z 3 · Drużyna” stood right after „Załóż”, and it blocked the tap on „Mapy” until I skipped it. My earlier observation was most likely read too early, and I withdraw it.

### Working copies

- `.playwright-cli/` (the measuring scripts and outputs) and `.runs/executor-18/` (the set-aside copy of the fix and the test logs) are removed.
- The local start is stopped and the browser closed.
