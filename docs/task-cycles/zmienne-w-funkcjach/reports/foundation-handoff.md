# Handoff — foundation entries

Your stage: the foundation step of this task's cycle, before Slice 1. The person who requested the cycle has delegated intermediate choices to the orchestrator; you never ask the human.

- Worktree (work from its root): .runs/worktrees/zmienne-w-funkcjach
- Read .the-way/task-cycle/skill/foundation_step.md whole and follow it; read the SKILL.md of an element (under .the-way/elements/) when you write an entry of that element.
- Entries to write: every row of "## Foundation entries" in .runs/task-cycles/zmienne-w-funkcjach/plan.md except rows 3 and 22 (invariants, written by Slice 1 and Slice 7 with their tests). Write no invariant and no code.
- Read in the plan: its "## Foundation entries" and "## Choices" tables, and the Goal of each slice named in the column "What depends on it" where a row needs it.
- Frozen task (the words of the rows, the answered questions, the decisions in play): .runs/task-cycles/zmienne-w-funkcjach/task.md
- New decisions take numbers D-1200 to D-1219, in the order the plan gives them. The glossary term is „zmienna”; never „puste miejsce” in an entry. The mockups show a limit of three; the limit is ten.
- Present tests quote sentences of decisions (lines `decision:`), for example of D-1142. Keep those sentences, or change the quotation in the same commit; run python -B .the-way/elements/common/foundation_check.py before you commit.
- Trust boundary of the task: the saved game and program-check.ts.
- Spec: none. Base: 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6.
- Commit on the task branch by path (git add <paths>), message in English in the form of the repository's commits. Do not push.
- Report path (write it as a file; the cycle's scripts read it): .runs/task-cycles/zmienne-w-funkcjach/reports/foundation-report.md
- Do not read .runs/task-cycles/zmienne-w-funkcjach/cycle.md or other agents' handoffs and reports.
- Your directory for working copies: .runs/foundation/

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

## Limits of this computer (from the human, bind every agent)

- Before every test run and every build check that at least 5 GB of memory are free. Run tests in 2 processes.
- Wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only with the one test that must catch it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser: one at a time on this computer, with at least 6 GB free, headless.
- Other sessions work on this computer and repository: a fight with announced attacks changes `types.ts`, `program-check.ts` and the save version on its own branch; do not touch other worktrees.
- Model ceiling: opus. Naming in game texts, decisions and glossary: „zmienna”, never „puste miejsce”.
