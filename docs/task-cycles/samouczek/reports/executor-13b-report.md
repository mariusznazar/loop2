# Executor report — slice 13b, task samouczek

**Status:** done with concerns

Concerns: (1) the two existing cases I renamed and extended now fail until slice 15, as the plan intends; (2) `foundation_check.py` exits 1 with two errors in files this slice does not touch (see Checks).

## Commits

- `86a04611` — `test: :white_check_mark: the cases of the button „Pokaż podpowiedzi od nowa” …(slice 13b, D-280, D-285)`, on branch `task/samouczek`, base `b64d83732994b9f937aaf72d3c2007da0d8ed32b`. Committed by path.

## Files changed

| File | Added | Removed | Change |
|---|---|---|---|
| `tests\view\menu-hints.test.mjs` | 159 | 0 | new file, five cases |
| `tests\view\menu-bar.test.mjs` | 10 | 2 | two existing cases renamed and extended |

Changes to `menu-bar.test.mjs`:
- Case at line 256, renamed to „a click on „Konto” opens the menu with the account's address, „Pokaż podpowiedzi od nowa” and „Wyloguj”". It gains a `decision:` line quoting D-280 row 6 and an assertion that the button stands in the menu. Cause: the requirement, task To do 4 (D-280 changed). It was passing on base and now fails until slice 15.
- Case at line 398, renamed to „…in the order Tab walks them: „Wyślij ponownie”, „Pokaż podpowiedzi od nowa”, then „Wyloguj”". The expected Tab walk gains „Pokaż podpowiedzi od nowa” between „Wyślij ponownie” and „Wyloguj”. It gains a `decision:` line for D-280 row 6 and a `Fault:` comment. Same cause as above.

New cases in `menu-hints.test.mjs` (each carries a `decision:` line and a `Fault:` comment):
1. Every account's menu (signed-in, unconfirmed, owner) holds the button after „Wyślij ponownie” where that stands, right above „Wyloguj”, which stays last. Quotes D-280 row 6. Fault: button missing for one kind of account, or in the wrong place.
2. The button has the same class as „Wyloguj” (shared plain look). Quotes D-280 row 6. Fault: another kind of button or a link.
3. The button is never disabled, neither while „Wyloguj” waits nor while the page says it is unavailable. Quotes D-285 row 7. Fault: the button taking „Wyloguj”'s disabled state.
4. A click calls `onRestoreHints` once, does not call `onLogout`, and leaves the menu open. Quotes D-285 row 7. Fault: no request, two requests, a logout request, or the menu closing.
5. After the click, „Podpowiedzi wrócą, gdy przyjdzie ich chwila.” stands under the button, not as a warning, is absent before the click, and is gone after the menu closes and opens again. Quotes D-285 row 7. Fault: sentence before the click, above the button, as a warning, or surviving a reopen.

The bar option `onRestoreHints` does not exist yet, so the tests build the bar with it as an extra option; that is the contract slice 15 meets.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/menu-hints.test.mjs` | 1 | 5 of 5 new cases fail, each on the missing button (`assert.ok(restore)` or the press on it). Expected until slice 15. Log: `.runs\task-cycles\samouczek\reports\executor-13b-hints-run.txt` |
| `npm test -- tests/view/menu-bar.test.mjs` | 1 | 32 tests, 30 pass, 2 fail: the two renamed cases (lines 256 and 398), failing until slice 15. Log: `…\reports\executor-13b-menu-bar-run.txt` |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, neither in my files: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, both „the quotation stands in no binding sentence of `D-337`". My `decision:` quotes of D-280 and D-285 pass the check. I did not run the check on the base; the two files are untouched by this slice, so the errors come from the branch as it stood. Log: `…\reports\executor-13b-foundation-check.txt` |
| `npx eslint` on both files | 0 | clean |
| `npx prettier --check` on both files | 0 | clean (files were formatted with `prettier --write` before the run) |

Not run: `npm test` with no file, and the whole gate, per the handoff.

## Own-work check (section 3)

- **Requirement most likely missed:** the button must sit after „Wyślij ponownie” and right above „Wyloguj” for every account, and the click must leave the sentence under it while the menu stays open.
- **Check:** case 1 (DOM order per account) and the Tab walk in `menu-bar.test.mjs`, plus case 5 (sentence placement and reopen).
- **Result:** both fail on the missing button, as expected before slice 15. Nothing has been shown passing yet, so the cases are not yet proven to catch a wrong order. Slice 15 is where that is shown.

## Working copies

- `.runs\executor-13b\` — held run logs only (no worktree or clone). Logs moved to `reports/` beside this report as named above; directory removed.

## Reaches beyond the dispatch

- `src/browser/view/menu-bar.tsx` lines 1–70 and 255–290: to see how the bar draws „Wyślij ponownie” and „Wyloguj” and the sentence classes. Why: to choose which DOM facts the cases assert.
- `src/browser/view/controls/react-button.tsx`, by grep for `className`: to find the shared button's class for case 2.
- `tests/view/page-document.mjs`, by grep for exports: to confirm `press`, `inAct`, `withPage` signatures.
- `guidelines/styleguide-browser-view.md` sections „Menu bar, the menu „Konto” and the list of programs” (lines 914–994) and „Hints of the tutorial” (1572–1642); `guidelines/testing.md` sections 1–110, 129–157 and 326–370 (levels, expected values, changing an existing test, document imitation, gate files). Why: the menu and hint rules, and the rule for changing an existing test.
- `foundations/decisions.md` D-280 and D-285 read whole at the dispatch's ranges. Dispatch-named; listed for completeness.

## Other places that state what changed

none — the change alters tests only; no file states the menu's content as a count, name or list of the product.

## Defects left uncorrected

none in the slice's scope. The two `D-337` errors above are in other files and were not corrected.

## Unread material

- `guidelines/styleguide-browser-view.md` (221 KB): read only the sections listed under reaches. The rest, including „States of shared controls” (line 239) which defines the plain button, was not read whole.
- `guidelines/testing.md` (100 KB): read only the sections listed under reaches. The rest was not read.
- `guidelines/coding.md` and `src/browser/AGENTS.md`: read whole.
- `.runs/task-cycles/samouczek/task.md` and `plan.md`: not opened; the copies in the handoff were used.

## Searches not found or unclear

- The plain-button kind: no single named class for „plain” found in `react-button.tsx`; case 2 compares class names with „Wyloguj” instead of asserting a named kind.
- The `text-secondary` role: the bar's sentences carry no `text-secondary` class in the DOM; the existing convention (`isWarning` false) is used, as the existing cases do.

## Choices

- Case 2 compares `className` with „Wyloguj” rather than hard-coding a class; the shared look is the requirement (D-44 via the styleguide), and a literal class would test the implementation. The cost if wrong: a future shared kind rename breaks the case, not the behaviour.
- The Tab-walk expectation at line 398 and the DOM-order checks are both kept: the walk covers the whole bar, the DOM check covers each account. Rejected: a single walk case only, which would not cover the owner's link.
- No test for the bar's behaviour with `onRestoreHints` absent: not required by the plan; rejected to keep the slice small.
