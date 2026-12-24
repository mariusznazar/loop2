# Handoff: the reconciliation with the target branch after enchanting

The person who requested this cycle delegated intermediate choices to the orchestrator; the day advisor, an AI session, asked for this merge.

- Worktree (your root): ``, branch `task/podpowiedzi-bledow-programu`, head 5fc474a4.
- Method: `.the-way/task-cycle/change/SKILL.md`. Read `guidelines/coding.md`, `guidelines/coding-saved-game.md` and `guidelines/testing.md:1-200`.
- Merge `origin/main` (d93b9cc1, enchanting and faster checks) into the branch with `git merge`, never rebase. Git reports conflicts in `foundations/decisions.md`, `guidelines/coding-simulation-module.md`, `tests/sim/carried-documents.mjs`, `tests/sim/carried-fields.test.mjs` and `tests/sim/saved-game.test.mjs`. Keep what both sides say. In the decision log neither side rewrites the other's sentences, and an entry stays within 600 binding words.
- The save version: main now has 30 (enchanting), so this task's field takes 31. A save of version 30 of main must load as the reader carries older versions: a frozen document of version 30 as main writes it, in the form the branch gave version 29 (`tests/sim/carried-document-29.mjs`), and the strict load and its tests refusing 30. Change the number wherever the branch holds 30 for this task's version.
- The contact point with enchanting: the actions „Zaklnij” add nothing to the backpack (the field `addsToBackpack` that this task gave every action), and the fang they need is loot. Set and test that for every new action of main; check too that the threshold explanation, the contradiction and covering judgments and the advice hold with main's new actions and conditions (a rule of a new kind must not get a false mark, and `DOING_NOUN` names every kind).
- Your commits: the merge commit with the resolutions; further fixes the merge calls for as commits after it, a failing test first.
- Checks, all on the head you return: `npm run build`; `npm run typecheck`; `tests/quality` and `tests/invariants` whole; all of `tests/sim` and `tests/view` in groups of at most 3 processes; `tests/browser/screen-layout.test.mjs`; `npx eslint` and `npx prettier --check` on the files you change; `python -B .the-way/elements/common/foundation_check.py`. Heavy commands through `python a place in the main checkout -- <command>`; `npm ci` there if the lock file changed.
- Every file you write takes its full path under the worktree. Never `git stash`.
- Your working-copy directory: `.runs/merge-2/`; leave `.runs/measure/` alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/merge-2-report.md`.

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
