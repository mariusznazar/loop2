PASS e2a646b72b3b67cb67f4fa686e95e7a7416615c6

Range: f3b324a5b34c99a91142e3ec2bc78e22f27aa2ff..e2a646b72b3b67cb67f4fa686e95e7a7416615c6, one commit, 8 files. `git rev-parse HEAD` is the head given.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/invariants/test_account_server_typecheck.py:36-38` — the docstring still says the workflow of the tests "runs on a pull request, before any merge, holds no secret and ships nothing to a server". Since this change the workflow also starts by hand, on any branch, `main` among them, so "before any merge" no longer describes every run. The conclusion the docstring draws (the file is no deployment route) still holds, because the file still holds no secret and ships nothing, so no check is wrong. It matters because a reader who judges the route by this text gets half of the triggers, while the next sentence says "started by hand" of `measure-progression.yml`. Evidence: `git grep "tests\.yml"` gives this line; it is in neither list of the author's report ("Changed", "Only named"), although the author names `tests\.yml` as a searched pattern. Within the task (item 6: the places that speak only of the pull request), though the item's list does not name it.
2. `README.md:109` — "At a request the job `tests` waits for them": the new sentence on the run by hand now stands between "four machines" and "them", so the pronoun has lost its antecedent. The sentence also limits the waiting to a request, while the last job of a run by hand waits for the parts and passes in the same way (D-950). "The last job, named `tests` at a request, waits for the four machines ..." says both. Wording only. Within the task.

## The task, item by item

- *To do* 1: met. `workflow_dispatch:` has no value; no job or step has a condition on the event; the same parts, steps, `contents: read` and no secret. The checkout has no `ref`, so a run by hand takes the pushed branch without `main`.
- *To do* 2: met as far as the file can show. The name comes from an expression on `github.event_name`; GitHub's documentation lists the `github` context as available for `jobs.<job_id>.name`. The repository's ruleset `main_tests` requires the context `tests` of the app 15368, so `tests-manual` does not match it. A wrong evaluation at a request would leave `tests` waiting, which blocks a merge and does not let one through.
- *To do* 3: met. The test compares the whole `on:` block and pins the name; every older check stands as strict or stricter. Shown by the probe below.
- *To do* 4: met: the order, the wait, the failed tests, the number of the run and the sentence on the gate. `failing tests:` and `FAIL:` were seen in `--log-failed` of two real failed runs.
- *To do* 5: met. Both copies are identical and every point of the item is there. The text says "an agent of a task cycle that makes the change or a slice of it", wider than the task's "agent of a slice"; it agrees with the *Need*, and the author names it as a choice.
- *To do* 6: met: D-413, D-950, the comment of `tests.yml`, `README.md`, the part `agent-workflow`, the row of the table.
- *To do* 7: outside the range, the orchestrator's.
- *Settlements to record*: row 1 in D-413, row 2 in `loop2-balance`. D-77 and D-1030 unchanged, as the task orders.

## Trust boundary

- Code from outside enters only through `pull_request`, with a read-only token, no secret and `persist-credentials: false`; none of it changed.
- `workflow_dispatch` has no field, so it brings no text into the workflow.
- The new expression is used only as the name of a job and gives one of two fixed words; it reaches no command.
- The group of concurrency is `tests-refs/heads/<branch>` by hand and `tests-refs/pull/<n>/merge` at a request, so neither run cancels the other.
- The change holds no operation that cannot be undone and takes no reserved choice.

## Structure

`change_file_sizes.py`: `tests/quality/test_ci_workflow.py` 230 to 240 lines, `tests.yml` 83 to 90, `guidelines/testing.md` 679 to 704, both `SKILL.md` 980 to 989, `foundations/decisions.md` +2, the rest 0. The test of the rule of size was not run: the change touches no TypeScript or JavaScript file, only a workflow, a Python test and Markdown. The new comments give reasons and keep the rule `### Comments`.

## Declined to judge

- D-77's sentence "its run on GitHub Actions (D-413) is that gate" can now be read of either kind of run; the task orders D-77 unchanged, and D-413 says that the run by hand is not that gate.

## Parts neither checked nor named:

none. D-413: the triggers, the absence of a field, the token, the name of the result, the pushed state and the sameness of the run each have a `decision:` line whose test I opened and broke in the probe; that GitHub does not take the result by hand for the required check, and that no other workflow checks code, are named unchecked in *Verification*. D-950: both sentences have a `decision:` line.

## Checks the product gives this review:

- Review of each change of `.github/workflows/tests.yml` (`guidelines/testing.md`, Trust boundaries): run, by reading the file for each thing the row lists; nothing found.
- Mutation testing by the reviewer of the whole change: not run; the change alters no rule of the game in `simulation`.
- Condition of return of the categories left without tests (D-89): checked; the change touches none.

## Checks run

- `npm test -- tests/quality/test_ci_workflow.py` through the shared queue: exit 0, 14 tests.
- `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` through the shared queue: exit 0, 3 tests.
- `python -B .runs/task-cycles/reczny-start-testow/reports/review-whole-probe.py` from the worktree's root: 13 mutations of the text of `tests.yml` in memory (the name always `tests`, swapped or dropped; the start by hand dropped or given a field in two forms; `push` or `pull_request_target` added; another branch; a `ref`; a part skipped by hand; a write token; a step merging `main`). Each fails at least one test; the unchanged text fails none.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `ruff check` and `ruff format --check` with `ruff.toml` on the changed test: clean.
- `tests.yml` parsed as YAML: `workflow_dispatch` is null, the name is the whole expression.
- `diff` of the two copies of `loop2-balance`: identical.
- `gh api` on the rulesets, read only: as given under *To do* 2.
- `gh run view --log-failed` of runs 52565084758 and 52437878133, read only: the words the guideline names are there.
- `.the-way` stands at the pinned commit 9614d4fd.

Not run: the workflow on GitHub, so the names `tests-manual` and `tests` as GitHub gives them are **unverified** (item 7 and the run at the request show them); `actionlint` (not installed); the full gate (the handoff forbids it).

No check ran longer than 15 minutes.

The author's own-work check fits: it names the name of the last job as the weakest place and says that only a real run shows it. The judgement that the change alters nothing a player sees agrees with the diff. No invariant test changed.

## Reaches beyond the dispatch

- `tests/invariants/test_account_server_typecheck.py`, its docstring: found by the search for `tests\.yml`.
- `.github/workflows/measure-progression.yml`: the pattern the task names.
- GitHub's documentation, the page on contexts: whether `github` is available in the name of a job.
- The rulesets and two failed runs of the repository on GitHub, as above.

## Working copies

`.runs/review-whole/` of the task's worktree held the index, logs and the probe, and no worktree or clone; removed. The probe is kept as `reports/review-whole-probe.py`.

## Unread material

5 decisions of the index read whole (D-77, D-412, D-413, D-950, D-1030), of 60 listed in full and 70 by heading (sections on the gate, the testing discipline and balance measurement; parts agent-workflow, build-tools, test-helpers, product-foundation). No decision that bears on the change stayed unread. Read whole: `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-python-script.md`. Not read, since their *When to read* does not match: `guidelines/coding-node-script.md` and the files of the other parts. Of the invariants of the touched parts, only the seven that the change or its tests reach were read whole; of `loop2-balance`, lines 505 to about 860.

## Searches not found or unclear

none
