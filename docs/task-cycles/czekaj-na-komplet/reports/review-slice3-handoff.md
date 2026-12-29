# Handoff: review of slice 3

- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review slice 3 of a plan; you made
  none of it. Read-only.
- Range to review: 3678c6639..b49f332a4.
- The slice has a trust boundary (data read from outside): check crafted input there.
- Executor's report: .runs/task-cycles/czekaj-na-komplet/reports/executor-3-report.md
- The executor's selection is what the slice's *Read* below names.

## The slice, copied word for word from plan.md


### Slice 3 — The trip plan holds the switch

- **Goal:** `TripPlan` has the optional key `waitForAll`, present only with the value `true`, for „Czekaj na komplet”; without the key the plan means „Wchodź z tym, co jest”, so every program, reference program and saved document of today keeps its shape and its content fingerprint. The check of a program admits the key only with `true` and keeps it; a camp program with it is refused (`fitsCamp` and the check for the kind of the program); the reader of an older saved game keeps it in a map program, drops it from a camp program and gives „Wchodź z tym, co jest” to a program without it. A copy of a program has it, and a change of it alone counts as a change of the program's content, both for the content revision and for the content fingerprint of a judging. `guidelines/coding-saved-game.md` names the key in its list of optional keys, beside `opposite`. In `tests/sim/camp-programs.test.mjs` the comparison of a document's version with a number written there takes the constant `SAVED_GAME_VERSION`, so that a raise of the version does not touch that file. The test written first, in `tests/sim/wait-switch.test.mjs`: a program with the key passes the check and one with any other value of it is refused. The player cannot set the switch before Slice 12, whose walk covers point 1 of the task.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/carried-programs.ts` · `guidelines/coding-saved-game.md` · `tests/sim/wait-switch.test.mjs` · `tests/sim/camp-programs.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts:28-40` Reversible · `src/browser/sim/types.ts:195-260` TripPlan, Program · `.runs/task-cycles/czekaj-na-komplet/task.md:23-25` To do · Foundation entries, rows 1 and 20 · `foundations/decisions.md:10300-10320` D-179 · `foundations/decisions.md:10322-10340` D-180 · `foundations/decisions.md:10366-10377` D-182 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:707-775` D-213 · `foundations/decisions.md:10211-10241` D-442 · `foundations/invariants.md:1428-1436` saved-game-reader · `foundations/glossary.md:212-216` trip plan · `tests/sim/camp-fixture.mjs`
- **Model:** same — the switch passes four gates of a program, and a missed one loses or invents a player's setting
- **Risk:** trust boundary — the check of a program and the reader of older saved games
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/wait-switch.test.mjs tests/sim/program.test.mjs tests/sim/camp-programs.test.mjs tests/sim/carried-programs.test.mjs tests/sim/content-revision.test.mjs tests/sim/judging-record.test.mjs tests/sim/trip.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 1 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Rzeczy z kompletu nikt nie rezerwuje; w jednej minucie postacie sprawdzają go w kolejności listy drużyny. — D-179
- Settlements to record, row 3 — Komplet to lista „Zabierz” przycięta jak przy wejściu, liczona w sztukach ze skrzynki bez względu na zużycie; pusty jest gotowy od razu. — D-179
- Settlements to record, row 5 — „Restart” przy „Czekaj na komplet” wymaga kompletu jak ręczne wejście, według przełącznika programu z tego przejścia. — D-179

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-179, a new paragraph on the switch and new sentences on the komplet (what it holds, no reservation and the team's order, „Restart”) — D-179
- Foundation entries, row 20 — D-180 and D-182, the switch in the section and in the plan of a new program — D-180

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
- Name of your directory for working copies: .runs/review-slice3/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/review-slice3-report.md - it is the input of the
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
