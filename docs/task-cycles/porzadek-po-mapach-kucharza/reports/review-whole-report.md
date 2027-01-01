PASS 3d52b1402d79d9a23ce56db7f75517085ab23f63

Range c194ad0fa..3d52b1402, the whole change, one author, no plan.

## Findings

### Critical

None.

### Important

None.

### Minor

1. `foundations/decisions.md`, D-1352, against `balance/craftwork.mjs:195` (`winsCarcass`). Within the task. The binding sentence of D-1352 says without exception that a stock run of a candidate measured with the cook, on a map whose creature leaves the carcass, brings it out. After this change the instrument does not do so on a map that suppresses the dressing, and a new test holds that. The code is what the task asks for and follows D-120; the entry, which the task says stays as it is, is silent on the exception. Why it matters: a reader of D-1352 alone would take the new behaviour for a fault. No map of today's data suppresses the dressing, so nothing differs now. A half-sentence "where the map does not suppress the dressing (D-120)" would close it; it is an edit of a decision the task keeps, so leaving it is defensible. Evidence: the two texts; `tests/balance/meat-stock.test.mjs`, "on a map that suppresses the dressing, the cook's runs bring out no carcass".

## The task, point by point

- Return of health: met. `healthRegainOf` gives the rate and the new `healthRegainOfDish` the dish's part; the view holds no formula. Words and numbers stay (literal tests). The deliberate breaks below show that the tests catch a view with its own number.
- Range of "Działanie potrawy": met, 0 to 480. The program check takes 480 and refuses 481. The editor's field reads the same row and clamps 481 to 480 (`readNumberField`), as it does for every condition. The new data test fails for a dish longer than the range.
- Who dresses a carcass: met, `couldEverDo`, the question the game itself asks. For every item that is dressed, every map and every archetype the answer equals the old formula.
- Clock in the trials: met, both places, both copies identical, with the reason. The order works and the old one does not (below).
- The game otherwise the same: no function a map run calls changed. `body.ts` gains one function that only the view calls; `conditions.ts` changes one number, read by the program check, the editor and the reader of carried saves. I agree that no `sweep` is due: no simulation code was moved or rebuilt.
- Save version 53: not in the diff.
- Settlement 1 (D-376): recorded. The entry says what the code does. The sentence D-1027 no longer names as unchecked (the number follows the data) is now held by the new test, so `none` in its *Verification* is right.
- No reserved choice, no trust boundary, no operation that cannot be undone, no screenshot among the commits. No code made only for a test.
- The author's own-work check and walk fit the change and its requirements. The one case the author left unrun that the task names, the journey step of the skill, I ran (below).

Structure: `change_file_sizes.py` gives body.ts 395 to 406 lines, body-row.ts 602 to 606, craftwork.mjs 374 to 373; no function or file over the threshold. No code without a user, no untrue name, no repeated code.

## Declined to judge

- The script of "Hold the clock" starts only from the screen of the map run, which the skill does not say outright (the author noted it): that step is older than this change.
- `main` has moved since the base (the task podroz-w-tle) and changes `.claude/skills/loop2-play/SKILL.md` and `foundations/decisions.md` too. `git merge-tree` shows no conflict. Whether the texts agree belongs to the review of the reconciliation.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Mutation testing (`guidelines/testing.md`, "Mutation testing"): run on `src/browser/sim/body.ts:129-134`, the one changed instruction of the rules, with `tests/sim/dish-effect.test.mjs` and `tests/sim/dish-condition.test.mjs`. Exit 0; 2 mutants, both "no coverage", since only `tests/view/` calls the function and the tool does not run those files. By hand, the sign turned to plus in the built file: three tests of `tests/view/broth-and-pemmican.test.mjs` fail. No real gap. The range of the condition is data and asks for no run.
- Source of each expected value, level of each test, behaviour and not implementation, changed expectations with their cause: compared by reading. The change 240 to 480 has its source in D-376; the other tests compare two outputs of the game or cite D-1027.
- Change of a category not tested on purpose: none touched.

## Checks run

- `git diff`, `git log`, `git rev-parse HEAD`: the head is the one given.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `cmp` of the two copies of the skill: equal.
- `npm run build` in a worktree of the head: exit 0.
- `node --test --test-concurrency=2` on dish-condition, dish-effect, mushrooms-with-berries (`tests/sim`), broth-and-pemmican, body-row-explanation, action-suggestion, program-editor (`tests/view`), meat-stock, craftwork (`tests/balance`): exit 0, 197 passed, 0 failed.
- `python -B -m unittest tests/quality/test_function_and_file_size.py`: exit 0, 2 tests.
- Deliberate breaks in the built copy, each with its one test file (`review-whole-probe/m.py`): the dish's part added instead of subtracted; the rule hastening base and ranks; the view holding 0.2; the view leaving out the ranks; the old test of the archetype in `winsCarcass`. All five failed a test. With the rule changed in its one place only the literal test fails and the comparison of game and screen passes, so the screen follows the rule.
- `review-whole-probe/eq.mjs`: `winsCarcass` against the old formula, 7314 combinations, 113 true, 0 different.
- Headless browser, `review-whole-probe/probe.test.mjs`, logs `probe.log` and `probe2.log` (the first run of the journey case failed because my composed state was not one the game loads; the second run passed on a state the game itself walked to):
  - a page that reads the clock all the time saw a time near 1970 in 59 of 60 trials with the old order and in 0 of 60 with the order of the changed skill;
  - "Hold the clock" on a running game: two equal pictures, two equal `performance.now`, chest and camp unchanged (that camp had no fire burning; the author's walk had one);
  - the journey step about the border of two lands: empty page, clock, journey, `pauseAt`, "Wznów", `runFor(50)` in turn. The header went from "Las" to "Pustkowie", the passage showed over about 25 pictures, and a picture half way shows the two landscapes blended with the figure sharp.

Not run: `npm test`, the whole `tests/sim`, `tests/view` and `tests/quality`, held back by the handoff; CI runs them on the request. `npm run typecheck`, ESLint and Prettier: not repeated, the author's results stand unverified by me, apart from the build, until CI. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- The sections "Hold the clock", "Compose a game state" and the journey steps of the skill `loop2-play`: to judge and run the changed steps.
- `tests/browser/` helpers and `tests/sim/journey-fixture.mjs`: for the browser probe.
- `src/browser/sim/understanding.ts`, `src/browser/sim/carried-programs.ts`, `src/browser/view/program-editor.ts`: the callers and contracts of the changed lines.

## Working copies

`.runs/review-whole/` in the worktree, with a worktree of the head in `head/`, its `.the-way`, a junction to `node_modules`, the index of decisions and logs: removed, the junction first. The probes and their logs are kept in `reports/review-whole-probe/`. The local game and the browser ended with their test.

**Unread material:** 11 decisions of the index read whole: D-376, D-387, D-1027, D-1352, D-242, D-290, D-988, D-554, D-120, D-1023, D-213. Decisions that bear on the change and stayed unread beyond their binding sentences in the index: none that the judgment turned on; D-477 and D-992 were read in the index alone. Guideline files not read whole: `guidelines/styleguide-browser-view.md`, of which I read the lines 1-220, 356-535, 1016-1071 and 1318-1445 (roles, general rules in part, the program editor, the screen of a map run); the rest is on other screens and on looks, which this change does not touch. Of the invariants I read whole those the change reaches (content-identifiers, simulation-isolation, simulation-inputs, program-closed-lists, instrument-game-agreement, cross-part-imports, map-run-repeatability, function-and-file-size, balance-instrument-repeatability, save-version, tracked-file-private-names); the others of the touched parts by name. The glossary was searched by headings and not read.

**Searches not found or unclear:** none. The author's search for other places that state what changed, repeated by "240", "0 to 240", "Działanie potrawy", `healthRegain`, `winsCarcass` and `clock.install`, found no place left behind.
