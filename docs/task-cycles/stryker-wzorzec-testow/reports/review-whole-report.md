PASS 265c3a33927e119b02dca8fe85acf1549e62da63

# Review of the whole change — stryker-wzorzec-testow

Range `2fe597c4..265c3a33`, one commit, one slice of work; `git rev-parse HEAD` is the head given.

## Findings

- **Critical:** none
- **Important:** none
- **Minor:** none

## Against the task

- To do 1: `stryker.config.json` holds `["tests/sim/!(rules).test.mjs"]`; the rest of the parsed configuration equals the base.
- To do 2: `tests/quality/test_mutation_test_selection.py` asserts exactly that list; case name, comment and docstring speak of the pattern; the line `invariant: mutation-test-selection` stays. The weaker look at the directory has its source in the task.
- To do 3: D-94 (binding sentence, *Rationale* with the accepted cost, *Rejected*) and `mutation-test-selection` (*Rests on* the new fact) say what *Decisions in play* gives. Who runs the tool and when is unchanged; D-83 is untouched.
- To do 4: both sentences of `guidelines/testing.md` changed as asked.
- To do 5: the author's log `reports/author-dry-run.log` reads "Ran 203 tests" and ends with exit 0; my own count of `tests/sim/*.test.mjs` without `rules.test.mjs` is 203. The description of the request, which has to give both numbers and the reason for one run, is not in the commits and is for the orchestrator.
- Settlement 1: the fact `stryker-test-file-patterns` is written; its three quotations agree with the files at the commit it names.
- Own-work check of the author: it names the weakest place (what the negated pattern leaves out) and its probe would catch it. I repeated the probe on the real tree with the same result.
- Walk: no behaviour a user sees changes; agreed.
- Reserved choice, trust boundary, irreversible operation: none.
- Structure: no growth of code; the test falls from 25 to 19 lines, the configuration from 222 to 18. The test of the rule of size was not run: the change touches no file it covers (JSON, Python and Markdown only).

## Declined to judge

- `foundations/decisions.md:1178`, *Rationale* of D-83, "the mutation tests of the simulation (D-94) list only Node test files": the word "list" is looser now, but the task leaves D-83 unchanged and the argument (no Python test is seen) still holds.
- A working `*.test.mjs` file left in `tests/sim/` joins the run: a cost the task accepted, recorded in D-94.

## Parts neither checked nor named

none. In the altered sentence of D-94, the one pattern and its exception are held by the test of `mutation-test-selection`, and the limit of 60 minutes by the *violates* line of *Verification*.

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, D-94): not run. The rule is for changes in `simulation`; this change alters none of its code.
- Comparison of the changed test with the testing guidelines, the source of its expected value (D-94 and the invariant) and the reason for the changed assertion (the task): run, no finding.
- Condition of return of the deliberate exclusions (D-89): run, no excluded category is touched.
- Review of trust boundaries that are configuration or have no test: not run, none of their files is changed.

## Checks run

- `python -B tests/quality/test_mutation_test_selection.py`: exit 0, 1 test.
- The same test on a copy with other configurations: head, exit 0; the old list, `*` in place of `!(rules)`, and a second pattern added: exit 1 each.
- The tap runner's own `findTestyLookingFiles` (installed 10.0.0) on the configured value, compared with the directory listing: 203 and 203, identical sets, `rules.test.mjs` absent, the other files with "rule" in the name present.
- `git show 2fe597c4:stryker.config.json`, count of entries: 203, so the old list and the pattern give the same number.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 159 info.
- `python -B .the-way/task-cycle/change_file_sizes.py 2fe597c4 265c3a33`: exit 0.
- Ruff `check` and `format --check` on the changed Python file: both clean; the binary came from the main checkout's `.runs/quality-venv`, with `--no-cache`.
- Search for other places that state the old list (`testFiles`, `lists every`, `listed test`, `list only Node`, `wymienia pliki`, `mutacyjn`, `mutation test/run`, `stryker`): nothing left but the line named under Declined to judge.
- Not run: the full `npm test` (the cycle's own run or CI) and a second Stryker dry run (no finding turns on it).

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- WAY-419 and WAY-263 in `.the-way/foundations/decisions.md`: the grading of parts of an altered binding sentence.
- StrykerJS `docs/tap-runner.md`, `tap-test-runner.ts` and `tap-helper.ts` at `cb3bd8fe`: to check the quotations of the new fact.

## Working copies

`.runs/review-whole/` held the decision index, a list of invariants, the glob probe and the copy of the test; removed whole.

## Unread material

Index of the selection: 93 decisions (43 in full, 50 by heading); 5 read whole: D-73, D-83, D-85, D-94 (its hunk in the diff shows the whole entry), D-95. No decision that bears on the change stayed unread. Guidelines read whole: `testing.md`, `coding.md`, `coding-python-script.md`. `coding-node-script.md` applies to build-tools but not to this work (no `.mjs` in `scripts/`). The glossary was run through by its headings only; none of its terms is used in a new way by the change.

## Searches not found or unclear

none
