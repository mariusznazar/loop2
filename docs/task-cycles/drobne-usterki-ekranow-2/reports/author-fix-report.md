# Fix report — review of the whole change

## Status

done

## Commit

3648af4d5e44a5d19594cc242ec0959c77358df8 `test: :white_check_mark: name the sizes where the close button lies on the credits` — `tests/browser/credits-window.test.mjs`, +23 -10. Nothing pushed.

## Finding 1 (Minor): a failed measurement gives no sizes, and the overlap has a silent tolerance — fixed

- The 0.5 px tolerance is gone: any overlap of positive width and height fails.
- A failure names the screen, the layout, the position of the list, the text, the rectangles of the text and of „✕”, the overlap and the allowed 0 × 0 px. The assertion on the top of the heading names the screen, the layout and the position too.
- Shown on the base `credits.css` (put back for one run, then restored): 2 of 2 fail; computer layout prints `headquarters, computer layout, the list at its start: „CC BY 3.0” x 774.6–812.0 y 120.2–137.2, „✕” x 789.0–829.0 y 83.0–123.0, overlap 23.0 × 2.8 px, allowed 0 × 0 px`; phone layout fails on the top of the heading with the list at its middle. With the change: 2 of 2 pass.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/browser/credits-window.test.mjs` through the queue with 6 GB free, base `credits.css` | 1 | 2 of 2 fail, as above |
| same, on the change | 0 | 2 of 2 pass |
| `npx prettier --check tests/browser`; `npx eslint tests/browser/credits-window.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full gate and `tests/quality` (one test file changed); CI on the request is the final gate.

**Other places that state what changed:** none; the tolerance and the failure message stand only in this file.

**Working copies:** one temporary edit script in the cycle directory, run and removed.
