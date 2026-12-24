# Handoff — executor of slice 14

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary-wpisy`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 14 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-14-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-14/`.
- Memory: run Node tests with at most 3 processes (`--test-concurrency=3`, Stryker `--concurrency 3`); before a whole test directory, a mutation run or a browser, check free memory and, below 6 GB, wait in the background, checking every minute; a background command killed for lack of memory is no test failure — run it again later.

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

## Notes of the orchestrator

- Your worktree is a side worktree at 7d58576c (this task merged with a433af13 of the task `wytwarzanie-rzemieslnika`, which holds `main`, plus foundation stage 4, row 24), on its own branch; the orchestrator brings your commits to the task branch. `node_modules` is installed.
- The merge into `main` that your *Goal* and *Depends on* name has not happened: the day advisor, who answers for the human, decided that slices 14–16 do not wait for it.
- The report of stage 4, `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/foundation4-report.md`, names each test line that quotes an old sentence.
- All Node tests of the merged state run in the background in the task worktree and the fight calculation of slice 15 may run too: run focused test files only, one at a time.
- Red before your change, from the unfinished end of the other task: measure on your base what you do not change.

## Your section of the plan (word for word)

### Slice 14 — the counts and the shared texts agree with the merged state

- **Goal:** The two quotations of D-290 at `tests/view/repair-pick.test.mjs` lines 75 and 139 follow its changed sentence (report of slice 12). Two Minor findings of the review of slice 8 are closed: the comment of `completedUnderstanding` in `src/browser/sim/completed-understanding.ts` names an attack of any creature among the events that add entries (D-548), and in `tests/sim/completed-understanding.test.mjs` the case of the bear without the wolf also holds the two spell trees and that nothing else is added, and the case of no creature looks at every entry of the set of combat. The names and comments that count six spells, spell trees or three spells of combat in `tests/sim/suppression-effects.test.mjs`, `tests/sim/saved-game-suppression.test.mjs` and `tests/sim/spells-actions.test.mjs` count them as they stand. Stage 4; waits until `wytwarzanie-rzemieslnika` is merged into `main` and `main` into this branch. The number of character skills and of branches, counted from the merged data (this task adds two and six; expected twenty and sixty-three), stands right in every test and comment that gives it, the quotations of D-495 among them. The slice compares the merged state with *Questions carried to cycle* and names each difference that changes what the game does: whether only `ruleSigns` counts the reasons on screens, for the fight before its first turn; whether `fullUnderstanding` takes every action and the instrument measures a mage; whether the document of the older version kept by slice 5 is still what that version writes in the end, and is put right where not; whether the models of the three new reference programs changed; whether the trees stand as shared, craftsman's, mage's, the two new ones last. It names each decision over 600 binding words and each file over 800 lines, for the orchestrator. A test of the merged state that lists actions, skills or events by hand and fails for this task's content is repaired where it stands in *Change*, and named otherwise.
- **Change:** `tests/view/repair-pick.test.mjs` · `src/browser/sim/completed-understanding.ts` · `tests/sim/completed-understanding.test.mjs` · `tests/sim/suppression-effects.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `tests/sim/spells-actions.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/spells-data.test.mjs` · `tests/sim/tending.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/view/character-skills.test.mjs` · `tests/view/spell-trees.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:265-265` Context, the numbers of skills and branches · `.runs/task-cycles/skutki-w-walce-i-czary/task.md:291-339` Questions carried to cycle · Foundation entries, row 24 · `tests/sim/data.test.mjs:1700-1760` the curves · `foundations/invariants.md:1447-1455` function-and-file-size
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/spells-data.test.mjs` · `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -i "eighteen\s+(character\s+skills|trees)|fifty-seven\s+branches"` prints nothing · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Slice 10 · Slice 12 · Slice 13 · the merge of `main` with `wytwarzanie-rzemieslnika` · Foundation entries, row 24

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 24 — 24. The numbers of skills and branches: D-495 (title, sentence, *Verification*), D-379 and D-479 (*Verification*), D-199 and D-416 (*Rationale*, *Rejected*) — D-495, D-379, D-479, D-199, D-416
