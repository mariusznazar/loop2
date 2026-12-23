# Report of the fix: findings of the review of the whole change, round 1

- **Status:** done
- **Commit:** 905abf80ca55e221ef9a2499be03aa0d9f46f9ef (3 files, +43 -5), on 7405ddd2; not pushed

## Findings

### I1. The scroll scenario passes when the bar of tabs scrolls out of the window — fixed

`tests/browser/screen-acts.test.mjs`: at each height the bar must stand where the content carries it, and at the top of the window once the content would carry it out; at least one tab must be in sight. The failure names the screen, the tab, the layout, the height and both positions. The positions are rounded to a whole pixel and there is no other tolerance. A measurement of the healthy game showed that the rule holds at every height of every long screen.

Seen failing on a broken game, each break taken back (`node --test --test-name-pattern "longer than the window" tests/browser/screen-acts.test.mjs`, exit 1 each):

| Break | Failure |
|---|---|
| `.tab-bar` `position: relative` (the reviewer's) | `character, the tab 2, phone layout, scrolled by 440 px: the top of the bar of tabs, in px`, -21 for 0 |
| `overflow: hidden` on an ancestor, the bar still sticky | `knowledge, the tab 1, phone layout, scrolled by 280 px: …`, -28 for 0 |
| `.tab-bar` `top: 24px` | `character, the tab 2, phone layout, scrolled by 400 px: …`, 24 for 19 |
| the bar of Wiedza without its layer (again) | `knowledge, the tab 1, phone layout, scrolled by 280 px: „button thing-tile” lies over the tab „Czynności 26”`, and three more tabs |

On the healthy game the file passes, 5 of 5. The breaks are added to `author-breaks.py` beside this report.

The check that at least one tab is in sight was not seen failing alone: in each break the position of the bar failed first.

### I2. The check of the instruction files gives three new warnings — fixed

`guidelines/testing.md`: the three helpers stand by their whole paths. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.

### M1. The reason the local game did not start is lost in a fresh checkout — fixed

`tests/browser/local-game.mjs`: `directory()` gives `undefined` where `.runs/local-start` does not exist. Shown with that directory absent and a PATH of Node alone: the failure is `the local game ended:` followed by `openssl was found neither on PATH nor beside Git`, with no ENOENT. No permanent test was added.

## Checks, on the content of the commit

| Command | Exit | Time |
|---|---|---|
| the browser step, `test.browser_tests()` | 0 (32 of 32) | 71 s |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 182 s |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 27 s |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 35 s |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | 16 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, no warning | |

Not run: the full `npm test` (the session's rule; CI is the gate) and the 10 runs on GitHub (yours). No check ran longer than 15 minutes; none failed and passed when run again.

- **Walk:** none; a fix does not repeat it, and no file of `src/` changed.
- **Foundation entries:** none changed.
- **Reach beyond the dispatch:** none.
- **Choices:** the position of the bar is held, not only a tab in sight, since a bar that sticks in the wrong place also breaks D-276. Cost if wrong: a later screen whose bar is meant to stand lower than the top fails and needs a decision.
- **Other places that state what changed:** none; D-75, the guideline and the skill `loop2-play` already say that the tabs stay on top while a screen scrolls, and the test now holds it.
- **Defects left uncorrected:** none.
- **Unread material:** none.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` (scripts, logs), removed. The probe test I put for one run into `tests/browser/` was removed at once and never committed.
