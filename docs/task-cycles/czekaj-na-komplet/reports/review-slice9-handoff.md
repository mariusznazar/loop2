# Handoff: review of slice 9

- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review slice 9 of a plan; you made
  none of it. Read-only.
- Range to review: e1c120f68..a75f4a3b5.
- The slice has a trust boundary (data read from outside): check crafted input there.
- Executor's report: .runs/task-cycles/czekaj-na-komplet/reports/executor-9-report.md
- The executor's selection is what the slice's *Read* below names.

## The slice, copied word for word from plan.md


### Slice 9 — The next saved game version holds waiting

- **Goal:** The version of the saved game is the next one after the base's, and its strict load admits three things the slices before brought: the switch (`waitForAll: true` in a trip plan of a map program, refused in a camp program); a waiting loop (`run: null` with exactly `waiting: { mapId, seed, sinceMs }`, a map the game has and has opened, a uint32 seed, a safe integer moment, its program with the switch, `completed` below `runNumber` as for a running loop, and no changed slots on its character); and `waited: { minutes, missing }` in a report line (minutes from 1 up to the line's, `missing` null or a list of items of the data, each once, with whole numbers from 1). Any other shape is refused. A state saved while a loop waits, also in the middle of an action of the waiting character, loads into the same state and passes on as if never closed. The document of the version before is kept whole in `tests/sim/carried-document-38.mjs` with its test of fields and is carried with nothing lost, every program of it with „Wchodź z tym, co jest”. The document of the current version in the fixture holds the switch and a report line with `waited`, and `tests/sim/saved-game-documents.mjs` holds a waiting loop; the paths a carrying leaves out, such as the wait of a loop, stand in the list of `tests/sim/carried-fields-fixture.mjs` with their reason. The number of the version stands only in the constant and in the tests and names of files that a raise of the version writes, since the orchestrator renumbers it before the request. The test written first, in `tests/sim/saved-game-waiting.test.mjs`: a waiting loop survives a save and a load.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/carried-document-38.mjs` · `tests/sim/carried-fields-38.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-documents.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/saved-game-waiting.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `src/browser/sim/saved-game.ts:84-345` version, helpers, program, tripList · `src/browser/sim/saved-game.ts:581-628` records · `src/browser/sim/saved-game.ts:1775-1912` earning loops and report · `src/browser/sim/saved-game.ts:2052-2235` the game state · `src/browser/sim/types.ts:741-790` EarningLoop, AwayReportLine · `tests/sim/carried-fields-37.test.mjs` · `.runs/task-cycles/czekaj-na-komplet/task.md:57-57` To do · Foundation entries, rows 3 and 9 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:707-775` D-213 · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader
- **Model:** same — the strict load is the gate of the player's saved game, over many fixtures that follow one pattern
- **Risk:** trust boundary — the strict load of a saved game
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/saved-game-waiting.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-fields-37.test.mjs tests/sim/carried-fields-38.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-save.test.mjs tests/sim/camp-programs.test.mjs tests/view/page-saved-game.test.mjs tests/view/page-carried-save.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 7 · Slice 8 · Foundation entries, rows 3 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Raport podaje czas czekania i liczy osobno pętle, które czekały całą nieobecność. — D-246

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-241, the first sentence and the sentence on every game state — D-241
- Foundation entries, row 9 — D-246, the time waited, what is missing, the loops that waited counted apart — D-246

## Facts from earlier slices

- `waited.missing` of a report line can be an empty list: the loop waits only for its character's own
  action to end (slice 7). The strict load admits an empty list.
- `tests/sim/saved-game.test.mjs` and `tests/sim/carried-fields*` need `waitForAll` in the documents of
  the current version (noted by slice 3).
- main has since moved (a parallel task took saved game version 39). Do not take main; use the next
  version after this branch's base as the plan says. The orchestrator renumbers at the merge.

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
- Name of your directory for working copies: .runs/review-slice9/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/review-slice9-report.md - it is the input of the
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
