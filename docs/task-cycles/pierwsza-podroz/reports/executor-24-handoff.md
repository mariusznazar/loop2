# Handoff — slice 24 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 24.
- Worktree (work from its root and commit there, on its branch): .runs/slice-24
- Base of the slice: d576b64dd (slice 22, the screen of a journey, is merged into it)
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-24-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-24/.runs/executor-24/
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

### Slice 24 — The type of the game state admits the shown journey and a closed journey cannot start

- **Goal:** `run` of the type of a game state becomes `ShownRun | null`, as the screens have read it since Slice 2, and the functions of the simulation that need a map run take it by `mapRun`, so that code written later that reads a map of a journey does not compile. `startJourney` refuses, as a send on a closed map does, while the journeys are not open; the fixture of the journeys solves the opening map. The type check names no error in any file. `journeyRestartMissing` of `end-window-lines.ts` repeats the holder rule and the height at the camp of `restartJourney` and `teamAndHolderAtRestart`: merge it into one function of the simulation in `journey.ts` that says what a restart misses, and have the view call it. The stand-in list of screen kinds of `registryOn` in `tests/view/headquarters-screen.test.mjs` takes `journeyPage` and `journey`: six cases fail since Slice 9.
- **Change:** `tests/view/headquarters-screen.test.mjs` · `src/browser/view/end-window-lines.ts` · `src/browser/sim/types.ts` ·
  `src/browser/sim/outing.ts` ·
  `src/browser/sim/game.ts` ·
  `src/browser/sim/programs.ts` ·
  `src/browser/sim/function-acts.ts` ·
  `src/browser/sim/hints.ts` ·
  `src/browser/sim/journey.ts` ·
  `src/browser/sim/tutorial.ts` ·
  `tests/sim/journey-fixture.mjs` ·
  `tests/sim/journey-opening.test.mjs`
- **Read:** `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsza-podroz/task.md:25-29` To do 1 ·
  Foundation entries, the row of D-1471
- **Model:** same — the change of one type reaches every file that reads a run
- **Risk:** none
- **Checks:** `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/invariants/test_simulation_type_check.py` ·
  `npm test -- tests/sim/journey-opening.test.mjs` ·
  `npm test -- tests/sim/journey-run.test.mjs` ·
  `npm test -- tests/sim/journey-beside.test.mjs` ·
  `npm test -- tests/sim/outing.test.mjs` ·
  `npm test -- tests/sim/tutorial.test.mjs` ·
  `npm test -- tests/view/journey-page.test.mjs` ·
  `npm test -- tests/view/journey-clock.test.mjs` ·
  `npx tsc -p tsconfig.browser.json --noEmit` ends with no error
- **Depends on:** Slices 7, 8, 10, 20, 22, 23
- **Can run beside:** none

## Passages of the task that your section names

task.md lines 25-29:

1. **Otwarcie podróży.** Podróże otwiera rozwiązanie mapy „Las — głębiej”, dla całej drużyny.
   - W tej samej chwili gracz poznaje czynność „Idź — obóz”; okno po rozwiązaniu mapy wymienia ją jak każde odkrycie z tej minuty. Kto ma tę mapę już rozwiązaną, poznaje ją przy wczytaniu gry.
   - Kto ma tę mapę rozwiązaną, ten czynność zna, także po wyzerowaniu samych „Odkryć”. Wyzerowanie „Map” zamyka podróże do ponownego rozwiązania mapy, a czynność zostaje poznana.
   - Okno po rozwiązaniu „Las — głębiej” ma przycisk „Otwarte: podróż →”, pierwszy przed przyciskami otwartych map. Prowadzi na stronę podróży i o niezapisane zmiany programu pyta tak jak tamte. Stoi tylko po rozwiązaniu, które podróże otworzyło.
   - Osobnego okna samouczka nie ma.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-1471: foundations/decisions.md:17674-17688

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
