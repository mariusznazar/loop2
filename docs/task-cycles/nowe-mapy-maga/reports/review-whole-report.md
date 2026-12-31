FAIL fa0839a37d1b5df0e0a09bda1d18fe6391765ad3

# Review of the whole change — nowe-mapy-maga

Range `fb26985828655d36cbdae013e6d2fc764928cc7a..fa0839a37d1b5df0e0a09bda1d18fe6391765ad3`; HEAD confirmed. No plan, so no finding comes from a slice.

## Critical

None.

## Important

### I1 — Part of the binding sentence of D-1340 is neither tested nor named as unchecked (blocking, within the task)

- **Place:** `foundations/decisions.md:17273`, the entry D-1340, its sentence "…and it may suppress others of its own, which neither its land nor a journey takes over", and its `- **Verification:** none`.
- **What is wrong:** three parts of the sentence are held by `tests/sim/land-bounds.test.mjs`: a map suppresses every skill of its land, it may suppress more, and its land does not take those over. The fourth, that a journey does not take them over, has no invariant and no test, and *Verification* does not say so. `git grep suppress -- 'src/browser/sim/journey*'` finds nothing: the code of a journey handles no suppressed skill yet, so no test could hold the part today. The two `decision: D-1340` lines in `tests/sim/land-bounds.test.mjs` quote the whole sentence, so they read as if they held it.
- **Why it matters:** the change that lets a journey suppress skills could copy them from a map, against D-1340, with every test green and nothing telling its reviewer. WAY-419 grades this Important. D-1161, the entry D-1340 derives from, names its own unchecked part about journeys.
- **Evidence:** the search above; the mutation in `reports/probes/review-land-suppresses-mutation.txt` shows that the land part is held (the four combat spells added to the land Pustkowie turn the test red).
- **Smallest fix:** name the part in *Verification*, with a pair of examples in the form D-1161 uses.

## Minor

All four are within the task.

### M1 — The skill for the scene still says what was true before the new maps

- **Place:** `.claude/skills/loop2-scene-art/SKILL.md:620-627` and the list of files of the map rows under "Where they stand" (lines 578-582), and the same in `.agents/skills/loop2-scene-art/SKILL.md`.
- **What is wrong:** it says that `slope1` to `slope11` each belong to a map, lists the pairs of time and weather that the maps of Zbocze take and ends "every other pair is free". `slope12` and the pair `dusk` with `blizzard` are now taken by Zbocze — zamieć. The list of files of the map rows lacks `map-rows-mage.ts`.
- **Why it matters:** the author of the next map of Zbocze is told that a taken pair is free. `tests/sim/map-landscapes.test.mjs` (D-621) would catch it, so the cost is a wasted round; hence Minor. The author's report says "No other place found". Commit 907a54de5 updated this same passage for Zbocze — hala.
- **Evidence:** the lines named; `src/browser/sim/data/map-rows-mage.ts`, the row `slopeBlizzard`.

### M2 — A comment says a weapon costs no nature energy

- **Place:** `src/browser/sim/data/map-rows-mage.ts:11-12`, "so spells alone do not carry the fights, and a weapon, which costs none, does".
- **What is wrong:** since D-1260 a mage pays nature energy for a strike: `src/browser/sim/data/actions.ts:561`, `fightCost: { stamina: 40, natureEnergy: 4 }`. The sentence comes from the task, written before the new combat. The comment over `forestHuntSword` in `tests/sim/reference-programs.mjs` says it rightly: a strike costs less than a spell.
- **Why it matters:** the comment is the stated reason for the numbers of Las — naganka, and it contradicts the rules of the game and the other comment.

### M3 — A comment on the sword fight claims what the author's own measurement contradicts

- **Place:** `tests/sim/reference-programs.mjs`, the comment over `SWORD_FIGHT`: "It strikes into the defence of a bear too: the blow that answers takes less than one more round of the fight would."
- **What is wrong:** one more rule, a dodge while the bear prepares its defence, solves more of Las — trzy niedźwiedzie: 94 % against 91 % on the seeds 1-100, 94 % against 89 % on 1-500, with less damage taken (90 against 109 on average). I ran the author's `bears.mjs` again and got these numbers.
- **Why it matters:** the reason given for the rule is not true on the one map where it applies. Correct the comment; the program itself may stay, since nothing requires the best one.

### M4 — The walk left the text after a solving unread

- **Place:** `reports/author-report.md`, the walk, the row "The text after a solving".
- **What is wrong:** To do 7 asks for that text, and the walk read only that the window opens. I read the five texts in the data: they follow the form of the older maps ("Las — naganka rozwiązany", "Zbocze — zamieć rozwiązane"). Nothing wrong is known in them; only the look at the screen is missing.

## Against the task

- **To do 1-3:** met. Five maps with a drawn entrance; the order, the openers, the kinds of place, the times and the weathers are the task's. The changed numbers (the attackers of the bears, głusza and łowisko, −22 °C on głusza, 15 hides) are covered by the handoff. −22 °C lies within the bounds of Pustkowie and agrees with D-1029.
- **To do 4:** met. Five programs at the end of the list, each with its map, archetype, branches, gear and enchantment.
- **To do 5 and the first acceptance criterion:** met. "Can be solved" is `yes` for all five, and "Harder than the opener" too, so no try was due. The run for łowisko and zamieć stands on the head commit. The run for the other three stands on 0140d8718, and later commits changed only the layout of the bears and the hides of łowisko, a map that stands after those three.
- **To do 6 and the third acceptance criterion:** the numbers are in the author's reports. I ran `compare.mjs 100` again and got every line of `compare-100-after.txt`. Whether they stand in the description of the request is not checked: there is no request yet. It must take łowisko and zamieć from the second report, and the time of the checks, which is over 30 minutes.
- **To do 7:** met. The sentences name what the map asks and its conditions, name no solution, and those of the bears promise no joining of spells.
- **To do 8:** met; both copies of `loop2-balance` are the same.
- **Save version:** 47 unchanged; the change adds no field to the saved game state.
- **Own-work check of the author:** fits the requirements, but its search for other places missed M1.
- **Foundation entries:** D-466 and D-794 say what the data and the tests do. For D-1340 see I1. The changed test `land-bounds` has its reason in D-1340 and still refuses a map with fewer skills suppressed than its land.
- **Code that exists only to pass a test, reserved choices, changed invariant tests:** none found.

## Structure of the code

- `change_file_sizes.py` on the range: 28 files, +683 lines. The largest growths are `tests/sim/reference-programs.mjs` 2977 to 3142 and the new `src/browser/sim/data/map-rows-mage.ts`, 154.
- The test of the rule of size on the head names no function and no file over a threshold, so it was not run on the base. No code was moved because of a threshold.
- No repeated code worth a finding: the four sword programs share `swordCamp` and `swordNeeds`.

## Screenshots

I looked at five: naganka, the bears, łowisko and głusza on the desktop, zamieć on the phone. The signs over the creature are readable on all five, on the bears clear of the root plates. The frost and the bars of the condition show. No screenshot is among the commits.

## Declined to judge

- The bears are passed with the program of naganka unchanged (91 % on both). By the project's definition this is a sign of failure; the task leaves that judgment to the person's own play, and the advisor has the analysis.
- The enchantment of the sword changes nothing on głusza and łowisko, to the last figure. The task asks for the result as information, not as a threshold.
- The sign over the bear may still cross the den when a fight starts at the far left, as the author says. Seen by nobody in play so far.

## Parts neither checked nor named

- D-1340: that a journey does not take over a skill that only a map suppresses (I1).

## Checks the product gives this review

- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, "Mutation testing"): not run and not due, since the change alters data and tests and no rule of the game.
- Each new or changed test compared with the rules of the guidelines, among them where the expected value comes from and why an expectation changed: run. The changed counts follow from the five new maps; the changed check of the lands from D-1340.
- The condition for returning to a deliberate testing exclusion: looked at. Whole screens and paths outside D-75 stay with the manual look, which the author made.
- Review of changed trust boundaries: none is touched.

## Checks run

- `npm test -- <file>`, exit 0 each: `tests/sim/` land-bounds, data, map-landscapes, kept-out-items, unusable-rules, map-run-tiles, rule-faults-reference; `tests/view/` scene-landscape, map-lines, scene-frost-contrast, strip-lines; `tests/quality/` test_function_and_file_size.py, test_guideline_tables.py.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Mutation of a copy of the built game: the four combat spells added to the lands with an empty list in `lands.js`, then `node --test land-bounds.test.mjs`: exit 1 with "suppressed skills"; with the file restored, exit 0.
- `node compare.mjs 100` (46 s) and `node bears.mjs` (its first eight lines): the author's numbers repeated.
- `gh run view 52926565098`: success, on fa0839a37.
- `diff` of the two copies of `loop2-balance` and of `loop2-scene-art`: the same.

Not run: the full gate and `tests/browser/` (the cycle's own run); a browser; the colours of the frost, which I did not measure anew; the measurement of all maps, in progress on GitHub as run 52933466544 on the head commit.

No check of mine ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/SKILL.md`, the section on landscapes: found by searching for `slope11`, to repeat the author's search for other places.
- `src/browser/sim/data/actions.ts`, `creatures.ts`, `lands.ts`, `balance.ts`: to check the comments and D-1340.
- The list of GitHub runs: to see which commit each check was counted on.

## Working copies

`.runs/review-whole/` held the index of decisions, a copy of the built game and copies of the author's scripts; removed. No git worktree was made. Kept: `reports/probes/review-land-suppresses-mutation.txt`.

## Unread material

The index held 77 decisions in full and 322 by heading alone. I read 9 whole: D-448, D-466, D-794, D-1029, D-1161, D-1164, D-1243, D-1260 and D-1340, and D-1167 outside it. Of the others that bear on the change I read the binding sentences in the index and not the rationale: D-24, D-58, D-120, D-136, D-142, D-144, D-146, D-149, D-187, D-388, D-427, D-438, D-449, D-464, D-468, D-477, D-488, D-582, D-621, D-622, D-791, D-792, D-956, D-982, D-1001.

Guidelines read whole: `testing.md`, `coding.md` and `coding-content-data.md`, the last two without the lists of files. Not read: `styleguide-browser-view.md`, since the change touches no file of `browser-view` but its tests. Of the skill `loop2-balance` I read the changed passages and the sections on the checks.

## Searches not found or unclear

None. The save version was not checked against the way earlier maps came in beyond this: the change adds no field.
