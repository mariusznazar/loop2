# Handoff — the review of the whole change

## Delegation and boundary

The person who requested this task cycle has delegated intermediate choices to the orchestrator.
Send your questions to the orchestrator, never to the human; return at your boundary and start no
next stage. Your stage: **the review of the whole change** (`review-change`), read-only. You made
none of the change.

- Worktree (your working directory, the repository root):
  `the repository root, the task's worktree`
- Branch: `task/program-w-przejsciu-bez-kopii`; range to review: `f50dd9e3..78f2e831` (one commit by
  the one author; no slice, no plan, no spec; no review of a slice stood before this one)
- Method, read whole: `.the-way/task-cycle/review/SKILL.md` (pinned the-way `1c4e3df4`); its
  `whole_change.md` and any other file it names, when the step that names it comes
- Frozen task, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/task.md`
- Author's report, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/author-report.md`
- You select your own foundation entries and guidelines by the parts of the change (the product's
  `AGENTS.md` names the guidelines; the part map is `foundations/part_map.md`)
- Report path: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/review-whole-report.md`.
  The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/review-whole/`

`cycle.md` and the other files of the cycle's record directory are not yours to read, save the
files named above.

## Answers of the start

- Trust boundary: no.
- Irreversible operation: no.
- The task moved no pin; no earlier-failing check is carried.

## Checks and the full gate

Do **not** run the full `npm test`: the human requires that the full test gate on this computer
starts only on a signal of their advisor, and the final gate of this cycle is the CI run on the
request. Run focused checks only (the Node test files the change touches, ESLint, Prettier,
`python -B .the-way/elements/common/foundation_check.py`,
`python -B .the-way/instruction-files/check_instructions.py`, the invariant tests the change
bears on). A fresh worktree's dependencies are installed (`npm ci` ran there).

## Points the orchestrator wants judged (they do not narrow your review)

- The author settled a consequence on the orchestrator's answer (cycle question Q1): on the screen of
  a map run „Zmień nazwę” and „Usuń” no longer reach the program the character plays; both stay on the
  screen Programy. The task's *To do* 1 says the first position behaves „jak dziś wybór „Kopia w
  przejściu””, where today both buttons are hidden. Judge whether the change meets the task there.
- The author added D-384's sentence about the first program of the list being the one played and
  deleted from the screen of a map run; the author says it carries meaning the task gives, not a new
  choice. Judge it against the task's *Settlements to record* and *Decisions in play*.
- The author changed a test helper (`pick` in `tests/view/program-panel.test.mjs`) so that it
  refuses a value the list does not offer, and rewrote cases that picked „another” program that was
  in fact the played one. Judge that no test now passes vacuously and no requirement lost its test.
- Every way by which the panel of the map-run screen can come to show the played program as a saved
  one, not only the list's options (the task's *To do* 1).
- No word of the game calls the program the character plays „kopia”.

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
