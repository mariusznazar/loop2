# Report of the one author — reczny-start-testow

**Status:** done. *To do* items 1-6 are made and committed. Item 7 (the run on GitHub), the push and the request are not done; they are the orchestrator's.

## Commits and files

`e2a646b72b3b67cb67f4fa686e95e7a7416615c6` — `ci: :construction_worker: let all the tests be ordered by hand on a branch` (base f3b324a5b).

| File | + | - |
|---|---|---|
| `.github/workflows/tests.yml` | 20 | 13 |
| `tests/quality/test_ci_workflow.py` | 36 | 26 |
| `guidelines/testing.md` | 32 | 7 |
| `foundations/decisions.md` | 11 | 9 |
| `foundations/part_map.md` | 1 | 1 |
| `README.md` | 3 | 3 |
| `.claude/skills/loop2-balance/SKILL.md` | 9 | 0 |
| `.agents/skills/loop2-balance/SKILL.md` | 9 | 0 |

The name of the last job of a manual run is `tests-manual` (`name: ${{ github.event_name == 'pull_request' && 'tests' || 'tests-manual' }}`).

## Checks

Test runs went through the shared queue; 15.9 GB of memory was free before the first one.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/quality/test_ci_workflow.py`, test changed, workflow still old | not 0 | 14 tests, 3 failures, each the expected one: no `workflow_dispatch` in `on:`; the line `name: ${{ ... 'tests-manual' }}` not found; the list of expressions lacks the name |
| `npm test -- tests/quality/test_ci_workflow.py` | 0 | 14 tests OK |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | 3 tests OK |
| `ruff check` and `ruff format --check` (Ruff 0.17.1, `--config ruff.toml --no-cache`) on the test file, binary of the main checkout's `.runs/quality-venv` | 0, 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | first run 1 warning of my own (`tests.yml` as a dead path in `guidelines/testing.md`); corrected; second run 0 errors, 0 warnings |

The exit code of the red run was not printed by my command (the line after it was a `grep`); the log showed `FAILED (failures=3)`.

Not run: the full gate (handoff: CI on the request runs it); `actionlint` (not installed; the file was only parsed as YAML); anything on GitHub (item 7).

## Own-work check

Requirement most likely unmet: item 2, GitHub reporting the last job of a manual run under `tests-manual` and of a request under `tests`. Check possible here: the file parses as YAML, `workflow_dispatch` has no value, the job's name is the expression whole, and the test pins that line. Whether GitHub evaluates it so is **not verified**; only the run of item 7 (manual) and the run at the request (`tests`) show it.

For item 7:
- Look at the name of the last job of the manual run: `tests-manual`.
- GitHub may refuse `gh workflow run tests.yml --ref task/reczny-start-testow` before the merge, since `tests.yml` on `main` has no `workflow_dispatch` yet. That is a guess I did not check; the task's item 7 gives what to write then.

## Walk

The change alters no behaviour a user sees in the running product: it touches a CI workflow, its test and documents.

## Foundation entries and settlements

| Entry | Mark | Meaning, English | Meaning, Polish |
|---|---|---|---|
| D-413 | the cycle's (carries row 1; adds the trigger without fields, the pushed state without `main`, "nor the full gate", a sentence of *Rationale*, *Verification*) | All the tests can also be ordered by hand on a branch with or without a pull request, and that run stands neither for the required check `tests` nor for the full gate. | Wszystkie testy da się też zamówić ręcznie dla gałęzi, z prośbą o scalenie albo bez, a taki przebieg nie zastępuje ani wymaganego sprawdzenia `tests`, ani pełnej bramki. |
| D-950 | the cycle's (no row carries it) | The division of the tests between at most 4 machines holds for every run, the manual one too. | Podział testów na najwyżej 4 maszyny obowiązuje każdy przebieg, także ręczny. |
| part `agent-workflow` | the cycle's | The part holds the workflow that runs the tests on a pull request and by hand. | Część trzyma przepływ, który puszcza testy przy prośbie o scalenie i na ręczne zamówienie. |

- Row 2 goes to `loop2-balance` ("A measurement on GitHub", step 2, both copies); no entry.
- D-413 *Rejected* gained the way not chosen of question 1 of the task ("every test only at the request to merge").
- D-950: the question of its heading now reads "How is a run of the tests divided between the machines of GitHub Actions?"; *Verification* is now `none`, since lines `decision:` hold both sentences.
- D-413 and D-950 lost the `tests:` descriptions of *Verification*, as the decisions' template asks of a touched entry. The pair `complies`/`violates` of D-413 is unchanged.
- No new decision, so no number from D-1120 was used. No invariant changed.

## Changed tests

`tests/quality/test_ci_workflow.py`; the cause lies in the requirement (items 1-3, D-413):
- the test of the triggers is renamed to `..._and_by_hand_and_on_nothing_else` and now compares the whole `on:` block, so an added event, branch or field fails it;
- the test of the job's name is renamed to `test_the_result_is_named_tests_on_a_pull_request_alone_and_each_job_is_bounded` and pins the expression;
- the list of allowed `${{` expressions gained the name line;
- the checkout test now requires exactly three `with` entries (stricter: a `ref` fails it);
- quotations in `decision:` lines follow the new sentences.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| One final job with a name from an expression | Two final jobs, each with an `if` on the event: a skipped job named `tests` would count as passed on a manual run | GitHub shows another name than meant; a request then waits for `tests` (fails closed) |
| Name `tests-manual` | `tests (manual)` | A rename |
| The balance rule covers "an agent of a task cycle that makes the change or a slice of it" | The task's "agent of a slice" alone, which leaves the one author waiting although the *Need* covers it | The one author orders no measurement where the human meant it to; one sentence to narrow |
| D-413 keeps its question in the heading; the manual run is a paragraph of its own | A new decision for the manual run | Moving one paragraph |
| The README and the two places of `guidelines/testing.md` that said "the run on GitHub" is the full gate now say "at the request to merge" | Leave them, ambiguous with two kinds of run | none |

## Other places that state what changed

Searched with multiline patterns over the repository without `.the-way`: `tests\.yml`, "pull request ... into main", "request to merge", `pull_request`, "GitHub Actions", "on GitHub", "przy prośbie", "na GitHubie", `D-413`, `D-950`, "one request", "3 to 4", "request's branch", "run on GitHub".

Changed: the header comment of `.github/workflows/tests.yml`; `README.md` (the paragraphs on `npm test`, one test file and the run on GitHub); `foundations/part_map.md` (part `agent-workflow`); `foundations/decisions.md` (D-413, D-950); `guidelines/testing.md` (row of `tests.yml` in the trust boundaries table, *Decision* line and text of "Test files in the gate", the recipe's *Command* of the unit test); the docstring of the test.

Only named:
- `foundations/decisions.md`, D-77: "its run on GitHub Actions (D-413) is that gate" stays, as the task orders no change of D-77; D-413 now says the manual run is not that gate.
- `tests.yml` comment and D-413 heading: "How does CI check a pull request into `main`?" stays.

No code was taken over, so no repeat to merge; the two copies of `loop2-balance` are identical by design.

## Reaches beyond the dispatch

- `README.md`, `loop2-balance` lines 505-850, the test and both workflows: to change them or to follow their shape.
- `scripts/test.py`, `.the-way/gate/run_tests.py`, and `gh run view --log-failed` of runs 52565084758 and 52437878133 (read only): to state in the guideline where failed tests show (`failing tests:` for Node, `FAIL:`/`ERROR:` for Python).
- The skills `record-decision` and `update-part-map`, the decisions' template, `rules.md`, `way_of_working.md` (lines 1-65 and 60-215): to write the entries.

## Unread material

- Entries that D-413, D-950, D-77, D-1030 link (environment facts, D-390, D-412, D-263 and others): not read, the change does not touch what they state.
- For the entry skills: WAY-03 (the example the decisions' `examples.md` names), and the part map's `template.md` and `examples.md` — not read; the part map change is a few words in one description.

## Searches not found or unclear

none

## Working copies

`.runs/author/` of the task's worktree held edit scripts and logs (no worktree or clone); removed.

## Problems observed

none
