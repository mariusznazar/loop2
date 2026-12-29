# Report of the return step — reczny-start-testow

**Status:** done. The entries match the code. The one thing missing was added: three environment facts on GitHub that D-413 now rests on. Nothing pushed.

## Commit and files

`21f140459edba73fc95f8ba70a8afde91707d554` — `docs: :memo: record the facts of GitHub that the manual run of the tests rests on` (on 7107c9680).

| File | + | - |
|---|---|---|
| `foundations/environment_facts.md` | 18 | 0 |
| `foundations/decisions.md` | 1 | 1 |

## Where each settlement went

| Settlement | Place |
|---|---|
| Row 1 (all tests can be ordered by hand; the result does not stand for the required check) | D-413, `foundations/decisions.md` |
| Row 2 (an agent waits for a map measurement only where it picks numbers) | `loop2-balance`, "A measurement on GitHub", step 2, both copies; no entry |
| Choice: the name `tests-manual` | the product's code with its test (`tests.yml`, `test_ci_workflow.py`); `README.md` states it; no entry |

## Entries added

All three marked **the cycle's** (no row, no projected entry). D-413 keeps its mark and names them in *Based on*; its binding sentences did not change.

| Fact | Meaning, English | Meaning, Polish |
|---|---|---|
| `github-actions-dispatch-commit` | A run started by hand gets the last commit of the branch or tag it was ordered on. | Przebieg ręczny dostaje ostatni commit gałęzi albo taga, dla którego go zamówiono. |
| `github-actions-pull-request-merge-branch` | The run of a pull request checks out by default the merge with the target branch, not the branch alone. | Przebieg przy prośbie o scalenie bierze domyślnie wynik scalenia, a nie samą gałąź. |
| `github-dispatch-checks-not-required` | The checks of a run started by hand on the request's branch do not satisfy a required check in a branch ruleset. | Sprawdzenia przebiegu ręcznego na gałęzi prośby nie spełniają wymaganego sprawdzenia w zestawie reguł gałęzi. |

Sources: the files of GitHub's public repository `github/docs` at commit `4810584fb4e8cbac9a162cda0bdcad0b35de0dea`, read 2026-12-29. Each of the four quoted passages was matched mechanically against the downloaded file, markup dropped. The pages on docs.github.com have archived copies according to the archive's CDX index, but the archive answered 429 each time I tried to open one, so no archived copy is cited; a commit of the publisher's own repository is a frozen address and needs none.

The third fact speaks of rulesets alone, as its source does. Which of the two ways (ruleset or classic branch protection) requires `tests` in this repository I did not read; under either, the manual run reports under another name.

## Comparison of entries with the code

- D-413, D-950, part `agent-workflow`: match `tests.yml`; *Depends on* and *Trust boundary* of the part unchanged.
- D-77, D-1030: not changed by the code, both still hold. D-77 keeps "its run on GitHub Actions (D-413) is that gate"; D-413 says which run is not.
- D-413 *Verification*: no `tests:` description left; the pair `complies`/`violates` concerns "no other checking command stands beside it", whose unchecked part (another workflow file) stands, so it stays.
- No invariant added or changed. No glossary term: the change uses no word in a new meaning.

## Parts and their checks

Tests are in `tests/quality/test_ci_workflow.py`, by lines `decision:`.

| Part of a binding sentence written or altered | Held by |
|---|---|
| D-413: the workflow starts on no event but `pull_request` into `main` and `workflow_dispatch` with no field, never `pull_request_target` | `test_it_runs_on_a_pull_request_into_main_and_by_hand_and_on_nothing_else` |
| D-413: the token only reads, no secret (in the rewritten sentence) | `test_the_token_reads_and_the_job_holds_no_secret` |
| D-413: the tests can be ordered by hand on a branch, with or without a request | the trigger test; that GitHub accepts the order is unchecked until a real run |
| D-413: the manual run does what the request's run does, pushed state without `main` | `test_the_checkout_takes_the_submodule_at_its_gitlink_and_the_whole_history`; the exact list of commands and of `if` conditions in the tests of the one command |
| D-413: another name than `tests` | `test_the_result_is_named_tests_on_a_pull_request_alone_and_each_job_is_bounded` |
| D-413: stands for neither the required check nor the full gate | the name, by the same test; that GitHub does not take it for the required check is unchecked (named in *Verification*, rests on `github-dispatch-checks-not-required`) |
| D-413: whole history of the branch it tests and of `main` | the checkout test |
| D-950: every run, at most 4 machines, one part each | `test_the_machines_run_every_part_of_the_gate_once_and_are_at_most_four` |
| D-950: the job of the result passes only where every part passed, never skipped | `test_the_job_tests_passes_only_where_every_part_ran_and_passed_and_is_never_skipped` |

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | not printed (piped to `tail`) | `0 error, 0 warn, 161 info` |

Not run: tests (no code or test changed in this step); the full gate (handoff: CI on the request).

## For item 7 and the request

From the same GitHub pages, as their text; I ran nothing on GitHub:
- The checks of the manual run do not show in the request's checks section, so the link in the description is where a reader finds it.
- The events page says both that `workflow_dispatch` triggers a run only where the workflow file exists on the default branch, and that once a workflow has run at least once it can be dispatched against any branch by API or CLI. `tests.yml` exists on `main`, without the trigger. So whether the order is accepted before the merge only the attempt shows.

## Reaches beyond the dispatch

- `.the-way/elements/environment-facts/`: `SKILL.md`, `template.md`, `read.md`, `decide_entry.md`, `draft.md`, `write.md`, to write the facts. `examples` of the-way's own fact entries were not read.
- docs.github.com (two pages and the page on protected branches), the archive's CDX index and `github/docs` over `gh api`, read only, for the sources. No data of the product or its author was sent.

## Unread material

The examples the environment-facts template names (the-way's own `foundations/environment_facts.md`): not read; the form was taken from the product's own entries.

## Searches not found or unclear

The archived copies of the two GitHub pages could not be opened (429 from web.archive.org, several tries over some minutes).

## Other places that state what changed

Search over the repository without `.the-way` for `workflow_dispatch`, `tests-manual`, `gh workflow run tests`, "ordered by hand", "started by hand", "by hand on a branch", "ręczny start/przebieg", "picks numbers", "measurement is made anew": the hits are the places the change and the fix already wrote, those of the other workflows (`measure-progression.yml`, `check-address.yml`, `deploy.yml` and their tests and decisions), which state nothing this change altered. Nothing more to change.

## Working copies

`.runs/author/` of the task's worktree held two scripts and the downloaded pages (no worktree or clone); removed.
