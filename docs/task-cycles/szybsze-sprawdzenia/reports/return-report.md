# Return report

- **Status:** done
- **Commit:** 78e6d5dc docs: :memo: record the limit of the initial test run of the mutation tests and its source, +11/-5, in `foundations/decisions.md` and `foundations/environment_facts.md`. Not pushed, main not merged.

## Compared with the code

- **Written or changed by the change:** D-951, D-83, D-406, D-390, D-562. Each matches the code; nothing corrected. The pair of examples of D-406 stays: the test runs two directories, so a fixed limit of 2 or more would pass it. D-951 and D-562 carry no pair for a part a test holds.
- **Named by the task or found by the search:** D-77, D-94, D-95, D-199, D-405, D-413, D-429, D-448, D-483, D-950; the invariants `gate-parts`, `gate-docker-start-waits-once`, `focused-test-execution`, `mutation-test-selection`, `balance-instrument-threads`; the facts `stryker-simulation-execution` and `stryker-mutation-range`. All still true. D-94 took the clause below; the others needed nothing.
- **Part map:** `build-tools`, `balance-tools`, `agent-workflow`, `test-helpers`. Every new file stands under a pattern of its part, and no dependency between parts changed. No correction.
- **Search by the names and words the code adds:** "at the same time", "one process", "in one process", "Python runner", "run_tests", "best program", over the foundation, guidelines, `scripts/`, `balance/`, `tests/quality/`, the workflow, `README.md` and the skill `loop2-balance`. No place that contradicts the change.

## Written in this step

| Settlement | Went to |
|---|---|
| Row 3, the processes of the tests of the invariants (already written in b4bca9eb) | D-951 |
| The 60 minutes for the first test run of StrykerJS, a choice of the author that binds after the merge | D-94, one clause of its sentence, a violating example, *Rationale*, *Rejected* |
| The default of 5 minutes, and test files run one after another | the environment fact `stryker-initial-test-run`, named by *Based on* of D-94; read today in the sources at the commit the other facts of StrykerJS cite |

- D-94, meaning in English: the configuration of the mutation testing tool gives its first run of all tests an hour, so that the tool gets to the mutants. Polish: konfiguracja narzędzia daje pierwszemu przebiegowi wszystkich testów godzinę, żeby narzędzie w ogóle doszło do psucia kodu.
- The fact, English: the tool stops its first test run after 5 minutes unless told otherwise, and runs its test files one by one. Polish: narzędzie przerywa pierwszy przebieg testów po 5 minutach, jeśli nie ustawiono inaczej, a pliki testów puszcza jeden po drugim.
- Mark of both: the cycle's. The added example, word for word: violates: "the limit of the initial test run left at the default of the tool".

Written as nothing, with the reason:

- The steps of 10 seeds, the order and the waiting in `balance/best-share.mjs`: they change no result and may change freely.
- The refusal of a wrong value of `LOOP2_INVARIANT_PROCESSES`: it stands in `guidelines/coding-python-script.md` and a test holds it.
- That two processes appending to one file on Windows can lose a line: the product's own measurement, of a test only; the comment in the test says it.
- No new glossary term and no invariant: no word of the change has a meaning of its own there, and no rule beyond D-951 asks for one.

## Still open, not for this step

- The time of the full `progression` measurement, for the bullet "A run of `progression` over every map…" in the section "Timing" of both copies of `loop2-balance/SKILL.md`, after the orchestrator's pair of measurements.
- The gain of To do 3 and the time on GitHub are not measured.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | OK |
| the two quoted passages of the fact against the sources at the cited commit | both stand there, the code passage with whitespace collapsed |

Not run: the full gate and the other tests, since this step changes two foundation files only; GitHub, since nothing is pushed.

- **Walk:** none; nothing a user sees changes.
- **Reach beyond the dispatch:** D-94, whose clause the choice of To do 6 needed; the StrykerJS sources on GitHub, read only.
- **Working copies:** no worktree or clone; `.runs/author/` held a script and four downloaded source files and is removed.
- **Other places that state what changed:** searched "StrykerJS", "dryRun" and "D-94"; `guidelines/testing.md`, section "Mutation testing", already gives the 60 minutes and names D-94.
- **Unread material:** the part map outside the touched parts.
- **Searches not found or unclear:** none
