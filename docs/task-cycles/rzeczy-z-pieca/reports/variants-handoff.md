# Handoff — drawing variants (point 9 of the task), dispatched by the cycle's orchestrator

The person who requested this cycle delegated intermediate choices to the orchestrator.

Worktree: the task's worktree (branch task/rzeczy-z-pieca, base 4a8e461b). Work from its root.
Stage and boundary: draw variants for the human's choice and show them as picture files. No product file changes, no commit, nothing published or uploaded anywhere.

Task: .runs/task-cycles/rzeczy-z-pieca/task.md, points 1, 2 and 9 of "To do".
Method: .claude/skills/loop2-scene-art/SKILL.md (read whole; "A new worn thing", "A thing in a hand", "The weapon hand of a movement", "A weapon"); guidelines/styleguide-browser-view.md (sections "The screen of a map run" and "The style of the mage and of the wolf"); decisions D-271, D-415, D-456, D-540, D-601 in foundations/decisions.md.

Make:
1. The breastplate („napierśnik”, fits torso) worn by the mage and by the craftsman: three clearly different variants, each drawn as materials a later author can adopt unchanged (the sheet assets/sprite-sources/<character>/<name>.png, same size and cells as body.png, in every torso drawing and every torso-place part drawing). It must read as a metal breastplate at scene size and differ from the fur, leather and fiber tunics.
2. The iron pickaxe („żelazny kilof”) in the hand: three variants of its own picture with the straight and slanted drawings and grips as held-pickaxe.png has, clearly told from today's pickaxe and from the sword.
Judge your own drawings on the composites and improve them before you return: a weak variant is worse than a redrawn one.

Show: one sheet per thing (napiersnik.png, kilof.png), nearest-neighbour enlarged, variants labelled 1, 2, 3, on the slope scene ground (assets/sprites/slope-scene.png): the breastplate on both characters standing and in a couple of movement poses, beside the present clothes for comparison; the pickaxe in both characters' hands standing and at „Odłup”, beside today's pickaxe and the sword. Mark which variant you recommend and why in your report. Composing may use Pillow or the scripts of the skill.

Output, which stays on disk after you return (an exception to the removal of working copies, asked by the human): .runs/project-refinement/rzeczy-z-pieca/rysunki/ of the main checkout — the two sheets and, per variant, its materials in a folder of its own (napiersnik-1/, kilof-1/, …) with a short README.txt saying how to adopt it. Everything else you make stays in your directory .runs/variants/ and is removed before you return.

Memory: the computer is shared. Before any build or npm command check that at least 5 GB of memory is free; npm ci, builds and test runs go in the background through `python .runs/heavy/heavy.py of the main checkout -- <command>`, and you wait for them with a loop, not a fixed sleep. Prefer the Node scripts of the skill, which need no install. No browser is needed.

Report: .runs/task-cycles/rzeczy-z-pieca/reports/variants-report.md (input of the cycle's scripts; write it as a file), with the output paths, the recommendation, **Unread material** and **Searches not found or unclear** (each `none` if none). Return: status, the paths of the two sheets, one line on the recommendation.
The other files of .runs/task-cycles/rzeczy-z-pieca/ are not yours to read, task.md and this handoff excepted.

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


Your directory: .runs/variants/
