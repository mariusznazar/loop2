# Report: executor of slice 21

**Status:** done

## Commit and files

`e9ed291ed` refactor(browser-view): :recycle: draw the lines of a waiting loop with one component
(base `63a64d162`; not pushed).

| File | + | - |
| --- | --- | --- |
| `src/browser/view/waiting-block.tsx` (new, `WaitingBlock`) | 36 | 0 |
| `src/browser/waiting-block.css` (new, one set of rules) | 30 | 0 |
| `src/browser/index.html` (link of the new sheet) | 1 | 0 |
| `src/browser/view/team-cards.tsx` | 9 | 31 |
| `src/browser/view/character-screen.tsx` | 9 | 27 |
| `src/browser/view/team-lines.ts` | 5 | 4 |
| `src/browser/headquarters.css` | 0 | 31 |
| `src/browser/character-screen.css` | 3 | 26 |
| `guidelines/coding-browser-module.md` (row of `waiting-block.tsx`) | 1 | 0 |

## Checks

All on the final code.

| Command | Exit |
| --- | --- |
| `npm run build` (through the queue) | 0 |
| `node --test --test-concurrency=2` on the six view test files of the slice (148 pass, tests unchanged) | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` | 0 |
| `python -B -m unittest discover -s tests/invariants -p "test_browser_view_token_values.py"` | 0 |
| `python -B -m unittest discover -s tests/invariants -p "test_browser_view_focus_outline.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx prettier --check src/browser guidelines`, `npx eslint src/browser/view` | 0 |

Not run: `npm test` and the full gate (forbidden by the handoff). No test written: a rebuild with no
change of behaviour, held by the unchanged tests of both screens.

## Own-work check

- Requirement most at risk: "the look of both screens does not change".
- Check: the same composed waiting character (three lines: one with a maker, two in `warning`, one of
  them with the hint) on the base (`git checkout HEAD~1 -- src guidelines`, then restored with
  `git checkout HEAD -- src guidelines`; tree clean after) and on the commit, each with a fresh state
  per layout. Read the rectangle and computed style of every element of the card's status block and of
  the header's text column, and the texts of the list items.
- Result: identical on desktop (1280 px) and on the phone (360 px).

## Walk

The change alters no behaviour a user sees: it only moves the drawing and the rules of one list, and
removes a text no screen reached, so there are no cases of `walkthrough.md`. The walk in the browser
the slice asks for: Chromium (Playwright CLI), Windows, local start on 127.0.0.1; Siedziba and Postać,
desktop and phone. Screenshots looked at (phone Postać base and new, desktop Siedziba and Postać new);
no console error; `phone-measure.js` on the phone Postać: no side scroll, no text over its frame, no
small touch area. No screenshot is shown to the human, since the look did not change. Not checked: the
state "komplet gotowy, kończy pracę" in the browser (the tests hold it), Firefox, Edge, a real phone.

## Choices

- A new sheet `src/browser/waiting-block.css` with its `<link>`, outside the slice's *Change*: the
  styleguide rule "A stylesheet of its own for each screen and each shared part" requires it for rules
  two screens share. Rejected: `styles.css` (the rule excludes it) or one screen's sheet (the other
  would read it). Cost if wrong: one file and one line to move.
- `WaitingBlock` takes `name` (`team-member-waited` or `character-screen-waited`), so the tests pass as
  they are and each screen keeps its class; the header's bottom margin stays in `character-screen.css`
  under its class. Rejected: one shared class only (the tests would have to change).
- The waiting branch of `loopLine` became the one path: `loopLine(loop, nowMs)` returns
  `waitingLoopLine` for a waiting loop, and both screens call it alone. The text "· czeka na komplet"
  without a time is gone. Rejected: removing the branch, which would leave both callers choosing
  between two functions and need a narrower loop type. `waitingLoopLine(...)!` is safe: it is null only
  for a loop with a run.
- The card's rule `min-width: 0` now applies in the header too; the header's list is a block child, so
  nothing moves (measured).

## Other places that state what changed

Searched: `waited`, `HeaderWaited`, `CardWaited`, `loopLine`, `waitingLoopLine`, `waitedLines`,
`team-member-waited`, `character-screen-waited`, "· czeka na komplet", the names of other shared
stylesheets (for a list of sheets), and the top comments of both screen sheets.

- Changed: the header comment of `team-cards.tsx`, the comment of `loopLine`, the comment over
  `.character-screen-waited`, the table in `guidelines/coding-browser-module.md`.
- Still true, left: `guidelines/coding-browser-module.md:347` (`loopLine` from `team-lines.ts`);
  `foundations/decisions.md:10810` (D-244, the waiting line with its time).
- Named only, outside my *Change*: `guidelines/styleguide-browser-view.md:1107` and `:1146` (the lines
  "Plik:" of the screens Siedziba and Postać) do not name `waiting-block.tsx` and `waiting-block.css`.
  They say nothing false; adding the two is optional.
- Similar and left apart: `src/browser/view/send-lines.ts:109` writes "· czeka na komplet" on the dimmed
  tile of the card „Wyślij na wyprawę”, another line with no time (D-329), not a copy of the removed one.

## Reach beyond the dispatch

`src/browser/view/waiting-lines.ts` (the source of the lines), `src/browser/sim/loop-state.ts` and
`types.ts` (type of a loop), `src/browser/index.html`, `scripts/static-files.mjs` (that a new sheet is
copied), the waiting and team-lines tests and `tests/sim` fixtures (to compose the state of the walk),
`src/browser/confirm-row.css` (form of a shared sheet).

## Working copies

- `.runs/executor-21/` (compose, measure and walk scripts, logs): removed.
- `.playwright-cli/` at the worktree root (screenshots, console files): removed.
- The local starts were stopped and the browser closed. `.runs/local-start/` is the product's own.

## Unread material

none

## Searches not found or unclear

- The slice's *Change* lists no new stylesheet and no `index.html`, while the styleguide requires a
  sheet of its own for a shared part.

## Problems as observed

- `playwright-cli` walks: the window of the first skills (D-523) covers the screen Postać of a composed
  state until its button is pressed; a walk has to close it before a screenshot.
- A composed state with a program of its own is refused as `shape` unless `nextProgramId` is above the
  program's number (verified by loading with `loadSavedGame`).
