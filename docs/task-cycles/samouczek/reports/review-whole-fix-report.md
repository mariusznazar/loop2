PASS d98dd7dac197e24fe18c35cf530d5b79de317deb

# Review of the fix of the findings of the review of the whole change — task samouczek

Range of the fix `48fc57e416944fb5ad0f39d10dc47036786dc01c..d98dd7dac197e24fe18c35cf530d5b79de317deb`, 9 commits, 17 files; `git rev-parse HEAD` is the head given. Findings file `reports/fix-whole-findings.md` (I-1, I-2, M-1 to M-8); fix report `reports/fix-whole-report.md`.

Counts: blocking 0 (Critical 0, Important 0); Minor 1, outside the fix diff and within the task; out of scope 0. Every finding of the file is fixed; none contested.

## The findings

| Finding | Verdict | Evidence |
|---|---|---|
| I-1 (D-395) | fixed | `liesUnder` now stands in `src/browser/view/controls/react-hint.tsx:57-66` and `rule-window.tsx` imports it from there; no file of `src/browser/view/controls/` imports `../rule-window.js` or any other module of a screen (search of `from "../` there: a type of `sim/program.js` in `react-number-field.tsx` alone). `rule-window` 11/11, `hint-frame` 12/12, `test_cross_part_imports.py` exit 0. |
| I-2 (D-407) | fixed | The tracker has `subscribe` (`hint-tracker.ts`, `listening()`), and `closed`, `began`, `ended`, `sent`, `observe` tell its listeners; `standing(facts)` no longer calls `follow()`, changes nothing and returns the same cached list until what stands changes, as a snapshot of `useSyncExternalStore` must. Every root reads it through `useStandingHints` (`src/browser/view/hint-reading.ts`, `useSyncExternalStore`): `run-screen.tsx`, `program-panel.tsx`, `maps-screen.tsx`, `rule-window.tsx`; `.standing(` has no other caller. The module-level `HOLDERS` map is gone; the window a moment began in is held by the tracker (`began(id, window)`, `begunIn`), the one memory given to the factories. New cases of `hint-tracker` (35), `hints-maps-screen`, `hints-run-screen` and `hints-program-panel` hold a change of the tracker drawn with no new game state; all pass. |
| M-1 | fixed | The case now holds the order. Probe: `reports/review-whole-probe-order.patch` applied to the new head, rebuilt, `tests/view/hints-program-panel.test.mjs` exit 1, 30 pass, 1 fail (`reports/review-whole-fix-probe-order.log`); without it, 31 of 31 pass. |
| M-2 | fixed | New case in `tests/view/account-screen.test.mjs`: the click in the page saves the game with `hints: { shown: [], restored: true }`; the expected document is written out, not computed by the product. 134/134 pass; the fix report's two breaks (`app.ts`, `game-view.ts`) fail it. |
| M-3 | fixed | Cases for the picks of „Wytwórz — ognisko” and of „Zasil” with a target in `tests/view/hints-program-panel.test.mjs`; 31/31 pass. |
| M-4 | fixed | The *Verification* of D-04, D-280, D-285, D-313, D-337, D-450 and D-482 now names in `tests:` what the tests hold and keeps pairs for the rest; D-482 has a clause `tests:`. Read against the tests: the menu item and the click (menu-hints, account-screen), the menu after the click and the item never disabled (menu-hints), the reason (add-rule-reason), the health cell as a button (body-row-cells), the explanation of health with the character's regain (body-row-explanation), the page memory of the hints (hint-tracker). No binding sentence changed. D-407 also gains in `tests:` the screens drawing a change of the tracker, which the new cases hold. `foundation_check.py` 0 errors. |
| M-5 | fixed | `guidelines/styleguide-browser-view.md:1600-1614`: hints 1, 2, 4 and 7 named by their moments without „pierwszy”, and a sentence that after the hints come back a hint stands at its next moment (D-482). |
| M-6 | fixed | New case in `tests/view/shared-controls.test.mjs` for `describedBy` drawn as `aria-describedby`, and none without it; 78/78 pass. |
| M-7 | fixed | The redraw Effect of `WhoHint` is gone (`maps-screen.tsx`). The harness of `tests/view/hints-maps-screen.test.mjs` draws the screen again after placing it, standing in for the page's next reading (the registry draws each reading) and the `ResizeObserver` jsdom lacks; no expected value changed. 5/5 pass; maps-screen 53/53. |
| M-8 | fixed | The frame is drawn by `.hint::before` at `inset: var(--space-2xs)` inside a block on `panel` (`src/browser/styles.css:1075-1094`, `.hint` positioned), so `panel` lies on both sides of the frame wherever the block lies, the scene included; the pair `window-frame` on `panel` is held by `test_design_token_contrast.py` (exit 0). The fix's measurements (bottom edge over the scene down to 1.10:1 before, 3.67:1 on all sides after, at 1280 and 360) and screenshots are claims I did not repeat in a browser; the geometry follows from the stylesheet. Styleguide rules „Contrast of every pair” and „Hints of the tutorial” say so. No new value, no shadow, no outline (`test_browser_view_token_values.py`, `test_browser_view_focus_outline.py` exit 0). |

## Findings in the fix diff

None Critical or Important. Read for what the fix broke:

- `standing()` without `follow()`: a moment that holds in the state is drawn at once (`lasts` reads `momentHolds`), one begun earlier through `begun`, which `observe()` after each result keeps up; a moment that ended is not drawn before `observe()` counts it. The cached list keeps the snapshot stable while the game state changes without a notice; the root reads it again at each drawing the state brings.
- `began` keeps the first window's moment (`!inWindow.has(id)`), as the removed `HOLDERS` check did; a pick in another panel's window changes nothing.
- `facts.places` narrows each root to its own places; the fix report says the whole list redrew Mapy during „Wejdź” and broke a case of `account-screen`, which passes now with its expectation unchanged.
- After `halt()` a closed hint now leaves the screen (the tracker tells its listeners) while the game state stays: the fix report names it as a choice; nothing is saved after halt, as D-323 asks.

### Minor (outside the fix diff, within the task)

**N-1. Three test headers still say their cases fail until a slice now in the branch.** `tests/view/hints-program-panel.test.mjs:6-7`, `tests/view/hints-maps-screen.test.mjs:5-6`, `tests/view/add-rule-reason.test.mjs:7`. The fix report names them under *Defects left uncorrected*; they are not what the fix altered, so this reopens nothing. A reader of the test takes passing cases for expected failures.

## Declined to judge

none

## Checks

- `python -B .the-way/elements/common/foundation_check.py`, reviewed worktree: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`, reviewed worktree: exit 0, 0 error, 0 warn.
- `python -B .the-way/task-cycle/change_file_sizes.py 48fc57e4… d98dd7da…`: exit 0; `hint-tracker.ts` 217 → 298, `rule-window.tsx` 395 → 362, `react-hint.tsx` 374 → 384.
- In a worktree of the head, `npm run build` exit 0, then `node scripts/test-node-file.mjs tests/view/<file>.test.mjs`, exit 0 each: hint-tracker 35, hints-maps-screen 5, hints-run-screen 8, hints-program-panel 31, account-screen 134, shared-controls 78, hint-frame 12, hint-moments 10, rule-window 11, program-panel 60, maps-screen 53, state-store 17, menu-hints 5, body-row-cells 9, add-rule-reason 4, run-screen 25, end-question 17, program-list 23.
- In the same worktree, `python -B scripts/test.py <file>`, exit 0 each: `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_cross_part_imports.py`, `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_content_identifiers.py`, `test_design_token_contrast.py`.
- Probe of M-1 on the new head: exit 1, one case fails (above).
- Not run: the whole gate and `npm test` with no file (the handoff forbids them); no browser of my own, so the measurements of M-8 and the fix's walk are the fix report's; no mutation run (the fix changes no file of `simulation`).

## Reaches beyond the dispatch

none beyond the findings file, the fix report, the fix diff and the files it changes.

## Working copies

`.runs/review-whole-fix/head`, a worktree of the head with a junction `node_modules` to the reviewed worktree's: the junction removed with `rmdir`, the worktree removed with `git worktree remove --force` and `git worktree prune`, and `.runs/review-whole-fix/` removed; the reviewed worktree's `node_modules` present and its status clean. Kept in `reports/`: `review-whole-fix-probe-order.log`.

## Unread material

none

## Searches not found or unclear

- A caller of `.standing(` in `src/browser/` other than `hint-reading.ts`: not found.
- A module-level `Map` or `WeakMap` of the hints in `src/browser/view/`: not found.
