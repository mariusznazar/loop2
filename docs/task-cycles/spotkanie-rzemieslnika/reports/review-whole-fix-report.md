FAIL 973b8a3eb4a9e23549f48da3b30758de38922b7e

Range `24240ef2..973b8a3e`. The behaviour of all three blocking findings is fixed. One blocking remainder: the docstring of finding 2, one sentence. No new Critical or Important finding in the fix.

## Important (blocking)

1. **Finding 2 remains in part: the docstring of `archetypeCellReason` still states the rule the fix removed.**
   - Contradiction: yes — D-289. Slice 15, commit `3da23dcd`; left unchanged by `290d27cd`.
   - Place: `src/browser/view/rule-picks.ts:235-238`: "teaches the action with no target of the data, or with one of the targets the Understanding holds, and then the cell stays open".
   - What is wrong: D-289 judges by the targets of the game's data, and so does the code now. The docstring of `actionProbes`, a few lines below, says the opposite of this one.
   - Why it blocks: finding 2 named this docstring as part of its place. A file of the change that restates an entry differently is Important (WAY-263), and a place that still states what the fix altered is a finding in the fix (WAY-420). Who follows the sentence brings findings 1 and 2 back.
   - The fix report says the comments on `archetypeCellReason`, `actionCells` and `actionReason` were changed. In the diff the docstrings of all three are unchanged; `actionCells` got one line inside its body.
   - Way out: "…or with one of the targets of the data, held or not, and then the cell stays open…".

## The findings of the file

Blocking:

1. **Fixed.** `reach.mjs`, the ordinary-play case, now shows repair[GREY robi to mag] for the craftsman.
2. **Behaviour fixed, docstring remains** (above). `probe.mjs` case A shows `craft:open`.
3. **Fixed.** `probe.mjs` case C no longer holds the mage's actions; what stands is what the craftsman teaches.

For 1-3 I also ran a sweep of 400 random partial Understandings (`review-whole-fix-probes/sweep.mjs`): every known action has a cell for both archetypes; every action the craftsman does not learn reads „robi to mag”; none it learns does; no mage's cell carries the reason; and outside a map run the cells are exactly those of the held archetypes. No violation.

Minor:

- **Fixed:** 1 (one shared constant), 4, 16, 17.
- **8 remains in part:** the death sheet is corrected, but the comment in `src/browser/sim/data/scene.ts` still describes the bend sheet as the mage's alone; the craftsman's has six frames of another sheet.
- **Remain, left by the author:** 2, 3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 18. None blocks. For 7, 9, 10, 12, 13, 14 and 15 the author's reason is only "not done in this pass". For 2 the stated reason does not hold: `figureEffectsAfter` can test `lastState.discovery` before it calls `sceneDrawing`, with no new field.

## The fix outside the findings, `973b8a3e`

Sound. The mage's pairs are back to `flex: 1 1 0`, and `world-look.test.mjs` passes unchanged. I measured the rules in a browser with plain boxes, not in the running game:

| Layout | Result |
|---|---|
| Computer, 700 px, mage | four cards of 169 px in one line |
| Computer, 700 px, three cards | 226.7, 226.7 and 230.7 px in one line |
| Phone, 336 px, mage | two lines of two, 164 px each |
| Phone, 336 px, three cards | 164 and 164 px, health under them over 336 px |

## Minor, new

1. `src/browser/run-screen.css:949`: the three cards are not quite equal on the computer; health is 4 px wider, since the first pair also holds a gap. The styleguide (line 1707) says "po równo". The rule before this fix gave the same widths. `flex: 2 1 var(--space-s)` makes them equal.
2. No test holds the class `three` or its rule; the header of `body-row-archetype.test.mjs` leaves the layout to the browser.
3. `tests/view/archetype-picks.test.mjs`: the comments of the three new tests begin "Finding N of the review", a history `guidelines/coding.md` ("Comments") keeps out of comments.

## Outside the fix diff

- Minor, missed by my first review: the docstring of `outsideReason` (`src/browser/sim/understanding.ts`) lists the order of the reasons without „robi to {archetyp}” and calls `known` the knowledge of `knownRepertoire`, where `reachOf` gives `understoodRepertoire`. The text on `actionReason` has the right order. It can be corrected with the blocking sentence.
- Not a finding: outside a map run, with the craftsman alone, „Wytwórz” still shows „Tłuk” and its other targets open, and a switch writes the first of them. D-289 allows it ("While the game holds no map run every discovered target may be picked"), though D-196 can be read more narrowly. Only a loaded document reaches it; task 5 should settle it.

## Declined to judge

- The look of the three cards in the running game with their real contents: the walk's.

## Checks

| Command or method | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test` on 14 files, each alone: `tests/view/` archetype-picks, rule-picks, program-editor, world-look, body-row-archetype, body-row-cells, body-row, scene-picture, run-screen-phone-look; `tests/sim/` archetype-reason, saved-game, content-identifiers, repertoire, rule-signs | exit 0 each, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npm test --` `test_quality_invariants.py`, `test_function_and_file_size.py`, `test_cross_part_imports.py`, `test_browser_view_token_values.py` | exit 0 each |
| `probe.mjs`, `reach.mjs`, `sweep.mjs` | as above |
| Browser measurement of the flex rules on `about:blank` | table above |

Not run: the full gate and `progression` (forbidden by the handoff of the whole review); a walk in the running game. I did not see the three new tests fail on the old code; the author reports they did, and my probes showed the same three failures at `24240ef2`. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md:1707` and D-509, for the layout of the cards.

## Working copies

`.runs/review-whole-fix/`: removed; `sweep.mjs` is kept and runs from a directory two levels under the root. The browser tool may have left a snapshot in the ignored `.playwright-mcp/`. The ignored `dist/` was rebuilt. No tracked file changed.

## Unread material

- `executor-13-report.md`: its fix section and the section on the layout only.
- The styleguide: only the rule on the cards of the body row.

## Searches not found or unclear

None.
