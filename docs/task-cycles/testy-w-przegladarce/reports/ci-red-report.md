# Report of the fix: the red run of the browser step on GitHub

- **Status:** done
- **Commit:** 5c158a3c51daf3820f98b135064101834d0f13d7 (1 file, `tests/browser/screen-acts.test.mjs`, +19 -12), on 905abf80; not pushed

## Findings

### C1. The scroll scenario fails on Linux on the healthy game — fixed

**Cause.** My fix of I1 asked for a tab in sight at every height of the scroll. On the screen of a map run in the phone layout the bar starts low: at 719 px of a 740 px window here, so after 40 px of scroll it was just inside. Where the text is taller, it is still below the window at 40 px, and no tab can be in sight. The game is right; the check was wrong.

**How far your hypothesis is verified.** Reproduced here on Windows with the exact message of GitHub, `run, the tab 1, phone layout, scrolled by 40 px: no tab in sight`. The message itself shows that the bar stood in its right place at that height, since that check comes first. I did not measure the page on Linux, so that its fonts are what moves the bar there is an inference.

**Mend.** A tab must be in sight at each height where the bar's right place lies wholly in the window; the size of the bar and of the window are read from the page. At the end of the scroll the bar, a part of the page, is always in the window, so the check never runs over nothing. The position of the bar is still held at every height.

I mended one more thing in the same lines, found by reasoning and not seen failing: the page may end a fraction of a pixel before the height asked for, so the position is now reckoned from the height the page reached.

**Shown on the healthy game,** `python .runs/task-cycles/testy-w-przegladarce/reports/ci-red-metrics.py` from the root of the worktree after `npm run build` (it changes the window or the built stylesheet, runs the scenario and restores both):

| Variant | Before the mend | After |
|---|---|---|
| as it is, 740 px | pass | pass |
| window 700, 640, 560 px | fail, the message of GitHub (all three) | pass (all three) |
| window 900 px | pass | pass |
| line height 1.9 | fail, the message of GitHub | pass |
| Verdana | fail, the message of GitHub | pass |
| Georgia, line height 1.613 | pass | pass |

**Still failing on a broken game,** exit 1 each, each break taken back (`author-breaks.py`):

| Break | Failure |
|---|---|
| `.tab-bar` `position: relative` (I1, the reviewer's) | `character, the tab 2, phone layout, scrolled by 440 px: the top of the bar of tabs, in px`, -21 for 0 |
| the same with line height 1.9 | `character, the tab 2, … scrolled by 480 px: …`, -27 for 0 |
| `overflow: hidden` on an ancestor | `knowledge, the tab 1, … scrolled by 280 px: …`, -28 for 0 |
| the tabs moved out of a bar that stays | `character, the tab 2, … scrolled by 400 px: no tab in sight` |
| the bar of Wiedza without its layer | `knowledge, the tab 1, … scrolled by 280 px: „button thing-tile” lies over the tab …` |

The fourth break shows the check of a tab in sight failing alone, which my last report named as not seen.

## Checks, on the content of the commit

| Command | Exit | Time |
|---|---|---|
| the browser step, `test.browser_tests()` | 0 (32 of 32) | 73 s |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 105 s |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 33 s |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 34 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings | |

Not run: the step on Linux (your 10 runs), and the full `npm test` (the session's rule). Only the scroll scenario was run under the other metrics; the other 31 tests passed on Linux in the red run. No check ran longer than 15 minutes; none failed and passed when run again.

- **Walk:** none; no file of `src/` changed.
- **Foundation entries:** none changed.
- **Reach beyond the dispatch:** none.
- **Choices:** the smallest mend. Rejected: beginning the scroll lower, or a taller window in the test; both only move the limit to other fonts.
- **Other places that state what changed:** none.
- **Defects left uncorrected:** none.
- **Unread material:** the log of the run on GitHub; I took its message from the findings file.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` (scripts, logs), removed; the two scripts the report needs stand beside it.
