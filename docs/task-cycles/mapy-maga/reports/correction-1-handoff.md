# Handoff — correction 1, for the human's remarks on the request, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `3f71cb2e`, from which your correction's range runs. The branch is the open request https://github.com/mariusznazar/loop2/pull/192; push nothing.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a correction for the human's remarks". Read it whole; read a file it names only when the step or variant that names it comes.
- The remarks, word for word: `reports/correction-1-remarks.md` of the record (`.runs/task-cycles/mapy-maga/reports/correction-1-remarks.md`). They bind.

## What the remarks ask of you

- Item 4, fix: a chosen cell of a pick that is greyed shows that it is chosen, as D-289 says (it shows "as picked and greyed"). Seen by the walk of slice 7 (`reports/executor-7-report.md`, its side observation; `src/browser/styles.css` around lines 662-667), with a test.
- Item 5: the link on the card of a map „Wróć do niego i je zakończ, żeby wysłać postać.”, 283 x 17 px on a phone (`reports/executor-17-report.md`, its walk, side observation). First check whether the exemption of D-396 for a link inside a running sentence covers it. Where it covers it, change nothing there and say so with the evidence, for the request's description; where it does not, make its touch target meet the rule, with a test.
- Minor 1 (N-1): the case in `tests/sim/suppression-reasons.test.mjs` around lines 104-114 works on its own copy of the skill data instead of changing the shared data in place (`reports/fix-whole-review-report.md`, N-1).
- Minor 3 (M-1): both copies of the skill of the balance instrument say in which order the widened maps are measured, as the code does it (`reports/return-review-report.md`, M-1; `balance/progression.mjs`).
- Outside the scope 3: the skill of the balance instrument says how many reference programs the map check runs as the list holds them (29, not 24), in both copies.
- Outside the scope 5: the comment above the test at `tests/view/end-window.test.mjs` around lines 567-569 describes the case the test checks.
- Item 6 (the decisions read in full) belongs to another agent; the other items and findings are let through: change nothing for them.

## Sources

- The frozen task: `.runs/task-cycles/mapy-maga/task.md`.
- Foundation entries, each whole: D-289, D-396, D-327, D-468, D-477 (`foundations/decisions.md`).
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`.
- The skill of the balance instrument: `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`, which stay alike.
- The running game: `.claude/skills/loop2-play/SKILL.md`. A change of a screen is walked in the running game on the computer layout and the phone layout, with screenshots where `ui_check.md` of your method puts them.

## Answers of the two questions at start

- Trust boundary: yes in the task (`src/browser/sim/saved-game.ts`); this correction should touch no boundary file.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/correction-1/`.
- Report: `.runs/task-cycles/mapy-maga/reports/correction-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each remark and what you did, each check's command and exit code, your own-work check, the walk, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Commit your work by path. Return your status, your commits, a one-line check result and the report's path. Finish or stop any background work of your own before you return.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate; a focused test runs with `npm test -- <one file>`. The full gate runs in CI after the day's advisor's signal, which the orchestrator handles.
