# Handoff: executor of slice 10

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 10 — A judging with the whole komplet

- **Goal:** A judging of a program with „Czekaj na komplet” (`waitForAll: true` in its trip plan) enters each of its twelve map runs with the whole komplet that `src/browser/sim/trip.ts` gives since Slice 4, whatever the chest lacks: pieces of the chest first, in the order the game takes them, and each missing piece of a kind kept piece by piece new, with the ordinary numbers of its kind and no wear (`pieceOfKind`). Nothing leaves the chest. `Judging` says by `wholeTake: boolean` that it was made so. In `src/browser/sim/judging-record.ts` a mark of such a program ignores what the chest lacks: the badge stays and the stock is never short. The record of a judging and what the judging cache keeps do not change shape. Without the switch the judging, its record and its mark are as today, from the same seeds. The test written first, in `tests/sim/judging-whole-take.test.mjs`: a judging with an empty chest enters with the whole list. The slice also shows that nothing changed for „Wchodź z tym, co jest”: `npm run --silent balance -- sweep` with two reference programs that have a list „Zabierz”, on seeds 1-500, on a checkout of the base in the slice's directory for working copies and on the change, gives files that `cmp` finds identical. The walk of Slice 14 covers point 12 of the task.
- **Change:** `src/browser/sim/judging.ts` · `src/browser/sim/judging-record.ts` · `src/browser/sim/types.ts` · `tests/sim/judging-whole-take.test.mjs` · `tests/sim/judging.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `src/browser/sim/types.ts:717-735` Judging · `src/browser/sim/trip.ts` · `src/browser/sim/pieces.ts` · `.claude/skills/loop2-balance/SKILL.md:722-772` A rebuild of the simulation · `.runs/task-cycles/czekaj-na-komplet/task.md:55-55` To do · `.runs/task-cycles/czekaj-na-komplet/task.md:60-66` Acceptance criteria · Foundation entries, rows 5-7 · `foundations/decisions.md:15159-15196` D-439 · `foundations/decisions.md:15198-15247` D-440 · `foundations/decisions.md:15726-15741` D-474 · `foundations/invariants.md:1008-1016` trip-transfer · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/glossary.md:316-320` judging · `tests/sim/judging-record.test.mjs:1-110` head and first tests
- **Model:** same — it changes what a result means and has to leave the other mode bit for bit
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/judging-whole-take.test.mjs tests/sim/judging.test.mjs tests/sim/judging-record.test.mjs tests/view/judging-cache.test.mjs tests/view/judging-lines.test.mjs`; the comparison by `sweep` of the goal; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Slice 9 · Foundation entries, rows 5-7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — „Puść w pętlę” bez kompletu zaczyna pętlę od czekania. — D-243
- Settlements to record, row 6 — Ocena liczy z pełnym kompletem, a brakująca sztuka ma zwykłe liczby swojego rodzaju. — D-439
- Settlements to record, row 7 — Znak „szczelny” nie gaśnie, gdy w skrzynce brakuje rzeczy z kompletu. — D-440

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-243, „Puść w pętlę” starting with waiting, and what its judging takes — D-243
- Foundation entries, row 6 — D-439, the sentence worded in Decisions in play, its Rationale and its rejected way — D-439
- Foundation entries, row 7 — D-440, the sentence worded in Decisions in play — D-440

## Notes

- The `sweep` comparison of the Goal is a larger run: through the shared queue, in the background,
  with at most 2 threads of the balance instrument.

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
- Name of your directory for working copies: .runs/executor-10/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-10-report.md - it is the input of the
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
