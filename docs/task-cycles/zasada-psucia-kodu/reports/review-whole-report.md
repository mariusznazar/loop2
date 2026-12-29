PASS 3aea79d59329793acb763930451bb45e7fb7484f

Review of the whole change, range `aa9dd939f637ae0971ecff8e305572c20b257370..3aea79d59`. `git rev-parse HEAD` is the head given; the tree is clean.

## Findings

### Critical

none

### Important

none

### Minor

1. **`tests/sim/judging-whole-take.test.mjs:146-161`: the new judging test can lose its power without a sign.** (within the task, point 5.4)
   - What: the test asserts only that two judgings are equal (one flint in the chest, no flint in the chest). It has no precondition that these runs notice an extra flint. The two neighbouring cases of the file that compare runs both carry one (`assert.notDeepEqual(…, "precondition")`).
   - Why it matters: the equality catches `count - moved` broken into `count + moved` only while the character reaches the lighting with the third flint. Once a change of the game's data or of the lighting rules stops that, the test stays green on broken code. The author's report says its first version was in exactly that state.
   - Evidence: on a copy of the built game with `count + moved` in `judging.js`, the test fails as it should. With the take list of the test changed from `entry("stick", 10)` to `entry("stick", 1)` and the same broken code, all 5 tests of the file pass.
   - A repair: one more judging with three flints on the list, asserted different from the one with two, marked "precondition".

### Out of scope

none

## The contested point: D-73 unchanged, D-94 `narrows D-73`

No finding. D-73 names a closed list ("with only the departures of …"), and D-94 is not on it, so the two collide. `.the-way/elements/decisions/template.md`, "Relations and precedence" (WAY-25), gives the way for this case: the decision that prevails names the other as `narrows`, its binding sentences state the area, and nothing else is needed. D-94 does this. The task gives the outcome: "D-73, bez zmiany … to jest takie odstępstwo". The header of `guidelines/testing.md` says it too, so a reader of the guideline is not misled by the ten.

The same rule of the-way asks that **the request name this precedence with the passages of the task that give it**. The author's report holds both passages.

Adding D-94 to the list of D-73, as was done for D-422, would be tidier, but the task excludes it.

## The rest of the change against the task

- **Point 1 (when, scope, how often, result):** each of the four parts stands in D-94 and in `guidelines/testing.md`, with nothing stronger or weaker than the task. The one addition, that whoever moves the code runs the tool before the move, is needed: the review of the whole change comes after a move.
- **Point 2 (WAY-253):** the departure is named in D-94 and in the guideline. WAY-252 lets a product depart by a decision that gives the reason; D-94 gives it.
- **Point 3 (command):** run on the three test files, see the checks. The configuration and the invariant `mutation-test-selection` are unchanged.
- **Point 4 (other sentences):** I repeated the search over the tracked files by `mutant|mutation|mutacj|mutacyjn|stryker|psuj|zepsut|D-94|WAY-253` and by the old rule's words (`whole function`, `całe funkcj`, `całych funkcj`, `zmienionych funkcj`, `leave it out`, `zgodził`). No sentence that contradicts the new rule is left. D-83, D-95, the invariant and the part map stay true.
- **Point 5 (four gaps):** each place has a test that fails when it is broken. No product code changed. The quoted sentence of D-439 agrees with the decision word for word.
- **The removed sentence on moved or weakened tests:** the rationale of D-94 says that such a gap is left to the review itself. The request still has to name it, as the handoff says.
- **Measurements in the rationale of D-94:** they agree with "Context" of the task. None is added or altered.
- **Environment fact `stryker-test-file-limit`:** its three quotations stand in the sources at the named commit, which I fetched again, and the runs below behave as it says.
- **The author's own-work check** fits the weakest place, and its check catches the requirement unmet today; finding 1 is about later. The judgment that no behaviour a user sees changes is right.
- **Reserved choice, trust boundary, code made to pass a test:** none.
- **Structure:** the changed test files grew by 27, 30 and 11 lines, to 161, 294 and 213; `guidelines/testing.md` by 19, to 665. The test of the rule of size passes on the head. No code without a user, no code repeated in place of merging, and the new comments keep the rule `### Comments`.

## Declined to judge

- The pinned the-way still tells the reviewer of a slice or a fix to run the tool (WAY-253): the task puts changes of the-way out of its scope.

## Parts neither checked nor named

none

*Verification* of D-94 names as unchecked when the tool runs, by whom, on which code, test files and ranges, how long, and what its result binds. That covers the new sentences, the order of a run that does not fit among them ("on which code"). The sentence that a reviewer *may* break a place by hand is a permission: no change can violate it, so I count no unchecked part there. The sentences on several files at once and on the order of files are unchanged and held by `tests/mutation-test-runner.test.mjs`; the pattern is held by `mutation-test-selection`.

## Checks the product gives this review

- **Mutation testing** (`guidelines/testing.md`): the change alters no game rule in `simulation`, only tests and texts, so the rule calls for no run. **Not run as that check.** I ran the tool all the same on the four places of point 5, as the check of points 3 and 5: 15 mutants, 15 killed, none survived.
- **Review of the origin of each expected value** ("skąd ta wartość?"): run. The expectations come from D-179, D-244 and D-439 and from arithmetic written in the cases.

## Checks run

| Check | Result |
| --- | --- |
| `heavy.py -- node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/waited-things.ts:62-62,src/browser/sim/waited-things.ts:102-102,src/browser/sim/game.ts:469-469,src/browser/sim/judging.ts:73-73" --testFiles "tests/sim/waited-things.test.mjs,tests/sim/whole-take.test.mjs,tests/sim/judging-whole-take.test.mjs" --concurrency 2` | exit 0, 9 s; 3 test files found, 3 run in the initial run, 15 of 15 killed |
| The guideline's sentence on a `--testFiles` pattern that matches nothing, on a small project of one function and two test files with the runner of the repository (configuration kept as `review-whole-nomatch.stryker.config.json`) | true: with no match at all, a warning and both test files run; with one match of two, a warning and only the matching file runs |
| `node --test --test-concurrency=2` on the three changed test files | 28 pass, 0 fail |
| The judging test on a copy of the built game with `count + moved` | fails, as it should; passes with the shorter list of finding 1 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py aa9dd939f 3aea79d59` | exit 0, numbers above |
| `python -B -m unittest discover -s tests/quality -p` for `test_function_and_file_size.py` and `test_mutation_test_selection.py` | OK, OK |
| Prettier `--check` on the changed `.mjs` files, README and the testing guidelines; ESLint on the changed tests | clean, exit 0 |
| Submodule `.the-way` against the pinned commit | the same, `bc3ad67e` |

Not run: the full gate (`npm test`), left to CI by the handoff. The size test ran in the reviewed worktree, not in a worktree of the head: the tree is clean at the head and the test changes nothing in it.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `.the-way/foundations/decisions.md`: WAY-252, WAY-253, WAY-254 and WAY-419, to judge the departure and the parts of *Verification*.
- `.the-way/elements/decisions/template.md`, "Relations and precedence", for the contested point.
- `.the-way/product-guidelines/testing/template.md`, the rule of mutation testing.
- The installed `@stryker-mutator` package and the StrykerJS sources the new fact cites.
- `src/browser/sim/waited-things.ts`, `judging.ts` and `game.ts` around the four places, and `scripts/stryker/parallel-tap-runner.mjs`.

## Working copies

`.runs/review-whole/` held the decision index, the log of the tool, the small project and a copy of `dist` and `tests/sim`. Removed. No worktree was made. `.runs/stryker/` is the tool's own output.

## Unread material

Decisions read whole: 7 of the 47 the index lists in full (D-73, D-83, D-94, D-95, D-179, D-422, D-439), and D-235 and D-244 beside them. The others in the index were read by their binding sentences.

- Of the 296 decisions listed by heading alone, I ran through the headings that matched words of the topic (test, judging, chest, restart, waiting, camp, review), not through all of them.
- Of the invariants of the touched parts, I read `mutation-test-selection` whole and the others by name.
- `guidelines/testing.md` and `guidelines/coding.md` were read whole. The files of kinds of code were not opened: no row of the index matches a change of tests and texts.
- The glossary was not read; the change adds no term.

## Searches not found or unclear

none
