# Handoff — planner

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-podroz, base cfd1bea365aacb6d822787e4643f59c9f342be5d (equal to origin/main)
- Your method: .the-way/task-cycle/plan/SKILL.md (`plan-task`). Read it whole; a file it names only when the step that names it comes.
- Your stage and its boundary: write `plan.md` and `plan-size.md` in docs/task-cycles/pierwsza-podroz/ and return before any code.
- Frozen task (read it whole): docs/task-cycles/pierwsza-podroz/task.md. The items under "Context" that name PR 331 and PR 332, and "Do sprawdzenia po scaleniu ...", belong to the task. The mock-ups it names lie at the paths it gives.
- No spec and no foundation entry was written before you. The rows of *Settlements to record* are the entries the change writes.
- Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the address of the page: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/planner-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/planner/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.

## What you read of the product

Guideline files, each whole: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/coding-content-data.md, guidelines/coding-saved-game.md, guidelines/coding-browser-module.md, guidelines/styleguide-browser-view.md, guidelines/testing.md. Also src/browser/AGENTS.md. The skill .claude/skills/loop2-play/SKILL.md (item 15 changes it).

Foundation (by "Reading the foundation" in .the-way/elements/common/way_of_working.md, for the parts browser-view, simulation, agent-workflow): the decisions of the task's *Decisions in play*, D-164, D-213, D-386, D-1006, D-1160, D-1168, the decisions the index gives for the journey, and the invariants these parts reach.

## What the human who started the cycle asks, which binds the plan

- Slices that change no common file and do not depend on each other will be made at the same time, each in its own worktree. Cut the slices so that as many as reasonably can run side by side (without slices that cannot be read or verified alone), and give in the plan, for each slice, the files of its *Change* and which slices it can run beside. This adds to your method; the rest of it stands.
- No full gate, no whole directory `tests/sim` or `tests/view` on this computer, by you or by any slice: focused test files only. Whole runs are ordered in CI by `gh workflow run tests.yml -R mariusznazar/loop2 --ref <branch>`. Write the *Checks* of the slices so.
- A new saved-game version is 52 (another cycle, running now, takes 51). The number is settled at the end, after main is joined; the plan must not depend on 51 existing on this branch.
- New decisions take numbers D-1470 to D-1489.
- Screenshots of the journey screens (computer and phone 360 × 740) go into the description of the request, so some slice's walk must produce them.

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
