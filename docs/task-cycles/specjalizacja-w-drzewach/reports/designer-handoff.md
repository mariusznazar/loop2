# Handoff: designer of the spec

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`, base `aaa97ac4dc55055b55715789c4908a9637142e31`
- Your directory for working copies: `.runs/designer/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/designer-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Write the spec of the task. Method: `.the-way/task-cycle/spec/SKILL.md`, read whole; a file it names, only when the step that names it comes. Boundary: you write the spec only — no plan, no code, no foundation entry, no commit, and you do not review it. Questions go to the orchestrator, never to the human.

Spec path: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`

## Inputs

- Frozen task, read whole: `.runs/task-cycles/specjalizacja-w-drzewach/task.md` (accepted 2026-12-10). It was written against 432adf8d; since then two requests merged (#210: practice of a map per character; #211: conditions of a program rule, D-491; the saved-game version went from 19 to 21). Its code references and measured numbers are of 432adf8d: check what you rely on against the worktree.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts`; the spec settles what the load accepts and refuses with crafted input in mind.
- Irreversible operation: no.

## Open design choices found at the start

1. How the game remembers a taken-back rank so that every judging of that character is erased: the counter of gear changes (D-463) counting take-backs too, or a counter of its own held by the remembered judging. Both change the wording of D-463 and the saved-game version.
2. Which saved documents the load refuses after the change — a rank in a rank row above the character's level, a dodge that dealt damage without „Kontra” or with a shield, ranks above a branch's number of prices — and what follows for the saved-game version (`guidelines/coding-saved-game.md`).
3. The English word by which the foundation entries name a rank row of a tree („rząd”), since "row" already means the row of a tree on the screen Postać (D-199).

The task's *Questions carried to cycle* gives their ground. Settle also any other choice you find that the task and the foundation leave open. The task's *Questions to settle* are answered and are not reopened. A choice of how to make what the task already settles is no design choice. The numbers of „Kontra” and „Zwinny odskok” (task, *To do* 14) are chosen later by calculation on the game's combat code, not by the spec.

How the content of D-379 is split into entries (task, *To do* 13) is the foundation step's work; name the split in the spec only where a choice of yours bears on it.

## Foundation to read

- Decisions of `foundations/decisions.md`, each whole: D-463, D-440, D-441, D-461, D-206, D-199, D-200, D-379, D-144, D-190. Others the task names under *Decisions in play* only where a choice of yours bears on them. Open an entry by its heading `### D-<number> —`; do not read the file whole.
- Glossary `foundations/glossary.md`: the entries "judging", "gear", "character skill", "practice".
- Invariants `foundations/invariants.md`: the entry on loading a saved game state of another version (the sentence "The game loads no data from a saved game state whose version differs…") and the entry `judging-cache-reading`.
- The part map `foundations/part_map.md`, entries simulation and browser-view.

## Guidelines to read, each whole

`guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test`); you run no test or other check at all.
- Your report holds the sections **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), as your method gives it. Return to the orchestrator your status (`questions`, `done` or `reserved`) and the report's path, in a few lines.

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
