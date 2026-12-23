# Report of the return step: testy-w-przegladarce

- **Status:** done
- **Commit:** 92ea2717a831589dca1e19ad42b17a684cf18897 (4 files, +20 -5), on 5c158a3c; not pushed

## What the comparison changed

- **D-405, Verification.** Its examples repeated the order of the stages and the stop at a failing browser test, which tests hold. They keep only what no test holds, and the clause `tests:` now names the failing foundation check too.
- **D-690, Verification.** The part "its Chromium downloaded by the next run" left the example, since a test holds the download.
- **D-396, Verification.** Its examples of the layout stay for the states of a screen the browser tests do not measure, and the sentence before them now says so.
- **`tests/browser/`, the lines `decision:`.** D-75 and D-88 said that tests hold them, and no test named them; the drag and the focus tests named no decision. Each test now names what it holds: D-75 in all but the open pick and the login card, which name D-396; D-88 in the measure, the scroll, the focus and the drag; D-297 in the drag. Comments only.

No binding sentence changed, so the entries keep their marks and the sentences of meaning in `author-report.md`. The pairs of D-405, D-690 and D-396 as they stand now, word for word:

- D-405
  > - complies: the Node tests run to their end, then the browser tests to theirs, before the directories of Python tests start
  > - violates: the Node tests or the browser tests started beside the directories of Python tests or beside one another; a later stage run after a build, a Node test or a Python test that failed
- D-690
  > - complies: a new version of the library named exactly in `package.json`; a step of CI that downloads the browser before the one command
  > - violates: `playwright-core` declared with a range of versions; the browser tests started in the Chrome or the Edge installed on the machine; a second runner of tests, such as Playwright's own; a script of the package's installation that downloads a browser
- D-396
  > - complies: a check of a change in Chromium at a page area of 1280 × 720 px and, for the phone layout, at a page area 360 px wide in an upright window; a fix of a name crossing the border of its frame in the phone layout at a page area 1100 px wide; a table of the phone layout laid out to fit the width of its frame at a page area 360 px wide; a button of the phone layout 48 px high and 48 px wide or larger at a page area 360 px wide; a link of the credits inside a running sentence at the size of its text in the phone layout; the four tabs of Wiedza scrolling sideways inside their bar at a page area 360 px wide, the page not scrolling; a collapser drawn 40 px wide whose row takes its touch over at least 48 px
  > - violates: a screen of the phone layout that scrolls to the side at a page area 360 px wide; a frame of the phone layout, other than a bar of tabs or the strip of a region, whose content scrolls to the side inside it; a control of the phone layout with a touch target smaller than 48 px in height or in width, a link that stands by itself as a control among them; an action of the phone layout done only by dragging with a mouse or by hovering; a change that is known to break in Firefox at a page area of 1280 × 720 px and is left so; a check of a change at a screen resolution of 1280 × 720 px; a layout of its own for a window narrower than 1280 px and wider than a phone; a change made only to fix a fault seen in a phone turned sideways that a window of the same width taller than it is wide does not show

These quotes replace those of D-405 and D-690 in `author-report.md`. In D-396 only the sentence before the pair changed.

## Settlements and where each went

| Row | Place |
|---|---|
| 1 | D-405, first sentence |
| 2 | D-690, new |
| 3 | D-691, new |
| 4 | D-75, first paragraph |
| 5 | D-81, first sentence |
| 6, 7 | `guidelines/testing.md`, recipe `browser test`, Time and randomness |

All were written in the foundation step; none was missed.

## Compared and left as it is

- The decisions the task names (D-75, D-88, D-81, D-83, D-417, D-209, D-211, D-413, D-49, D-77, D-84, D-255, D-554, D-87, D-33, D-432, D-73, D-89, D-264) and those the search added (D-85, D-276, D-288, D-297, D-331, D-399, D-400, D-410, D-544).
- The invariants `node-test-selection`, `focused-test-execution`, `mutation-test-selection`.
- The part map: `tests/browser/**` in `build-tools`, its dependencies, the external row of the browser downloads.
- Comments of `tests/view/` that leave a look or a place to a check in a browser (D-88): still true, since they speak of things outside the set.
- **Glossary:** no entry. "Browser test" means here what a reader of the field takes it to mean, and D-81 says what it drives.
- **Environment facts:** `playwright-browser-version-match` is the only one a decision rests on. That the image of the runner has the libraries Chromium needs is shown by your 10 green runs; no decision rests on it, so it is no fact.
- **Invariants:** none; the task sets no rule that a test does not already hold by its decision.

Choices for the table of questions, with no entry: `--only-shell` and `--no-remove` at the install; the session ended on the server in the scenarios; the five fields of the new measure; a tab required only where the place of the bar lies in the window; no `install-deps` in `tests.yml`.

## Checks, on the content of the commit

| Command | Exit |
|---|---|
| the browser step, `test.browser_tests()` | 0 (32 of 32, 73 s) |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

Not run: the full `npm test` (the session's rule; CI is the gate). The 10 runs on GitHub were made on 5c158a3c, the commit before this one; since then only comments of the tests and the decision log changed. No check ran longer than 15 minutes; none failed and passed when run again.

- **Walk:** none; no file of `src/` changed.
- **Reach beyond the dispatch:** none.
- **Other places that state what changed:** searched all tracked files outside `.the-way` for a real browser, no browser, manual checks, `playwright-core`, `tests/browser`, the touch target and jsdom's layout; besides the places above none was false.
- **Defects left uncorrected:** none.
- **Unread material:** decisions found only by the search were read in their *Verification* or in the passage the search showed, not whole.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` (two logs), removed.
