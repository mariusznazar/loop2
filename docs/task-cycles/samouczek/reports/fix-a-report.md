done with concerns — fix A (code and tests of the whole-change review), task cycle "samouczek"

# Report — fix A

**Status:** `done with concerns` — I3, the first group of I4, Minors 2, 3, 4, 5, 8, 11 and 13, and the code half of Minor 12 (addendum at the end) are fixed; Minor 7 is fixed in part; Minors 6 and 10 are not fixed and stand under **Defects left uncorrected** with their reasons.

## Commits (on `task/samouczek`, after `ac6e8fcd`, not pushed)

| Commit | What |
|---|---|
| `a63c18e7` | I3 and Minor 11: a step of a later moment scrolls only where its element is wholly out of the window, and then by the least scroll; a step never stands over its element |
| `99872793` | I4 first group and Minor 8: window heading in capitals with letter spacing, title 22 px, numbered points; the kitchen-sink page has a window with points and a note |
| `340d4642` | Minor 4: no hint stands on the screen of a map run that has ended (the fact `endedRunShown` dropped) |
| `f1b51623` | Minor 7 (in part), Minor 13, Minor 5: the layer scans its marks again at a resize and at the first change after the game element comes into the page, otherwise only at a change that touches a mark; the three repeats merged |
| `83f484f6` | Minor 3 and Minor 2: the props `underNow`/`underCells` removed; the JSDoc of `DOCUMENT_V21` corrected |

Files changed (added / removed lines, `git diff --numstat ac6e8fcd..HEAD`):

- `src/browser/view/controls/react-tutorial-step.tsx` +70 −80
- `src/browser/view/controls/react-tutorial-window.tsx` +4 −4
- `src/browser/styles.css` +11 −4
- `src/browser/tokens.css` +4 −1
- `src/browser/kitchen-sink/tutorial-samples.tsx` +29 −2
- `src/browser/view/tutorial-tracker.ts` +6 −9
- `src/browser/view/tutorial-layer.tsx` +59 −37
- `src/browser/view/pick-pause.ts` +24 (new)
- `src/browser/view/run-entry.ts` +2 −6
- `src/browser/view/program-head.tsx` +1 −4
- `src/browser/sim/data/hints.ts` +6 −0
- `src/browser/view/condition-field.tsx` +12 −3
- `src/browser/view/tutorial-bracket.tsx` +3 −12
- `src/browser/view/now-rows.tsx` +2 −6
- `src/browser/view/body-row-cells.tsx` +2 −7
- `tests/view/tutorial-step.test.mjs` +45 −8
- `tests/view/tutorial-window.test.mjs` +19 −0
- `tests/view/tutorial-tracker.test.mjs` +12 −7
- `tests/view/tutorial-layer.test.mjs` +81 −4
- `tests/view/body-row-explanation.test.mjs` +19 −11
- `tests/sim/saved-game.test.mjs` +1 −1

## Each finding

### I3 — fixed (`a63c18e7`)

`measuredStandingScroll` (`src/browser/view/controls/react-tutorial-step.tsx`) now returns 0 for a step of a later moment while any part of its element lies in the window (`rect.bottom > 0 && rect.top < innerHeight`). Where the element lies wholly out of the window, `standingScroll` gets `nearest: true`, so of the scrolls that show the frame whole beside the element it takes the one nearest to where the page stands, not the one nearest to the middle. The effect now lists `later` among its dependencies (rule "Efekty" of `guidelines/coding-browser-module.md`). `stepPlace` is not changed for I3; Minor 11 changes it (below).

Test written first: `tests/view/tutorial-step.test.mjs`, „a step of a later moment scrolls the page only where its element stands wholly out of the window, and then as little as brings both in” (`// decision: D-482` „A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach…”). Element in the window but not at its middle → no scroll; partly in the window → no scroll; wholly under the window (900–980 in an 800 px window) → scroll 180 (the middle would be 540). The failing run: `npm test -- tests/view/tutorial-step.test.mjs` exit 1, „expected [], got [{"top":240}]”. Passing after the fix: same command, exit 0, 28 pass.

Checked in the running game (section "UI check"): at the chill step `scrollY` was 0 before and after the step stood, at 1280 × 720 and at 360 × 740 with touch, with „▶ Wznów” in the window (360 px: at 202–250 px). Executor 31 had measured the header at −163 px / −42 px under the old scroll.

### I4, first group — fixed (`99872793`)

- Small heading of a window: `.tutorial-window-heading` gets `text-transform: uppercase` and `letter-spacing: var(--tutorial-window-heading-letter-spacing)`.
- Window title: `.tutorial-window-title` gets `font-size: var(--font-size-tutorial-window-title)`. The step's title keeps `--font-size-heading`: the mockup's `.pop .tt` is 16 px.
- Two new tokens in `src/browser/tokens.css`, sourced as the other values taken from the mockups: `--font-size-tutorial-window-title: 22px` (`samouczek.html` line 181, `postac.html` line 157, `.modal h2`) and `--tutorial-window-heading-letter-spacing: 0.08em` (`samouczek.html` line 180, `postac.html` line 156, `.modal .k`). The source form is the styleguide's "wartości z makiet przeglądu makiet z 2026-12-11 — wybór Mariusza z tego przeglądu, plik makiety i linia". The finding requires the mockups' values, so I wrote no value of my own. The request should still name both tokens for the human, as every new token value is named.
- Numbered points: `react-tutorial-window.tsx` draws `ol` in place of `ul`. The data keep the points as a list and the window numbers them. The indent of the list went from `--space-m` to `--space-l`, so the numbers „1.” stand flush with the heading. This was measured at 1280 px: heading left 397 px, numbers from about 397 px. The mockup indents by 20 px, which the spacing scale does not hold.
- Test written first: `tests/view/tutorial-window.test.mjs`, „the points stand numbered, in an ordered list, in the order of the data”. Failing run: exit 1, „expected "OL", got "UL"”. After the fix: exit 0, 11 pass. Upper case, letter spacing and 22 px have no test: a test of them would check only a constant (method section 2). They were read in the browser: `textTransform` uppercase, `letterSpacing` 1.04 px (0.08 × 13 px), title `fontSize` 22 px.
- The second group of I4 was not touched.

### Minor 2 — fixed (`83f484f6`)

`tests/sim/saved-game.test.mjs:2261` now reads „the one before version 22”, with no word "current", as the comments at 2148 and 3021 read. Comment only; the file was not run.

### Minor 3 — fixed (`83f484f6`)

`underNow` (`now-rows.tsx`) and `underCells` (`body-row-cells.tsx`) are removed, with the sentence about them in the module comment of `body-row-cells.tsx` and the now unused `ReactNode` import there. `tests/view/body-row-explanation.test.mjs` passed its stand-in through `underCells`. It now draws the stand-in after the row, where `world-area.tsx:114-120` puts what stands under the row, and asserts that the explanation ends the row and that the row's next sibling is the stand-in. The cause lies in the data: no caller passes the prop. The order "cells, explanation, what follows" is still asserted.

Runs: `npm test -- tests/view/body-row-explanation.test.mjs` exit 0 (6 pass), and `body-row-cells`, `body-row-clothing`, `body-row-motion` exit 0.

### Minor 4 — wired by derivation, the fact dropped (`340d4642`)

I dropped `TutorialFacts.endedRunShown`. `canStand` (`src/browser/view/tutorial-tracker.ts`) now refuses every hint where the registry's screen is the screen of a map run and `mapRunGoesOn(state)` is false. The tracker already holds both, so no screen has to report anything.

The test that set the fact by hand was rewritten into a real case: „no hint stands on the screen of a map run that has ended, and one whose moment lasts stands on another screen”. An ended map run, the run screen, an editing with a bracket: no window. Then the screen „program”: the window of the first bracket stands. Failing run before the code: exit 1, „expected null, got [object Object]”. After: exit 0, 16 pass.

### Minor 5 — merged (`f1b51623`)

- ✓/✗: `ConditionMark` of `condition-field.tsx` is exported with an optional `className`, and `tutorial-bracket.tsx` draws its marks with it (class `tutorial-bracket-mark`, so `tutorial.css` keeps its rules). One difference: the bracket drew the data's string itself, while `ConditionMark` draws ✓/✗ from `holds`. For the data's „✓”/„✗” both give the same.
- `playHeld` (`tutorial-layer.tsx`) and the body of `playPick` (`run-entry.ts`): one function, `playPickHeld`, in the new `src/browser/view/pick-pause.ts`. It is not in `run-screen-state.ts`, whose comment says that module "calls no act of the store", and not in `run-entry.ts`, which would make the layer import the whole entry.
- `NAME`/`NAME_PLACE`: one constant `NAME_PLACE = "{imię}"` exported from `src/browser/sim/data/hints.ts`, where the texts that hold it stand. Both views import it.
- Runs: `pick-animation-button` exit 0 (8), `pick-animation-hint` exit 0 (6), `tutorial-bracket` exit 0 (6), `rule-editor` exit 0 (51), `program-panel` exit 0 (62), `run-screen` exit 0 (25).

### Minor 6 — not fixed (see **Defects left uncorrected**)

### Minor 7 — fixed in part (`f1b51623`)

- Media query: `watchMarks` (`tutorial-layer.tsx`) scans again at every `resize` of the window. Test „a mark that a stylesheet hides or shows with no change inside the game element is read again when the window changes its size”. A `<style>` added in `head` hides the mark, then `resize`: the step goes; the style removed, then `resize`: it stands again. Failing before: exit 1, „the element is not rendered: expected null, got [object Object]”.
- Game element connected after the layer was built: the observer of the game element now scans at the first change inside it after the element has come into the document, whatever that change touches. Without this, the filter of Minor 13 would have made the case worse. Test „the marks of a game element put into the document after the layer was built are read at the first change inside it, whatever it touches”. I saw it fail with that one condition taken out (exit 1, „expected "discovery", got undefined”) and restored the code.
- Not fixed: a game element that comes into the page and then sees no change at all stays unread, as before. The full fix (watching the document for its arrival) is under **Defects left uncorrected**.

### Minor 8 — fixed (`99872793`)

`src/browser/kitchen-sink/tutorial-samples.tsx` has the window „Okno z punktami i dopiskiem”: three made-up points, the first opening with a word in `strong`, and a note. No test covers the samples, and none existed before. `tsc -p tsconfig.kitchen-sink.json` exit 0. I did not open the page: `npm run kitchen-sink` opens the user's default browser.

### Minor 10 — contested (see **Defects left uncorrected**)

### Minor 11 — fixed (`a63c18e7`)

The fallback side `over` is gone (`StepSide` is `"under" | "above" | "stuck"`). Where under and above both lie on a zone, the frame stands under its element, pushed past each zone it would lie on. Where the zone is the bar at the bottom of the window, that is out of the window, until a scroll gives it room. So it never covers the element, as task item 1 writes it: „Krok nigdy nie zakrywa elementu, który podświetla”. `standingScroll` ranked by what the frame covers and by `over`; with neither possible, it now ranks by what of the element is out of the window, then by the distance to its aim.

Two existing tests checked the old fallback, and I changed them. The cause is in the requirement („nigdy”): „where no side of the element has room off the zones, the frame stands under the element past the zone it would lie on, on neither” (expected `{ side: "under", top: 740 }`, was `{ side: "over", top: 436 }`), and the line of „on a page with a bar pinned to the bottom of the window…” that read the frame before the scroll lands (740 px, was 436 px). The test of the scroll itself (by 40) is unchanged and passes. Failing run before the code: exit 1, both cases. After: exit 0.

Accepted with it: while the player scrolls the element through the band where no side has room, the frame is out of the window, rather than over the lower part of the element.

### Minor 13 — fixed (`f1b51623`)

The observer of `watchMarks` scans only where a record touches a mark: an attribute of a mark changed, an attribute of a marked element or of one that holds one, or such an element added or removed (`touchesMarks`). A drawing of the clock (a style, a class or text of an element holding no mark) makes no scan.

Test „a change inside the game element that touches no mark and no element holding one makes no new scan, and one that hides a mark does” counts `getComputedStyle`. It counts 0 after changes to an unmarked element, and more than 0 after `hidden` on the holder of a mark. Failing before: exit 1, „expected 0, got 5”.

Not caught by the filter: a CSS rule that hides a mark through a sibling or `:has()` selector when an unmarked element changes. I searched every `display: none` in `src/browser/*.css`: none hides through such a selector today.

## Checks (command → exit code)

The one command for the whole suite was not run, as the handoff says. The handoff's own list of checks is all focused.

- `npm test -- tests/view/tutorial-step.test.mjs`: 1 (written first, I3), then 1 (written first, Minor 11), then 0 (28 pass)
- `npm test -- tests/view/tutorial-window.test.mjs`: 1 (written first), then 0 (11), again 0 on the committed tree
- `npm test -- tests/view/tutorial-tracker.test.mjs`: 1 (written first), then 0 (16)
- `npm test -- tests/view/tutorial-layer.test.mjs`: 1 (three written first), then 0 (15); with the arrival condition taken out 1, restored 0
- One by one, log `.runs/fix-a/focused.log`:
  - 0: tutorial-band-chill (8), tutorial-bracket (6), tutorial-campfire-editing (3), tutorial-character (4), tutorial-copy-amber (7), tutorial-first-run-steps (5), tutorial-first-run (8), tutorial-headquarters (3), tutorial-map-page (6), tutorial-maps-catalogue (6), tutorial-menu-wait (2), tutorial-moments (9), tutorial-paths (10), tutorial-picture (4), tutorial-skills-window (8), tutorial-step-reach (16)
  - 0: body-row-cells (9), body-row-clothing (6), body-row-explanation (6), body-row-motion (9), pick-animation-hint (6), rule-editor (51), program-panel (62), run-screen (25), character-screen (47), headquarters-screen (66), shared-controls (177)
  - 1, first version of the Minor 7 fix: pick-animation-button (5 fail), screen-focus (2 fail), account-screen (15 fail), each „An update … was not wrapped in act(...)”; see **Problems as observed**
- After the second version of the Minor 7 fix: `tutorial-layer` 0 (15), `pick-animation-button` 0 (8), `screen-focus` 0 (2), `account-screen` 0 (135)
- `npm test -- tests/invariants/test_browser_view_token_values.py`: 0, and again 0 on the committed tree
- `npm test -- tests/quality/test_function_and_file_size.py`: 0, and again 0 on the committed tree
- `npm test -- tests/invariants/test_design_token_sources.py`: 0
- `npx eslint <the 19 changed TS/JS files>`: 0
- `npx prettier --check` (the changed files, `styles.css` and `tokens.css` included): 0
- `npx tsc --noEmit -p tsconfig.browser.json`, `-p tsconfig.kitchen-sink.json`, `-p tsconfig.sim.json`: 0, 0, 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 („0 errors”), after the commits
- Not run:
  - `tests/sim/saved-game.test.mjs`: only a comment changed.
  - `python -B .the-way/instruction-files/check_instructions.py`: I changed no guideline and no file that check reads.
  - The full suite: the handoff forbids it, and nothing else runs it before the merge.

## UI check (`ui_check.md`) and the walk asked by the handoff

The handoff asks for a walk of the visible changes. `fix.md` says a fix does not repeat the walk (WAY-406), and that mismatch is reported here. I made the screenshots `ui_check.md` asks for, of the states I changed.

`npm run local` at `https://127.0.0.1:52317`, Playwright CLI 0.1.22, a made-up account `agent@example.test`. Steps of Siedziba and Mapy skipped with „Pomiń”, then „Wejdź jako Ala →” on Skraj lasu.

1. 1280 × 720, window „Jak myśli Ala”: heading „PIERWSZA WYPRAWA” in capitals with spaced letters, title 22 px. ![window of the first map run, 1280](https://github.com/mariusznazar/screenshots/blob/90108bcf520c1cec6e754b68b62a90a382968275/loop2/samouczek/fix-a-window-first-run-1280.png?raw=true)
2. 1280 × 720: „Pomiń samouczek”, „Wznów”, 16×. At minute 84 the chill step „Postać marznie” stood, its frame above the temperature card. `scrollY` was 0 before and 0 after, and the header with „▶ Wznów” stayed in sight. ![chill step, 1280](https://github.com/mariusznazar/screenshots/blob/90108bcf520c1cec6e754b68b62a90a382968275/loop2/samouczek/fix-a-chill-step-1280.png?raw=true)
3. 360 × 740, touch (`.playwright/cli.phone.config.json`, taps), the same account; the saved run came back at minute 47. „Wznów”, 16×: the chill step at minute 84. `scrollY` 0 before and after. The step's frame stood at 335–566 px, the element at 578–651 px, the solving bar at 172–194 px and „▶” at 202–250 px. ![chill step, 360](https://github.com/mariusznazar/screenshots/blob/90108bcf520c1cec6e754b68b62a90a382968275/loop2/samouczek/fix-a-chill-step-360.png?raw=true)
4. 360 × 740: „Rozumiem”, then „← Ala”. The window „Ala nabiera wprawy” stood: the chill had brought a tree, and Ala, in a map run, has no steps of Postać standing. Heading „NOWE · UMIEJĘTNOŚCI”, list `OL` with `decimal`.
   - The running build still had the old 12 px indent. The screenshot was taken after setting the new 16 px indent on the page, the value the committed `styles.css` holds.
   - The phone measurement with the window standing: `scrollsToTheSide` false, `controlsSmallerThan48` empty. `contentWiderThanItsBox` and `outsideTheWindow` list the 4 px of the bar of tabs and the pictures of the camp and of the scene, which the skill names as no fault.
   - ![window of the first skills, 360](https://github.com/mariusznazar/screenshots/blob/90108bcf520c1cec6e754b68b62a90a382968275/loop2/samouczek/fix-a-skills-window-360-16.png?raw=true)
5. The same window at 1280 × 720, taken by `resize`, which keeps the session's touch, so this is a look at the layout and not the skill's return to a mouse session. Numbers flush with the heading (397 px), title 22 px. ![window of the first skills, 1280](https://github.com/mariusznazar/screenshots/blob/90108bcf520c1cec6e754b68b62a90a382968275/loop2/samouczek/fix-a-skills-window-1280-16.png?raw=true)

Console (`.runs/checks/fix-a-console.txt`): one entry, the ordinary 401 of `/api/account` before sign-in. Browser closed, `npm run local:stop` → „Local starts stopped: 1”.

Not checked in a browser: the window of the first bracket with its new marks (jsdom tests only), and the kitchen-sink sample (not opened, see Minor 8).

## Own-work check (section 3)

- Requirement least likely met: "no step covers the element it lights up" together with "a later step leaves „Pauza” in reach". A later step may now stand with its frame out of the window: no scroll while the element is partly visible, and no `over` side any more.
- Check: in the running game at both sizes, the chill step stood with its frame in the window and „Wznów” in sight (UI check items 2 and 3). The unit test covers the partly visible element (no scroll).
- What it showed: no fault at the chill. One case stays possible: a later step whose element is partly visible at the bottom edge stands with its frame out of the window until the player scrolls. That is the trade the finding chose ("scroll only when the element is out of the window").
- Mutations in my head:
  - `nearest` ignored: caught (540 ≠ 180).
  - "wholly out" replaced by "partly out": caught.
  - The ended-run condition dropped: caught.
  - `touchesMarks` returning always true: caught (count > 0).
  - Resize listener dropped: caught.
  - The arrival condition dropped: seen caught.
  - `ConditionMark`'s aria-label: held by `tutorial-bracket.test.mjs`.

## Choices made

- I3, scroll amount when the element is out: the least scroll, not the middle. Rejected: the middle, which takes the header out of the window again. Cost if wrong: the element stands at an edge of the window rather than in its middle.
- Minor 4: drop the fact and derive it from the screen and the state. Rejected: wiring a report from the run screen, which is more code and one more thing to get wrong.
- Minor 7, the arrival: the first change inside the game element after it came into the page, not a watch of the whole document. Reason under **Problems as observed**.
- Minor 5: a new module `pick-pause.ts`. Rejected: `run-screen-state.ts` (its contract says no acts of the store) and `run-entry.ts` (the layer would import the whole entry).
- I4: the points' indent `--space-l` in place of `--space-m`, for numbers flush with the heading.

## Defects left uncorrected

- **Minor 6** (`src/browser/view/tutorial-tracker.ts:258-271`, `leftByReload`): a later map run can still be taken for the first after a reload.
  - Why it is not fixed: the state a reload builds the game from holds no fact that tells that run from the first run after the hints are brought back. Every running map run comes back paused (D-212, `src/browser/sim/saved-game.ts:1937`), `hints.restored` stays true forever after a first restore, and `shown` is emptied at the restore in both cases.
  - What a fix needs: one more field in the saved game, such as a mark on the map run that it began paused for the tutorial. That changes the shape of version 23 at the trust boundary `save-version`, with its crafted documents in `tests/sim/saved-game.test.mjs` and the passage on the hints in `guidelines/testing.md`. That is more than a Minor fix should carry (`fix.md`).
  - What it costs left as it is: rare (hints brought back during a later run, that run paused at minute 0, a reload). The player then gets the window and the steps once more, on a paused run.
- **Minor 10** (`stepPlace`, the step „Program” 5 z m at 1280 × 720, the top of the program 28 or 74 px above the window): contested.
  - Why: the task settles the sides of the frame. Item 1: „Ramka stoi pod elementem, a gdy pod nim nie ma miejsca — nad nim; na telefonie przykleja się do dołu ekranu”. *Questions carried to cycle* leaves the cycle the place among „pod, nad, przy dolnej krawędzi telefonu”. A frame at the side of the element is none of those.
  - Within those sides no scroll shows the whole program with the frame. Above the program the frame would lie on the menu bar at every scroll the page has.
  - A frame beside a tall element in the computer layout is a change to the place of the step for the human to accept. Without it, the top of the program stays cut by 28/74 px while that step stands.
- **Minor 7, second half** (`src/browser/view/tutorial-layer.tsx`, `watchMarks`): a game element that comes into the page and then sees no change inside it stays unread until the first change.
  - Why: the full fix, a watch of the document for the element's arrival, was made and measured. The layer then scans and draws when the page places the game. The page and many test harnesses place it outside React's `act`, so React's warning failed 22 cases in 3 files (pick-animation-button 5, screen-focus 2, account-screen 15), and likely more in files not run.
  - Wrapping every such placement in `act` across the suite is beyond this fix. In the running game a change follows the placement at once (the clock), and that change now always makes a scan.

## Other places that state what changed

- The scroll of a step to the middle of the window: I searched `middle of the window`, `scrollIntoView`, `na środek`, `środka okna` and `krok … przewij` over the files git tracks.
  - Changed: the comment of `src/browser/styles.css` at the `prefers-reduced-motion` rule (now „into the window”), and the comments of `react-tutorial-step.tsx`, which I changed in the same commit.
  - Left: tests whose comment speaks of the step of a path, which still scrolls to the middle (`tutorial-step.test.mjs:208, 760`).
  - No guideline or decision says a later step scrolls to the middle: D-529 speaks only of the player's scrolling.
- The covering fallback: searched `least of (its|the) element`, `over (its|the) element`, `covering the least`, `side over`, `zakrywa … element`, `covers (its|the) element`. Only the comments of `react-tutorial-step.tsx` and `tutorial-step.test.mjs` stated it, and both are changed.
- `endedRunShown`, `playHeld`, `underNow`, `underCells`: no place outside the changed files names them; the executors' reports are records.
- Window heading, title and points: searched `tutorial-window-title`, `tutorial-window-heading`, `nagłówek okna`. No guideline states their size or case; the tests read `textContent`, which upper case does not change. The comment of the window in `styles.css` is changed.
- Repeats, each merged:
  - ✓/✗ of `ConditionMark`. The repeat had drifted: it drew the data's string where `ConditionMark` draws from `holds`.
  - `playPick`/`playHeld`: identical.
  - `NAME_PLACE`/`NAME`: identical.
  - The CSS colours `.tutorial-bracket-mark.holds/.fails` repeat `.condition-mark.holds/.fails` of `program-panel.css`. That repeat was not added by this fix, and the rule "A stylesheet of its own for each screen and each shared part" keeps a part from reading another's sheet, so it stays and is named here.
  - The pause on leaving the screen in `run-entry.ts:258-262` is similar to `playPickHeld` but deliberately different (no play), so it stays apart.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-482, D-501, D-518 to D-530 whole, to quote and to read the scroll and the ended run.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, whole, as `AGENTS.md` requires before changing these parts.
- `src/browser/AGENTS.md`.
- `.claude/skills/loop2-play/SKILL.md`, whole.
- `reports/executor-30-report.md`: the one passage on the step „Program”, for Minor 10.
- `foundations/part_map.md`: the line `src/browser/view/**`, to confirm the new file has a part.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: read lines 30–121 (*To do* items 1–14 with the table of texts, *Acceptance criteria*), plus the lines a search for „przewija”, „scrollIntoView”, „Zmiana wobec makiety” and „umiejętności” found (238–272, 381). The rest, *Questions to settle* and *Decisions in play* among it, was not read.
- `reports/review-whole-report.md`: lines 1–40 only. The findings file holds the reviewer's words for each finding.

## Searches not found or unclear

- The handoff asks the fix to walk the visible changes, while `task-cycle/change/fix.md` says the fix of a review's findings does not repeat the walk (WAY-406); I made the screenshots of `ui_check.md` instead of the full walk.
- The handoff expected `foundation_check.py` to list the two lines of the styleguide that name D-517; it listed none („0 errors”), presumably after the other agent's commits.

## Problems as observed

- The first version of the Minor 7 fix watched the document for the game element's arrival. With it, `pick-animation-button.test.mjs` (5), `screen-focus.test.mjs` (2) and `account-screen.test.mjs` (15) failed on React's „An update … was not wrapped in act(...)”.
  - Cause, verified: `pick-animation-button.test.mjs:128` appends the game element to the page outside `inAct`. The new watch then scanned and updated the layer outside `act`.
  - I replaced that watch with the scan at the first change inside the game element, and the three files then passed (exit 0).
- Commit messages passed through PowerShell lost „…” quotes as arguments, and two commits failed while the next took their staged files. I undid my three unpushed commits with `git reset --soft ac6e8fcd` and `git reset`, keeping the tree, and made the five commits again from message files (`git commit -F`). No other work was on the branch after `ac6e8fcd`.

## Working copies

- `.runs/fix-a/` (test logs, commit message files): removed before return.
- `.playwright-cli/` (scripts, screenshots, the CLI's console files): removed before return.
- `.runs/screenshots/` (the clone of the screenshots repository, branch `loop2/samouczek`, commit `90108bcf520c1cec6e754b68b62a90a382968275`): removed before return.
- `.runs/checks/fix-a-console.txt`: stays. The skill `loop2-play` keeps the files under `.runs/checks/` until the end of the task's cycle.
- `.runs/local-start/` (the database of the local start): stays. The skill counts it as no leftover; the next start removes it.

## Addendum — Minor 12, the code half (asked by the coordinator after the round)

**Commit:** `37fbbc11` — after agent B's `9d7c8470`.

**What changed.** While the menu „Konto” stands open, only a window and a path of steps of the tutorial wait for it to close. A step of a later moment, and the step of the animation, now stand at once.

- Code: `src/browser/view/tutorial-tracker.ts`, `update()`, with a new helper `isModal` (a window or a path of steps). It replaces `holder === null && !facts.accountMenu`.
- The comment of the fact `accountMenu` changed, and so did the two comments that said "a hint … waits for the menu to close": `src/browser/view/menu-bar.tsx:65-68` and `src/browser/view/page-places.ts:196-197`.
- I searched for other places that state the old wait: `no hint begins`, `every hint waits`, `menu „Konto” closes`, `czeka … menu „Konto”`, `zamknie menu`. The only other hit is the name of the test at `tests/view/tutorial-paths.test.mjs:440`, which is about the window of the bracket and is still true.

**Test, written first.** In `tests/view/tutorial-tracker.test.mjs`, the case "brought back, the step of a discovery … stands once the menu „Konto” closes" asserted the old behaviour, which the requirement now rules out (D-528 as `9d7c8470` writes it; task item 10, rows 13 and 17). It became "brought back, the step of a discovery whose band still stands stands at once with the menu „Konto” open, and the bringing back is saved; a window waits for the menu to close". It has three parts:

- The discovery step stands at once with the menu open.
- The window of the first bracket waits for the menu, then stands.
- The steps of the first visit of Siedziba wait for the menu, then stand.

Runs:

- Failing run before the code: `npm test -- tests/view/tutorial-tracker.test.mjs`, exit 1, "expected {"id":"discovery",…}, got null".
- The part about the path of steps was seen failing with paths taken out of `isModal`: exit 1, "a path of steps waits too: expected null, got [object Object]". The code was then restored.

**Checks (command → exit code):**

- `npm test -- tests/view/tutorial-tracker.test.mjs` → 0 (16 pass)
- `npm test -- tests/view/tutorial-menu-wait.test.mjs` → 0 (2)
- `npm test -- tests/view/tutorial-layer.test.mjs` → 0 (15)
- `npm test -- tests/view/tutorial-paths.test.mjs` → 0 (10)
- `npm test -- tests/view/tutorial-band-chill.test.mjs` → 0 (8)
- `npm test -- tests/view/state-store.test.mjs` → 0 (12)
- `npm test -- tests/view/screen-focus.test.mjs` → 0 (2)
- `npm test -- tests/view/account-screen.test.mjs` → 0 (135)
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `npx prettier --check` on the four changed files → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors"), after the commit

The full suite (`npm test` with no file) was not run, as asked.

**Walk at 1280 × 720.** Setup: `npm run local`, a new made-up account `agent2@example.test`, first map run, „Pomiń samouczek”, „Wznów”, pace 16×. At minute 84 the steps „Postać marznie” and „Odkrycie” stood and were closed with „Rozumiem”, with the discovery bar still on the screen.

Then „Konto” → „Pokaż podpowiedzi od nowa”:

- „Odkrycie” stood at once, at the discovery bar.
- The menu stayed open, with „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” under the button.
- The console held only the usual 401 before sign-in.

![discovery step under the open menu, 1280](https://github.com/mariusznazar/screenshots/blob/f19ea1881fd479361bfbc5f263683103210694fb/loop2/samouczek/fix-a-discovery-under-menu-1280.png?raw=true)

**Defects left uncorrected (seen in this walk, caused by the step now standing under the open menu):**

- **The frame of the step lies over „Wyloguj” in the open menu.** At 1280 × 720 the frame of the discovery step stood at 755–1135 × 260–506 px. „Wyloguj” stood at 836–925 × 240–280 px. `document.elementFromPoint` at the centre of „Wyloguj” returns the frame (`tutorial-step`), so a click there does not reach „Wyloguj”.
  - Why it matters: D-482 says a step of a later moment leaves everything on the screen in reach.
  - Why it happens: the frame keeps clear only the `header` box (`zonesOf` in `react-tutorial-step.tsx`). The open menu hangs below that box.
  - Proposed fix, not made: mark the open menu as a zone the step keeps clear, read from the header as well as from the game element. That touches `menu-bar.tsx`, the step and their tests, beyond this request.
  - Until then the player closes the step („Rozumiem” or Escape) or the menu first.
- **The open menu lies under the step's dimming.** The rest of the page does too, as for every step. The menu's text then stands dimmed, below the thresholds of D-42 („Przyciemnienie pod krokiem … nie ma progu, póki stoją”). D-528's new example says "with the menu „Konto” still open under it", which reads as accepting this. It is named here so the request can show it to the human, with the screenshot.

**Working copies:** I made `.runs/fix-a/`, `.playwright-cli/` and the clone `.runs/screenshots/` again for this addendum, and removed all three. The local database stays under `.runs/local-start/`, as the skill gives.
