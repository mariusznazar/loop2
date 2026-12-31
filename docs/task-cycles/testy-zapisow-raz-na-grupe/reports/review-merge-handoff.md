# Handoff — review of the reconciliation with the target branch

The person who requested this cycle delegated intermediate choices to the orchestrator. Questions go to the orchestrator: return them.

- Worktree: the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md, the review of the merge with the target branch; read-only.
- Merge commit: 1161572fcc2574ac3bd9766aa724d6387c73efa3 (first parent 4861e5fda83e10f8537a701c11d9e4e4c181708f, the reviewed head; second parent origin/main c3deba0cf, pull request 321: fight rules moved and read from data; the reader of the saved game now compares a fight reaction with the game data).
- Question: do the two sides still hold together? The change on this branch is the task .runs/task-cycles/testy-zapisow-raz-na-grupe/task.md (tests of older saved versions and the division of tests between machines). The merge brought no new foundation entry file of its own name to you: read the changes of foundations/decisions.md in the merge that bear on the parts simulation and build-tools (git diff 4861e5fda 1161572f -- foundations/decisions.md), and guidelines/coding-saved-game.md, which both sides changed and git merged without a conflict.
- Run the affected checks on the merged tree: build, then the tests tests/sim/carried-fields*.test.mjs and tests/sim/carried-version-groups.test.mjs, and tests/quality/test_gate_parts.py through python -B scripts/test.py. Check node_modules is current with the merged package files.
- Limits of this computer: at least 5 GB free before any build or test; node --test --test-concurrency=2; builds and larger batches in the background through python .runs/heavy/heavy.py -- <command>, waiting with a loop for the result; no full gate.
- Your directory for working copies: .runs/review-merge/
- Report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/review-merge-report.md — the input of task-cycle/remarks_check.py, so write it, however a note about report files reads. cycle.md and the other files of the record directory not named here are not yours to read.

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
