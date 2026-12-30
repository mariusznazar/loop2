PASS db41ba21d33ca4d2becef3443102ea5d2ed25342

Review of the fix, range `5c795a486..db41ba21d`, against `reports/review-whole-findings.md`.

## Findings of the file

### 1. An editing left open on the hidden screen Programy scrolls the screen of the map run: fixed

- `listIn` in `src/browser/view/list-return.ts` now gives no list where an element around it is `hidden`. `closed`, `gone`, `noteList` and the layout effect all take the list from it, so on a hidden screen nothing scrolls and nothing takes the focus. The registry of screens hides Programy by that attribute, and `[hidden]` is `display: none` in `styles.css`.
- My probe on the new head, in Chromium, with the editing left open and the rule deleted and saved from the map run. `window.scrollBy` was called in none of the six cases:

| Layout, button's place in the window | Head before the fix | New head | Control before the fix, no editing left open |
|---|---|---|---|
| computer, 150 px | 134 -> 0 | 134 -> 134 | 134 -> 134 |
| phone, 300 px | 746 -> 448 | 746 -> 746 | 746 -> 746 |
| phone, 500 px | 546 -> 448 | 546 -> 546 | 546 -> 546 |

- On the phone at 150 px the page still goes 896 -> 448, as it did in the control and on the base: the browser's own move at the press. The computer cases asked for at 300 and 500 px both stood at the top of the page and show nothing.
- The new test holds it: with the guard broken in the built code, it alone fails.

### 2. The colour and thickness of the deletion line held by nothing: fixed

- The last test of `tests/view/rule-return.test.mjs` reads `.change-line::before` by its selector and holds `var(--bar-width) solid var(--accent)`, the line between two rows at `--frame-width`, and the two tokens at 2 px and 1 px. That covers the colour, the thickness and "thicker than the line between two rows" of D-1221, and the use D-499 gains.
- Three changes of the stylesheet, each alone, make that test fail: the line at `--frame-width`, the line in `--warning`, the frame in `--warning`.

## New findings in the fix

None, of any grade.

What I weighed and do not count as a finding: an editing that closes on a hidden screen leaves no mark, so a player who comes to Programy within that second sees none. The author names it as a choice; D-1220 and D-1221 speak of the list the player sees, and the marks would last about a second in any case.

## Declined to judge

None.

## Checks

| Command or method | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/rule-return.test.mjs` | exit 0, 26 pass |
| the same, guard of `[hidden]` broken in `dist` | exit 1, the new test alone fails |
| the same, three mutations of `src/browser/program-panel.css`, one at a time | exit 1 each, the last test alone fails |
| `node --test --test-concurrency=2` on `program-panel`, `program-copy`, `rule-editing-place`, `gone-part-lines`, `over-screen`, `tutorial-step` of `tests/view` | exit 0, 161 pass |
| Prettier and ESLint on the two changed files | exit 0 each |
| Probe: `OFF=<150, 300, 500> LEFT=1 node --test --test-concurrency=1 tests/browser/hidden-return.test.mjs`, the file `reports/review-whole-hidden-return.test.mjs` copied there | numbers above; it asserts nothing, so its passing says nothing by itself |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

Not run: the rest of `npm test`, `tests/quality` among it, which the handoff leaves to CI on the request. I did not look at a CI result. The author's report names a timeout of `test_node_test_selection` that still waits for CI.

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- `src/browser/view/run-screen.tsx`, unchanged, to see how the areas of the map run are hidden.

## Working copies

- `.runs/review-whole/head`, a worktree of the new head, and scripts, logs and screenshots beside it in `.runs\review-whole`: both removed, `git worktree prune` run.

## Unread material:

none

## Searches not found or unclear:

none
