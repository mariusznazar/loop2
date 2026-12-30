# Author's report of the fix — powrot-z-edycji-reguly

**Status:** done

**Commit:** db41ba21d, range `5c795a486..db41ba21d`, not pushed.

| File | + | - |
|---|---|---|
| src/browser/view/list-return.ts | 6 | 2 |
| tests/view/rule-return.test.mjs | 58 | 2 |

## Findings

**1. An editing left open on the hidden Programy scrolls the screen of the map run — fixed.** `listIn` in `src/browser/view/list-return.ts` gives a list only where no element around it is `hidden`. Through it go the closing by the player, the closing with the rule or the group gone, and the effect that scrolls and moves the focus, so on a hidden screen none of them acts. The stylesheet hides every such screen by `[hidden]`.

- New test in `tests/view/rule-return.test.mjs`: "an editing left open on a hidden screen gives its list back without moving the page or the focus of the screen shown", for a rule and for a group, each with the same panel shown as the control. Before the fix: exit 1, "rule, hidden: the page: expected true, got false". After it: passes. With the condition broken again in the built code: fails the same way.
- The reviewer's probe in Chromium, with the editing left open and its screenshots taken out:

| Layout, button at | Before the fix (reviewer) | Now | Calls of `scrollBy` now |
|---|---|---|---|
| computer, 150 px | 134 -> 0 | 134 -> 134 | none |
| phone, 300 px | 746 -> 448 | 746 -> 746 | none |

  With the button at 150 px on the phone the page still goes 896 -> 448 with no call of `scrollBy`; that is the browser's own move at the press, which the review names for other positions.

**2. The colour and thickness of the deletion line held by nothing — fixed.** The last test of the same file now reads `.change-line::before` by its selector and holds `var(--bar-width) solid var(--accent)`. It also holds the line between two rows at `--frame-width`, and the two tokens at 2 px and 1 px, so "two pixels" and "thicker than the line between two rows" are held too; the sentence of D-1221 is quoted at the test. In the stylesheet I changed first the thickness, then the colour: the test failed each time.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/rule-return.test.mjs`, new test before the fix | 1 | 25 pass, 1 fail, as above |
| the same, after the fix, first run | 1 | 25 pass, 1 fail: a fault of my control, which had a rule open while its whole group went, a thing no shown screen does; it now opens the group |
| the same, final | 0 | 26 pass |
| `node --test` on `program-panel`, `rule-editing-place`, `program-copy`, `over-screen` of `tests/view` | not kept | 115 pass, 0 fail |
| `node --test --test-concurrency=1 tests/browser/screen-acts.test.mjs` | not kept | 6 pass, 0 fail |
| the reviewer's probe, twice | not kept | 2 pass, 0 fail each; the numbers above |
| `npm run typecheck`, ESLint and Prettier on the two files | 0 | clean |
| `foundation_check.py`, `check_instructions.py` | not kept | 0 errors; 0 error, 0 warn |

"Not kept": the output went through a filter, so I give the counts it printed and not the exit code. Not run: the full gate (the handoff forbids it) and `tests/quality`; the timeout of `test_node_test_selection` from my first report still waits for CI. No check ran longer than 15 minutes.

## Other

- **Choice:** an editing that closes on a hidden screen leaves no frame and no line either, so a player who comes to Programy within that second sees none. Rejected: drawing the marks there; they would run out unseen, and one could show for part of its time.
- **Other places that state what changed:** searched `listIn`, `list-return` and `hidden` in `src/browser/view` and the tests; the comment on `listIn` is changed, no other place states it. D-1220 and D-1221 stay as they are.
- **Defects left uncorrected:** none.
- **Reaches beyond the dispatch:** none.
- **Unread material:** none.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` (logs and copies of two files), and the probe, which stood for its runs as `tests/browser/zz-probe.test.mjs` since it imports the files beside it. Both were removed.
