# Findings of the review of the whole change, 29aabef8, in the words of the reviewer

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

