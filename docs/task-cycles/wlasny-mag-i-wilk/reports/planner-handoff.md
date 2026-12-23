# Handoff — planner (plan-task)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk, base and head fe5dce56.
- Method: `.the-way/task-cycle/plan/SKILL.md`. Stage boundary: the plan and its size report; no code, no drawings.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md` (read whole). Reviewed spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`.
- Write `docs/task-cycles/wlasny-mag-i-wilk/plan.md` and `docs/task-cycles/wlasny-mag-i-wilk/plan-size.md`.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/planner-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/planner/`.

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

## What the plan covers

- Plan only phase 1 of the spec (up to the draft request that waits for the human's choice). Phase 2 gets its own plan after the choice.
- The human wants speed: as few slices as the size rule allows, one after another. The wolves wait for nothing and go first.
- The mage's part files wait for an agreement with another cycle (spec, decision 3) that the orchestrator has not yet got: put everything that depends on it in slices after the work that does not.
- The look at the drawings page and the night check (spec, decision 8, point 3) wait until the drawings page works on this branch; it is being made by task 2 and is not there at fe5dce56. Make them their own late step and say what they need.
- Answers of the start: trust boundary yes (`assets/sprites/**`, `assets/sprite-variants/**`): mark the slices that add files there; irreversible operation no.
- No slice runs the full test gate or a browser; focused checks only. Node tests run one at a time (memory is short, nine sessions work).

## What to read


- Decisions of `foundations/decisions.md`: D-18, D-271, D-272, D-273, D-315, D-316, D-317, D-319, D-320, D-322, D-349, D-364, D-389, D-415, D-445, D-539, D-540, D-550, D-554, D-600, D-601. New wording the task carries is in the task's *Decisions in play*. New decision numbers of this task run from D-640 to D-659.
- Invariants of `foundations/invariants.md`: sprite-file-content, sprite-credits, application-build-drawings, application-build-output, content-identifiers, node-script-rules.
- `foundations/part_map.md`: parts browser-view, simulation, build-tools, agent-workflow. `foundations/glossary.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.
- `.claude/skills/loop2-scene-art/SKILL.md`.
