# Handoff: review of the second reconciliation with the target branch

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`, head ce1b8f26.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only. This is the review of the reconciliation with the target branch: the merge commit ce1b8f26, parents 5fc474a4 (the task) and d93b9cc1 (`origin/main`: enchanting and faster checks).
- The question: do the two sides still hold together? Read what the merge's author did by hand (`reports/merge-2-report.md`): the conflicts, save version 31, the frozen document of version 30, the four „Zaklnij” actions. The task: `task.md` beside `reports/`. The contact point the request names: „Zaklnij” adds nothing to the backpack and no false mark or advice arises with main's new actions. Read the foundation entries main brought that bear on the parts the task touches.
- A full `progression` measurement of this head runs on this computer now with 8 threads (about 35 minutes). Do not run the whole test suites again (the author reports all green on this head): run only narrow checks and probes you need, one process at a time, no browser unless a finding needs it.
- Trust boundary: yes, `saved-game.ts` and the carrying of older saves. Irreversible operation: no.
- Your working-copy directory: `.runs/review-merge-2/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-merge-2-report.md`.

## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python a place in the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
