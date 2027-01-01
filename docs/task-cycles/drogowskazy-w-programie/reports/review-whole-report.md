FAIL ef2ada77f983395d76771021e8520cadca41e2c4

Range 4cd1e2ac5..ef2ada77f; the task's own change is `git diff origin/main...ef2ada77f`. One author. No plan, so slice: none for every finding.

The product code does what the task asks. No fault was found in how the game behaves on the main paths. What blocks is missing checks: seven deliberate breaks of required behaviour, listed in findings 1 to 4, pass every test that names the changed thing.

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

## Out of the task's scope

12. `src/browser/view/scene-picture.ts:164`, `badgeWords`: the badge over the character shows „Wędruj” for both directions, while D-320 gives the action and its target. The task and D-443 name the rule, the chronicle and „Teraz” only.
13. „Odległość od obozu co najmniej 20” together with „Najdalej w tej podróży poniżej 20” can never hold, and the rule gets no mark. The task asks for a mark at a condition's own opposite and at two lands only.

## Mutation run (the check `guidelines/testing.md` gives this review)

Command: `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/wander.ts:18-37,…/program.ts:257-269,…/rule-conditions.ts:136-141,…:165-180,…:197-199,…/surroundings.ts:27-36,…/journey-tiles.ts:217-222,…/game.ts:867-867" --testFiles` with `journey-signposts`, `rule-conditions`, `condition-contradictions`, `journey-opening`. Exit 0, under 2 minutes, 107 mutants: 94 caught, 13 survived. Report: `reports/review-whole-mutation.json`.

| Survivor | Class |
| --- | --- |
| `program.ts:257` empty case | real gap, finding 2 |
| `wander.ts:26` two mutants | real gap, finding 5 |
| `rule-conditions.ts:173` `index - 1` | real gap, finding 7 |
| `surroundings.ts:33` | real gap, finding 8 |
| `rule-conditions.ts:172` no `slice` | equivalent: the reversed pair comes later, so the first pair is the same |
| `rule-conditions.ts:140` three mutants | not worth holding: older rule of order; it matters only where a group and a rule each contradict themselves |
| `journey-tiles.ts:218` | equivalent: a map run has no `farthest`, so the comparison is false and the run is returned |
| `journey-tiles.ts:221` `>=` | equivalent: writes the same number |
| `surroundings.ts:34`, `wander.ts:35` empty text of a refusal | not worth holding: text for the developer |

Not covered by the run: data, carried-save, program-check, view files.

## Checks run

| Check | Result |
| --- | --- |
| CI run 53143325297 on the head, parts 1 to 4 and tests-manual, read with `gh run view` | success; its head is ef2ada77f |
| `tsc -p tsconfig.browser.json` in the working copy | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 error, 0 warning |
| `python -B .the-way/task-cycle/change_file_sizes.py origin/main ef2ada77f` | exit 0; 49 files, +5245 lines, 4316 of them one saved document |
| `reports/review-whole-probe.py`, ten runs of named test files, first on the unbroken build | exit 0 in all ten; breaks 2 to 10 unnoticed |
| Control of that method: `value.away !== true` broken by hand | `journey-signposts` fails, so a break of the build is seen |
| `node reports/review-whole-crafted-save.mjs <built root>` | 21 hostile values and the untouched document, at today's version and at 53 |

- Trust boundary: at today's version each malformed `land`, `away` and `farthest` is refused, and nothing throws. A whole number beyond the range of a condition is taken, as D-376 and D-213 say. At version 53 the rule or value is dropped or repaired, and every carried game loads again.
- Merges 816db6d8f and ef2ada77f: both conflict resolutions read by remerge diff; correct, nothing of either side lost.
- Commit messages and added lines: no private path and no absolute path of a computer.
- Author's screenshots of the phone and computer editor looked at: text fits its frames and the words are those of the decisions.
- No whole `tests/sim`, `tests/view` or `npm test` was run here, as the handoff says. No command took over 15 minutes.

## Declined to judge

- Whether the player understands „Najdalej w tej podróży”, and the wording of the descriptions: the author's taste.
- The foundation reasons whose *Rejected* says "unknown".

## Parts neither checked nor named

- D-118 "give them with no announcement"; D-548 "Where that map is solved it adds „Wędruj” and the conditions…" (finding 1).
- D-1578 "with 10 at first"; D-1579 "In its numbers…" (finding 3).
- D-1575 "stand in a program rule and in a rule group" (finding 6).
- D-1577 "the first pair of lands" (finding 7).

## Checks the product gives this review

- Mutation run: done, above.
- Styleguide against changed view files: no style sheet, role or token changed; the picks use the shared cells. No finding.
- Not done: no browser walk here. The author's walk was before the merges with main, and did not include a function's rules, combat, the mark at two lands, the discovery window, Firefox, Edge or a real phone.

## Reaches beyond the dispatch

None that changed anything: read CI with `gh` and four screenshots from the screenshots repository.

## Working copies

`.runs/review-whole/head`, a detached worktree of the head with a junction to `node_modules`: junction, worktree and the folder `.runs/review-whole` removed; the reviewed tree is clean and its `node_modules` whole. Kept in `reports/`: `review-whole-probe.py`, `review-whole-crafted-save.mjs`, `review-whole-mutation.json`.

## Unread material

- Decisions read whole: 14 of the 132 that the index gave in full (D-118, D-290, D-305, D-306, D-334, D-340, D-375, D-376, D-443, D-548, D-1575 to D-1578); without part of *Rejected*: D-345, D-988, D-1579. The rest of the 132 were read as index text or heading.
- Invariants: 11 that the change reaches were read; the other invariants of `simulation` and `browser-view` were not.
- Glossary: searched, not read. Part map: the entries `simulation` and `browser-view` read.
- `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/coding-browser-module.md` are read whole. Findings 14 and 15 came from that second reading; the rest of the change complies: levels, sources of expected values, game data named by identifier, the file of fields of version 53, the register of names, no re-export, no silenced rule.
- `styleguide-browser-view.md`: the sections on screens the change does not touch were not read.
- The document of version 53 (4316 lines) was not read line by line.

## Searches not found or unclear

- `decision:` lines for D-1575, for D-548's new sentence and for D-118's new sentences: none in `tests/`.
- Tests that name the new conditions or direction: only the files the findings name, and saved-game documents.
- Glossary headings with the words of a journey, a land or the camp: no hit by heading; not searched further.
