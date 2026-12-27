# Handoff — the author of the whole change, task nieobecnosc-razem

The person who requested this cycle delegated the intermediate choices to the orchestrator. Never present an answer as that person's approval.

- Worktree (work from its root, never cd to the main checkout): the task's worktree
- Branch: task/nieobecnosc-razem. Base commit: 7f5d665880ca9d8818600aa72b07c5dc7f5e9719
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". For the foundation step also read .the-way/task-cycle/skill/foundation_step.md, and each element SKILL.md when you write an entry of it. No skill tool: read methods as files.
- Frozen task (read whole): .runs/task-cycles/nieobecnosc-razem/task.md. No spec, no plan.
- Cycle answers: no trust boundary is touched; no irreversible operation. No open design choice: the way of computing is yours to make; name it in the report. The "końcami" probe in the task's Context is a hint, not an order; its scripts lie at .runs/project-refinement/nieobecnosc-razem/ (read only, never commit them).
- Directory for your working copies: .runs/author/
- Report path: .runs/task-cycles/nieobecnosc-razem/reports/author-report.md. That file is an input of the cycle's script task-cycle/remarks_check.py, so write it as a file. The other files of the record directory (cycle.md, handoffs) are not yours to read.
- Projected entries and definition text: the task's "Decisions in play" and "Settlements to record" carry them.

## What to read

- Decisions (whole): D-240, D-242, D-246, D-247, D-190; and D-04, D-206, D-239 as far as your work leans on them. Select further by .the-way/elements/common/way_of_working.md "Reading the foundation" only when you write an entry.
- Invariants: catch-up-state, catch-up-minutes, catch-up-death-moment, minute-span-split, loop-practice-payment, trip-transfer, instrument-game-agreement.
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-simulation-module.md, guidelines/testing.md. Before changing a file of browser-view (e.g. src/browser/view/clock.ts) also guidelines/coding-browser-module.md and guidelines/styleguide-browser-view.md. Read src/browser/AGENTS.md. If you run the game in a browser: .claude/skills/loop2-play/SKILL.md. For the balance instrument: .claude/skills/loop2-balance/SKILL.md (no map changes, so no short check of maps).

## Measurements the task asks for (To do 4, acceptance criteria)

The request description needs them, so give them in your report as ready tables, with the description of the starting state (the same before and after), the method, the machine's Node version and the commands: catch-up in Node for 1, 3, 12 characters after 8 h, 1, 7, 30 days, before (build of the base commit) and after, on forestBest and forestDeepBest, median of 5, with the number of loops that reached the end and the sum of counted character minutes; as information with no limit: the catch-up time in a headless browser with a slowed CPU (state the slowdown) and the time of 12 loops that never stop for 30 days; the time of an ordinary open-game reading (at most one loop minute) before and after. Limit: 12 characters after 30 days at most 5 s in Node on both maps; if you cannot meet it, return with the measurement and the question, do not raise the limit. Also show that the balance instrument's `loop` and `campaign` modes give identical output before and after on the same seeds and flags. Keep the measuring scripts and inputs beside your report in reports/ (they are not committed to the product).

## Parallel work (the task's "Praca obok pieca")

Another cycle (the furnace task) runs beside this one. Do not change the shape of the saved game, do not raise SAVED_GAME_VERSION, do not tidy types.ts, saved-game.ts or run.ts. If a new saved field seems necessary, return `blocked` with the question before raising anything. In foundations/invariants.md change only catch-up-state.

## This computer (the human's rules for this cycle)

- Before every test run or build check that at least 5 GB of memory is free. Run tests in 6 processes when at least 10 GB is free (then use heavy.py --free 10), otherwise in 2.
- tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: python .runs/heavy/heavy.py [--free 10] -- <command>. Wait for the result with a loop that checks for it, not with a fixed sleep.
- Do not run the full gate (the whole `npm test`) locally; CI on the pull request covers it. Run the focused checks of your change.
- Take time measurements when the queue of heavy.py is empty (no entries of live processes in .runs/heavy/line and run).
- One browser at a time, headless, with at least 6 GB free.

## Working copies (word for word from the cycle's skill)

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
