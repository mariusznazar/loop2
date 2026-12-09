# Handoff — the review of correction 1

You are the reviewer of the whole change, resumed (`review-change`, a review of a correction made for the
human's remarks; read `.the-way/task-cycle/review/fix.md` for what it reads and what bounds it). Read-only. Send
questions to the orchestrator.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`. Range to review: `21b2ba7ad2c1fff174bee42fc9738b90f2d7a77d..81eb1dee`
  (two commits: `1aeee49d`, `81eb1dee`); confirm `git rev-parse HEAD` and give the full sha in the first line.
- The remarks the correction binds, word for word (in place of a findings file):
  `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/correction-1-remarks.md`. Only item 2 asks for
  work: (a) Enter in the field "Nazwa programu" saves the name as "Zapisz" does, with a test that fails without the
  fix, and the other name fields of the game checked and made alike; (b) the rule on a value left to the agent
  stands in one place (the styleguide) and `src/browser/AGENTS.md` points to it. Everything else in the remarks
  is "let through" or "accepted" and asks for no change; do not report it as a finding.
- The author's report (claims to verify): `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-correction-report.md`.
- Judge: whether (a) is correct for every way a player confirms a name (Enter in the field, "Zapisz", an empty
  or unchanged name, a name that the game refuses, a text being composed in an input method — `isComposing`
  and key code 229 —, a repeated Enter, focus afterwards, the phone layout) and whether the author's list of the
  other name fields is complete (search the code yourself for every field where a name is typed); whether the new
  tests fail without the fix; whether the new paragraph of D-169 (marked `the cycle's`) says what the code does and
  contradicts no entry or styleguide rule (read D-169 whole with its *Rejected*, and the rules of the styleguide
  for the program list and the name field); whether (b) keeps the meaning of the rule and leaves no second
  statement of it in the repository (search for the old wording in `src/browser/AGENTS.md`, the styleguide and the
  foundation); `python -B .the-way/elements/common/foundation_check.py` and
  `python -B .the-way/instruction-files/check_instructions.py`.
- Grades are yours. Only a new Critical or Important finding blocks; a Minor one is listed and blocks nothing.
- Do not run the full `npm test`; run the focused checks the correction affects (`node --test` of the changed test
  files, ESLint and Prettier on the changed files).
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/review-correction-report.md`, first line
  `PASS <sha>` or `FAIL <sha>`; the report file is the input of the cycle's scripts (`task-cycle/remarks_check.py`
  reads it). Working copies in `.runs/review-correction/`.
- Files of the record other than those named here are not yours to read.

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
