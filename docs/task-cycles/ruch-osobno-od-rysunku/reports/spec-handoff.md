# Handoff — spec

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku, base fe5dce56. Commits up to the base belong to task 2 (the drawings page, not yet finished) and are not this change. HEAD 79135d51 is this task's first commit: src/browser/sim/data/figure-parts.ts, the split into parts and common drawing names. It is already given to the cycle of task 4, which draws its mage by it: change its names or rules only where the movement cannot be made otherwise, and say so in your report.
- Method: .the-way/task-cycle/spec/SKILL.md (write-spec), you write the spec.
- Frozen task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md — read whole.
- Spec path: .runs/task-cycles/ruch-osobno-od-rysunku/spec.md
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/spec-report.md
- Your directory for working copies: .runs/designer/
- Do not read cycle.md or other files of the record directory beyond those named here.
- Also read: reports/parts-report.md (in the record directory; its table action -> drawings is the input of the list the task's acceptance criteria ask for: every action found in the game's data and what its movement is composed of — put the checked list in the spec).

## The open design choices
The task's "Questions carried to cycle", all four; and with them everything the outcome needs that the task and the foundation do not settle, among them: how a movement is written in the data so it moves composed characters and ready frames (the wolf, in part); how today's mage and craftsman of the packs get their parts and arms from their own drawings (materials, any script, where the files lie, D-271, D-539) so that standing, walking, bending and falling stay pixel-equal; how the one place of the scene picks a movement from data; how the drawings page of task 2 shows the trial movement and later real ones without a change of its code; how the trial movement and its thing stay out of the game and of `npm run build`.

## Constraints of this cycle
- New decisions are numbered D-710 to D-719.
- The game must look as it does: not one pixel differs.
- Task 4 (own mage and wolf) runs beside: spec read only at .runs/worktrees/wlasny-mag-i-wilk/.runs/task-cycles/wlasny-mag-i-wilk/spec.md (its materials form: parts.json, one PNG per layer). Its mage must be able to take the movements. Never write there.
- A trial of three.js at the three.js trial copy beside the repository (src/browser/view/stage-poses.ts, stage-puppet.ts) is read only, as an example, not a source of requirements.
- Task 2's page is not on this branch yet (only its drawings list and frame tempo, src/browser/drawings/). Its current state, if newer than the base, is in .runs/worktrees/strona-przegladu-rysunkow (read only).
- Memory on this machine is scarce: no browser in this stage.

## Reading
- foundations/decisions.md, each entry whole: D-18, D-87, D-271, D-316, D-317, D-318, D-319, D-322, D-349, D-364, D-415, D-539, D-540, D-550, D-600 — and what your search of the foundation finds for the parts touched.
- foundations/part_map.md (parts of the files you touch), foundations/invariants.md entries linked to them.
- guidelines/coding.md, guidelines/coding-content-data.md, guidelines/coding-browser-module.md, guidelines/testing.md, guidelines/styleguide-browser-view.md, src/browser/AGENTS.md, each whole.
- .claude/skills/loop2-scene-art/SKILL.md (scripts for pictures of the scene).

## Working copies (word for word from the cycle's rules)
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
