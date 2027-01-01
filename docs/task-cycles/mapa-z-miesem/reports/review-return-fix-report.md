PASS 80b76f74e3095030cfabfbf0f87133f761f4df04

Review of the fix of the blocking finding of `review-return-report.md`, range f02166c6f..80b76f74e (one commit, three test files). Blocking 0, Minor 1, out of scope 0.

## The finding

1. **D-1331, the card shows its warning, and in `warning`: fixed.** The new case of `tests/view/order-maker-warning.test.mjs` draws the page of „Las — wykrot” for a mage, reads the one sentence in `.send-card .trip-warning` and its colour `var(--warning)`, and carries the line `decision:` of D-1331. It fails when the card gives no sentence on `forestUprooted`, when the style takes `--danger`, and when the line has another class. What *Verification* of D-1331 still names as unchecked is now all that stays unchecked, so the log rightly stays as it is.

## The fix diff

- The two added cases hold what they quote: the drawn line of the stew (D-1027) fails with no dish line at health, the drawn page of the lynxes (D-1094) fails with no count of those fed.
- Expected texts are written out, none comes from the product's code. No code of the product changed, so none was bent to a test. No assertion was weakened: the change of `assert` in `stew-dish.test.mjs` to that of `page-document.mjs`, imported first, is what `guidelines/testing.md` asks of a jsdom test.
- The header comment of `order-maker-warning.test.mjs` names its new case.

## Critical

none

## Important

none

## Minor

- `tests/view/order-maker-warning.test.mjs`, the new case: `...{ mapId: "forestUprooted" }` spreads a literal for no reason; `mapId: "forestUprooted"` says the same.

The two Minor findings of the earlier review (no case of the wanderers eating „gulasz”; "the cook's map" at line 78 of `loop2-balance`) stay, as the findings file of a fix leaves them.

## Declined to judge

none

## Checks

Run with `node --test --test-concurrency=2` on `order-maker-warning`, `stew-dish` and `fed-map-lines` in a copy, on the `dist/` of the worktree, not rebuilt.

| Check | Result |
|---|---|
| Unbroken | exit 0, 22 pass |
| `send-card.js`: no sentence on `forestUprooted` | the new case of the card fails, alone |
| `.trip-warning` with `--danger` | the new case of the card fails, alone |
| `trip-warnings.js`: class `trip-note` | the new case fails, with four older ones |
| `map-page.js`: no count of those fed | the new case of the page fails, with one older one |
| `body-row-cells.js`: no dish line at health | the new case of `stew-dish` fails, alone |
| `foundation_check.py` | 0 errors |

Not run: the full set, `tests/quality`, ESLint, Prettier; left to CI by the rules of the handoff.

## Reaches beyond the dispatch

- `guidelines/testing.md`, whole: the diff is of tests alone.
- `tests/view/map-page-setup.mjs`, its first 60 lines: how the page is mounted with the game's styles.

## Working copies

`.runs/review-return-fix/` (a copy of `dist`, `tests`, `src`, `assets`, `package.json`): removed.

## Unread material

none

## Searches not found or unclear

none
