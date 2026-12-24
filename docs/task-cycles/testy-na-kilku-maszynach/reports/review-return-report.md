PASS 731e0a98e55986a2f55faad1768856edd82658cf

Review of the return step, range 203501784df3cf6c0178191062d9ff7cf18adad5..731e0a98e55986a2f55faad1768856edd82658cf.
Blocking: 0. Minor: 4. Out of scope: 0.

## Critical

none

## Important

none

## Minor

- **M1. The *Rejected* of D-405 covers only one of the two things the cycle wrote on its own.**
  Place: `foundations/decisions.md`, D-405, *Rejected*, last clause "for the stages of a part, unknown".
  The added paragraph also binds "Parts run at the same time only on separate machines", which the task gives in no row or answer in these words, and *Verification* names its breach. That sentence is about where parts run, not about their stages. WAY-428 and the decisions' template ask for a line `unknown` for each sentence the cycle writes on its own. A reader may take the silence to mean that running parts together on one computer was weighed and left out by oversight. Mend: "for the stages of a part and for where parts run at the same time, unknown". No effect on the code; the binding text is right.
- **M2. The rationale of D-950 says a little more than the fact now under it.**
  Place: `foundations/decisions.md`, D-950, *Rationale*, "GitHub skips a job whose needed job did not succeed"; the comment above the job `tests` in `.github/workflows/tests.yml` says the same.
  The new fact `github-actions-needed-job-skip`, faithful to its source, speaks of a needed job that failed or was skipped, and not of a canceled one. Nothing binding rests on the difference: the condition `always()` and the comparison with `success` hold for a canceled part by the facts `github-actions-always-condition` and `github-actions-needed-job-result`. Mend: "that failed or was skipped".
- **M3. One line of the edited paragraph was not wrapped again.**
  Place: `guidelines/coding-python-script.md:62`, 107 characters, where the lines beside it end near 80. Prettier accepts it.
- **M4. The same list of refusals in D-538 was left without the unknown part.**
  Place: `foundations/decisions.md`, D-538, *Rationale*, "refuses a wrong number of arguments, a missing file and a file that is no test with code 2".
  The step added the unknown part to this list in `guidelines/coding-python-script.md`, and its report counts D-538 as compared with no change needed and the guideline as the one place left behind. The sentence stays true but is no longer complete; nothing binding rests on it. Mend: add "an unknown part of the full gate".

## What was compared and holds

- Scope of the diff: three files of prose. No code, test, invariant or binding sentence changed.
- Row 1 of *Settlements to record* and *To do* 1: D-950 and D-413 say what `.github/workflows/tests.yml` does: four parts in the matrix, `fail-fast: false`, the job `tests` with `needs: part`, `if: ${{ always() }}` and a pass on `success` alone, the cancel of an older run kept.
- Row 2 and *To do* 2: the invariant `gate-parts` and D-77 agree with `PARTS`, `node_files`, `python_files` and `gate_stages` of `scripts/test.py`. An unknown name fails, and so does a part with no test file.
- *To do* 7, the share of this request: both paragraphs of `README.md` and "Test files in the gate" of `guidelines/testing.md` agree with the code at the head.
- Both new facts: one sentence each, no broader than the source; passage, archive address and date in the template's form; both named in *Based on* of D-950. The passages were read by the reviewer on the live pages and in the archived copies.
- The new words in `guidelines/coding-python-script.md` agree with `main` of `scripts/test.py`: an unknown part gets one sentence and code 2. The empty part ends with code 1 and is rightly not listed there as a refusal.
- D-77, *Rejected*: the added `unknown` is in the form the template gives for joined values. The ways the source of row 1 keeps stand in D-950.
- No reserved choice taken, no invariant test changed, no screenshot in the range. The author's judgment that this step alters nothing a user sees agrees with the diff.
- Other places that state what changed: the search was repeated over foundations, guidelines, README.md, AGENTS.md, both skill directories, `.github`, scripts, deploy and tests/quality for the one machine, the job `tests`, `run_tests.py`, GitHub Actions and the needed job. The list of refusals gave M4; no other stale place was found.

## Declined to judge

- *To do* 3 to 6, row 3 of *Settlements to record*, and the "Timing" section of `loop2-balance`: the handoff leaves them to a later request.
- The acceptance criteria measured on GitHub (at most 7 minutes; the sum of the tests of the parts): only the run of the request can show them.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0, "0 errors"
- `python -B .the-way/instruction-files/check_instructions.py`: 0, 0 errors, 0 warnings
- `npm test -- tests/quality/test_ci_workflow.py`: 0, 14 tests
- `npm test -- tests/invariants/test_python_script_rules.py`: 0, 2 tests, one of them its expected failure
- `python -B scripts/test.py` with `--part 9`, `nope.py`, `README.md` and `a b`: 2 each; the sentence of the refusal was read for the first three
- `git diff --check` on the range: 0
- Prettier `--check` on the three files: 1. The guideline passes; the two foundation files are reported. For `environment_facts.md` the same holds at the base, so it is not of this change; `decisions.md` was not compared at the base.
- Free memory before the tests: 7.4 GB.
- By mistake one probe called `python -B scripts/test.py` with no argument, which selects the full gate the handoff forbids. It was ended at once, its output was not read, and called outside npm it has no `npm_execpath`, which the build stage needs. The process list showed no run of it left, and the worktree is clean at the head.
- Not run: the full gate, as the handoff asks; `tests/quality/test_gate_parts.py` and `test_test_gate.py`, since the range changes no code they reach.
- Unverified: how GitHub joins the results of the matrix into the one word of `needs.part.result`. The step report names this too; no run on GitHub exists yet to show it.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/test.py`, `.github/workflows/tests.yml` and the diff from 6f6a61a5 for README.md, guidelines and invariants: to compare the entries with the code.
- D-77, D-83, D-391, D-405, D-406, D-412, D-413, D-538 and D-950, the invariant `gate-parts` and the facts `github-actions-*`: the entries the step report names.
- `reports/fix-report.md`: the step report rests on a defect named there.
- WAY-428 (in part), and the templates of decisions (its passages on *Rejected*) and of environment facts: the form of the entries.
- Two pages of GitHub's documentation and their archived copies: the quoted passages.

## Working copies

- `.runs/review-return/` held four downloaded pages; removed. No worktree was made.

## Unread material

- `guidelines/testing.md`: read in its changed passages, not whole; this range does not change it. `guidelines/coding-python-script.md` was read whole.
- Of the entries the step report lists as compared: D-94, D-390 and D-690, the invariants other than `gate-parts`, and the part map were not read whole. The range changes none of them.

## Searches not found or unclear

- GitHub's documentation on the joined result of a matrix job: not found in the passages read.
