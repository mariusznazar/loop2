# Handoff: executor of slice 7

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry
  of a slice".
- Read what the slice's *Read* names below. Line ranges were taken at the base b36ae9aa2; foundation
  entries and earlier slices move lines, so find each entry by its identifier and each passage by its
  heading or name.

## The slice, copied word for word from plan.md

### Slice 7 — The report counts waiting, and the catch-up keeps its time

- **Goal:** `AwayReportLine` has the optional key `waited: { minutes, missing }`, present only in a line whose loop waited in an absence: the game minutes waited, from 1 and never above the line's minutes, and what the komplet lacked when the absence ended, each item with its number, or null where the loop does not wait at that end. A further return before „Zamknij” adds its minutes to the same line and takes the newest `missing`. A line of a loop stopped in the open game stays as today. The things taken at a start after waiting (the event `loopSetOff` and the chest before and after that start, brought by Slice 6) enter the character's change of the chest. Parts of a catch-up one after another give the report of one whole catch-up. `guidelines/coding-saved-game.md` names the key in its list of optional keys. The test written first, in `tests/sim/waiting-report.test.mjs`: 480 minutes of which 180 waited. Until Slice 9 the strict load refuses a document with this key. The slice also measures, by hand in Node on the built game with a script in its directory for working copies, a catch-up of 12 characters over 30 days in two arrangements: half waiting for a komplet nobody makes; and half waiting and working at the camp while loops bring and take things of their komplets. Each takes at most 5 s on this computer; the report gives both times and the script's path. Where one is over the limit and no cheaper check repairs it, the slice returns that as a question and does not raise the limit. The view shows the report from Slice 19, whose walk covers point 13 of the task.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/waiting-loop.ts` · `src/browser/sim/camp-minutes.ts` · `guidelines/coding-saved-game.md` · `tests/sim/waiting-report.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/part_map.md:37-53` simulation · `src/browser/sim/types.ts:741-790` EarningLoop, AwayReportLine · `src/browser/sim/trip.ts` · `.runs/task-cycles/czekaj-na-komplet/task.md:56-57` To do · `.runs/task-cycles/czekaj-na-komplet/task.md:60-66` Acceptance criteria · Foundation entries, row 9 · `foundations/decisions.md:10849-10949` D-246 · `foundations/decisions.md:10951-10995` D-247 · `foundations/decisions.md:10617-10641` D-240 · `foundations/decisions.md:11196-11209` D-1009 · `foundations/invariants.md:1178-1186` catch-up-state · `foundations/invariants.md:1188-1196` catch-up-minutes · tests/sim/waiting-minutes.test.mjs, made by Slice 6 · `tests/sim/camp-fixture.mjs`
- **Model:** strongest — if a measurement is over the limit, the pass over the minutes has to be designed cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/waiting-report.test.mjs tests/sim/waiting-minutes.test.mjs tests/sim/catch-up.test.mjs tests/sim/camp-together.test.mjs tests/sim/loop.test.mjs tests/view/away-report.test.mjs`; the two measurements of the goal; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries, row 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Raport podaje czas czekania i liczy osobno pętle, które czekały całą nieobecność. — D-246

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-246, the time waited, what is missing, the loops that waited counted apart — D-246

## Facts from earlier slices

- Slice 6 (17adaad3d) already counts in the report of an absence the things taken at a setting off as
  gone from the chest; check it against your Goal and do not do it twice. Its report, which you may
  read: .runs/task-cycles/czekaj-na-komplet/reports/executor-6-report.md
- For your measurement script use your own directory for working copies, never the session's shared
  scratch directory.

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
- Name of your directory for working copies: .runs/executor-7/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/executor-7-report.md - it is the input of the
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
