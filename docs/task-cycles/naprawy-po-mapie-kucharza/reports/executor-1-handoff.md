# Handoff — executor of slice 1

You are the executor of one planned slice of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read the `SKILL.md` whole and each file it names when its step or variant comes.
- Stage and boundary: make slice 1 below and nothing of another slice; commit by path on the current branch; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md` (only the passages named here). Spec: none. Base of this slice: `98dace9c4eb63b05678d52c2955354638a5b26b8`.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The version of the saved game is not raised. New decisions, if any, are D-1180 to D-1189.
- Directory for your working copies: `.runs/executor-1/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-1-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Where the change needs a question answered, return it with the status `questions`.

## Your slice (word for word from the plan)

### Slice 1 — zasady karmienia w pliku karmienia

- **Goal:** Points 1 and 2 of the task hold, with no change of behaviour. The `feed` branch of `landUse` in `src/browser/sim/landing.ts` only calls a function of `src/browser/sim/fed.ts`, which checks whether the portion can go, takes it from the backpack and records the feeding, on the pattern of `cookingLanded` in `src/browser/sim/cooking.ts`. Whether a portion was given, and so whether the chronicle event arises, is decided by a function of `fed.ts`; `usedHere` in `src/browser/sim/run.ts` only calls it. Neither `landing.ts` nor `run.ts` holds a condition or a cost of feeding. `fed.ts` imports neither `landing.ts` nor `run.ts` as running code. The same seed gives the same run and the same events.
- **Change:** `src/browser/sim/landing.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/run.ts`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:31-36` To do, points 1 and 2 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-58` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:77-77` Context, points 1 and 2 · `foundations/decisions.md:7850-7866` D-1091 · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:215-225` simulation-isolation · `foundations/invariants.md:1608-1617` simulation-import-cycles · `foundations/part_map.md:37-56` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/cooking.ts:150-185` cookingLanded · `.claude/skills/loop2-balance/SKILL.md:838-893` A rebuild of the simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/feed.test.mjs` · `npm test -- tests/sim/feed-skill.test.mjs` · `npm test -- tests/sim/fed.test.mjs` · `npm test -- tests/sim/import-cycles.test.mjs` · `npm test -- tests/sim/map-run-repeatability.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · the proof of „A rebuild of the simulation”: `sweep` of every reference program on seeds 1-500 on the slice's base and on the change, the files identical by `cmp`, run in the background through the shared queue. No new test: behaviour does not change.
- **Depends on:** none

## Passages of the task that *Read* names

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 31-36:

Kolejność jest częścią zadania. Punkty 1–4 nie dotykają plików gałęzi `task/funkcje-w-programach` i idą pierwsze. Punkty 5–8 dotykają, więc zaczynają się dopiero po dołączeniu `main`, na którym funkcje w programach są już scalone.

Najpierw:

1. **Podanie porcji.** Gałąź „Nakarm” w `src/browser/sim/landing.ts` tylko woła funkcję z `src/browser/sim/fed.ts`. Funkcja sprawdza, czy porcja może zejść, zabiera ją z plecaka i zapisuje karmienie, na wzór `cookingLanded` w gotowaniu.
2. **Zdarzenie podanej porcji.** O tym, czy porcję podano i czy powstaje zdarzenie do kroniki, rozstrzyga funkcja w `fed.ts`; `usedHere` w `src/browser/sim/run.ts` tylko ją woła.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 53-58:

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 77-77:

- Punkt 1: `src/browser/sim/landing.ts:499-504`; warunek powtarza część `feedRefusal` (`src/browser/sim/fed.ts:112`). Punkt 2: `src/browser/sim/run.ts:430`. Regułę, że wspólny plik tylko woła plik mechaniki, podaje `guidelines/coding-simulation-module.md`, „Gdzie dochodzi nowa mechanika”.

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
