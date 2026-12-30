# Handoff — executor of slice 3

You are the executor of one planned slice of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read the `SKILL.md` whole and each file it names when its step or variant comes.
- Stage and boundary: make slice 3 below and nothing of another slice; commit by path on the current branch; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md` (only the passages named here). Spec: none. Base of this slice: `49a6a6a878c6bce93cc03c1ebfe83f5b174a1f7d`.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The version of the saved game is not raised. New decisions, if any, are D-1180 to D-1189.
- Directory for your working copies: `.runs/executor-3/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-3-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Where the change needs a question answered, return it with the status `questions`.

## Your slice (word for word from the plan)

### Slice 3 — jedna funkcja zerowania i martwy warunek

- **Goal:** Points 5 and 6 of the task hold, on the task branch with `main` and its functions in programs merged, with no change of behaviour. Point 5: the set of counts that a change or a switch of the program zeroes (streak, beaten attacks, pieces made and extracted on the map, the time of those fed) stands in one function in `src/browser/sim/programs.ts`, called by both places there (the replacing of the copy and `switchProgram`); the time of those fed is zeroed by a function of `src/browser/sim/fed.ts`, and `src/browser/sim/made-here.ts` no longer knows it. Before the move, make sure a test holds that „Porzuć zmiany” zeroes the time of those fed, adding the case where none does. Point 6: from `src/browser/sim/waited-things.ts` go the condition `!cooksDish(action) || cooksAt(character, action)`, the comment over it and the imports nothing uses any more; `cooksAt` itself stays.
- **Change:** `src/browser/sim/programs.ts` · `src/browser/sim/made-here.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/waited-things.ts` · `tests/sim/fed.test.mjs`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:42-45` To do, points 5 and 6 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-58` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:80-81` Context, points 5 and 6 · `foundations/decisions.md:6457-6488` D-131 · `foundations/decisions.md:10015-10042` D-126 · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:878-907` streak-program-change, saved-program-edit, copy-save · `foundations/invariants.md:1608-1617` simulation-import-cycles · `foundations/part_map.md:37-56` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md:838-893` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/fed.test.mjs` · `npm test -- tests/sim/streak-program-change.test.mjs` · `npm test -- tests/sim/copy-save.test.mjs` · `npm test -- tests/sim/copy-actions.test.mjs` · `npm test -- tests/sim/made-here-reset.test.mjs` · `npm test -- tests/sim/waited-things.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · the proof of „A rebuild of the simulation”: `sweep` of every reference program on seeds 1-500 on the slice's base and on the change, the files identical by `cmp`, in the background through the shared queue
- **Depends on:** Slice 1

## Passages of the task that *Read* names

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 42-45:

Po dołączeniu `main` z funkcjami w programach:

5. **Zerowanie postępu mapy.** Zestaw liczników, które zeruje zmiana albo zamiana programu (passa, pokonane napaści, rzeczy zrobione i wydobyte na mapie, czas najedzonych), stoi w jednej funkcji. Wołają ją oba miejsca w `src/browser/sim/programs.ts`. Czas najedzonych zeruje funkcja z `fed.ts`, a nie `nothingCounted` w `src/browser/sim/made-here.ts`.
6. **Martwy warunek.** Z `src/browser/sim/waited-things.ts` znika warunek `!cooksDish(action) || cooksAt(character, action)`, komentarz nad nim i importy, których nic już nie używa.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 53-58:

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 80-81:

- Punkt 5: `src/browser/sim/made-here.ts:55`, `src/browser/sim/programs.ts:519` i `:686`. Pliki zasad nie mogą zależeć od siebie w kółko; pilnuje tego `tests/sim/import-cycles.test.mjs`.
- Punkt 6: `src/browser/sim/waited-things.ts:54-55`, importy w liniach 4 i 9. Warunek niczego nie odrzuca, bo `campProgramFor` w `src/browser/sim/camp-pick.ts` wcześniej przycina program do tego, co postać umie. Funkcja `cooksAt` zostaje, bo używa jej `camp-pick.ts`. Gałąź funkcji zmienia sąsiednią linię.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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

## What changed since the plan was written

`main` with the functions in programs (PR 308) is merged into the task branch; the base above holds it. The saved game is at version 44 there; do not raise it. Line numbers of the task and the plan no longer hold: find places by content. The current ranges of the entries of *Read* are: D-131 `foundations/decisions.md:6466-6499` · D-126 `foundations/decisions.md:10013-10039` · map-run-repeatability `foundations/invariants.md:165-175` · simulation-isolation `foundations/invariants.md:215-226` · streak-program-change, saved-program-edit, copy-save `foundations/invariants.md:888-917` · simulation-import-cycles `foundations/invariants.md:1618-1627` · part map simulation `foundations/part_map.md:37-56` · the balance skill `.claude/skills/loop2-balance/SKILL.md:838-893`.

The day's advisor, who speaks for the user, asks: check whether the functions added a third place that zeroes the map's counts after a change of the program (a function changed during a map run among them; D-131 now names it). If there is such a place, it calls the same one function of point 5. Say in your report what you found, either way.

For the sweep of „A rebuild of the simulation”, the inputs the executor of slice 1 built lie in `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-1-probe/` (a generator of the flags, a runner, overlays). Reuse them, on your slice's base and your change, after a check that they still fit the reference programs as they stand.
