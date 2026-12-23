# Handoff — the fix of the review of the whole change, second phase (make-change: the fix of a review's findings)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk, head d8277093.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "the fix of a review's findings".
- Findings file: `docs/task-cycles/wlasny-mag-i-wilk/reports/whole-2-findings.md`: two blocking findings and three Minor ones. Fix all five; answer with evidence a finding you hold wrong.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md`. Spec `spec.md` and plan `plan-2.md` beside it.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/fix-whole-2-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/fix-whole-2/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## What to read

- `guidelines/coding.md`, `guidelines/testing.md`; `.the-way/elements/decisions/template.md` ("Verification") and `.claude/skills/the-way-record-decision/SKILL.md` for the changes of D-271, D-539 and D-640.
- For Minor 2: `guidelines/styleguide-browser-view.md`, the section "The screen of a map run", and `.claude/skills/the-way-maintain-styleguide/SKILL.md`.

## Limits

- The human chose both drawings as seen: change no drawing.
- Run no full test gate and no browser; Node tests at most 3 processes, one run at a time; run the focused tests of the files you change, `foundation_check.py`, and `npm test -- tests/quality/test_function_and_file_size.py` (it fails on `tests/png-check.test.mjs:112`, another branch's function: not yours).
- Commit by path, message in English in the form of the repository's commits. Do not push.
