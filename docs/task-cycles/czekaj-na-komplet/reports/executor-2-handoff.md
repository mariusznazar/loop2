# Handoff: executor of slice 2

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 2 — The view reads a loop's run through one function that may give none

- **Goal:** A later slice of this plan (Slice 5) lets an earning loop wait at the camp with no map run; this slice makes the view ready for it with no change of what the player sees. A new file `src/browser/sim/loop-state.ts` exports `runOfLoop(loop)`, typed as giving a map run or null, and `mapOfLoop(loop)`, the map the loop goes to; today both read the loop's run. `loopLine` in `src/browser/view/team-lines.ts` and `stateOutsideCamp` in `src/browser/view/send-lines.ts` read a loop only through them, and where no run is given both say „Pętla: {mapa} · czeka na komplet”. `src/browser/view/trip-plan.tsx` names its two lists itself, `"take"` and `"bring"`, in place of `keyof TripPlan`, since Slice 3 adds to the plan a key that is no list. The new file is listed in the table of files of `guidelines/coding-simulation-module.md`. No screen changes, so the slice has no walk.
- **Change:** `src/browser/sim/loop-state.ts` · `src/browser/view/team-lines.ts` · `src/browser/view/send-lines.ts` · `src/browser/view/trip-plan.tsx` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/coding-simulation-module.md` · `src/browser/sim/types.ts:733-757` EarningLoop · `foundations/decisions.md:10643-10686` D-241 · `foundations/decisions.md:12515-12526` D-505
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/team-lines.test.mjs tests/view/send-lines.test.mjs tests/view/trip-plan.test.mjs tests/view/trip.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`
- **Depends on:** Slice 1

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
- Name of your directory for working copies: .runs/executor-2/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-2-report.md - it is the input of the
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
