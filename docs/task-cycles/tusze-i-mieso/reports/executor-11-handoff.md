# Handoff — executor of Slice 11

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 11 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-11-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-11/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 11 — a map run and a character at the camp hold a generator of the dressing

- **Goal:** The chance of „Dokładne cięcie” will be drawn from a generator of its own, so that no other draw moves. Slice 10 gave `random.ts` the stream `dressing`. This slice adds the state `dressingRandom` to a map run and to a character at the camp, made from the same seeds as `cookingRandom` and carried through the same places: the landing of an action on the map and at the camp. The saved game at version 48, which Slice 7 raised and which no server holds yet, reads and writes it; a game carried from an older version starts it as it starts the generator of the cooking. The new numbers stand in the full document of the test. Nothing draws from it before Slice 13.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/run.ts` · `src/browser/sim/camp-state.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields-fixture.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs:1770-1850` the map run of the full document · `tests/sim/saved-game-fixture.mjs:2430-2525` the characters at the camp of the full document · `docs/task-cycles/tusze-i-mieso/task.md:47-50` To do, 5 · `docs/task-cycles/tusze-i-mieso/task.md:64-64` To do, 12 · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:1088-1096` save-version
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** written first, failing: the full document with the new number, in `tests/sim/saved-game-fixture.mjs`, which the reader of the base refuses; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/random.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/carried-fields-47.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/saved-game-camp.test.mjs`; `npm test -- tests/sim/camp-landing.test.mjs`; `npm test -- tests/sim/loop.test.mjs`
- **Depends on:** Slices 7 and 10

## Rows of the plan's *Foundation entries* that your section names

none

## Passages of the task that your *Read* names

### task.md:47-50 To do, 5

5. **Drzewo „Oprawianie”**, umiejętność tylko kucharza. Rośnie o 1 od każdej skończonej czynności „Opraw”, bez względu na liczbę sztuk. Progi 2, 5, 10, 17 dają 4 punkty, a całe drzewo kosztuje 6, czyli punkty kupują 67%.
   - Od poziomu 1 „Szybkie oprawianie”, ceny 1, 1, 1: −4 minuty oprawiania na stopień.
   - Od poziomu 2 „Dokładne cięcie”, ceny 1, 2: +15 punktów procentowych szansy na jedną sztukę mięsa więcej, losowanej raz na oprawienie, z własnego generatora.
   - Dodatkowa sztuka, na którą nie ma miejsca, przepada bez wpisu w kronice, jak nadmiarowa porcja przy gotowaniu.
### task.md:64-64 To do, 12

12. **Zapis gry i numery.** Nowe rzeczy, umiejętność i generator wchodzą do nowej wersji zapisu: pierwszej wolnej na `main`, a walka bierze 47. Nowe decyzje biorą numery od D-1310 do D-1329.

## Copied word for word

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
