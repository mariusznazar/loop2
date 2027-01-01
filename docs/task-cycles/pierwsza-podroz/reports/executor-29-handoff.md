# Handoff — slice 29 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 29.
- Worktree (work from its root and commit there, on its branch): .runs/slice-29
- Base of the slice: b5cc5274f70a1dda47ddff636ce352adc954f1f1
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-29-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-29/.runs/executor-29/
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

### Slice 29 — the failures of the first CI run
- **Goal:** CI run 53086697446 on 6b8cc0fbd is red for four causes; each is a gap between earlier slices. (1) `tests/view/headquarters-screen.test.mjs` and `tests/view/tutorial-paths.test.mjs`: their stand-in lists of screen kinds lack `journeyPage` and `journey` (Slice 9); the `MockTimers is already enabled` failures follow from the first. (2) `tests/sim/rules.test.mjs` S1 reads the local name `from` in `landTemperatures` of `src/browser/sim/data/lands.ts` with the string after it as an import: rename the local. (3) `tests/view/rule-editor.test.mjs`, „the editing of the copy says…”: `rule-panel.tsx` gives `copy && mapRun(state) !== null`, which drops the sentence for a panel whose state holds no run; drop it only where a journey stands in the place of the map run (`journeyIn`). (4) `tests/balance/fingerprint.test.mjs`, the judged list of reads of the whole table of maps: Slice 2 changed the line of `program-check.js`; read D-981, judge that read for a journey, and update the judged line with its reason, or write the code in the judged form if the judgement does not hold.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `tests/view/tutorial-paths.test.mjs` · `src/browser/sim/data/lands.ts` · `src/browser/view/rule-panel.tsx` · `tests/balance/fingerprint.test.mjs` · `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- <file>` for each of the five test files named, and `tests/view/journey-program.test.mjs`.
- **Risk:** trust boundary no.

## Passages of the task that your section names

none

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-981: foundations/decisions.md:16123-16134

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
