# Handoff — slice 6 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 6.
- Worktree (work from its root and commit there, on its branch): .runs/slice-6
- Base of the slice: 095ad10f212676b7b9cb73e984493313caf99242
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-6-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-6/.runs/executor-6/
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

### Slice 6 — The saved game keeps the pace, the farthest tile and the marks

- **Goal:** Raise the version of the saved game by one and let the writer and the strict reader take `journeyPace` of the game and `farthest` and the marks of a journey. The reader refuses a pace that is no pace of a journey, a `farthest` that is no whole number from 0 or lies below the distance of the tile the character stands on, and a mark whose reason no journey can give or whose rule its copy does not hold. The number written here is the next after that of the branch; it becomes 52 when main, which brings 51 of another task, is joined (Choices). `saved-game.test.mjs` and the tests of the reader of older versions may fail until Slice 7, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` until Slice 8. Until this slice the build stops on two type errors of `saved-game.ts` that Slice 3 leaves (the journey’s `farthest` and `ruleFaults`, the game’s `journeyPace`), so no test runs on its base; `fault-marks.test.mjs`, `fault-marks-kept.test.mjs` and the case of `outing.test.mjs` that saves and loads a journey fail with it too and pass again with this slice.
- **Change:** `src/browser/sim/saved-game.ts` ·
  `tests/sim/saved-game-fixture.mjs` ·
  `tests/sim/saved-game-documents.mjs` ·
  `tests/sim/saved-game-journey.test.mjs` ·
  `tests/sim/saved-game-dish.test.mjs` ·
  `tests/sim/saved-game-fight.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/sim/saved-game.ts:140-160` SAVED_GAME_VERSION ·
  `src/browser/sim/saved-game.ts:410-425` PACES ·
  `src/browser/sim/saved-game.ts:590-680` ruleFaults ·
  `src/browser/sim/saved-game.ts:1860-1900` JOURNEY_KEYS ·
  `src/browser/sim/saved-game.ts:2260-2360` journeyOf ·
  `src/browser/sim/saved-game.ts:2660-2860` the reader of the game state ·
  `docs/task-cycles/pierwsza-podroz/task.md:78-78` To do 14 ·
  Foundation entries, row 8 ·
  `src/browser/sim/types.ts:1080-1285` GameJourney, GameState ·
  `foundations/invariants.md:1088-1097` save-version ·
  `foundations/invariants.md:1438-1447` saved-game-reader
- **Model:** same — the strict reader must hold for any document
- **Risk:** trust boundary — the saved game
- **Checks:** `npm test -- tests/sim/saved-game-journey.test.mjs` ·
  `npm test -- tests/sim/saved-game-dish.test.mjs` ·
  `npm test -- tests/sim/saved-game-fight.test.mjs` ·
  `npm test -- tests/sim/saved-game-camp.test.mjs` ·
  `npm test -- tests/sim/fault-marks.test.mjs` ·
  `npm test -- tests/sim/fault-marks-kept.test.mjs` ·
  `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/journey-faults.test.mjs`
- **Depends on:** Slices 3, 4
- **Can run beside:** Slices 5, 11–18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Podróż ma własny przełącznik „1×” i „2×”, a gra pamięta wybór w zapisie. — D-130 (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-130 — D-130 — D-130 (entry)

## Passages of the task that your section names

task.md lines 78-78:

14. **Numer wersji zapisu** rośnie do następnego, bo dochodzą tempo podróży, „Najdalej” i znaki przy jej regułach. Starszy zapis dostaje tempo „1×”; podróż w nim kończy się tak, jak ustala zadanie zapis-podrozy.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-130: foundations/decisions.md:6474-6494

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
