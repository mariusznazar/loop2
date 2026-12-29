# Handoff: review of slice 8

- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review slice 8 of a plan; you made
  none of it. Read-only.
- Range to review: c8e45ed57..e1c120f68.
- The slice has a trust boundary (data read from outside): check crafted input there.
- Executor's report: .runs/task-cycles/czekaj-na-komplet/reports/executor-8-report.md
- The executor's selection is what the slice's *Read* below names.

## The slice, copied word for word from plan.md


### Slice 8 — The reader of older saves closes a waiting loop

- **Goal:** Where a saved game of another version than the current one is carried, a loop in it that waits (`run: null` with `waiting: { mapId, seed, sinceMs }` and its practice, the shape of Slice 5) closes with its practice paid to its character, and with no gear and no backpack to return. It is not named as unread or lost, and the gear of its character on the team's list stays with that character. A loop whose `run` is null and whose `waiting` is missing or damaged is still named as unread, its practice paid as far as it can be read. The reader does not throw on any shape of the two keys. The test written first, in `tests/sim/carried-waiting-loop.test.mjs`: a document with a waiting loop, given to the reader as it is, keeps the gear and pays the practice once.
- **Change:** `src/browser/sim/carried-closing.ts` · `src/browser/sim/carried-outings.ts` · `tests/sim/carried-waiting-loop.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `src/browser/sim/carried-save.ts:773-948` the carried game · `src/browser/sim/carried-save.ts:145-520` the closing of outings, at the base; the new place after Slice 1 is carried-closing.ts · `src/browser/sim/closed-outings.ts` · `src/browser/sim/types.ts:741-760` EarningLoop · `.runs/task-cycles/czekaj-na-komplet/task.md:51-57` To do · Foundation entries, rows 3 and 18 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:4597-4613` D-546 · `foundations/invariants.md:1428-1436` saved-game-reader · `foundations/invariants.md:1378-1386` loop-practice-payment · `tests/sim/carried-outings.test.mjs`
- **Model:** same — the reader takes any damaged document, and one wrong branch loses a player's gear
- **Risk:** trust boundary — the reader of older saved games
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-waiting-loop.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs tests/sim/carried-versions.test.mjs tests/sim/closed-outings.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 5 · Foundation entries, rows 3 and 18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-241, the first sentence and the sentence on every game state — D-241
- Foundation entries, row 18 — D-546, a waiting loop closes with its practice alone — D-546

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
- Name of your directory for working copies: .runs/review-slice8/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/review-slice8-report.md - it is the input of the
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
