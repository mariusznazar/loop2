# Report: Foundation entries, row 1 (D-83)

**Status:** done

## Entry (row 1)
- D-83, changed, `row 1`. EN: A test that runs the built game is a Node `*.test.mjs` test, so the mutation tests see it; Python stays for tests of files, configuration, git, processes, containers and the `simulation-isolation` test of D-393.
- PL: Test uruchamiający zbudowaną grę stoi w Node jako `*.test.mjs`, żeby widziały go testy mutacyjne; Python zostaje dla testów plików, konfiguracji, gita, procesów, kontenerów i testu `simulation-isolation` (D-393).
- Added: third binding sentence; Verification: two complies examples and one violates example (the part no invariant holds, kept until tests of later slices hold it; nothing added beyond the row); Rationale and Rejected edited (the rejected "Migrating..." narrowed to tests that do not run the built game; two ways added from the task's "Not chosen").

## Files changed
- foundations/decisions.md (+5 -3); commit "docs: :memo: change D-83 so that a test that runs the built game stands in Node".

## Checks
- `python -B .the-way/elements/common/foundation_check.py` exit 0, "0 errors" (output in .runs/foundation-1-check.txt). Not run: full gate (not allowed).

## Other places that state what changed
Searched foundations/ for "python", "built_copy", "tests/invariants", `test_*.py`, and the repo for Python-test phrases. Found, unchanged and still true: D-77 (builds first for Node, not Python), D-405/D-406 (directories of Python tests), D-85 (smoke exemplar is a Python process test), D-393. Named, not mine: guidelines/testing.md around lines 376-383, 408, 420 (level recipes, "Test files in the gate", "Mutation testing" sentence) and the part map — slices 11-19, 29. README.md:88 left unchanged, not wrong.

## Unread material
D-94, D-393, D-405, D-406 read only as quoted in the task's Decisions in play and via greps, not whole from the log; decision index script not run.

## Searches not found or unclear
none

## Working copies
none made (only .runs/foundation-1-check.txt, check output, in the ignored .runs/).
