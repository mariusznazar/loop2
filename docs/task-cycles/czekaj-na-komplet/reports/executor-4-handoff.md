# Handoff: executor of slice 4

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 4 — What the komplet is, and no manual entry without it

- **Goal:** `src/browser/sim/trip.ts` answers two questions of a character, a program and a map. The komplet: the list „Zabierz” without the things the map keeps out and without positions the game no longer knows, cut in the order of the list to the map's limit and to the character's backpack, as `sendTake` cuts it, but as if the chest held everything. What is missing: for each position of the komplet the number the chest is short of, in the order of the list, counted in pieces of the chest whatever their wear, those „zostaw co najmniej N” keeps from the camp included, and what the character wears not counted; the same thing in two positions of the list is counted once against the chest. The komplet is ready where nothing is missing, an empty one at once, and a program without the switch (the optional key `waitForAll: true` of the trip plan, „Czekaj na komplet”) misses nothing ever. In `src/browser/sim/game.ts` a manual send and „Restart” of a program with the switch and a komplet not ready return the very state unchanged with no event, „Restart” by the program of the map run's copy; the things in the map run under way are not in the chest and do not count. Without the switch both work as today, the same seed giving the same run. The test written first, in `tests/sim/whole-take.test.mjs`: a list of three things with one missing says which and how many, and neither a send nor „Restart” begins a map run. The view says it in Slices 13 and 15, whose walks cover point 3 of the task.
- **Change:** `src/browser/sim/trip.ts` · `src/browser/sim/game.ts` · `tests/sim/whole-take.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `.runs/task-cycles/czekaj-na-komplet/task.md:26-29` To do · Foundation entries, rows 1 and 11 · `foundations/decisions.md:10300-10320` D-179 · `foundations/decisions.md:7376-7394` D-64 · `foundations/decisions.md:10342-10364` D-181 · `foundations/decisions.md:10461-10481` D-187 · `foundations/decisions.md:9935-9953` D-547 · `foundations/decisions.md:15726-15741` D-474 · `foundations/decisions.md:15159-15196` D-439 · `foundations/invariants.md:1008-1016` trip-transfer · `foundations/glossary.md:212-216` trip plan · `src/browser/sim/types.ts:195-260` TripPlan · `tests/sim/trip.test.mjs:1-120` head and first tests · `tests/sim/camp-fixture.mjs`
- **Model:** same — the cut has to equal the one of an entry in every case, or a loop waits forever
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/whole-take.test.mjs tests/sim/trip.test.mjs tests/sim/kept-out-items.test.mjs tests/sim/pieces-transfer.test.mjs tests/sim/restart-seed.test.mjs tests/sim/map-run-repeatability.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 1 and 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 11 — D-329, what is missing in place of „Wejdzie: …” and the main button standing off — D-329

## Common to every stage of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator; send
  questions back to it, never to the human, and never start the next stage.
- Worktree, work from its root and in no other checkout: the task's worktree
- Branch: task/czekaj-na-komplet; task base: b36ae9aa2; product git rules: commit explicit paths
  (never `git add -A`), English messages in the style of the existing commits
  (`type(scope): :gitmoji: text`), do not push. Never use `git stash`.
- Frozen task: .runs/task-cycles/czekaj-na-komplet/task.md ; plan: .runs/task-cycles/czekaj-na-komplet/plan.md
  (read only the sections and passages this handoff names, unless your method says to read whole).
- A trust boundary is touched by this task (the saved game read from outside); no operation that
  cannot be undone.
- Do not read cycle.md or other files of the record directory unless this handoff names them.
- Name of your directory for working copies: .runs/executor-4/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-4-report.md - it is the input of the
  cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.

## This computer (three sessions work on it at once)

- Never run the full gate or `npm test`; only the focused checks named for you.
- Every test run uses at most 2 test processes (`--test-concurrency=2`; never `--free 10` with 6).
  Before any test run or build at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and any larger batch of tests run through the shared queue, in the
  background: `python the shared queue script of this computer -- <command>` (a build or a small
  focused run may go through it too). Wait for a result with a loop on the output, not a fixed sleep.
- A browser: one at a time, only with at least 6 GB free, headless (no window). Close it after.
- node_modules is installed in the worktree.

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
