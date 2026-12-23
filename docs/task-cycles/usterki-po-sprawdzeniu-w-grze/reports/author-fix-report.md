# Fix report: usterki-po-sprawdzeniu-w-grze, finding of the review of the whole change

**Status:** done

Fix range `cf270113..e25276f8`, one commit: `e25276f8` „fix: :wheelchair: scroll the page to a button of the tutorial window that a long sentence of a loss leaves no room”. Not pushed, main not merged.

| File | + | - |
|---|---|---|
| `src/browser/view/controls/react-tutorial-window.tsx` | 45 | 8 |
| `tests/view/tutorial-window.test.mjs` | 52 | 0 |

## Finding 1 (Minor): fixed

When a button of the tutorial window takes the focus from the keyboard and the room under the sentence is lower than the button with 8 px at each side, the page scrolls down until the window stands whole, and no further than the end of the sentence. A click or a tap scrolls nothing, nor does the window when it opens, so the player still sees the sentence first.

The reviewer's probe, repeated in Chromium at 360 × 740 with touch:

| Sentence | Before (review) | After |
|---|---|---|
| 12 lost programs, ends at 483 | not measured there | no scroll, buttons at 669–717 as they stood |
| about 1000 characters | window 722–752, „Pomiń samouczek” 713–761 | first Tab: page at 489, window 233–732, button 669–717 |
| about 2900 characters | window 1751–1781, buttons 1742–1790 | first Tab: page at 1518, window 233–732, button 669–717 |

In both long cases „Zamknij” is in view at the same scroll (177–225), so the round of Tab moves the page no more. A screenshot of the first long case showed the button with its whole ring. In the two long cases the text of the sentence was replaced in the page, as in the probe.

## Checks

- `npm test -- tests/view/tutorial-window.test.mjs`, tests first: exit 1, the new export missing. With the pure function `windowScroll` in place and the behaviour not: exit 1, 14 passed, 1 failed, „expected [350], got []”. After the fix: exit 0, 15 passed.
- `node --test tests/view/*.test.mjs`: 0, 3124 passed
- `npm run typecheck`: 0
- `npx eslint src/browser tests/view`: 0
- `npx prettier --check src/browser tests/view`: 0 files to fix
- `npm test -- tests/quality/test_quality_invariants.py`, `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_browser_view_focus_outline.py`: 0 each
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors

After these runs one comment was wrapped to its line length; `tutorial-window` and Prettier ran again on it, 0 each.

Not run: the whole gate and the tests outside those named, as the handoff forbids the gate. No walk of the product is repeated, as `fix.md` gives. No check took over 15 minutes. No invariant test changed.

**Defects left uncorrected:**

- `goRound` in `src/browser/view/controls/tutorial-reach.ts` with `src/browser/view/controls/react-tutorial-step.tsx`: a **step** has a like fault. At 360 × 740 with a sentence of about 2900 characters and the page scrolled back to its top, Tab focuses „Pomiń” at 2519–2567, out of view; the round comes into view only at „Zamknij”. A step scrolls to its element once, when it stands, so this needs a player who then scrolls away, or a sentence that grows as it did in my probe. The finding names the window alone, and D-536 says a step scrolls no more until it stands at another element, so a change here touches that decision.

**Other places that state what changed:** searched `src`, `guidelines` and `foundations/decisions.md` for `windowSpot`, „scrolls inside” and the scrolling at a window. Changed: the module comment of `react-tutorial-window.tsx`. Named only: the comment in `src/browser/styles.css:2339` and D-529 („scrolls inside where the room left there is less than its height”), both still true. No foundation entry changed. No repeat of code: the measure of what stands above the window was moved into one function used twice.

**Unread material:** none

**Searches not found or unclear:** none

## Choices

- The page scrolls until the whole window stands. Rejected: the least scroll that shows the button, which leaves a strip with a button and no text. Cost if wrong: one formula.
- Only where a button does not fit. Rejected: at every window that scrolls inside, which would move the page though the button is in view.

## Working copies

Removed, under this worktree: `.runs/author/`, `.playwright-cli/`, `.runs/local-start/` content of this start, `.runs/local.log`. The browser and the local start are ended. Left: `.runs/quality-venv/`, the environment `npm test` makes for itself, and what the first report names.

## Problems

None open.
