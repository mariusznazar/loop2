# Report — repair of the four failing view cases

**Status:** done

## Findings

All four are stale tests. No defect of the product was found and no product file changed.

1. `tests/view/gone-part-lines.test.mjs`, „the stylesheet gives the warning role to the words of a gone element after the rule of the action” — **stale test**, brought by db5c613b. The rule of `src/browser/program-panel.css` became `.rule-gone,` `.trip-gone {`, so the search for `.rule-gone {` found nothing. Fixed: the case finds the rule by a selector list that holds `.rule-gone`. It still holds that this rule comes after `.rule-action` and gives `color: var(--warning)`.
2. `tests/view/judging-cache-page.test.mjs`, „a new game made by each path of the page …” (the variant of the reset) — **stale test**, brought by a97b6b23. The screen Programy no longer asks the server about a previous save (spec, the restore fetches it only after its confirmation; the plan, slices 1 and 2; D-544 for the controls). Fixed: the answer to `loadPreviousSavedGame` is gone; the reset and every assertion stay.
3. The same file, „„Zacznij od zera” leaves the account's judgings of the discarded game out of the storage” — **stale test**, the same cause and fix. The constant `NO_PREVIOUS`, now unused, is removed.
4. `tests/view/uncaught-failure.test.mjs`, „after an error nothing handled, a reset that succeeds …” — **stale test**, the same cause (a97b6b23) and fix. Its precondition `waitingCalls(held) == ["resetSavedGame"]` now also shows that no request about the previous save waits. The behaviour of D-402 and D-323 it holds passes unchanged.

## Commit and files

22fcdf23 `test: bring four view cases to the page without the pull and to the shared gone rule`

| File | Added | Removed |
|---|---|---|
| `tests/view/gone-part-lines.test.mjs` | 2 | 1 |
| `tests/view/judging-cache-page.test.mjs` | 0 | 3 |
| `tests/view/uncaught-failure.test.mjs` | 0 | 1 |

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | log `.runs/orchestrator/view-repair-build.log` |
| `node --test "tests/view/*.test.mjs"` (once) | 0 | 3050 tests, 3050 pass, 0 fail, 0 skipped; log `.runs/orchestrator/view-repair-tests.log` |
| `npm run typecheck` | 0 | |
| `npx prettier --check` on the three files | 0 | |
| `npx eslint` on the three files | 0 | |

The failing run before the fix is the orchestrator's, `.runs/orchestrator/view-tests.log` (3050 tests, 4 failing); not repeated.

Not run: `npm test` (the handoff forbids it), and with it the foundation check, the instruction-files check and the tests outside `tests/view/`.

Own-work check: the requirement most at risk was "no weakening". The stylesheet search returns -1, and the case fails, when `.rule-gone` leaves the selector list; this was reasoned from the expression, not run.

## Choices

- The stylesheet case accepts any other class in the selector list rather than pinning `.trip-gone`. Rejected: the literal `.rule-gone,\n.trip-gone {`, which would fail at the next shared selector. Cost if wrong: this case does not notice `.trip-gone` losing the colour.
- The held client of both page tests keeps `loadPreviousSavedGame`: the restore of slice 30 uses it.

## Other

- **Other places that state what changed:** none; only test code changed and no file states it.
- **Defects left uncorrected:** none.
- **Reaches beyond the dispatch:** none.
- **Working copies:** none. No process left running.
- **Unread material:** spec read only at the restore and reset passage and by search; plan only at slices 1, 2, 31 and by search. `decisions.md` only by search.
- **Searches not found or unclear:** none.
- **Deviation from the handoff:** I issued one empty `python -B -` heredoc call by mistake; a hook stopped it before it ran.
