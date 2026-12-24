# Return report

**Status:** done

**Commit:** 731e0a98e55986a2f55faad1768856edd82658cf (foundations/decisions.md +3 -3, foundations/environment_facts.md +12 -0, guidelines/coding-python-script.md +3 -3)

## Corrected

- **Environment facts, two new, both the cycle's** (foundations/environment_facts.md), named in *Based on* of D-950. The change rests on both, and the foundation held neither:
  - `github-actions-needed-job-skip` — en: a job that needs a failed or skipped job is skipped, unless its condition makes it go on; pl: zadanie, które potrzebuje oblanego albo pominiętego, samo jest pomijane, chyba że jego warunek każe iść dalej.
  - `github-actions-needed-job-result` — en: the result of a needed job is one of four words; pl: wynik potrzebnego zadania to jedno z czterech słów.
  - Both passages were read on GitHub's pages and in the archived copies named in the entries.
- **D-77 and D-405, *Rejected*:** each gained `unknown` for the sentences on parts that the cycle wrote itself (WAY-428). This closes the defect named in fix-report.md. The binding sentences are unchanged.
- **guidelines/coding-python-script.md, "Rama wzorca":** the list of what `scripts/test.py` refuses lacked an unknown part.

## Compared with the code, no change needed

D-77, D-83, D-94, D-390, D-391, D-405, D-406, D-412, D-413, D-538, D-690, D-950; the invariants gate-parts, focused-test-execution, node-test-selection, mutation-test-selection, gate-docker-start-waits-once; the parts build-tools, agent-workflow and test-helpers of the part map. D-94, D-390, D-690, mutation-test-selection and gate-docker-start-waits-once were compared from the reading made for the change, not read again.

## Where each settlement went

- Row 1: D-950. Row 2: the invariant `gate-parts`. Row 3: not in this request; the handoff leaves it to the later one.
- No further choice that binds after the merge was found. The way the parts are weighed and numbered stays in `PARTS` of `scripts/test.py`.
- Glossary: no entry. "Part" is a term of the-way for a piece of a product; here it always stands as a part of the gate or of `npm test`, which D-77 explains where it is first used.
- Pairs of examples: no pair repeats what a test holds.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: 0, no warning
- `npm test -- tests/quality/test_ci_workflow.py`: 0 (14 tests)
- Not run: the other tests, since this step changed only prose of the foundation and one guideline; the full gate, left to CI on the request.

**Other places that state what changed:** searched the tracked files without `.the-way`, `src`, `tests/sim` and `tests/view` for the names the code adds and the words CI, GitHub Actions, `run_tests.py`, `node --test`, required check, part of the gate. The one place left behind was coding-python-script.md, corrected.

**Still open, not provable here:** how GitHub joins the results of a matrix job into one word for `needs`. No page read says it, so no fact was written; the first run on GitHub with a failing part shows it.

**Working copies:** the scripts and downloaded pages in `.runs/author/`; removed.

**Unread material:** none. **Searches not found or unclear:** GitHub's documentation on the joined result of a matrix job.
