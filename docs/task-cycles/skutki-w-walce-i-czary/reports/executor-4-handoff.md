# Handoff — executor of slice 4

You make one slice of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree, read whole; your variant: "a slice, or the retry of a slice".
- Stage: slice 4 of the plan and nothing beyond it. Commit your work by path.
- Frozen task: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`; plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` (do not open the plan; your section is copied below).
- Orchestrator's answers: trust boundary of the cycle — the saved game and the carrying files of `simulation`; irreversible operation — none; no open design choice.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-4-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/executor-4/`.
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

- Current ranges of entries in `foundations/decisions.md` after the merge of part 31 of the other task (7cf6e1e4); where they differ from the plan's, these hold: D-213 702-791, D-425 914-931, D-206 4033-4101, D-548 4580-4594, D-416 5107-5130, D-438 6706-6725, D-140 7600-7675, D-143 7732-7755, D-144 7757-7826, D-147 7924-7982, D-150 8001-8019, D-580 8084-8108, D-177 8163-8211, D-195 8331-8343, D-199 8397-8465, D-379 8556-8606, D-479 8608-8630, D-493 8688-8703, D-495 8721-8737, D-496 8739-8752, D-497 8754-8770, D-498 8772-8785, D-120 8896-8937, D-121 8939-9052, D-128 9222-9278, D-487 9328-9343, D-249 10915-10941, D-290 11433-11466, D-309 11641-11680. The merge changed code and tests too, so find a named place by search, not by a line range.
- Part 31 of the other task is merged into the branch (7cf6e1e4), so your slice starts on the merged files; `data/skills.ts` holds the craftsman's trees.
- Another agent writes the foundation entries of stage 2 in another worktree; row 7 (D-444) was written in stage 1.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate. Tests of `tests/view` and `tests/balance` may be red from parts 32 to 39 of the other task, which are not made yet; a test that is red on your slice's base too is not your failure.

## Your section of the plan (word for word)

### Slice 4 — the kinds of a branch's effect and the units of its value stand in a file of their own

- **Goal:** Stage 2; waits for the merge of part 31 of `wytwarzanie-rzemieslnika` into this branch. A move with no change of behaviour: the type `BranchEffect`, the type `UnitForms` and the constants of units (`DAMAGE_UNIT` and its neighbours) leave `src/browser/sim/data/skills.ts` for the new `src/browser/sim/data/branch-effects.ts`, so that the file of trees and branches has room for two trees and six branches under the 800 lines of D-425. What a branch can do and how its value is counted changes with the engine and the previews; the trees and branches change with the content. `skills.ts` uses the new file and the new file uses nothing of `skills.ts`; neither re-exports the other's definitions; every import points at the new place. The new file joins the table of files of its kind in `guidelines/coding-content-data.md`. Besides: the comments at `instrumental` in `src/browser/sim/data/items.ts` and `src/browser/sim/data/resources.ts` say „no sentence writes it yet”; the paragraph of a fight writes it since slice 3, and both comments say so.
- **Change:** `src/browser/sim/data/branch-effects.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/spells.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/resources.ts` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `foundations/decisions.md:914-931` D-425 · `foundations/invariants.md:1447-1455` function-and-file-size · Foundation entries, row 7
- **Model:** same — the human accepts a higher cost for speed, and a failed slice costs a second dispatch
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/knowledge-trees.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 3 · the merge of part 31 of `wytwarzanie-rzemieslnika`

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — 7. D-444, *Rationale* alone: a sentence now writes the instrumental — D-444
