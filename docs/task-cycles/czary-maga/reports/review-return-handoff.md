# Handoff — the reviewer of the return step of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report.

## What you review
- The commits of the return step by `review-change` (`.the-way/task-cycle/review/SKILL.md`, read it whole; its section 2 gives how the return step's commits are reviewed: against the task and the foundation entries the return step writes or corrects). You did not make them; you are read-only: you change no tracked file and make no commit.
- The range: base `af247462eec29c0e5c8da8a12973b88c7d1559ca` (the reviewed code), head `4e53fb5ebdc35d33e89c5d8d9ffb8be6aef83761`: `git diff af247462..4e53fb5e` and `git log af247462..4e53fb5e` (two commits: `ef761730` the *Verification* fields of 24 decisions and one clause of D-25, with one comment line of a test; `4e53fb5e` two guideline files). Confirm that `git rev-parse HEAD` is `4e53fb5ebdc35d33e89c5d8d9ffb8be6aef83761`. The worktree: `the task's worktree` (branch `task/czary-maga`); pinned the-way: its `.the-way` (`45802dc2`).
- The return step's report (claims to verify): `.runs/task-cycles/czary-maga/reports/return-step-report.md`, and the handoff it was given: `.runs/task-cycles/czary-maga/reports/return-step-handoff.md` (what it was to compare and correct).
- The frozen task `.runs/task-cycles/czary-maga/task.md` (read whole), the reviewed spec `.runs/task-cycles/czary-maga/spec.md`, the foundation step's report `.runs/task-cycles/czary-maga/reports/foundation-report.md`.
- Your report: `.runs/task-cycles/czary-maga/reports/review-return-report.md`; its first line `PASS <head sha>` or `FAIL <head sha>` (the full sha) or `questions`; findings graded as the method gives, each with file and line, evidence, and for a blocking finding the mark `Contradiction: yes|no`. The report is the input of the cycle's scripts: its name begins with the role; if the harness refuses the write, return it whole as your answer. Return the first line, the path and a one-line check result.
- Trust boundary: yes for the change (the saved game's load, icons): the guideline text about the load's refusals (`guidelines/coding-saved-game.md`, `guidelines/testing.md`) must say what `src/browser/sim/saved-game.ts` does.
- Your directory for working copies: `.runs/review-return/`. `cycle.md` and other record files are not yours to read, except those named here.
- **Never run the product's full gate**: not `npm test`, not `python -B scripts/test.py` with no file argument. The human asked that none starts before a signal. Run only: the foundation check (`python -B .the-way/elements/common/foundation_check.py`), the instruction-files check (`python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings expected) and the single test file the return step touched (`node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs` after `npm run build`).

## Working copies (word for word from the process)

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

## What to check in particular
- Each *Verification* field the return step changed: a part removed from a pair of examples is really held by the test the clause `tests:` names (open the test and the sentence: the claim "a test holds this part" is the claim most likely to be false); a part left in a pair is really held by no test; the decision's binding sentences and rationale unchanged where the return step claims it changed only the *Verification* (compare the diff of each decision); no decision's meaning changed. The 16 decisions beyond the handoff's list (D-25, D-39, D-58, D-121, D-143, D-145, D-177, D-199, D-289, D-290, D-316, D-317, D-318, D-337, D-379, D-380): the same.
- D-451: the return step removed its pair, judging that `renewed` in `src/browser/sim/spells.ts` can only read the main-hand piece (so the chest part is held although `tests/sim/sense-renew.test.mjs` asserts only that a club in the backpack stays untouched): judge the claim against the code and the test; the way rejected and the cost if wrong are in the report.
- D-25's new sentence (the tie rule of „Wyczuj”), marked the cycle's: does it match `src/browser/sim/spells.ts` (`sensed`) and the test; is it a meaning the task gives (*To do* 6)?
- The two guideline edits against the refusals of `src/browser/sim/saved-game.ts` as the final code has them and against the tests' case names (`tests/sim/saved-game-spells-cast.test.mjs`, `tests/sim/saved-game-spells.test.mjs`); the form of neighbouring lines; the instruction-files check.
- The three candidates the return step judged to need no entry (the record's shape with the order of a turn; the bases of the spells in the data; the load's checks of Otulina against skills): is the judgment sound?
- The word rule for the binding sentences of D-379 and D-337 (599 and 600 words) kept.

## What you return
The report as the method gives it (checks you ran with command and exit code, reaches, working copies and their removal, **Unread material:** and **Searches not found or unclear:**, each or `none`).
