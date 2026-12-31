# Handoff — agent of the plan's Foundation entries

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: write the entries of the table *Foundation entries* of the plan (30 rows), commit them on the task branch and return. No code and no test changes.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso, base 41339c38bb9069d641334a831165bf981af6c45c.
- Method: `.the-way/task-cycle/change/SKILL.md`, and your stage is the foundation step: `.the-way/task-cycle/skill/foundation_step.md`, read whole. The `SKILL.md` of an element only when you write an entry of that element (`.the-way/elements/decisions/skill/SKILL.md` for a decision).
- Frozen task (read whole): `docs/task-cycles/tusze-i-mieso/task.md`.
- Plan: `docs/task-cycles/tusze-i-mieso/plan.md`, the sections `Steps of the orchestrator` (item 1) and `## Foundation entries`; read a slice's section only where you need to know what code will make an entry true.
- Projected entries, the wording the human approved: `the task's note in the author's backlog`, section of projected foundation changes (D-64, D-50, D-480, D-479, D-1004, D-770 and the list of changed decisions). Later rulings of the task document prevail where they differ, and the task names what else the plan item assigns.
- New decisions take numbers from D-1310 to D-1329, no other.
- The planner did not check these decisions for wording about pieces where the game will count places: D-85, D-128, D-369, D-446, D-452, D-455, D-456, D-481. Check them, and any other your search of the foundation finds; an entry the change makes false is corrected in this step and reported (its row: `the cycle's`).
- Report: `docs/task-cycles/tusze-i-mieso/reports/foundation-report.md`. The report file is the input of the cycle's scripts; writing it is wanted. Besides what the method asks, list every place outside `foundations/` that states what you altered, and any entry you added beyond the 30 rows.
- Your directory for working copies: `.runs/foundation/`. `cycle.md` and other files of the record directory are not yours unless named here.

Foundation reading: by "Reading the foundation" in `.the-way/elements/common/way_of_working.md`; parts simulation, browser-view. Guideline files are not needed beyond what the decision templates ask.

The foundation check reports quotes of the changed sentences in the tests after your commits; that is expected (Slice 1 replaces them). Nothing else new may be reported. Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.

## Copied word for word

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
