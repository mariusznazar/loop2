# Handoff — the fix of the review of the whole change (`make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`, head `aa9188df`. Work from its root. No other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „the fix of a review's findings”; then `.the-way/task-cycle/change/fix.md`, and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where you change what a user sees). Foundation entries are written by the element's `SKILL.md`, read as files, as `.the-way/task-cycle/skill/foundation_step.md` gives.
- Findings file: `reports/whole-findings.md` (`.runs/task-cycles/mapy/reports/whole-findings.md`): the blocking findings and the Minor findings within the task, in the reviewer's words, with the orchestrator's notes at its end. The reviewer's full report: `.runs/task-cycles/mapy/reports/review-whole-report.md`.
- Frozen task: `.runs/task-cycles/mapy/task.md`; plan: `.runs/task-cycles/mapy/plan.md` (the parts your fixes touch). The executors' reports under `.runs/task-cycles/mapy/reports/` are yours to read where a finding names one.
- Trust boundary: yes for the cycle (`assets/sprites/**`, `assets/icons/**`, `screen-address.ts`, `judging-cache.ts`); your fixes are not to change those files or their checks unless a finding names them. Irreversible operation: no.
- Commits after `aa9188df` by path, messages in English in the style of the log, tests first where behaviour changes; never force-push.
- Your directory for working copies: `.runs/fix-whole/`. Report: `.runs/task-cycles/mapy/reports/fix-whole-report.md` (the input of the cycle's scripts; name it exactly so), with for each finding what you did or your evidence, the checks with commands and exit codes, the sections **Unread material**, **Searches not found or unclear**, **Other places that state what changed**, **Defects left uncorrected** and the own-work check, and, for B2 and any finding you cannot fix without the human, the question written for the human: the ways open and what each costs.
- The product's full gate (`npm test` with no file argument, CI, `task-cycle/gate_times.py`) is held back until the day advisor's start signal: do not run it. Focused checks and a walk in a real browser are not held back.
- The outside sources: mockup M `the file mapy.html in the author's private notes`, the notes of the agreed look beside it; the definition `...\(P) Loop\definicja_projektu_4_loop2.md`. Screenshots go to the public screenshots repository on the branch `loop2/mapy`; the record holds addresses only.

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

## The foundation entries the findings name (ranges in the worktree at `aa9188df`)

- D-439: `foundations/decisions.md:13989-14027`
- D-287: `foundations/decisions.md:11937-12018`
- D-329: `foundations/decisions.md:11578-11602`
- D-327: `foundations/decisions.md:11539-11557`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`
- D-274: `foundations/decisions.md:5544-5574`
- D-499: `foundations/decisions.md:5702-5720`
- D-43: `foundations/decisions.md:5214-5228`
- D-463: `foundations/decisions.md:14334-14362`
- D-39: `foundations/decisions.md:5126-5154`
- D-149: `foundations/decisions.md:6214-6228`
- D-44: `foundations/decisions.md:5229-5251`
- D-272: `foundations/decisions.md:5450-5510`

## Reading

`AGENTS.md`, `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, and the passages of `guidelines/styleguide-browser-view.md` the findings name (the rule „The screen Mapy” whole where your fix touches the screen).
