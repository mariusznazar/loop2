# Handoff — the one author

The human who requested this cycle delegated intermediate choices to the orchestrator; none of its answers is the human's approval.

- Worktree (work only here): the task's worktree — branch task/reczny-start-testow, base f3b324a5b34c99a91142e3ec2bc78e22f27aa2ff
- Method: .the-way/task-cycle/change/SKILL.md — variant "the whole change as the one author". Foundation step: .the-way/task-cycle/skill/foundation_step.md
- Frozen task (read whole): .runs/task-cycles/reczny-start-testow/task.md. No spec, no plan.
- Stage and boundary: make the whole change of *To do* items 1-6, with the foundation entries (*Settlements to record*, D-413 and D-950), commit, and return before review. Item 7 (the manual run on GitHub), any push and the request are the orchestrator's: do not do them.
- Start answers: trust boundary yes (.github/workflows/tests.yml); irreversible operation no; no open design choice (the name of the manual run's final job is yours to make).
- Read: decisions D-413, D-950, D-77, D-1030 in foundations/decisions.md (and what they link, where the change touches it); part agent-workflow in foundations/part_map.md; invariants of foundations/invariants.md whose Part names agent-workflow: eslint-source-rules, ruff-source-rules, shellcheck-source-rules, ruff-source-format, shfmt-source-format, node-test-selection, document-test-memory-limit, function-and-file-size, measurement-workflow-input, new-mechanic-entries; guidelines/coding.md, guidelines/coding-python-script.md, guidelines/testing.md (whole). No new decision is expected; if one is truly needed, number it from D-1120.
- Directory for working copies: .runs/author/ — report: .runs/task-cycles/reczny-start-testow/reports/author-report.md . The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. cycle.md and the other files of the cycle's record directory are not yours to read.
- Rules of this computer: before any test or build check that at least 5 GB of memory is free; tests in 2 processes; tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: python <the shared queue script of this computer, outside the repository's tracked files> -- <command>; wait for a result with a loop, never a fixed sleep; when you break code on purpose, run only the test that has to catch it; do NOT run the full gate (`npm test` with no file) — CI on the request runs it. A focused run is `npm test -- <test file>`.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
