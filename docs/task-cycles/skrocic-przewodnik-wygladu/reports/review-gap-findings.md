# Findings — the review of the whole change, after the reviewer read D-73, D-78 and D-81 to D-84 (FAIL 074025d7), in the reviewer's words

FAIL 074025d767fc0060f15a441795d9782347c3eda5

The two new tests, `tests/quality/test_guideline_tables.py` and `tests/quality/test_styleguide_length.py`, judged against D-73, D-78, D-81, D-82, D-83 and D-84, each read whole. This adds one finding that my report on the whole change missed: that report gave PASS with these decisions unread. The two files are the same at 958cf598, at 074025d7 and at the present HEAD, 8f1b13ab. HEAD moved after my last review; I did not review that commit, which touches a comment of `tests/view/shared-controls.test.mjs` alone.

## Findings

### Critical

none

### Important

1. `tests/quality/test_guideline_tables.py`, slice 1. The requirement it checks stands in no entry of the foundation.
   - **What is wrong:** D-82 binds: "What a test needs of the requirement it checks stands in the foundation". `guidelines/testing.md`, "Where the expected value comes from", adds that a requirement the foundation does not yet carry goes there first and only then does a test use it. The expectation that the tables of `guidelines/*.md` carry no padding is no relation to compute and no crash, so it needs an entry. A search of `foundations/` for padding, alignment of columns and `.prettierignore` finds only the file's line in `foundations/part_map.md:95`, which does not state the rule. The requirement stands only in the task document (To do 1 to 3; Settlements to record, row 3) and in the docstring of the test. D-82 names both ways as not enough: its rationale says a requirement that only a document held is entered before a test may expect it, and it rejects a comment that sums up the requirement itself.
   - **Why it matters:** once the task closes, no entry gives the rule or its reason. An agent that meets the failing test, or wants to change it, has no source to judge that by, which "Changing an existing test" requires.
   - **The task mandates it:** row 3 sends the settlement to "data or code", and `plan.md:13` says it is no foundation entry. Neither records a departure from D-82, so it is still a finding. The executor followed its plan.
   - **What would close it:** a short decision, written through `the-way-record-decision`, that the tables of the guidelines carry no padding and that Prettier does not format those files, with its reason, and a line `decision:` in the test's first case. The other way is a change of D-82 that exempts such a test. Which of the two is a choice for the orchestrator, and the source of row 3 says that the human has not confirmed that answer.
   - **What it does not touch:** the test itself is sound and the product behaves correctly. I grade it Important because it breaks a binding decision, not because anything works wrongly.

### Minor

none

## Each decision against the two tests

- **D-73:** apart from finding 1, neither test departs from a rule of `guidelines/testing.md`. Reports of executors 1 and 11 give each repository case as seen failing first; I did not repeat that.
- **D-78:** met. Each name says the behaviour, each case protects one, and the expected values are written by hand: the line numbers `[9, 11, 12, 15, 19, 32]`, and a text of exactly the limit and one character over it. The variants of the table control stand in one text and are named in the comment above the assertion.
- **D-81:** met. Both read files of the repository, so they are integration tests, and the recipe of that level already covers `test_*.py` in `tests/quality/`.
- **D-82:** `test_styleguide_length.py` meets it: the limit and the way of counting stand in D-931, which its line `decision:` quotes. `test_guideline_tables.py` does not: finding 1. Neither names a document outside the foundation as a source.
- **D-83:** met. Both are Python tests of files, named `test_*.py`, tracked by git, in a directory the gate runs.
- **D-84:** met. The length control writes a real temporary file in a directory removed even after a failure. Neither test waits, or starts a server or a process.

## Declined to judge

- Whether other tests of `tests/quality/` that this change does not touch meet D-82: outside the task.

## Checks

By reading, and by searches of `foundations/`, `guidelines/`, the task and the plan. No test was run again: both passed at 074025d7 (exit 0, 2 tests each) and have not changed since. No working copy was made.

## Unread material

none of the six decisions: each was read whole. The template of the testing guidelines of the-way was searched, not read whole. The commit 8f1b13ab was not reviewed.

## Searches not found or unclear

- Not found: any foundation entry that holds the rule on the padding of the guidelines' tables (finding 1).
