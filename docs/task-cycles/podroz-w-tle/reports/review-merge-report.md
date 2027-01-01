PASS 0c88df04b580eeaa374f0f46d4e596584960442a

# Review of the return step and of the merge with the target branch

Ranges: `42e950517..caf05c699` (return step) and the merge `0c88df04b` (parents `caf05c699`, `c194ad0fa`; merge base `5e4e7628a`). `HEAD` was `0c88df04b`, the worktree clean.

## Findings

### Critical

None.

### Important

None.

### Minor

**M-1. While a journey waits, the large phone drawing of a map run does not leave room for the journey's row.**

- Place: `src/browser/run-screen.css:1616`, `.world-drawing .terrain-drawing { max-height: calc(100svh - 8rem) }`.
- What: D-1100 has this drawing "no higher than stands whole on the screen with the line of a tile under the bar of the tabs that sticks to its top". The 8rem leaves room for the bar of tabs, not for the 48 px row that since D-1472 stands over that bar. The card „Wyślij na wyprawę” does subtract `--journey-sign-cover` from its height (`maps-screen.css:588`).
- Consequence: where the height limit is what bounds the drawing, which takes a wide and low phone-layout window, the line of a tapped tile needs a scroll of up to 48 px while the journey waits. At 360 × 740 px the width bounds the drawing: it is at most about 330 px wide, so only a map much taller than wide would reach the limit of 612 px, or 564 px with the row. I found this by arithmetic on the stylesheet and did not look at it in a browser.
- Origin: the task's change, neither the return step nor the merge. Subtracting `var(--journey-sign-cover, 0px)` would settle it.
- The new frame of the world of a journey (`journey-map.css:74`, `100svh - 19rem`) has no such fault: it stands only on the journey's own screen, where the row is not drawn.

Counts: blocking 0, Minor 1, out of scope 0.

## The return step

- **Code.** `stuckBarBottom` counts the row when it stands at the top edge, and a bar of tabs at that edge or at the foot of the row. Both callers, `list-return.ts:144` and `rule-list.tsx:324`, read it through the same module. With no row it gives what it gave before. On a page not yet scrolled the row is not at the edge and is not counted, which is right.
- **Test.** The new test of `rule-return` fails for each of three separate breaks I made: the row alone not counted, the bar under the row not counted, and the old function. The code has no branch made for it.
- **D-1472, new paragraph (WAY-419).** The sentence agrees with To do 5 of the task. Every other thing held at the top is offset by `--journey-sign-cover`: `.tab-bar`, `.knowledge-card-beside`, `.card.send-card` and `.rule-panel-top` in both layouts. I searched the stylesheets for `sticky`; the one left, `.maps-phone-bar`, is held at the bottom. The named test, `journey-links` "what sticks to the top of the window stands under the sign while one stands", holds each of them in the stylesheet, and *Verification* names the laid-out page as unchecked. `narrows D-276 · narrows D-504` is right.
- **D-118, Verification.** It matches the code. The binding sentence is unchanged in this range. The part named unchecked has its examples in D-250, which I read. The added `decision:` line stands on a test that does hold "and no other" for the map run and the journey, both ways.
- **Report.** Its claims about the fault, the test and the entries hold.

## The merge

The two sides hold together.

- **Content.** Git merged everything but one place by itself. In each of the five files both sides changed, the lines this branch adds against the target branch are the same before and after the merge, so nothing of either side was lost. I compared four of them so; `.agents/skills/loop2-play/SKILL.md` is byte for byte the `.claude` copy. The conflict in `foundations/decisions.md` keeps D-1550, D-1551 and D-1595 whole. No decision number stands twice and no conflict mark is left.
- **The world of a journey and a journey that passes off its screen.** The entry of the journey's screen lives only while it is shown, so the frame is made anew at each entry. It starts by following the character and stands at the current tile after minutes passed in the background. At an entry after a return or a death the window „Koniec podróży” covers it, and it is placed once that window closes. A new journey gets a frame of its own by its seed.
- **The row and the new drawings.** They never stand on one screen: the row stands outside the journey's screen, the frame and „Okolica” only on it. The window of the whole world closes as the screen is left.
- **Foundation.** D-1595, D-1476, D-1100, D-19 and D-396 as changed by the target branch contradict nothing in D-1550, D-1551, D-1472, D-283, D-250 or D-118. D-1595 is an exception to scrolling to the side, and D-1472 speaks of the top of the window.
- **Simulation.** The health regained under „polewka ziołowa” goes through the one step of the body that a map run and a journey share, so it holds in the background too. The task adds no field to the save, so version 53 needs nothing from it.
- **Texts.** In `loop2-play` the description of the passing and the sign, and that of the two drawings, stand in one section and agree. No text the target branch brought says that a journey passes only on its screen or pauses on leaving.

## Declined to judge

- The maps, dishes, balance instrument and pictures brought by the target branch, in themselves: other tasks, reviewed there. I judged only where they meet this change.

## Checks

| Check | Result |
|---|---|
| CI run 53137886067 on `0c88df04b`, all parts and `tests-manual` | success |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `git diff --check caf05c699 0c88df04b`; search for conflict marks; search for doubled decision numbers | nothing found |
| `node scripts/build.mjs` on a copy of the head | exit 0 |
| `node --test --test-concurrency=2` on `rule-return`, `journey-links`, `journey-clock`, `journey-screen`, `journey-map`, `journey-pan`, `journey-hints`, `journey-saving`, `tutorial-step` (`tests/view`) | exit 0, 154 pass, 42 s |
| `rule-return` with each of three breaks of `list-place.js` | exit 1 each time, the new test alone |

A first try at the build and the tests in the copy failed because the copy had no `node_modules`; with them both passed.

Not run: a real browser, by the limit of the handoff. So how the row and the bar of tabs lie in a laid-out page, and M-1, are unverified by eye.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-1550, D-1551, D-1100, D-1220, D-811, D-276, D-504 and D-250 without their *Rationale* and *Rejected*, and the start of D-212, to compare the two sides and the new sentence of D-1472.
- The target branch's diff of the foundation and the guidelines, and of the files of `src` that show a journey: to find what bears on this change.
- This branch's whole diff of `src`: to know what the merge had to hold with.

## Working copies

`.runs/review-merge/`, an export of the head with its own `node_modules`. Removed.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` were not read whole, and the handoff named none; of the styleguide I read what both sides changed. So the return step's code and test were not compared with each rule of the guidelines; the quality checks in CI passed.
- D-283 and D-242 were not opened; I know them from the task and the return report.

## Searches not found or unclear

None.
