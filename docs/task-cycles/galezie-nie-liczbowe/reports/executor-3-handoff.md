# Handoff: executor of Slice 3

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: faa9efc4. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-3-report.md`
Your directory for working copies: `.runs/executor-3/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 3 — the row of an action can narrow the targets its property gives

- **Goal:** A verb with an item as the target may ask, beside its property, that the item is kept piece by piece, and a verb with a resource as the target may ask that the thing is food; both are optional marks of the action's row, read in `src/browser/sim/action-targets.ts` through `keptPieceByPiece` of `src/browser/sim/pieces.ts` and the property of food of the item. No action of the game carries either mark yet, so nothing a player sees changes. The failing tests to start from, on rows laid over the data in the test as the present ones for „Ucisk” do: with the first mark a weapon counted by number is no target and one kept in pieces is; with the second a food of the map is a target and a stick is not.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/action-targets.ts` · `tests/sim/action-targets.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:241-241` To do, point 14, the targets · `.runs/task-cycles/galezie-nie-liczbowe/task.md:281-281` To do, point 15, the targets · `src/browser/sim/pieces.ts` · `foundations/decisions.md:9861-9881` D-443
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/action-targets.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-443: `foundations/decisions.md:10026-10047`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:241-241 — To do, point 14, the targets

   - Cele: każda broń, którą gra trzyma w egzemplarzach — tłuk, kamienny nóż, nóż z kła, włócznia. Patykiem rzucić się nie da: wynika to z tej samej reguły, bo patyk gra liczy w sztukach. Nowego znaku w danych przedmiotów nie trzeba, ale lista celów czynności bierze dziś jedną własność z wiersza przedmiotu (`itemTargets` w `src/browser/sim/action-targets.ts`), a własność broni ma i patyk; dla „Rzuć” dochodzi tam drugi warunek, trzymanie w egzemplarzach (`keptPieceByPiece` w `src/browser/sim/pieces.ts`). „Przywołaj” bierze za cel surowiec, jak „Wyczuj”, więc jego lista to surowce, których rzecz jest jedzeniem.

#### task.md:281-281 — To do, point 15, the targets

   - Cele: rzeczy, które leżą na mapie i są jedzeniem — dziś jagoda i grzyb. Patyka, kamienia ani ziół przywołać się nie da i wybór celu ich nie pokazuje: lista celów to surowce, które są jedzeniem, a nie wszystkie znane surowce jak przy „Wyczuj”. Gdy gracz nie zna jeszcze żadnego jedzenia z mapy, komórka czynności stoi wyszarzona z „nie znasz jeszcze celu” (D-289), także gdy zna patyk.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- Heavy commands go through a queue shared by all cycles of this computer: `tests/quality` checks, `npm run typecheck`, `npm run build`, `npm ci`, and larger batches of test files. Run them in the background as `python .runs/heavy/heavy.py -- <command>`; the script waits for its turn and for 5 GB free and returns the command's exit code. A single test file and the browser do not go through it. Do not interrupt what already runs.
