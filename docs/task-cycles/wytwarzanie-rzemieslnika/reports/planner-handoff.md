# Handoff — planner of the task wytwarzanie rzemieślnika

You are the planner of one task cycle of the-way. The person who requested the cycle delegated
intermediate choices to the orchestrator; send questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/plan/SKILL.md — read it whole.
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md — read it whole (about 550 lines, over 80k tokens: read it in pages until the end). Sources it names that lie outside the repository are context only; the task document is what binds.
- Spec: none (no open design choice; no reserved choice).
- Base: 31fa7b98d, branch task/wytwarzanie-rzemieslnika.
- Plan path: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (size report plan-size.md beside it).
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/planner-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/planner/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.

Working copies (copied from the cycle):
"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json. Slices that touch them get the mark in *Risk*.
- Irreversible operation: no.

## Binding words of the human given at the start of this cycle
1. Beside this cycle run: the new scene (branch task/scena-na-three-js), PR 234 (branch task/zapis-po-zgubionej-odpowiedzi, saved game) and four defects from play (branch task/usterki-po-sprawdzeniu-w-grze). Whoever merges later merges main. Do the scene parts of this task at the end, after main is merged in: plan them as a late code slice, before which the orchestrator merges main. If the new scene is merged by then, the list USES_BACKPACK stands in src/browser/view/scene-gathering.ts, goalOf in src/browser/view/scene-actions.ts, and frame tests are written for the new scene; if not, they stand where the task says. Write the slice so that it holds in both cases.
2. A new action looks in the scene like today's similar one; its own picture comes in project 5 (task 6).
3. New decisions are numbered from D-560; lower numbers are taken by other branches.
4. D-199 is shortened as the document does it for D-416: the list of branch names without a number leaves, only the rule stays. D-416, D-380, D-96, D-145 and D-379 are at the limit of 600 words too.
5. The deliberately-broken-code test (StrykerJS) does not start with the project's settings (description of PR 235); its set of tests is chosen by hand.
6. Node tests may run in the background without asking, one run at a time. The full gate is not run on this computer; CI on the request is enough. Long runs go through run_in_background.
7. Before the full `progression` measurement the orchestrator writes to the human's deputy and waits for a start signal. So make the full measurement and the fixes it asks for (task items 8 and 9) a slice of its own, the last one, after the scene slice, that holds nothing that could be made before it.

## Reading
- The task's *Decisions in play* names the foundation entries. Read each decision it names from foundations/decisions.md (find by heading; read the entry whole), the part-map entries of the touched parts in foundations/part_map.md, the invariants it names in foundations/invariants.md: save-version, understanding-order, simulation-randomness, map-run-repeatability, content-identifiers, icon-credits, instrument-game-agreement, balance-instrument-repeatability, nature-energy-range. Check for further decisions of the touched parts with `.the-way/elements/common/decision_index.py` by the method "Reading the foundation" in .the-way/elements/common/way_of_working.md (write the index under .runs/planner/), D-548 among them.
- Guidelines, each whole where a slice needs it: guidelines/coding.md, coding-content-data.md, coding-simulation-module.md, coding-saved-game.md, coding-browser-module.md, coding-balance-instrument.md, guidelines/testing.md, guidelines/styleguide-browser-view.md (its order-of-work example), src/browser/AGENTS.md, .claude/skills/loop2-balance/SKILL.md.
- The task's *Questions carried to cycle*: check each on the merged state and write the answer in your report and in the slices that need it. Where a difference changes what the game is to do, or a condition of the task says the cycle reports it instead of adding its own (a missing field, a reader that works otherwise), say so plainly in the report: the orchestrator handles it before code.

## Slice classes
The orchestrator runs on Sonnet: `cheaper` is Haiku 5.5, `same` is Sonnet 5.6, `strongest` is Opus 5.6. Set each slice's class by that measure and give the reason where it is not `cheaper`. One order of the task to keep: shortening D-380 is the first step of the cycle, before new refusals.
