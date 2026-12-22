# Handoff: reviewer of the spec (write-spec, review)

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human. Answer and write in the language your method gives; the product's foundation is in English, the task in Polish.

- Worktree (work from its root): the task worktree — branch task/spotkanie-rzemieslnika, base 6dfcbd7e
- Method: `.the-way/task-cycle/spec/SKILL.md` (review a spec, as the reviewer). Read it whole; read a file it names only when that step comes.
- Frozen task (read whole): `.runs/task-cycles/spotkanie-rzemieslnika/task.md`
- Spec to review: `.runs/task-cycles/spotkanie-rzemieslnika/spec.md`
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/spec-reviewer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/spec-reviewer/`
- Do not run the product's gate (`npm test`) and no balance measurement. Change no tracked file.

## The open choice the cycle found

The two items of "Questions carried to cycle" of the task: (1) where in the repository the inputs of the gluing script lie (the body sheets of the base character and the outfit layers), so that the build does not copy them as pictures of the game, and whether the list of `sprite-credits` names them too; (2) what the gluing script reads and writes PNG with — the picture code of the skill `loop2-scene-art` (`image.mjs`, `png.mjs`) lies in the part agent-workflow, on which build-tools does not depend by the part map, so its use changes the part map (by `the-way-update-part-map`); a new library would be a choice of technology that the task does not settle. Everything else is settled by the task's points, answers and settlement rows: do not reopen it. The spec must name, concretely enough to be made: the files, their places, the shape of the script (it is a `.mjs` file directly in `scripts/`, kind `node-script`, task point 10), and the foundation entries the change will write for this choice. Weigh the licence of the Pixel Crawler pack for keeping source sheets in the repository (the repository may be read by anyone); find what the repository and its credits say about it, and name what stays unknown.

## Foundation and guidelines to read

- Part map: `foundations/part_map.md`, entries browser-view, build-tools, agent-workflow, and "External context"
- Decisions, each whole: D-271, D-28, D-83, D-273, D-425 (`foundations/decisions.md`)
- Invariants, each whole: sprite-file-content, loop2-container-sprites, sprite-credits (`foundations/invariants.md`)
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`
- Code and skill: `.claude/skills/loop2-scene-art/` (its SKILL.md and the scripts the choice depends on), `Dockerfile`, `README.md` (list of sprite files), `scripts/measure-passwords.mjs`
- Source pack outside the repository, read only: `the other repository loop, outside this one: assets/pixel-crawler/` (the four sheets the task's Context names); the throwaway trial of the outfit lies in `.runs/spotkanie-rzemieslnika/`

## Working copies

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
