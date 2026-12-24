# Handoff: executor of slice 6, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Your stage: a slice, or the retry of a slice. Read `.the-way/task-cycle/change/SKILL.md` whole and follow it, with the file it names for a slice.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (read only the passages your *Read* names). Spec: none.
- `node_modules` is installed. The foundation entries of the task are written (commits 6bde5350 and e9cdfe31); read them at the ranges given below.
- Your working-copy directory: `.runs/executor-6/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-6-report.md`.

## Your section of the plan (copied word for word; ranges of the decision log are the current ones)

### Slice 6 — A manual map run counts the 15 seconds and the marks stand and go

- **Goal:** The game itself writes, keeps and removes the entries of `ruleFaults` (Slice 4: `rules` by rule with a reason and `waitedMs` 0–15 000, 15 000 meaning the mark stands, and `outing` with the map and the character of an ended map run). The faults and whether each is in sight come from `src/browser/sim/rule-faults.ts` (Slice 3). A new pure module `src/browser/sim/fault-marks.ts` holds the steps, and it exports the one reading the browser view uses: for the game state and a shown program, the standing marks with their fault, derived now from the present program. What binds, from the task's To do 2, 3 and 5 and Q1, Q2, Q5 and Q6:
  - In a manual map run an entry begins at 0 at the first game minute its fault is in sight, a contradictory one at the start of the run and, for a rule changed during it, at the change. It then counts on, also when the fault goes out of sight. Each game minute adds 1000 divided by the pace in real milliseconds, up to 15 000; a pause adds nothing. The pace and the minutes come from `passRealTime` and `advanceMinutes`; no clock is read.
  - The reason decides: a change after which the reason is the same keeps the count; another reason begins again at 0 once it is in sight; on a standing mark the new reason takes its place at once.
  - A death, a completion and „Zakończ” set every begun entry to 15 000, and after the end no entry begins. „Zakończ” keeps the entries beside the program of the counts, judged by the saved rule, and writes `outing`; where that program is gone, the entries go.
  - An entry goes at once when its rule no longer has a fault — after a change of that rule, another rule, a group, the order or „Zabierz”, a deleted program, the first rule written by the game, and the purchase or return of a branch — and when its rule has started in this map run (its count is above 0; a change of its content sets both back, as `reconcileCounts` does). While the map run goes on the skills of the run judge; once it has ended, the present skills of the character in the team, with an empty backpack where no map run is left.
  - A send, „Restart” and a switch of the character to another program begin with no entry; the entries go where the counts go (`deleteProgram`, `reset-scope.ts`).
  - Earning loops and the judging of a program give no entry.
  - The hint never stops the map run: nothing here sets the pause.
  - The work of a game minute stays small: the faults are found once for a span of minutes with an unchanged program and skills, and the pick is asked only for a rule that has a fault not yet counting. The author measures one and the same `npm run --silent balance -- sweep` before and after and gives both times; more than one tenth slower is a failed check.
  Tests first: each point above; a reload in the middle of the count (save and load) goes on from the same count; paces 1 and 16 reach the mark after the same real time; every state these functions make is loaded by the strict load (D-386). No screen shows a mark before Slice 9, which takes the walk of To do 3 and 5.
- **Change:** `src/browser/sim/fault-marks.ts` · `src/browser/sim/game.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/first-rule.ts` · `src/browser/sim/reset-scope.ts` · `tests/sim/fault-marks.test.mjs` · `tests/sim/fault-marks-kept.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:32-39` To do 2 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:40-47` To do 3 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:59-59` To do 5 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:70-76` Acceptance criteria · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:80-89` Q1 and Q2 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:101-111` Q5 and Q6 · Foundation entries, row 1 · `guidelines/coding.md` · `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-520` AI in tests to Where in code · `foundations/decisions.md:9692-9748` D-93 · `foundations/decisions.md:9672-9691` D-92 · `foundations/decisions.md:59-200` D-04 · `foundations/decisions.md:4416-4477` D-212 · `foundations/decisions.md:4478-4498` D-386 · `foundations/decisions.md:9936-9957` D-164 · src/browser/sim/rule-faults.ts, made by Slice 3, whole · `foundations/invariants.md:214-224` simulation-isolation · `foundations/invariants.md:877-885` saved-program-edit · `foundations/invariants.md:1257-1265` rule-state-from-pick · `foundations/invariants.md:1477-1485` function-and-file-size · `foundations/glossary.md:137-141` manual map run · `foundations/glossary.md:181-185` copy · `src/browser/sim/types.ts` · `src/browser/sim/understanding.ts:366-465` repertoire and reachOf · `tests/sim/program-counts.test.mjs` · `tests/sim/saved-game-admitted.test.mjs:1-120` states loaded · `.claude/skills/loop2-balance/SKILL.md:443-500` Changes that need a full measurement before the merge
- **Model:** same — the entries meet every function that changes the counts, the program, the skills or the end of a map run
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/sim/fault-marks.test.mjs tests/sim/fault-marks-kept.test.mjs tests/sim/program-counts.test.mjs tests/sim/copy-actions.test.mjs tests/sim/program-list.test.mjs tests/sim/reset-scope.test.mjs tests/sim/completion.test.mjs tests/sim/skills.test.mjs tests/sim/take-back.test.mjs tests/sim/tutorial.test.mjs`; `node --test --test-concurrency=3 tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/saved-program-edit.test.mjs tests/sim/simulation-inputs.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/minute-span-split.test.mjs tests/sim/loop.test.mjs`; the sweep before and after with its times; one full `npm run --silent balance -- progression --jobs 3` on the base in a worktree in the slice's directory for working copies and one on this slice, in the background, identical to the character, which shows for Slices 1 to 6 that the game plays as before; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 4 · Slice 5 · Foundation entries, row 1

## Changes to the section above (orchestrator, decided with the day advisor)

- Do **not** run the full `progression` measurement the section's *Checks* name, neither before nor after: the orchestrator runs it later on the advisor's signal. Run instead one and the same `npm run --silent balance -- sweep` before (on the slice's base) and after, show that the results are identical, and give both times (the section's limit of one tenth slower holds). Put the exact sweep command and both outputs' paths in the report; keep the outputs in your report directory.
- The interface of the earlier slices: read the reports `reports/executor-3-report.md` (section "Interface for the next slice"; `attackContext` now lives in `src/browser/sim/combat.ts`) and the types of `ruleFaults` in `src/browser/sim/types.ts`. The save rules of `ruleFaults` are in `src/browser/sim/saved-game.ts`: every state your functions make must load.

## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- `npm run build` and `npm run typecheck` run directly when at least 5 GB of memory are free. tests/quality, npm ci, stryker and larger batches of tests run in the background through the machine-wide queue: `python the heavy-command queue script of the main checkout -- <command>` (it runs up to three at a time, in order of arrival, and returns the command's exit code). A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
