# Findings of the review of the whole change (head ef2ada77f)

In the words of the reviewer (reports/review-whole-report.md). Blocking findings first, then the Minor findings within the task.

## Blocking findings

### 1. Important: nothing checks that an older save and a reset of „Odkrycia” give „Wędruj” and the three conditions
- Place: `foundations/decisions.md`, D-118 (third paragraph) and D-548 (last paragraph); `tests/sim/carried-journey.test.mjs:374`; `tests/sim/journey-opening.test.mjs`, the reset case.
- What: both decisions got new sentences. No `decision:` line quotes either, no invariant covers them, and *Verification* names neither as unchecked. The tests count only `walkToCamp`.
- Evidence: in the built game `carried-save.js` and, separately, `reset-scope.js` were made to pass the old lessons `{ actions: ["walkToCamp"], conditions: [] }`. `carried-journey`, `carried-save`, `completed-understanding` and `carried-versions` pass for the first; `reset-scope` and `journey-opening` pass for the second.
- Why: players with „Las — głębiej” already solved are the ones who would silently lose the whole feature. WAY-419 asks for a check or a named gap.
- Fix: extend the D-548 case and the reset case with „Wędruj” and the three conditions, each under its `decision:` line, and cover "with no announcement" or name it in *Verification* of D-118.

### 2. Important: no test tells „Odległość od obozu” from „Najdalej w tej podróży”
- Place: `src/browser/sim/program.ts:257-267`; `tests/sim/journey-signposts.test.mjs:105` (under D-1578 "It reads the fewest steps from the character's tile to the camp").
- What: every case stands where the farthest distance equals the present one.
- Evidence: the mutation run emptied the case `campDistanceBelow`, so it fell through to `farthestBelow`. No test noticed.
- Why: the difference between the two conditions is the reason the second exists (D-1579). One case on the way back, farthest 12 and distance 9, closes it.

### 3. Important: the numbers of the new conditions are claimed by a test that does not check them
- Place: `tests/sim/data.test.mjs:1619`; `src/browser/sim/data/conditions.ts`, rows `campDistanceBelow` and `farthestBelow`; D-1578, D-1579 (*Verification: none*).
- What: the line quotes "from 0 to 200 in steps of 1, with 10 at first and with no unit", while the assertion reads only the missing unit. The range is refused in a test for `campDistanceBelow` alone.
- Evidence: each of these passes the eleven test files that hold conditions, picks and editing: first number 11 for the distance; first number 11 for the farthest; greatest number 300 for the farthest.
- Fix: assert minimum, maximum, step and first number of both rows.

### 4. Important: no test makes the two new choices in the editor
- Place: `src/browser/view/rule-panel-edits.ts`, the branches `inLand` and `wander`; `withConditionLand` in `condition-edits.ts`; `withWanderDirection` and `actionFieldValue` in `program-editor.ts`.
- What: the tests check which cells stand in the picks and the finished sentence, never that picking a cell changes the program.
- Evidence: with the branch of the land switched off, with the branch of the direction switched off, and with the direction left out of the action's field, `view/journey-signposts`, `rule-picks`, `program-editor` and `rule-pick-view` pass. No other view test names the land condition or this direction.
- Why: these branches are the only way a player puts „Dalej od obozu” or a land into a program (D-443, D-306). The author walked them by hand in Chromium, before the two merges.
- `guidelines/testing.md`, "Not tested on purpose", frees code that only hands data on. It does not free this: both branches choose by the kind held, and the direction turns into a key that is there or is absent.
- Fix: one case for each of the two picks, and one for what the action's field shows.

## Minor

5. `tests/sim/journey-signposts.test.mjs:79`: the title says "and of all of them else", but no case has every farther tile revealed. The mutant `return true ? unrevealed : around` in `wander.ts:26` survives; with it the rule would not start on a tile whose farther neighbours are all known. Other files hold that case for plain „Wędruj” only and were not in the mutation run. Worth fixing together with finding 2.
6. D-1575 (new) has no `decision: D-1575` line. Its parts are mostly tested under other decisions' lines (D-375, D-1578, D-1579; „Idź — obóz” on a map in `camp-walk.test.mjs`). "stand in … a rule group" has a contradiction case but none where a condition of a group decides a minute, and *Verification* does not name that. Say in *Verification* or in lines where the parts are checked.
7. D-1577 "naming the first pair of lands": only two lands are tried. The mutant `slice(index - 1)` in `rule-conditions.ts:173` names the first and the third of three lands, and survives.
8. `src/browser/sim/surroundings.ts:33`: no test refuses `land: ["forest"]`; without the `typeof` check it would be taken, as `Object.hasOwn` turns it into a word. The product refuses it today.
9. `src/browser/view/rule-picks.ts`, `directionStep`: after a reset of „Mapy” a rule holding „dalej od obozu” still gets step 2, ungreyed. D-443 says the step is asked "once the journeys are open". The code comment gives a good reason; the decision does not hold it, and no test does (the branch taken out passes). Write the exception into D-443.
10. `guidelines/coding-saved-game.md:107`: „`away` w „Wędruj”…” stands after the closing parenthesis of the list of optional fields, so the sentence reads as if it were one more check. Move it inside, before „D-1230)”.
11. `tests/sim/journey-signposts.test.mjs:1-3,222` and `tests/view/journey-signposts.test.mjs`, two titles: they speak of two or both conditions; there are three.

14. `src/browser/sim/data/lands.ts:129`: the comment of `landOfMap` says "Only the tests read it". This change made it false: `src/browser/sim/surroundings.ts:28` reads it for „Jestem w” on a game map. Against `guidelines/coding.md`, "Comments": the next author would take the function for a helper of the tests. Say what the game reads it for.
15. D-1575, *Verification*, says no test checks "that every game map of a land of the journeys names that land to the player". `tests/sim/land-bounds.test.mjs:94` checks exactly that for every map, and was on main before this change. Put a `decision: D-1575` line there and take the part out of *Verification*.

