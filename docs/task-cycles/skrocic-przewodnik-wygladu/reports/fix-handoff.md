# Handoff — fix of the Minor findings of the whole-change review

You fix the findings of a review in a task cycle of the-way. Your questions go to me (the orchestrator), never to a human.

- Worktree (work from its root, and give every Edit and Write call a path inside it): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Findings file: `reports/review-whole-findings.md` (in `.runs/task-cycles/skrocic-przewodnik-wygladu/`).
- Reviewed head: 958cf598. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md`, items 4, 5 and 8 of *To do* and the acceptance criteria (lines 31-57). Plan: `plan.md` beside it. Its slices kept all *Decision* fields unchanged; finding 2 may need identifiers added to them, which the task allows.
- Also yours to read: `guidelines/styleguide-browser-view.md` at the places of the findings, the decisions they name in `foundations/decisions.md`, and the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` (search it; where you bring a sentence or requirement back, mark its entry there as brought back).
- Finding 3 is about an executor's report, not about a file of the change: answer it, change nothing for it unless you find a comment that is wrong.
- Your directory for working copies: `.runs/fix/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/fix-report.md`, written as a file: it is an input of the cycle's scripts. Do not read `cycle.md` or other agents' handoffs.
- Git: add by path; commit message in English in the repository's form, ending with `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`. No push.
- Checks: `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, and `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` and `... -- npm test -- tests/quality/test_styleguide_length.py`, in the background, with at least 5 GB of memory free. No full gate, no browser.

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
