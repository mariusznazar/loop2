# Handoff: executor of slice 1

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 1 — Move the closing of outings out of the carried-save reader

- **Goal:** `src/browser/sim/carried-save.ts`, which stands at about 795 of the 800 code lines a file may hold, gets room: the part that reads the outings of an older saved game and closes them (from `RunFate` and `runFate` through `holdsSlot`, `carriedUnread`, `outingCharacter`, `ownerPlace`, `withoutHeldGear`, `teamBesideOutings`, `withProgramName`, `ReadOutings`, `readOutings`, `goodsOf`, `heldByOuting` to `closed`) stands in the new file `src/browser/sim/carried-closing.ts`. Behaviour does not change. Neither file re-exports or uses a definition of the other in both directions: `carried-save.ts` imports from the new file and the new file imports nothing from `carried-save.ts`; what both use (such as `textKeys` and the type `Part`) stands in the new file or in a file both already import. The new file is listed in the tables of files of `guidelines/coding-simulation-module.md` and `guidelines/coding-saved-game.md`, as `carried-outings.ts` has, and stands in the trust boundary of the part simulation in the part map, beside the other files of the reader.
- **Change:** `src/browser/sim/carried-save.ts` · `src/browser/sim/carried-closing.ts` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `foundations/decisions.md:898-915` D-425 · `foundations/decisions.md:4088-4135` D-206 · `foundations/decisions.md:4597-4613` D-546 · `foundations/invariants.md:1488-1496` function-and-file-size · `foundations/invariants.md:1428-1436` saved-game-reader
- **Model:** cheaper
- **Risk:** trust boundary — the reader of older saved games
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-save.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-team.test.mjs tests/sim/closed-outings.test.mjs tests/view/page-carried-save.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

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
- Name of your directory for working copies: .runs/executor-1/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-1-report.md - it is the input of the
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
