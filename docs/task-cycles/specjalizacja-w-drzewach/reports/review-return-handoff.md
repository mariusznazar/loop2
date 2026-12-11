# Handoff: reviewer of the return step

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. You made none of this change.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Your directory for working copies: `.runs/review-return/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/review-return-report.md`. The cycle's scripts read it, so write it yourself; if the write is refused, return the whole report as your answer.

## Your stage

Review the return step's commits. Method: `.the-way/task-cycle/review/SKILL.md`, read whole; a file it names, only when the step that names it comes. Range: base `aba08caa86a29c105dd36e5724d615144feea661`, head `00a0ec1811c44fe246961d394e307111f5eb06db`. The return step's commits are reviewed as the method's section 2 gives, against the task and the foundation entries the return step writes or corrects. Read-only on the worktree. Questions go to the orchestrator, never to the human.

## Inputs

- Frozen task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`; spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`.
- The return step's report, a set of claims to verify: `.runs/task-cycles/specjalizacja-w-drzewach/reports/return-step-report.md`.
- `cycle.md` and the other files of the record directory are not yours to read, beyond those this handoff names.
- Foundation entries it writes or corrects, each whole (`foundations/decisions.md`, by heading `### D-<number> —`): D-409, D-379, D-494, D-495; D-492 (D-409 derives from it) and D-04 where the new sentence of D-409 touches it.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`; `guidelines/styleguide-browser-view.md` lines 1208-1490; `guidelines/coding-saved-game.md`.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file); focused checks only. Never `npm ci` in the task's worktree or a directory under it that holds no `package.json` of its own.
- Your report starts with the verdict line your method gives, holds each check with its command and exit code, **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return the report's first line and its path.

## Working copies (word for word from the cycle)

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
