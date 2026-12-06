# Handoff — the return step (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, head 0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add (base of the change 4b5997b2091c0ef478064873d09d4f26f0973be1). The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Stage: the return step, a fresh agent with `make-change`. Methods: `.the-way/task-cycle/change/SKILL.md` (section 1 gives the return step of a planned change), `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole; and the `SKILL.md` of an element, at the path `foundation_step.md` gives, when you write or change an entry of that element.
- Boundary: compare with the code the entries the change wrote or changed, those the task names, those the search of the foundation finds and those your own search finds, and the part map of the touched parts, and correct in this change whatever no longer matches, as `return_step.md` gives. Commit by path (`git add <file>`, never `-A`), English messages in the style of the log, no push. No run of the product's full gate, nor of every test file of a directory one by one; run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`, and the focused tests of a file you change.
- Frozen task, read whole: `.runs/task-cycles/sciany-drabiny/task.md`; plan: `.runs/task-cycles/sciany-drabiny/plan.md` (*Foundation entries*, *Coverage* and *Choices* are yours to read). The range of the change: `git diff 4b5997b2091c0ef478064873d09d4f26f0973be1..0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add`; the commits of the foundation steps and of the slices are in `git log` of that range.
- Foundation reports to start from (`.runs/task-cycles/sciany-drabiny/reports/`): `foundation-report.md` and `foundation-report-2.md` (the entries the foundation step wrote, their marks and meanings), `executor-4-report-2.md`, `executor-7-report-2.md`, `executor-12-report.md` and `executor-17-report.md` (the *Verification* texts and the change of D-388 their agents wrote), `fix-whole-report.md` (the *Verification* of D-188). Your report names, as the record's *Return step* gives it (see below), each entry compared.
- Places already named by reports as stating what the change altered, which you check first and correct where they still do not hold: the *Verification* of D-369 (it says „above the carrying capacity”, foundation-report-2); the *Verification* of D-479 and D-481, which the whole-change review did not check; the *Verification* of the decisions that say „no test holds” of „Wyrzuć”, the slot „Plecy” or the item, as the tests of this change now hold them: D-121, D-290, D-363, D-380, D-455, D-456, D-474, D-484 and D-318; the pairs of examples of decisions this change reworded (D-64, D-121, D-438, D-448, D-455, D-456, D-474, D-477, D-481), where a test now holds a part; the comments and names that state the eight slots, the carrying capacity as the backpack's height, the chain of openers or the old bear's numbers; the skill `loop2-balance` (both copies, byte for byte equal) and the guidelines `coding-balance-instrument.md` and `coding-saved-game.md`. The parameter `capacity` of `pieceList` in `src/browser/sim/saved-game.ts` (about line 771) carries the height: rename it if nothing else of the rename follows.
- Do not change a binding sentence of a decision beyond what the task and the entries already wrote, a map's number or a reference program: those are measured. A choice that binds after the merge goes where the questions of the decisions template give it; no entry is deferred or proposed for later.
- Put no file into the session's scratch directory or the system's temporary directory. Your directory for working copies: `.runs/return/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/return-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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

## What to return

Status, a one-line note, the commits, a one-line check result and the report's path. The report holds, as the record's *Return step* gives its items: the foundation compared with the code (the entries and the part map, and what no longer matched with its correction, or none), decisions written or changed, invariants written or changed, environment facts, glossary terms, part-map changes, projected entries written, rows of *Settlements to record* written (each row's number and the entry, or the place for a row that goes to code or data); the checks with command and exit code; **Own-work check**; **Other places that state what changed**; **Unread material**; **Searches not found or unclear**; the pairs of examples you reword word for word; working copies.
