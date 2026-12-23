# Handoff — planner of phase 2 (plan-task)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk, base and head 8bc47261.
- Method: `.the-way/task-cycle/plan/SKILL.md`. Stage boundary: the plan and its size report; no code, no drawings.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md` (read whole). Reviewed spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`. The plan of phase 1, all made: `plan.md` beside them.
- Write `docs/task-cycles/wlasny-mag-i-wilk/plan-2.md` and `docs/task-cycles/wlasny-mag-i-wilk/plan-2-size.md`.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/planner-2-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/planner-2/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## The human's choice

Mage **2** and wolf **3**, both as seen: no correction was asked, so wolf 3 is not darkened and gets no outline. The craftsman follows the style of mage 2; the bear and the fox follow the style of wolf 3. The human's words, verbatim: „1. b, bo a wygląda jakby za bardzo infantylnie / 2. 1 wygląda jak rekin - nie podoba mi się, 2 wygląda jakby mało czytelnie, 3 mimo tego, że najmniej widoczna na śniegu podoba mi się najbardziej, czyli c” (a, b, c stand for variants 1, 2, 3 of each question; the first question was the mage, the second the wolf). Both are decided, so *To do* 7's first case applies to each.

## What the plan covers

- Phase 2: *To do* 6 to 10 of the task, the acceptance criteria and the rows of *Settlements to record*, as spec decision 9 binds them. New decision numbers from D-640 to D-659.
- The branch of task 2 (the drawings page) is merged here and is not yet on `main`; its commits are not this task's change. `main` holds nothing the branch lacks today. The orchestrator merges later heads.
- Compare the scene data with what the chosen figures hold: a motion another task added since is drawn after the choice (*To do* 7).
- The human wants speed: as few slices as the size rule allows. Say which slices can be made side by side (files apart); one agent commits in the worktree at a time.
- Answers of the start: trust boundary yes (`assets/sprites/**`, `assets/sprite-variants/**`); irreversible operation no.
- No slice runs the full test gate; focused checks only, Node tests at most 3 processes, one run at a time. A browser is allowed in one slice at a time, with at least 6 GB of memory free, and the game's screens must be looked at where the task asks (both scene sizes, no screen cuts a figure off).

## What to read


- Decisions of `foundations/decisions.md`: D-18, D-271, D-272, D-273, D-315, D-316, D-317, D-319, D-320, D-322, D-349, D-364, D-389, D-415, D-445, D-539, D-540, D-550, D-554, D-600, D-601. New wording the task carries is in the task's *Decisions in play*. New decision numbers of this task run from D-640 to D-659.
- Invariants of `foundations/invariants.md`: sprite-file-content, sprite-credits, application-build-drawings, application-build-output, content-identifiers, node-script-rules.
- `foundations/part_map.md`: parts browser-view, simulation, build-tools, agent-workflow. `foundations/glossary.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.
- `.claude/skills/loop2-scene-art/SKILL.md`.
