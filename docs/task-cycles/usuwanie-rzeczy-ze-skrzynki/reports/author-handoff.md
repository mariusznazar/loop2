# Handoff: the whole change as the one author

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as their approval.

- Worktree (work only here, run every command from its root): the task's worktree
- Branch: task/usuwanie-rzeczy-ze-skrzynki; base: 3ee3e2ce8550d155a6956b2859b8e70b7af3d3f2
- Method: .the-way/task-cycle/change/SKILL.md — your variant: "the whole change as the one author". Read it whole; a file it names only when the step comes.
- Foundation step: .the-way/task-cycle/skill/foundation_step.md (read whole). Where a skill named there is needed, read its SKILL.md under .the-way/.
- Frozen task (read whole): .runs/task-cycles/usuwanie-rzeczy-ze-skrzynki/task.md
- Stage boundary: make the change, its tests and the foundation and styleguide entries of *Settlements to record*; commit on the branch (English messages in the repository's style, `git add` by paths, never push); return before review.
- Answers at start: no trust boundary; no irreversible operation. No spec, no plan.
- Your directory for working copies: .runs/author/
- Report: write it to .runs/task-cycles/usuwanie-rzeczy-ze-skrzynki/reports/author-report.md. This report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file. Do not read cycle.md or other files of the record directory beyond those named here.
- You have no skill tool; read named methods as files.

## What to read

- AGENTS.md of the product, guidelines/coding.md, guidelines/coding-browser-module.md, guidelines/coding-simulation-module.md, guidelines/testing.md, guidelines/styleguide-browser-view.md (each whole), src/browser/AGENTS.md.
- Decisions (foundations/decisions.md): D-503, D-507, D-484, D-474, D-475, D-461, D-50, D-44, D-395, D-409, D-207, and what they link to as far as the work needs.
- Invariants (foundations/invariants.md): browser-view-framework, browser-view-token-values, browser-view-focus-outline, simulation-isolation, simulation-inputs, cross-part-imports, catch-up-state, saved-game-reader, function-and-file-size, document-test-memory-limit, tracked-file-private-paths, tracked-file-private-names, and any a test you alter cites.
- foundations/part_map.md: parts browser-view and simulation. foundations/glossary.md: the terms your work uses.
- Before any UI work: .claude/skills/loop2-play/SKILL.md when you check the screen in a browser. The change needs no `progression` measurement.

## Limits of this computer (binding, from the requester)

- A full balance measurement runs in the background from .runs/worktrees/wydobycie-rzemieslnika. Do not stop it, do not touch that directory, do not remove any directory under .runs/worktrees/.
- Before every run of tests and before every build check that at least 5 GB of memory is free.
- Tests run in 6 processes when at least 10 GB are free (queue with `--free 10`, LOOP2_INVARIANT_PROCESSES=6), otherwise in 2.
- tests/quality, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py [--free GB] -- <command>`.
- Wait for a result with a loop on a condition or the completion notification, never a fixed sleep.
- Do not run the full gate (`npm test`) locally; CI on the pull request runs it. Run the checks your change affects.
- One browser at a time, headless, only with at least 6 GB free; close it when done.
- `npm ci` has already been started for this worktree; before your first build check that it finished (node_modules/.package-lock.json exists).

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
