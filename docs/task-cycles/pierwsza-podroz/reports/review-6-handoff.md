# Handoff — slice 6 (reviewer)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval. Read-only: commit nothing, push nothing.

- You make: the review of one slice — Slice 6, whose *Risk* names a trust boundary.
- Method: .the-way/task-cycle/review/SKILL.md (`review-change`). Read it whole.
- Range: base 095ad10f2, head 442ee1383. Read it with `git diff 095ad10f2..442ee1383`. The task worktree (the task's worktree) has moved on by later merges, so the head you were given is in its history and is not its HEAD; this is expected, ask nothing about it. To run a check on the reviewed state, make a detached worktree at the head in .runs/review-6/ with a `node_modules` junction to the task worktree's `node_modules`, and remove the junction with `cmd /c rmdir` before the worktree; never delete recursively through it.
- Executor's report (claims to verify): docs/task-cycles/pierwsza-podroz/reports/executor-6-report.md
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md. Plan: docs/task-cycles/pierwsza-podroz/plan.md.
- Also: none
- Report: docs/task-cycles/pierwsza-podroz/reports/review-6-report.md; its first line is PASS or FAIL.
- Limits of this computer: focused test files only, never the whole `npm test`, `tests/sim` or `tests/view`; 5 GB free before tests, at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`); larger packs only through `python .runs/heavy/heavy.py -- <command>`. No browser.

The selection below is the one the executor got; lines about its own worktree and commits do not apply to you.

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
