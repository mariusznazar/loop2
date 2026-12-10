# Handoff: correction 1 for the human's remarks

You are the agent of a correction in a task cycle of the-way on the product loop2. The remarks bind. The person who requested this cycle has delegated intermediate choices to the orchestrator; no choice of the orchestrator is that person's approval.

- Worktree: the task's worktree, branch `task/warunki-i-laczniki-regul`, head 1c39bdd2; the task's base is 2db16d16. The request is open: https://github.com/mariusznazar/loop2/pull/211. Dependencies are installed; Ruff is `.runs/quality-venv/Scripts/ruff.exe`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`. The cycle's reports lie beside it in `reports/`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a correction for the human's remarks".
- Remarks: `reports/correction-1-remarks.md`, the human's words (given by the day advisor in the name of the human). To fix: items 3 and 4. Items 1 and 2 are let through and 6 to 9 accepted: nothing to do. Item 5 is another agent's reading, not yours.
- The items by the request's words (the request is `.runs/task-cycles/warunki-i-laczniki-regul/request.md`): item 3 — a bracket that holds the whole condition cannot be taken off; take way (a): „Usuń nawias” takes off only the parentheses, keeping the rows, in this one case (`reports/author-fix-report.md`, "Minor 7", gives the way and what it changes: D-288, the styleguide rule of the window, the tests). Item 4 — two things on the screen of a map run, outside the task but asked for in this request: the tutorial hint covers the header of the first rule group, and at 360 px a text of the world area is wider than its box (the walks that saw them are in `reports/executor-9-report.md` and `reports/executor-11-report.md`; search the other walk reports too). Fix both; show each before and after on a screenshot.
- Foundation: where a fix changes what an entry states, write it through its element's `SKILL.md` as `.the-way/task-cycle/skill/foundation_step.md` gives, which you read as a file; mark each `the cycle's` in your report with its meaning in English and Polish and the words the request shows. D-288 and D-40 hold binding sentences near the limit of words (WAY-05): the foundation check reports it. A fix that would need another answer than a decision gives, beyond what the remarks carry, returns as a question.
- Screenshots: the repository `mariusznazar/screenshots`, directory `loop2/warunki-i-laczniki-regul/`, branch `loop2/warunki-i-laczniki-regul`, as D-418 and D-419 give; it is public: no screenshot shows an address, a name or a note of a real person. "Before" is the code of 1c39bdd2. Run the game by `.claude/skills/loop2-play/SKILL.md`.
- Checks: never run `npm test` without a file (the whole gate) nor the full `progression` measurement; one test file as `npm test -- <file>`. `foundation_check.py` reads only files git tracks: run it after your commit. Commit on the branch; do not push.
- Your directory for working copies: `.runs/correction/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/correction-1-report.md`, written as a file, with each remark as made and how it was met, the screenshot links, `Own-work check`, `Unread material`, `Searches not found or unclear`, `Other places that state what changed` and `Defects left uncorrected`. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` is not yours to read.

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
