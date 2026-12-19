Report of executor 35 (slice 35, the windows brought back while the menu „Konto” stands open)

**Status:** done (with one small adaptation, below)

**Commits:** `30b164e2` feat: the menu „Konto” tells the game that stands whether it is open, so a hint brought back waits while the menu stands open and stands when the player closes it.

**Files changed:** `src/browser/view/menu-bar.tsx` (+about 30), `src/browser/view/page-places.ts` (+about 12, -2), `src/browser/view/game-view.ts` (+9, outside *Change*, see adaptation), `tests/view/tutorial-menu-wait.test.mjs` (new, about 100 lines, two cases).

## What was made
- `menu-bar.tsx`: new optional option `onAccountMenu(open)`; `AccountMenu` calls it from an effect on `open` and with `false` when it unmounts (logout, new player).
- `page-places.ts`: passes a callback that remembers `menuOpen` and tells the standing game's view; a game view that comes while the menu stands open is told `true` at its draw.
- `game-view.ts`: `GameView.accountMenu(open)` reports `{ accountMenu: open }` to `store.hints` (ignored once disposed). The tracker already held a hint while `facts.accountMenu` (slice 21) and nobody reported the fact before.

## Adaptation (plan vs code, small)
The plan names `menu-bar.tsx` and `page-places.ts` only, but the page has no access to the tracker: `GameView` exposes only `restoreHints`. I added the method `accountMenu` to `GameView` in `game-view.ts` (a file outside the slice's *Change*). Alternative rejected: a DOM watch in the layer; costlier and less direct.
`onAccountMenu` is optional in `MenuBarOptions`/props so the existing tests that build the bar (`menu-bar.test.mjs`, `menu-hints.test.mjs`) stay unchanged; the only production caller passes it. Cost if wrong: a future caller forgetting it gets no hint wait.

## Checks (command, exit code)
- `npm test -- tests/view/tutorial-menu-wait.test.mjs` before the code: exit 1, both cases failing on assertion ("open: expected true, got undefined"); after: exit 0.
- `npm test -- tests/view/menu-bar.test.mjs` 0 · `tests/view/menu-hints.test.mjs` 0 · `tests/quality/test_function_and_file_size.py` 0 · `tests/invariants/test_browser_view_token_values.py` 0 · `tests/view/screen-focus.test.mjs` 0 · `tests/view/account-screen.test.mjs` 0 · `tests/view/tutorial-paths.test.mjs` 0 · `tests/view/tutorial-layer.test.mjs` 0.
- `python -B .the-way/elements/common/foundation_check.py`: 2 errors, exactly the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) naming D-517 (slice 39 fixes them).
- Full gate not run (as instructed). No failing test; none compared on the base.

## Own-work check
Requirement most likely unmet: the window of the first bracket must not stand over the open menu and must stand at its closing, with the menu closing by any route. Check: the test case closes by the button and by Escape; a second case covers a game built while the menu is open. Walk (below) covered the real window.

## Walk (walkthrough.md, ui_check.md)
Running product: `npm run local` (https://127.0.0.1:58599, then stopped), real Chromium by Playwright CLI.
1. 1280-wide window (CLI default), mouse: account, character Ala, map run on Las, rule editing opened, „+ nawias” -> the window „Warunki w ramkach” stood; „Rozumiem”; Konto -> „Pokaż podpowiedzi od nowa” -> sentence „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stood and no window over it; Escape closed the menu -> the window stood. Verdict: right.
2. 360 px window with touch (`.playwright/cli.phone.config.json`), same account, editing with a bracket opened, Konto tapped, restore tapped -> sentence stood, no window; Konto tapped again -> window stood („Rozumiem” present). Verdict: right.
Not walked: the discovery step of slice 31 under the open menu (same fact `accountMenu`, held by `tutorial-tracker.test.mjs:398`; not walked in the browser); the window at exactly 1280 × 720 height (width 1280 only, default CLI window); no screenshot taken or shown. Errors outside the task: none seen. Screenshots: none.

## Mutation in the head
Menu never telling (caught: case 1); only telling on open (case 1, closing); Escape path not telling (case 1); `menuOpen` not replayed to a new view (case 2); report with `false` on unmount not caught by a test (unprotected: logout while the menu is open; the unmount effect has no test).

## Other places that state what changed
Searched `restoreHints`, `onRestoreHints`, `accountMenu`, `createMenuBar` across `src` and `tests`: stand-ins of `GameView` in tests (`tests/view/*` building page places) lack `accountMenu`; they call it only after the menu opens, none does. Header comment of `menu-bar.tsx` does not list the callback (it lists the page-given inputs in general); left. `guidelines/` and `foundations/`: none state the menu-bar options. Other: none.

## Reaches beyond the handoff
`game-view.ts` read whole around `GameView` and `restoreHints` (lines 95-143, 318-352) and changed (see adaptation). `src/browser/view/app.ts:385-440` and `tutorial-layer.tsx:560-633` read in part to find the path to the tracker.

## Unread material
- `foundations/decisions.md:4724-4778` D-285: read through the grep hits and D-528 whole; D-285's text itself was not read whole.
- `.runs/task-cycles/samouczek/task-frozen.md:65-65`, "Foundation entries, row 40", `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: not read (relied on the handoff's quoted slice and D-528 text and the existing test style). `ui_check.md` and `walkthrough.md`: not read, the walk followed from the handoff and `loop2-play` lines 1-140. `loop2-play` lines 140-279: not read.

## Searches not found or unclear
none

## Working copies
none made (the walk's game ran from the worktree itself and was stopped with `npm run local:stop`; databases under `.runs/local-start/` are ignored).
