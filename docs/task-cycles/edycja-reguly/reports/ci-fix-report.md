# Report — fix of the red CI run, task edycja-reguly

**Status:** done

## Finding I-CI-1 — fixed
`tests/view/body-row-cells.test.mjs`, case at line 445. The case expected `null` for the plain frame of a cell button; the product now declares `var(--place-control-border, var(--control-border))` (`src/browser/styles.css:429`). The case now expects that value (constant `PLAIN` in the case) for the three plain cells; amber, bluish, and "no other cell takes either colour" are kept. The comment of the case and the doc comment of `declaredFrame` were reworded to stay true. No product code changed.
Other uses: `declaredFrame` at line 602 compares with `var(--chill-zone)` and is unaffected; no other test file uses `declaredFrame`.

## Files / commit
`tests/view/body-row-cells.test.mjs` (small change, about 12 lines). Commit: see the return message.

## Checks
- `npm test -- tests/view/body-row-cells.test.mjs` exit 0 (9 of 9 pass)
- `python -B .the-way/elements/common/foundation_check.py` exit 0
- `npx prettier --check tests/view/body-row-cells.test.mjs` exit 0
- `npx eslint tests/view/body-row-cells.test.mjs` exit 0
- Full gate not run (the cycle's CI).

## Other places that state what changed
Searched `declaredFrame` and `place-control-border` across tests and src; other tests already use the new declaration. none to change.

## Defects left uncorrected
none

## Unread material
`guidelines/testing.md`, `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` were not read whole (the change is one expected value in one test; only grep hits of the styleguide were seen). `tests/view/page-document.mjs` not read.

## Searches not found or unclear
none

## Working copies
none made.
