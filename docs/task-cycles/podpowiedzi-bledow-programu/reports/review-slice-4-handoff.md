# Handoff: review of slice 4, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only. This is the review of a slice with a Risk: slice 4, range `3167a475..59e81cea`.
- Trust boundary: yes. `src/browser/sim/saved-game.ts` loads a saved game state from outside; check crafted input against the new field `ruleFaults`.
- Irreversible operation: no.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`; plan: `plan.md` beside it (the passages the section below names).
- Executor's report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/executor-4-report.md`. It names a file outside the slice's *Change* (`tests/sim/saved-game-documents.mjs`), no failing run before the reader, and two tests that stay failing until slice 5 (`saved-game-pieces`, `saved-game-spells`), which is announced by the slice's *Goal*.
- Your working-copy directory: `.runs/review-slice-4/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-slice-4-report.md`.

## The slice's section of the plan (word for word) and what its Read names


### Slice 4 — The game state and its save hold the faults of rules

- **Goal:** The game state has a new field, `ruleFaults`, and the save version is one higher than on the base, 29 → 30 (take the number from `main` as merged into the branch). Its shape: `rules`, by the identifier of a rule, each entry with its reason — contradictory, covered or threshold — and `waitedMs`, the real milliseconds counted, a finite number from 0 to 15 000, 15 000 meaning that the mark stands; and `outing`, null or the map and the character of the map run that ended. The field is never null: a new game holds no entry and `outing` null, and in this slice nothing yet writes an entry. No explanation and no number of one is stored, since they are derived from the program.
  The strict load refuses, as `shape`: a missing or unknown key; a reason off the list; a `waitedMs` that is no finite number from 0 to 15 000; an entry while `ruleCounts` is null, or for a rule outside the program the counts belong to (the copy during a map run, the program of `countsProgram` after it); an entry below 15 000 with no map run or with one that has ended; `outing` set during a map run or with no entry; `outing` null while there is no map run and an entry stands; an `outing` whose map the data lack or whose character the team lacks. The failing refusal tests come first, one for each of these, and the document of the current version gets entries of all three reasons, one still counting.
  An older save is carried without the field: it comes back with no mark and with no sentence of a loss (task, To do 5 and Q5). `carried-save.ts` builds from a new game and ends the map run, so the field is listed as passed over in the test of carried fields, with that reason; where the reader needs a change after all, it is named in the report. Two tests stay failing after this slice, `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, which hold the version as the number 29; Slice 5 makes them pass. The full document of version 29 as a frozen one is made by Slice 5 too, not here.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields.test.mjs`
- **Read:** `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:59-59` To do 5 · `.runs/task-cycles/podpowiedzi-bledow-programu/task.md:101-111` Q5 · Foundation entries, row 1 · `guidelines/coding.md:1-120` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:1-45` When to read and Levels · `guidelines/testing.md:85-155` expected values, inputs, changing a test · `guidelines/testing.md:156-183` Trust boundaries, `guidelines/testing.md:195-204` trust boundary of the save · `foundations/decisions.md:4060-4129` D-206 · `foundations/decisions.md:707-797` D-213 · `foundations/decisions.md:4478-4498` D-386 · `foundations/invariants.md:1067-1075` save-version · `foundations/invariants.md:1417-1425` saved-game-reader · `src/browser/sim/saved-game.ts:1-140` version and writer · `tests/sim/saved-game.test.mjs:1-290` fixtures and the current version · `tests/sim/saved-game.test.mjs:605-732` other versions · `tests/sim/saved-game.test.mjs:936-960` crafted documents · `tests/sim/saved-game.test.mjs:1155-1215` counts · `tests/sim/saved-game.test.mjs:2461-2505` refusals of one field
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, the load of a saved game state
- **Checks:** `npm run build`; `node --test --test-concurrency=3 tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-save.test.mjs tests/sim/former-names.test.mjs tests/view/page-saved-game.test.mjs tests/view/page-carried-save.test.mjs`; `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 1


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
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python the heavy-command queue script of the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
