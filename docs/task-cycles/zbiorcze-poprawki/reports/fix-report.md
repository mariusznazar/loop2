# Report — the fix of the whole-change review's findings

**Status:** done

Range `57cc1122..dce3cfa3`: e2b70aee (I1), eeb0d34d (entries: M1, M2, M5), 376f5a7e (M1, M6), dce3cfa3 (M3, M4).

| File | + / - |
|---|---|
| foundations/decisions.md | 35 / 39 |
| src/browser/run-screen.css | 10 / 3 |
| src/browser/sim/data/scene.ts | 2 / 2 (comment only) |
| src/browser/view/end-window.tsx | 11 / 6 |
| src/browser/view/scene-fight-frame.ts | 11 / 6 |
| tests/browser/end-window.test.mjs | 16 / 0 |
| tests/view/end-window.test.mjs | 7 / 2 |
| tests/view/layout-rules.mjs | 7 / 4 |
| tests/view/scene-fight-frame.test.mjs | 17 / 0 |
| tests/view/scene-landscape.test.mjs | 4 / 4 |
| tests/view/scene-props.test.mjs | 9 / 1 |

## Findings

- **I1 — fixed.** `hitOf` gives no hit to an action whose effect in the data is a dodge (`reducesNextDamageBy`), so its answer begins with it. New test in `tests/view/scene-fight-frame.test.mjs`, seen failing on the old code. The reviewer's probe `review-whole-probe-counter.mjs` now gives: step 400 ms, `answersFromMs` null, the hurt pose from 0 ms, standing from 300 ms, as on the base.
- **M1 — fixed.** `end-window.tsx` also measures the height of the heading and the buttons (`--end-window-fixed`); on a phone the window is never lower than they, plus 48 px of the report (`--touch-target-min`). New browser test at 360 × 440, seen failing first. Measured with the reviewer's probe, copied to `fix-probe-end-window.test.mjs` with changed imports and a switch `WARN` = 1 or 2 that puts the warnings beside „Restart” in by hand. Heights at 360 × 640, map that opens three or more others:

  | Notice above the screens | Warnings by „Restart” | Report before → after | Buttons end before → after | Window ends after |
  |---|---|---|---|---|
  | none | 0 | 189 → 189 | 623 → 623 | 624 |
  | one line | 0 | 104 → 104 | 623 → 623 | 624 |
  | long | 0 | 24 → 48 | 669 → 693 | 694 |
  | none | 1 | 83 → 83 | 623 → 623 | 624 |
  | one line | 1 | 24 → 48 | 649 → 673 | 674 |
  | long | 1 | 24 → 48 | 775 → 799 | 800 |
  | one line | 2 | 24 → 48 | 691 → 715 | 716 |
  | long | 2 | 24 → 48 | 817 → 841 | 842 |

  In every measured row the buttons now stand inside the frame. The price: under a long notice they end 24 px lower than before this fix, and the player scrolls the page to them. The report's height with no notice is unchanged, so the figures of item 12 hold. With no notice and two warnings the probe adds the warnings after the measurement (report 41 px, buttons end 623); measured with them from the start, the window would end about 631 px by calculation, still on the screen.
  A note for the request: with a one-line notice of a loss (85 px with its „Zamknij”), a warning beside „Restart” and three or more „Otwarte”, the buttons do not fit on 640 px. That was so before this fix too (649 px). The one-line row of a failed save (about 48 px, by the old comment) was not measured with a warning.
- **M2 — fixed.** The parts the new tests cite left *Verification* of D-481, D-340, D-831 and D-370, with their examples.
- **M3 — fixed.** The comment says the mage stands far enough to the right to keep clear of the edge.
- **M4 — fixed.** The left bound of the figures counts the 3 columns a character reaches past its standing figure, so it is column 4. The two tests of `scene-props` hold that no character image lies left of it. With the reach set to 2 the run test fails (exit 1, 8 pass, 1 fail); restored.
- **M5 — fixed.** D-379 names the prices no test checks. Found by raising each price by 1 in a copy of the build and running the 15 test files that cite D-379 (`fix-probe-prices.mjs`, result `fix-probe-prices-result.txt`, 99 prices): a price counts as checked where a test with a D-379 line failed. „Pełna garść” proved checked and left the example. Five open prices make a test fail that has no D-379 line; by the template they read as unchecked. Open prices of `parry`, `legSweep`, `quickFlint`, `slowFlint` and `dryTinder` belong to other decisions and are left out.
- **M6 — fixed.** The comment says what the fallback value leaves room for, with no history.

## Foundation entries

| Entry | Mark | Meaning |
|---|---|---|
| D-370 | the cycle's | New sentence: „Where that room is too low for the heading, the buttons and a line of the middle part, the window is as tall as these three and the page scrolls to its buttons.” PL: gdy nad oknem brakuje miejsca, okno mieści nagłówek, przyciski i jeden wiersz raportu, a do przycisków przewija się stronę. *Rejected* for it: unknown. **To put before the human.** |
| D-481, D-340, D-831 | none (*Verification* only) | No binding sentence changed. PL: zmieniło się tylko to, czego nie pilnuje żaden test. |
| D-379 | none (*Verification* only) | PL: wymienione z nazwy ceny gałęzi, których nie pilnuje żaden test. |

## Checks

| Command | Exit |
|---|---|
| `node --test tests/view/scene-fight-frame.test.mjs`, before the fix of I1 | failing as expected: 28 pass, 1 fail |
| `node --test tests/browser/end-window.test.mjs`, before the fix of M1 | failing as expected: 4 pass, 1 fail |
| `npm run build` | ended with no error; its exit code was hidden by a pipe |
| `node --test --test-concurrency=2` on `tests/view/scene*`, `end-window*`, `run-screen*`, `*layout*`, `*style*`, `*token*` and `tests/browser/end-window.test.mjs` | 0 (925 pass, 0 fail) |
| `npm run typecheck` | 0 |
| `npx eslint`, `npx prettier --check` on the changed files | 0, 0 |
| `python -B -m pytest -q tests/invariants/test_browser_view_token_values.py tests/quality/test_function_and_file_size.py`, through the queue | 6 passed |
| `foundation_check.py` | 0 (0 errors) |
| `check_instructions.py` | 0 |

After these runs only `git` commits followed; the foundation check was repeated after them, 0 errors.
Two commands of mine failed for their form, not for the code: pytest with a wrong path of the token test, and a direct `eslint` run on the size configuration. The pytest row above replaces both.
Not run: the full suite (CI runs it) and a balance measurement (no curve, price or healing in the data changed).

**Own-work check.** The likeliest unmet requirement was that M1 leaves the acceptance criteria of item 12 whole; the table under M1 shows it: with no notice, and with a one-line one without a warning, nothing moved.

## Choices

- M1, measured height in place of a fixed least height: the fixed part ranges from 295 to 442 px with the warnings, so one number would either let buttons out of the frame or push them off the screen where they fit today. Cost if wrong: one more property to maintain.
- M1, 48 px of the report and not 96: 96 would push the buttons off a 640 px screen with two warnings and no notice.
- M4, a number checked by the tests rather than a bound computed from the pixels: smaller, and a wrong number fails a test.

**Reaches beyond the dispatch:** D-144 (when „Kontra” deals its damage); `trip-lines.ts` and `trip-warnings.tsx` (the warnings for the probe); the actions' data (what tells a dodge).

**Working copies:** `.runs/fix/` with a copy of the repository and build in `mut/`, probes and screenshots — removed. Kept in `reports/`: `fix-probe-end-window.test.mjs` (run from a directory two levels under the root, such as `.runs/fix/`), `fix-probe-prices.mjs`, `fix-probe-prices-result.txt`.

**Other places that state what changed:** searched „column 6”, „starts at column”, „as far right as”, `useWindowOffset`, `end-window-offset`, `100svh`, D-370 in the foundation, the guidelines and the skills: no other place says the old thing. `useWindowOffset` became `useWindowRoom`, used in its file alone. Code taken over: `throws` and the new check of a dodge share one helper, `combatHas`.

**Defects left uncorrected:** `tests/sim/clothing.test.mjs`, the comment above the test of the cap with one minute left: it still lists „an event of its break” among what the test catches, while the test now expects that event.

**Unread material:** `plan.md` not read. `executor-1-report.md` and `executor-2-report.md` searched by word only. `guidelines/styleguide-browser-view.md` read only in the lines on the end window. `guidelines/coding-browser-module.md` (its rules), `coding-content-data.md` and `coding-simulation-module.md` read after the code was written; nothing in them asked for a change. `scene.ts`, `run-screen.css` and `decisions.md` read only around the places changed. The decisions' `template.md` read in its main sections, not whole.

**Searches not found or unclear:** none
