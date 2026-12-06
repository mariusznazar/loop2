# Handoff — foundation entries (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, head 4b5997b2091c0ef478064873d09d4f26f0973be1. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Stage: the agent of the plan's *Foundation entries*. Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole; the `SKILL.md` of an element, at the path `foundation_step.md` gives, when you write an entry of that element. A skill a file names by its name alone is read as a file.
- Boundary: write rows 1 to 23, 27 and 28 of the section *Foundation entries* of the plan, and no other entry, no code, no test; rows 24 to 26 are rows of the product's data that later slices write. Commit your entries on the task branch, by path (`git add <file> ...`, never `-A`), with commit messages in English in the style of the repository's log. No push.
- Frozen task (read whole): `.runs/task-cycles/sciany-drabiny/task.md`. Spec: none.
- Plan: `.runs/task-cycles/sciany-drabiny/plan.md` — read *Foundation entries* (lines 7 to 45) and *Choices* (from line 453 to the end) whole. The plan names the entries and does not word them; keep Choice C23.
- Environment facts of rows 20 and 21: pick the two pages on game-icons.net as Choice C4 gives, read each page, and quote its title with the date you read it. Put no data of this repository or of its owner into a request to that site.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/sprites/**`; the plan reaches `assets/icons/**` and `saved-game.ts` in later slices); irreversible operation none.
- Run `python -B .the-way/elements/common/foundation_check.py` as the method gives (with `--skip-test-citations` where it says so, and once without it so that your report lists the test quotations left to later slices).
- No run of the product's gate (`npm test`).
- Your directory for working copies: `.runs/foundation/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/foundation-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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

## What you read, by the orchestrator's selection

- Foundation: each decision, invariant, environment fact and part-map line your rows change or the plan names beside them, whole: D-438, D-448, D-468, D-477, D-466, D-64, D-187, D-456, D-455, D-481, D-479, D-474, D-121, D-380, D-290, D-363, D-144, D-478, D-459, D-318, D-27, D-291; invariants icon-credits and trip-transfer; `foundations/environment_facts.md` around the facts of game-icons.net (lines 71-77 and 427-432). For each entry you write, search the foundation as `.the-way/elements/common/way_of_working.md` gives.
- `.runs/orchestrator/index.md` — an index of the decisions of the sections the task touches.
- No product code or tests beyond what an entry's *Verification* needs you to name.

## What to return

Your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path. The report holds, for each entry, its meaning sentence in English and in Polish and its mark (`row <n>`, `projected` or `the cycle's`) as `foundation_step.md` gives, every added pair of examples word for word, the places outside the files of your entries that still state what you altered, your checks with command and exit code, **Unread material**, **Searches not found or unclear**, your own-work check and your working copies.
