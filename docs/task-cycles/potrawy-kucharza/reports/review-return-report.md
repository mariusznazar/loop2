FAIL 54e9afc194ee7831a69e02508b1112b57b345c56

Review of the return step, range e10c8c8a4..54e9afc19, against the task and the entries the step writes or corrects.

## Findings

### Critical
None.

### Important (blocking, within the task)

**1. D-344: "a dish whose time passed writes no entry" lost its pair and is held by no test.**
- Place: `foundations/decisions.md`, D-344, *Verification* (`none`); `tests/sim/dish-effect.test.mjs:183`, "a dish whose time passed is replaced by no event".
- Wrong: the foundation step had the pair "violates: an entry written when the time of a soup has passed". This step removed it, and its report names dish-effect as the holder. That test runs `eating(runWith(), "mossBrew")` with `dish: null`: no dish ever works, so none has its time pass. The test in which a dish does run out ("the dish counts down one minute a step and ends with its last minute") reads only `run.dish` and drops the events.
- Why it matters: requirement 4 of the task says "gdy czas po prostu minie, wpisu nie ma". The one check a later reviewer had is gone, and no test replaces it (WAY-419: a part the foundation step gave a pair is left with neither pair nor test).
- Evidence: mutant M1, which emits `dishReplaced` in the minute a dish runs out. All 68 tests of dish-effect, saved-game-dish, camp-return, cooking-run, chronicle-dish and body-row-dish pass. Only dish-effect and chronicle-dish name `dishReplaced` in the tests.
- Fix: step a run with `{ item, minutesLeft: 1 }` one minute and assert `run.dish === null` and no `dishReplaced`, under the `decision:` line of D-344.

**2. D-196: "A rule that holds it stays in the program after a reset of the game has taken the branches" is held by no test and not named as unchecked.**
- Place: `foundations/decisions.md`, D-196, *Verification*; `tests/view/camp-cooking-pick.test.mjs:82`, "after the branches are taken…".
- Wrong: the test carries that sentence on its `decision:` line, but it builds a team whose ranks are `{}` and asserts only the greyed cell and its reason. It holds no rule „Ugotuj garnek” and calls no reset. The step's report lists the part as held there. "Is passed over" is held, by `tests/sim/camp-cooking-pick.test.mjs`, "a cook without the big pot passes…"; "stays in the program" is not.
- Why it matters: requirement 6 of the task asks for this in words („reguła „Ugotuj garnek” zostaje w programie”), and the step rewrote this *Verification* to say what remains unchecked, so the entry now claims a check that does not exist (WAY-419).
- Evidence: mutant M2, in which a reset that takes the characters deletes every `cookPot` rule from the programs. All 99 tests of reset-scope, camp-programs, camp-return, fault-marks-kept, made-here-leaves, waiting-loop and both camp-cooking-pick files pass. `tests/view/page-reset-scope.test.mjs` was not run; for kept programs it compares names only (read at line 217).
- Fix: call `resetByScope` with the characters on a game whose camp program holds `cookPot` and assert the rule is still there, under that `decision:` line; or name the part in *Verification*. The test is the better of the two.

### Minor

**3. D-992: *Verification* says no test checks that the load takes a camp program with a cooking or „Działanie potrawy”; tests do.**
- Place: `foundations/decisions.md`, D-992, *Verification* and its new pair.
- `DOCUMENT` in `tests/sim/saved-game-fixture.mjs` has the camp program „Obóz” with the rules `dishBelow` + `cookDish` and `dishBelow` + `cookPot`, and `tests/sim/saved-game.test.mjs`, "a document of the current version loads into the state it describes", asserts the whole load.
- Evidence: mutants M3 (the check refuses `dishBelow` in a camp program) and M4 (it refuses `cookPot`) each fail 33 tests, that one first.
- Minor because nothing is left unprotected: the entry only sends a reader to check by hand what a test holds. It should still be corrected with findings 1 and 2: *Verification* `none`, the pair removed, a `decision:` line at that load test.

## The concern of the step's report
D-363 not naming the cookings is no finding. Its general sentence, that the cell of an action whose price its target gives shows none, covers them, and the entry forbids nothing the code does. The same holds of D-306 ("at a target of any other action, a target stands with no note"). D-455 lists actions that take nothing from the gear; berry and moss cannot stand there. I did not recount the 600 words.

## What was confirmed
- The new sentences of D-487 and D-318 agree with the code, and knowledge-facts and cooking-scene hold them.
- The other cleared parts were compared with the assertions of their tests, by reading: D-58, D-387, D-376, D-479, D-495, D-496, D-289, D-290, D-450, D-988, D-1004, D-1005, D-1009, D-1017, D-1023 to D-1027. No other part was found without a test.
- D-1028's pair agrees with the code: `team-cards.tsx` and `character-screen.tsx` both draw `statusLine`, which gives `campLine`.
- The two strengthened tests (the condition at the meeting of the cook, the camp dish at a send) assert what they claim.
- The two comments are right: `cookPot` is opened by D-1026, and the cookings take no note.
- The search for other places was repeated over the binding sentences that name „Wytwórz”, the lantern or a recipe and no cooking. Nothing further was found that became false.
- No invariant test changed. No reserved choice, no code made for a test, no screenshot in the range. The product code changes in comments alone, so no walk is due.

## Declined to judge
- D-1004 says a dish is eaten "only where the chest holds no other food", while the test and the code count food above „Zostaw co najmniej” (D-1008) only: D-1008 already binds what the camp may take, and this range does not change the sentence.

## Checks
| Check | Result |
|---|---|
| `git rev-parse HEAD` | 54e9afc19, as given |
| `node .../mutants.mjs` through heavy.py, 2 processes, on a copy of `dist` in a worktree of HEAD | no mutant: 259 pass, 0 fail; M1 68 pass (survives); M2 99 pass (survives); M3 and M4 33 fail each (killed) |
| `foundation_check.py` | 0 errors |
| `npx prettier --check`, `npx eslint` on the 12 changed code and test files | 0, 0 |

The probe and its output: `reports/review-return-mutants.mjs`, `reports/review-return-mutants.txt`.

Not run: `npm test` (CI is the gate); a build (the source edits are comments, the existing `dist/` was used); `check_instructions.py` (no instruction file in the range). A first, wider run of the mutants over 68 test files was stopped after about 9 minutes, because another session's tests held the processor; the narrower sets above replaced it. No check ran longer than 15 minutes.

## Reaches beyond the dispatch
- `foundations/decisions.md` at aa9dd939 and e10c8c8a4: the *Verification* and the pairs the foundation step had written.
- D-244, D-306, D-363, D-455, D-1008, D-416, D-711 and D-443, for the concern and the search for other places.
- `src/browser/sim/run.ts`, and `camp-programs.js` and `reset-scope.js` of `dist`, for the mutants; the saved-game fixture and the reset tests, for findings 2 and 3.

## Working copies
`.runs/review-return/` (scripts and the worktree `wt`): removed.

## Unread material
The long test files (saved-game, data, program-editor, rule-picks, reset-scope, waited-things, camp-report, camp-programs, action-suggestion, knowledge-facts) were read at the passages of the cookings, not whole. The code changes of aa9dd939...HEAD were opened only where an entry had to be compared. No guideline file was named in the handoff and none was read.

## Searches not found or unclear
A test of a rule kept after a reset of the characters: not found. A test of the event or entry at the end of a dish's time: not found.
