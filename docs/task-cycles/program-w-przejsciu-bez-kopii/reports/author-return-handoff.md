# Handoff — the return step

## Delegation and boundary

The person who requested this task cycle has delegated intermediate choices to the orchestrator.
Send your questions to the orchestrator, never to the human; return at your boundary and start no
next stage. You are a fresh agent on the same branch (the first author's session ended). Your
stage: **the return step** (step 11 of the cycle), which takes none of the variants of
`make-change`'s table. Commit what the step corrects or writes; do not push and open no request.

- Worktree (your working directory, the repository root):
  `the repository root, the task's worktree`
- Branch: `task/program-w-przejsciu-bez-kopii`; base `f50dd9e3`; head now `b20bcb65`
  (`78f2e831` the change, `b20bcb65` the fix of the Minor findings of its review)
- Method, read whole: `.the-way/task-cycle/change/SKILL.md` (pinned the-way `1c4e3df4`)
- Return step, read whole: `.the-way/task-cycle/skill/return_step.md`, and
  `.the-way/task-cycle/skill/foundation_step.md` with it, since the return step writes as the
  foundation step writes; the `SKILL.md` of an element, at the path `foundation_step.md` gives, when
  you write an entry of that element
- Frozen task, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/task.md`
  (its *Decisions in play* and *Settlements to record* are what the step compares first)
- Reports, read whole: `reports/author-report.md` (the change and its foundation entries),
  `reports/author-fix-report.md` (the fix), under `.runs/task-cycles/program-w-przejsciu-bez-kopii/`
- Report path: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/author-return-report.md`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its
  *Return step* part names the place each settlement went to, as the record's *Return step* gives it.
- Your directory for working copies: `.runs/author-3/`

`cycle.md` and the other files of the cycle's record directory are not yours to read, save the
files named above.

## What stands

- Trust boundary: no. Irreversible operation: no.
- The whole change passed review (`PASS 78f2e831`, then `PASS b20bcb65` for the fix). Its Minor
  findings that stay — M3 (a player's name „X — niezapisane zmiany” can read like the mark) and N1
  (a test builds its second program by hand where `copyProgram` exists) — go to the request's list
  and are not yours to fix. Review findings are no foundation entries.
- The first author wrote the nine decision entries the task names, a pair of examples in D-171, and
  D-384's sentence (meaning the task gives); the fix changed no entry. Compare them with the code of
  head `b20bcb65`, in particular D-166 and D-174 with `showProgram` and `canSwitchTo` as the fix
  left them.

## Checks and the full gate

Do **not** run the full `npm test`: the human requires that the full test gate on this computer
starts only on a signal of their advisor, and the final gate of this cycle is the CI run on the
request. Run the affected focused checks only (the tests that cite a decision you change, ESLint,
Prettier, `python -B .the-way/elements/common/foundation_check.py`,
`python -B .the-way/instruction-files/check_instructions.py`). Dependencies are installed in the
worktree.

## Working copies (copied word for word from the skill of the cycle)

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
