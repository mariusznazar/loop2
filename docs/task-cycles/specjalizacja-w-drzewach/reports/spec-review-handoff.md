# Handoff: reviewer of the spec

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. You did not write the spec you review.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`, base `aaa97ac4dc55055b55715789c4908a9637142e31`
- Your directory for working copies: `.runs/spec-reviewer/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/spec-review-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Review the spec. Method: `.the-way/task-cycle/spec/SKILL.md`, read whole, in its variant "As the reviewer of a spec or of its revision", which names `review.md`. You change no file but your report: no spec edit, no plan, no code, no commit. Questions go to the orchestrator, never to the human.

Spec to review: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`

## Inputs

- Frozen task, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/task.md` (accepted 2026-12-10). It was written against 432adf8d; since then two requests merged (#210: practice of a map per character; #211: conditions of a program rule, D-491; the saved-game version went from 19 to 21). Check what the spec rests on against the worktree.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond those this handoff names.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts`; check what the spec lets the load accept and refuse with crafted input in mind.
- Irreversible operation: no.

## Foundation to read

- Decisions of `foundations/decisions.md`, each whole: D-463, D-440, D-441, D-461, D-206, D-199, D-200, D-379, D-144, D-190. Open an entry by its heading `### D-<number> —`; do not read the file whole.
- Glossary `foundations/glossary.md`: the entries "judging", "gear", "character skill", "practice".
- Invariants `foundations/invariants.md`: the entry holding the sentence "The game loads no data from a saved game state whose version differs…" and the entry `judging-cache-reading`.
- The part map `foundations/part_map.md`, entries simulation and browser-view.

## Guidelines to read, each whole

`guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test`); you run no test or other check at all.
- Your report starts with its verdict line as the method gives it, and holds the sections **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return the report's first line and its path.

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
