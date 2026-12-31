PASS 2ee776727979001bf7e9d2792ded284b97f84b6d

Review of the whole change, range fb2698582..2ee776727. No blocking finding.

## Findings

### Critical

none

### Important

none

### Minor

1. **The search for thresholds passes in silence over a number that is computed.** `tests/sim/carried-version-groups.test.mjs`, `thresholdsOf` / `numbersIn`. The comment above `thresholdsOf` promises that any use of `version` that is no plain comparison with a number fails, but `numbersIn` collects every literal inside the other side of the comparison. A threshold written as `version < ANNOUNCED_MOVES_FROM - 7` (version 40) gives the numbers 47 and 7: 47 is a group already, and 7 is dropped by the filter `first > FIRST_CARRIED_VERSION`. The test passes with no group 40. The same holds where a known constant stands beside an imported one in one expression, by reading. A version read a second time from the document (`integer(ownField(saved, "version")) < 40`) is not seen either.
   - Why it matters: the task asks that a new threshold without a new group fail a test. For a threshold in one of these forms that no full document shows, it does not.
   - Why Minor: the reader has only plain constants and one table today; `guidelines/coding-saved-game.md`, step 5, tells the author to compare `version` with a number; a threshold in such a form that a full document does show is still caught, with the field named, by the comparison of the groups (probe G); and nothing that was caught before the change is lost, since the old tests pass on the same breaks (probes D and E).
   - Evidence: `reports/review-probes.py`, `reports/review-probes.log`, probes D and E exit 0 on the head.
   - A mend: let `numbersIn` take only a literal, a named constant, an entry of a table and `??`, and fail on any other expression.

2. **The comment on `PARTS` says more than the division does.** `scripts/test.py`, comment above `PARTS`: "the shares of the longest Node test files are dealt out between the parts". On the head, part 3 holds six of the ten longest Node files by the times of run 52953875675: `quick-progression` (158 s), `saved-game` (153 s), `carried-fields` (96 s), `carried-sweep-3`, `-1` and `-4` (81, 79 and 78 s). The parts are balanced by the sum of their work, part 3 having no Python tests, and that is what makes them end close together; the longest files are not spread.
   - Why it matters: the next person who weighs the parts reads a rule the table does not follow. The purpose of the task's sentence, that a new file does not bring the longest files together again, is met by the checksum and held by a test.
   - Evidence: `reports/review-shares.py` (shares and files of each part) and the times of the run read with `reports/times.py`.

3. **One sentence of the testing guidelines no longer fits both kinds of files it speaks of.** `guidelines/testing.md`, section Trust boundaries, "Oba rodzaje plików czytają dokument tylko bez tych miejsc, na które czytnik w ogóle patrzy … a pole przenoszone kończy na pierwszym miejscu, które zmienia wynik; pozostałe miejsca wyjmuje po wiele naraz … i pilnuje tylko, że czytnik nie rzuca błędem". After the edit "oba rodzaje" stands after three kinds of files (the current version, an older version, the groups), and the rest of the sentence is true of the file of an older version alone: `carried-version-groups.test.mjs` takes one place of each field, many fields at once, and compares the answers, not only that nothing throws.
   - Evidence: `checkGroupIsReadAlike` in `tests/sim/carried-fields-fixture.mjs` against the sentence.

No finding of structure: the fixture grew from 440 to 562 lines, tests have no limit on the length of a file, and the new functions are short and each has a user.

## The task against the commits

| Requirement | Result |
|---|---|
| Machines end at about the same time | Met within the noise of GitHub. Before: 5:20–15:16 and 6:17–11:48. After part A: 6:33–10:44. Head: 7:21–10:48. The slowest part was part 3 in one run and part 1 in the other, and the invariants alone took 266 s in one and 349 s in the other, so these two runs do not show a wrong weighing. |
| A new file does not gather the longest ones again | Met: share by checksum, held by `test_a_new_node_test_file_moves_no_other_to_another_part`. |
| Every test in exactly one part, at most four parts | Met: the 40 shares are each in one part, checked by a run. |
| Full documents once for a group | Met: files 26 and 27 carry them. |
| A new threshold makes a new group, or a test fails | Met for plain comparisons and for an entry of `LIST_SINCE` (probe F); see Minor 1. |
| Every detection of today stays | Met, see the next section. |
| No test lost, the count explained | 10684 to 10689. Counted by me in the log of the head run: Node 2954 + 3408 + 2154 + 1423, browser 50, Python 102 + 254 + 129 + 215 = 10689, 0 failed. |
| A new version adds a few seconds | Met: files 28–46 took 2.1–6.8 s each on GitHub. Files 26 and 27 took 35 s each. The first version of a new group costs that much once, so version 47 will when it stops being current. |
| `src/` unchanged | Met. |
| Two guidelines say what the author of a version does | Met; see Minor 3. |
| The request's description with breaks, count and times | Not in the commits; the orchestrator's. Times of `carried-*`: about 979 s before, 1045 s after part A, 610 s on the head by my sum (612 s in the handoff). |

**Why the detection stays.** Before, a field of an old document failed where neither that document nor a full one under the same version showed it. Now the full documents are read under the first checked version of the group, and the group test shows the versions of the group are read alike, so the verdict is the same wherever `version` decides nothing inside a group. A field no full document holds must still show itself in each old document. My own probes agree: `pickedPrograms`, held by old documents alone, lost in every version fails in 26, 30 and 34 before and after; lost in 30 alone, it fails in file 30 and in the groups.

**The author's own-work check** names the weakest requirement rightly, a threshold no document shows. Its break 10 holds the plain form only (Minor 1). **The walk:** none is right, the change alters nothing a user sees. **Foundation:** D-77, D-83, D-206, D-405, D-406, D-413 and D-950 hold as they stand; no entry is changed and no new decision is needed. **Invariant tests changed:** the tests of `saved-game-reader` in the files of the older versions check through the changed fixture, and two new tests cite it; in `test_gate_parts.py` one test citing D-405 was rewritten and is stronger, since the Node failure and the browser failure are now separate. No reserved choice; TypeScript's parser was already used by `tests/sim/import-cycles.test.mjs`. No code made to pass a test.

## Declined to judge

- `tests/sim/saved-game.test.mjs` (153 s) and the `carried-sweep` files stay as long as they were: the task puts them outside.

## Parts neither checked nor named

none — the range alters no binding sentence of a decision and takes no invariant away.

## Checks the product gives this review

- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, Mutation testing; D-94): not run. It is due where a rule of the game in `simulation` changes, and `src/` is unchanged.
- The source of each expected value, and the reason for each changed test (`guidelines/testing.md`): checked by reading; expectations come from D-206, D-77, D-405 and the behaviour of the reader before and after a break.
- The condition of return of a category left without tests: not touched.
- Comments against `### Comments` of `guidelines/coding.md`: checked by reading; see Minor 2.
- Size of functions and files (`function-and-file-size`): not repeated, its test passed in the CI run on the head.

## Checks I ran

- `python -B .the-way/instruction-files/check_instructions.py` — exit 0; 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py fb2698582 2ee776727` — printed the sizes used above.
- `reports/review-shares.py`, run from the worktree's root — every share once, 731 Node files.
- `reports/review-probes.py`, through the queue of heavy commands, on copies of `dist/`, `carried-save.ts` and `tests/sim/` of the base and of the head; output `reports/review-probes.log`:

| Probe | Base tests | Head tests |
|---|---|---|
| A `pace` lost in 33 alone (the author's 7, repeated) | 33 fails, `game.pace` | groups fail, `game.pace` |
| B `pickedPrograms` lost in all | 26, 30, 34 fail | the same three fail, same names |
| C `pickedPrograms` lost in 30 alone | 30 fails | 30 and the groups fail |
| D invisible threshold 40 as arithmetic | not caught | not caught |
| E invisible threshold 40, version read again | not caught | not caught |
| F `LIST_SINCE` entry 35 | 33 passes, not caught | groups fail: 35 missing, `game.understanding.creatures` |
| G `pace` lost below 40, arithmetic | 33 fails, `game.pace` | groups fail, `game.pace` |

- The logs and job times of CI runs 52953872049 and 52953875675, read with `gh` and `reports/times.py`.
- The author's search for other places that state what changed, repeated by `node_shares`, `NODE_SHARES`, `checkFieldsOfVersion`, `carried-fields`, `dealt`, `po kolei według`, `order of their names` and `full documents`: read as a list of files; it showed no further place to change.
- Not run: the full gate and the tests CI passed on the head, by the handoff. Of the author's ten breaks I repeated one; the other nine I read in `breaks.py` and `breaks.log`.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/carried-save.ts`, whole: the reader the tests hold.
- `tests/quality/gate_fixture.py`, part, and `.github/workflows/tests.yml`, by search: how the parts are run.

## Working copies

`.runs/review-whole/` held the copies `old/` and `new/`, the index and the CI logs. Removed. Kept in `reports/`: `review-probes.py`, `review-probes.log`, `review-shares.py`. `review-probes.py` expects `old/` and `new/` beside it, each with `package.json`, `dist/`, `src/browser/sim/carried-save.ts` and `tests/sim/` of its commit, under the worktree so that `node_modules` is found.

## Unread material

Of the 96 decisions my index listed in full I read 8 whole: D-77, D-83, D-206, D-405, D-406, D-413, D-950, D-1244. Of the index, binding sentences longer than 900 characters were cut in part of what I read. The 375 headings outside the chosen sections I ran through; D-1209 (variables of a function in an older save) bears on the reader, not on this change, and stayed unread. Of the invariants I read whole those the change reaches (`saved-game-reader`, `gate-parts`, `node-test-selection`, `focused-test-execution`, `mutation-test-selection`, `function-and-file-size`); the other invariants of the parts I saw by heading. Of the glossary I read the entries `carrying`, `unit test` and `integration test`. Guidelines read whole: `testing.md`, `coding.md`, `coding-python-script.md`, `coding-saved-game.md`; `coding-simulation-module.md` was not opened, since no simulation module changes.

## Searches not found or unclear

none
