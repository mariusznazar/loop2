# Slice 2 report — a hint waits while an open sheet leaves it no room

**Status:** done with concerns. The browser walk is performed for three of the four cases at 360 × 740. The fourth case (the moment ends while the sheet is open) was not reached in the running product; it stays with the jsdom test. Per the Goal the slice leaves no walk to a later slice, so this gap needs the orchestrator's decision.

**Commits:** `b1b6caf62` feat: :sparkles: hold a later hint back while an open sheet leaves its frame no room (base 8d0a2164e). Nothing new committed after the coordinator's message: the guideline reads found nothing in the commit to mend.

**Check result:** tutorial-layer 17/17, tutorial-step 35/35, tutorial-tracker 16/16, tutorial-band-chill 8/8, quality size test 2/2 (queue). Lint (`eslint` on the three changed files) exit 0. Type check (`npm run typecheck`) exit 0. Browser walk: 3 of 4 cases performed, case 4 not reached.

## Files changed in the commit

| File | Added | Removed |
|---|---|---|
| `src/browser/view/controls/react-tutorial-step.tsx` | 88 | 30 |
| `src/browser/view/tutorial-layer.tsx` | 14 | 3 |
| `tests/view/tutorial-layer.test.mjs` | 132 | 0 |

What the commit does: the step control computes `waitsAtSheet` (true for a later step on a phone when no place holds its frame with all zones, and a place does once the open sheets are taken away). A waiting step draws neither its frame nor its lit element and reports `onFramed(false)`; the layer counts a hint as stood only on `onFramed(true)`. The page scroll of a step runs when the step first stands at its element. Criterion for the bar case, as the coordinator confirmed: wait where there is no room above the sheet; with a bar that cannot close the frame takes the other places.

## Guidelines read after the coordinator's message (item 1)

Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (1419 lines, in two reads), `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, invariant `function-and-file-size` (`foundations/invariants.md:1498-1507`), `.the-way/task-cycle/change/walkthrough.md` from line 120 to its end.

Against the commit:
- Coding: the new code is English, no comment disables a rule, effects keep their dependency lists, no hook is conditional. The size test passes.
- Testing: the new tests use `assert` from `tests/view/page-document.mjs`, the decision line is on each test, and the expected values are written out.
- Styleguide: no colour or length value added, no CSS touched; the waiting step is hidden by `visibility`, not by a new style. The "Hints of the tutorial" rules (no step on the menu bar, the warning row or the loss sentence) still hold; the frame climbs above the sheet rather than covering it.
- Nothing needed mending, so nothing was committed.

## Walk in the running product (item 2)

Setup, all checked by reading the page:
- Memory 16.4 GB free before start; one browser; headless Playwright MCP Chromium, viewport 360 × 740 with touch and mobile emulation, in a new context with HTTPS errors ignored (the local game's certificate is self-signed).
- Local game: `npm run local`, `https://127.0.0.1:59053`, stopped after the walk (`local:stop`, 1 start).
- Account: created through `POST /api/accounts` with a made-up `example.test` address; signed in from the page with `POST /api/session` (200).
- State: `.runs/executor-2/compose.mjs` builds it from the simulation's functions: `knownGame()` from `tests/browser/known-game.mjs` (a paused map run of the first map, Skraj lasu, with every action rule) with every hint shown except `ruleCannotStart` („Pomarańczowy pasek”). Saved with `savedGame(withSaveTime(...))`, sent with `PUT /api/saved-game` (200, revision 1).
- Sheet: a real DOM element with class `over-screen-sheet`, added by script (the substitute the coordinator allowed; no screen shows a later step with a real sheet). Inline style: fixed, top 100 px, to the bottom. Its rectangle is 100–736 px, so no room above it for a 208 px frame.

| Case | By what | Verdict |
|---|---|---|
| 1. The hint comes while the high sheet stands | Init script adds the sheet before the page draws; page on `#/postac/1/przejscie`, read after 3 s | **pass.** Hint „Pomarańczowy pasek” stands (heading „Podpowiedź”), frame `visibility: hidden`, lit hole `visibility: hidden`, element at y 2076–2172 and page scrollY 0 (no scroll while waiting). |
| 2. The sheet opens while the hint stands | Sheet hidden (`display: none`) → hint stands, then sheet shown again | **pass.** Closed: frame visible at y 524–732 and lit element at 416–512 after one page scroll (scrollY 1660). Reopened: frame hidden again (read at 1.5 s; a read at 1.2 s still showed it visible, which I attribute to the sheet's slide-in, not verified further). |
| 3. The hint stands once the sheet goes | Sheet hidden again after case 2 | **pass.** Frame visible at 524–732, scrollY unchanged at 1660 (one scroll only, the player's scroll is not overridden). |
| 4. The moment ends meanwhile | Leaving the run screen with the sheet open removed the hint; coming back with the sheet open made it wait again; resuming the run and switching to 16× did not end the moment within the walk | **not reached.** The amber bar stayed `bar-blocked` from minute 4 to minute 107 (about 5 min of run time); the run never ended. Covered only by the jsdom test "a step of a later moment that ends while an open sheet waits does not stand again once the sheet closes" (`tests/view/tutorial-layer.test.mjs`). |

Side observations: leaving the run screen removes the hint and returning brings it back while the moment lasts (D-482/D-526 behaviour, unchanged by the commit). The 16× switch left the run paused at minute 107 (`Minuta 107 (pauza)`), so the speed control did not resume the run as I expected; not investigated.

Not checked: discovery, chill and campfire steps; Firefox, Edge, a real phone; the bar case in the browser; the moment-end case (case 4).

Working copies: `.runs/executor-2/compose.mjs` (the composer, kept as the input of the walk), `eslint.log`, `typecheck.log`. Removed: `send-state.js` and `make-send.mjs` (held the test password), `state.json` (the save document), `local.log`. Browser closed. The local game's database stays under `.runs/local-start/` until the next start, per the play skill.

## Checks (item 3)

| Check | Command | Exit |
|---|---|---|
| ESLint, the three changed files | `node_modules/.bin/eslint src/browser/view/controls/react-tutorial-step.tsx src/browser/view/tutorial-layer.tsx tests/view/tutorial-layer.test.mjs` | 0 (`.runs/executor-2/eslint.log`, empty) |
| Type check | `npm run typecheck` (`node scripts/build.mjs --check`) | 0 (`.runs/executor-2/typecheck.log`) |

Earlier checks from the first pass still stand (red run exit 1 with 2 failing; green 17/17 exit 0; step, tracker, band-chill exit 0; size test exit 0 via `heavy.py`).

## Choices

- Wait criterion: wait only when closing the open sheets would give the frame a place. Rejected: wait whenever a sheet covers the places; cost: the step would wait where closing the sheet gives no room.
- Scroll: at the first standing, once per element and mode. Rejected: at mount; cost: a scroll while the frame is hidden.
- Stood: reported by the step through `onFramed`. Rejected: counting on drawing; cost: a waiting hint counts as shown.
- The sheet is hidden, not removed, in the browser walk: the page's init script re-adds a removed sheet at once, so closing was simulated by `display: none` (which changes the sheet's size, the signal the step's observer watches). Removal is covered by the jsdom test.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: read lines 31–69, 116–160, 391–465, 756–782 only.
- `foundations/decisions.md` D-526 to D-530 read in the first pass only as a block.

## Searches not found or unclear

- The moment-end case in the running product: no way found to end the amber moment in a paused composed run within a reasonable time.
- The 16× switch leaving the run paused: not explained.
- The 1.2 s stale read after reopening the sheet: not explained beyond the slide-in animation.
