# Fix report — findings of the review of the whole change

**Status:** done

**Commit:** 203501784df3cf6c0178191062d9ff7cf18adad5 (range from 29aabef8f1758711f95a5a77127d58e0f637b48c)

| File | + | - |
|---|---|---|
| .github/workflows/tests.yml | 2 | 1 |
| foundations/decisions.md | 5 | 5 |
| guidelines/testing.md | 5 | 3 |
| scripts/test.py | 19 | 20 |
| tests/quality/test_ci_workflow.py | 14 | 4 |
| tests/quality/test_gate_parts.py | 40 | 0 |

## Findings

- **I1 — fixed.** The comma stands after "poleceniu" in guidelines/testing.md, so the two things are again apart. Checked by reading the line.
- **M1 — fixed.** A new case in test_gate_parts.py runs each part with Node or browser tests twice: with tests that assert the build, then with tests that fail. Seen failing (exit 1) with the exit code of the Node stage thrown away, and with the build taken out. *Verification* of D-405 names both.
- **M2 — fixed.** test_ci_workflow.py compares the whole `strategy` block. Seen failing (exit 1) with `exclude: - part: "1"`. The comparison also covers `max-parallel`, whose own assertion went.
- **M3 — fixed.** D-406 gains the sentence "A part of the full gate (D-77) runs its directories of Python tests one after another and starts none after one that fails", with its reason, its cost and `unknown` for what was weighed; guidelines/testing.md says the same. A new case holds it: the first directory fails after 2 s and the second must not have begun. Seen failing (exit 1) with the exit code of a directory thrown away. The other break, directories started at the same time, was not run.
- **M4 — fixed.** `gate_stages` in scripts/test.py is the one list of stages; the whole gate and each part take theirs from it. The behaviour is the same: test_test_gate.py and test_gate_parts.py pass. It has no test of its own.
- **M5 — fixed.** The comment is wrapped; no comment line of the file is over 100 characters.

None contested.

## Foundation entries

- D-406 (changed), **the cycle's**. En: a part runs its Python directories one after another and stops at the first that fails. Pl: część puszcza katalogi testów Pythona jeden po drugim i zatrzymuje się na pierwszym oblanym.
- D-405: only *Verification* changed. This replaces the line of author-report.md that says D-406 is unchanged.

## Checks

Each as `npm test -- <file>`, exit code after it.

- tests/quality/test_ci_workflow.py: 0 (14 tests) · test_gate_parts.py: 0 (7) · test_test_gate.py: 0 (16) · test_node_test_selection.py: 0 (1)
- tests/invariants/test_python_script_rules.py: 0 (its known expected failure)
- tests/quality/test_quality_invariants.py, through the shared queue: 0 (8 tests)
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors · `python -B .the-way/instruction-files/check_instructions.py`: 0

Not run: the full gate and the workflow on GitHub, as before. test_docker_gate.py was not run again: it uses the whole gate, whose stages and order did not change.

**Other places that state what changed:** searched for D-406, "one after another", "jeden po drugim", `whole_gate` and the row of the workflow; changed guidelines/testing.md, left README.md, which describes the full run.

**Defects left uncorrected:** the *Rejected* of D-77 and D-405 has no line `unknown` for the sentences on parts that the first commit added on the cycle's own account, as the decisions' template asks (WAY-428).

**Working copies:** scripts, logs and copies of two files stood in `.runs/author/`, and one log in `.runs/author-quality.log`; removed.

**Unread material:** none. **Searches not found or unclear:** none.
