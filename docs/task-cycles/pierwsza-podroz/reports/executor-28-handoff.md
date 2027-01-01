# Handoff — slice 28 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 28.
- Worktree (work from its root and commit there, on its branch): .runs/slice-28
- Base of the slice: 7d7c94f3c76fa0f46b5afc888e6d582aefc33fae
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-28-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-28/.runs/executor-28/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 28 — „Wyczuj” stays open in a journey

- **Goal:** In a journey „Wyczuj — {rzecz}” can be picked for every thing that is not yet seen, with the same note „nie ma go w odkrytym świecie”, and is not greyed, since the spell reveals the nearest unrevealed tile the thing lies on. „Przywołaj” and every other action stay greyed as they are, and nothing changes on a map. No sign at the rule itself — the reasons of a pick, the signs of the rule rows and of „Teraz / Potem” — says of „Wyczuj” on a thing not yet seen that the rule is certain not to run. This is the answer of the day's advisor of 2027-01-01, given in Mariusz's name and not confirmed by him. Write it as one sentence of the foundation where D-310 speaks of the note, or as a new decision D-1477 where D-310 has no room, by `.the-way/elements/decisions/skill/SKILL.md`.
- **Change:** `src/browser/view/rule-picks.ts` ·
  `src/browser/view/function-picks.ts` ·
  `tests/view/journey-picks.test.mjs` ·
  `foundations/decisions.md`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md`
- **Model:** same — one rule of a journey, read in several places
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-picks.test.mjs` ·
  `npm test -- tests/view/rule-picks.test.mjs` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15
- **Can run beside:** Slices 6, 11, 13

## Passages of the task that your section names

none

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-310: foundations/decisions.md:12924-12967
- D-1477: no entry in the log of this worktree yet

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
