FAIL 29aabef8f1758711f95a5a77127d58e0f637b48c

Review of the whole change, range 6f6a61a5..29aabef8. One blocking finding, five Minor, none out of scope. One author, no plan, so no slice is named.

## Critical

None.

## Important

### I1. The guideline for reviewing the workflow no longer tells the reviewer to look for a step that lets a red run pass

- **Place:** `guidelines/testing.md:224`, "Trust boundaries", the row of `.github/workflows/tests.yml`.
- **What is wrong:** the list read "tekstu prośby w poleceniu i kroku, który przepuszcza czerwony przebieg". The change took out the "i" and put no comma in its place, so it now reads "tekstu prośby w poleceniu kroku, który przepuszcza czerwony przebieg, i zadania końcowego `tests` …". Two separate things to look for became one narrower thing: the text of a request inside the command of a step that lets a red run pass.
- **Why it matters:** this boundary has no invariant, and the row itself says that the review of each change of the file is what checks it. Read as written, it asks neither for the text of a request in any command nor for a step that hides a failure. D-413, which this change edits, forbids both without that qualification.
- **Evidence:** `git diff 6f6a61a5 29aabef8 -- guidelines/testing.md`, the row above.
- **Mend:** a comma after "poleceniu": "tekstu prośby w poleceniu, kroku, który przepuszcza czerwony przebieg, i zadania końcowego …".

Contradiction: yes — D-413 ("No text of the request stands in a command, and no step or job lets a failing run pass")

## Minor

### M1. No test sees a part that passes with a failing Node test

- **Place:** `tests/quality/test_gate_parts.py`, `test_a_part_runs_its_stages_in_the_order_of_the_gate_and_ends_at_the_first_that_fails`; `scripts/test.py`, `run_part`.
- **What is wrong:** the cases of a failing stage in a part are a Python directory and the foundation check. With the exit code of the Node stage of `run_part` thrown away, all 5 tests pass. They also pass with the build taken out of the parts, though the sentence of D-405 on parts names the build.
- **Why it matters:** GitHub now runs only parts, never `whole_gate`, so the Node tests stop a merge only through `run_part`. The code is right today, and the *Verification* of D-405 says openly that only those two failures are tested, hence Minor.
- **Evidence:** `review-whole-probe.py` and `review-whole-probe.log`, "node stage failure ignored" and "parts run no build", both exit 0.
- **Mend:** one case with a failing Node test in a part that ends with an exit code other than 0, and a Node stand-in that asserts `built` exists, as `GateFixture.node_test` does.
- Within the task.

### M2. The test of the matrix does not see an `exclude`

- **Place:** `tests/quality/test_ci_workflow.py`, `test_the_machines_run_every_part_of_the_gate_once_and_are_at_most_four`.
- **What is wrong:** it reads the line `part: [...]` alone. With `exclude: - part: "1"` under it, all 14 tests pass, while the machine of `tests/invariants` never starts and `tests` can be green.
- **Why it matters:** the test says that the machines run every part. It takes a deliberate edit that a review would see, hence Minor.
- **Evidence:** the same probe, "exclude part 1 from matrix", exit 0.
- **Mend:** compare the whole `strategy` block, or refuse `exclude` and `include`.
- Within the task.

### M3. No entry says that a part runs its Python directories one after another

- **Place:** `foundations/decisions.md`, D-405 and D-406; `scripts/test.py`, `run_part`.
- **What is wrong:** D-406 says that the full gate runs the directories at the same time. A part runs them one after another (part 4: `tests/agent_workflow`, then `tests/deploy`), and ends at the first that fails, so a failure in one hides the result of the next. The author's report gives the reason; D-405, D-406 and the guideline are silent.
- **Why it matters:** a reader may take D-406 to hold in a part too. No sentence is false, since D-406 speaks of the full gate.
- Within the task.

### M4. The stages of the gate stand in two lists

- **Place:** `scripts/test.py`, `whole_gate` and `run_part`.
- **What is wrong:** a stage added later to `whole_gate` alone would run in no part, and `gate-parts` would stay green, because its test lists the stages itself and does not compare a part with the full run.
- **Why it matters:** *To do* 2 wants the parts to stay the whole. For test files, which it names as entering by themselves, this holds; for a new kind of stage it rests on the author remembering. Below any threshold of size.
- Within the task.

### M5. An overlong comment line

- **Place:** `.github/workflows/tests.yml:21`, 134 characters, in a comment wrapped at about 100.
- Within the task.

## The task, item by item (scope of this request)

- **To do 1:** met as far as the file shows. Four parts, `fail-fast: false`, `cancel-in-progress` kept, the job `tests` with its unchanged name, `needs: part`, `always()`, and success alone accepted. Its behaviour on GitHub is unverified, see "Checks that did not run".
- **To do 2:** met. `npm test` runs the same stages as before; `--part` goes through the same command; a new file and a new directory enter by themselves; an unknown or empty part fails. The probes that dropped a Node share or a new directory turned the test red.
- **To do 7, the parts of this request:** `README.md` met; `guidelines/testing.md`, "Test files in the gate", met. I1 stands in another section of that file.
- **Settlements 1 and 2:** recorded as D-950 and `gate-parts`, and the code agrees with both. D-77, D-405 and D-413 agree with the code.
- **Existing tests changed:** `test_ci_workflow.py` and `gate_fixture.py`, both within the exception of question 4; the changed expectations follow D-413 and D-950. No existing invariant test changed; `test_gate_parts.py` is new.

## The trust boundary, `.github/workflows/tests.yml`

- Event `pull_request` alone, `contents: read` alone, no secret, no stored credential, actions at commits: unchanged.
- The two new expressions, `matrix.part` and `needs.part.result`, are no text of a request, and both reach the shell through `env`, quoted.
- No `continue-on-error`, no condition on a part or a step. `test "$PARTS_RESULT" = success` also fails on an empty value.
- A request from outside can edit the workflow in its own branch and make `tests` green. That was so before the change and is a matter of reviewing the file.

## Declined to judge

- A request from outside that rewrites the workflow it is checked by: it stood before the change, and the task does not touch it.
- *To do* 3 to 6, the rest of 7 and settlement 3: the handoff puts them in a later request.

## Checks

- `npm test -- tests/quality/test_ci_workflow.py`: exit 0, 14 tests.
- `npm test -- tests/quality/test_gate_parts.py`: exit 0, 5 tests, 64 s.
- `npm test -- tests/quality/test_test_gate.py`: exit 0, 16 tests, 55 s.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 warnings.
- `ruff format --check` and `ruff check` with `ruff.toml` on `scripts` and `tests/quality`: clean.
- `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>`: exit 0; `scripts/test.py` 125 to 243 lines, `test_ci_workflow.py` 162 to 220, `test_gate_parts.py` new with 143.
- Nine deliberate breaks in a worktree of the head, `review-whole-probe.py`: six turned a test red, three did not (M1 twice, M2).
- The three new environment facts read against GitHub's pages on 2026-12-24: the quotes stand there. The page of expressions also warns that `always()` can hang a job that fetches sources; the job `tests` fetches none and has a limit of 5 minutes.
- No check ran longer than 15 minutes.

Checks that did not run:

- The workflow on GitHub: the branch had no run when I looked, so the time limit of 7 minutes and the equality of the test counts are the orchestrator's to check.
- How GitHub joins the parts of a matrix into the one word of `needs.part.result`: not found in its documentation. The page of the action alls-green implies that each part influences the result of the whole matrix, which agrees with the change. One trial run with a failing part and one canceled would settle it, and the job `tests` rests on it.
- The full gate and a real part on the real tests: the handoff forbids them on this computer.
- The test of the size of functions and files on base and head: not run. D-425 covers the files ESLint checks, and the change touches none.
- StrykerJS: not run, the change touches no simulation.

## Reaches

- `.the-way/installation/README.md`, "Run the one command in CI", to compare the CI file with what the-way asks: it asks for the one command and no other checking command, and parts of that command under one required job agree with it.
- `.the-way/gate/run_tests.py`, for the rule of directories and of the ending OK that `scripts/test.py` repeats: the two agree.
- `tests/invariants/test_account_server_typecheck.py` and the skips in the Python tests, to see whether a part without a build passes by skipping: no skip depends on `dist/`.
- The page of the action alls-green on GitHub Marketplace, as above.

## Working copies

- `.runs/review-whole/wt`, a worktree of the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/`: removed. The probe and its log stay beside this report.

## Unread material

Read whole: 10 decisions of the index of 43 (D-77, D-83, D-390, D-405, D-406, D-412, D-413, D-538, D-690, D-950), and D-425 in part, its binding sentences alone. No decision that bears on the change stayed unread. Of the part map I read the start of build-tools and its files, and agent-workflow and test-helpers. No glossary entry was read. `guidelines/coding.md`, `guidelines/coding-python-script.md` and `guidelines/testing.md` were read whole.

## Searches not found or unclear

- GitHub's documentation does not say, in the pages read, how the result of a matrix job is given in `needs`.
- The handoff file did not exist at the first read and appeared moments later: the reviewer was dispatched before it was written.
