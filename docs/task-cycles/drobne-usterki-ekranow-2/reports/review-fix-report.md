PASS 3648af4d5e44a5d19594cc242ec0959c77358df8

Review of the fix, range fdfdae84bea4db5a7309dc1aedd000605c286687..3648af4d5e44a5d19594cc242ec0959c77358df8: one commit, one file, `tests/browser/credits-window.test.mjs`, +23 -10. `git rev-parse HEAD` is the head given.

## Findings of the findings file

1. `tests/browser/credits-window.test.mjs`, a failed measurement without sizes and a silent tolerance (Minor) — **fixed**. Not contested.
   - The tolerance of 0.5 px is gone: any overlap wider and higher than 0 is reported.
   - With `credits.css` of the base the computer layout now fails with `headquarters, computer layout, the list at its start: „CC BY 3.0” x 774.6–812.0 y 120.2–137.2, „✕” x 789.0–829.0 y 83.0–123.0, overlap 23.0 × 2.8 px, allowed 0 × 0 px`: the screen, the layout, the text, the sizes measured and allowed, as the recipe "browser test" asks.
   - The phone layout fails on the top of the heading, the message naming the screen, the layout and the position, the two values printed by the assertion.

## New findings in the fix diff

- Critical: none
- Important: none
- Minor: none

The assertion is as strict as before or stricter. The strict bound has room: in my measurement of the review of the whole change the list began 5 px under „✕” in the computer layout and 11 px in the phone layout, so rounding cannot redden it. The comment of `atPart` says what the function now gives. No other place states the old messages or the tolerance. No code of the product changed, so nothing was made to pass a test.

Counts: blocking 0; Minor 0; out of scope 0.

## The two files left unread in the review of the whole change

Judged against the whole change, b6d9a9f5..3648af4d. No departure from either.

- `src/browser/AGENTS.md` (no value in place of a design token): the new rules of `credits.css` hold no colour, no length in `px`, `rem` or `em` and no font value; the one length is `var(--space-l)`, and `min-height: 0` has no unit. They stand in the stylesheet of the shared part they belong to. `tests/invariants/test_browser_view_token_values.py` passes.
- `guidelines/coding-browser-module.md`: the one module of the view the change touches, `src/browser/view/credits-section.tsx`, has only its comment changed; no hook, effect, control, element or name of content is added. The look stays in the stylesheet and not in a `style` of the component. `tests/invariants/test_browser_view_framework.py` passes.

## Declined to judge

none

## Checks

Through the shared queue, one headless browser with at least 6 GB free. Checks 1–4 and 7 ran in a worktree of the head commit by `reports/review-fix-checks.sh`, the others in the reviewed worktree, which they change in nothing.

1. `npm run build` — exit 0.
2. `node --test tests/browser/credits-window.test.mjs` — exit 0, 2 of 2.
3. `npx prettier --check tests/browser/credits-window.test.mjs` — exit 0.
4. `npx eslint tests/browser/credits-window.test.mjs` — exit 0.
5. `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` — exit 0, 4 tests. A first run through `python -m unittest` in the worktree ended with an error in 0.000 s, 1 error of 1; I took it for my way of calling the file, did not look into it, and corrected the script to the command of the repository, which passes.
6. `python -B scripts/test.py tests/invariants/test_browser_view_framework.py` — exit 0, 9 tests.
7. The build and check 2 with `src/browser/credits.css` of the base — build exit 0, test exit 1, 2 of 2 failing, with the messages above.
8. `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
9. `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings.

Not run: the full gate and `tests/quality` (the limits of the handoff; CI is the final gate). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/credits.css` and `src/browser/view/credits-section.tsx` in the range of the whole change: to judge them by the two files the dispatch names.

## Working copies

`.runs/review-fix/` of the task worktree, with a worktree of the head commit in `wt` (its `node_modules` a junction, taken off first) and one log: removed, and `git worktree prune` run. `node_modules` of the task worktree is whole and `git status` is clean. The script of the checks stays in `reports/`.

## Unread material

none: the findings file, the fix report, `fix.md`, `src/browser/AGENTS.md` and `guidelines/coding-browser-module.md` read whole. What else the review of the whole change left unread stays as `review-whole-report.md` lists it.

## Searches not found or unclear

none
