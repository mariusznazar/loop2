# Handoff: the executor of Slice 17 of the task `stopnie-drabiny` (D-448, D-438, D-466 and the skill of the instrument say what the data now hold)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `24adb893`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-17/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-17-report.md`
  (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it). It holds,
  as your method gives, your checks with command and exit code, **Unread material**, **Searches not found
  or unclear**, **Other places that state what changed**, and the own-work check.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.
- Held back: the product's full gate (`npm test` with no file) is the orchestrator's; run only the
  focused checks of your slice. A held-back check does not hold back a walk of the running product
  where your slice asks for one.
- A full `progression` run takes 20-25 minutes (estimate) on this computer; no gate runs beside it, so
  it may use the default threads. Run it in the background and name its start, end and time in the
  report; a run you stop at 30 minutes is a check that did not run.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.


## Current ranges of the foundation (the foundation step moved the log; these hold, not the plan's)

- D-438: `foundations/decisions.md:6279-6297`
- D-448: `foundations/decisions.md:6298-6318`
- D-465: `foundations/decisions.md:6351-6365`
- D-466: `foundations/decisions.md:6366-6380`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 17 — D-448, D-438, D-466 and the skill of the instrument say what the data now hold

- **Goal:** Written through the project skill `the-way-record-decision`: D-448 loses its paragraph "Pustkowie is let through as the one map that is not harder than the map that opens it, Las. …", and with it every place its *Verification* and its rationale speak of that exception, the rest of its sentences staying (task To do 4); D-438 loses the sentence of its rationale on "the one map let through by name, Pustkowie (D-448)"; D-466's example of the order of the maps of Las and its *Verification* list of the maps in the order of the data hold the order the data hold after Slice 11, as the order test of `tests/sim/data.test.mjs` writes it out, and the rest of D-466 stays. The entries describe the state the data hold, with no account of how it was reached. Both copies of the skill of the instrument, `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, byte for byte equal, lose the sentence "Pustkowie reads `no` there and is let through, the one map D-448 names, …", so that every `no` reads as a failure, the number of reference programs they state ("40 programs", "the 40 reference programs" in lines 121 and 442; Slice 8 made it 42 and later slices may change it) says the number the instrument prints for `programs`, and their list of the maps of the game under the flag `--map` names the rungs the change added, by identifier and by the name the game composes. The tests that quote a sentence of these decisions still quote it as it stands.
- **Change:** `foundations/decisions.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:32-32` To do, item 4 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:105-120` Decisions in play ·
  `foundations/decisions.md:6279-6296` D-438 · `foundations/decisions.md:6298-6317` D-448 ·
  `foundations/decisions.md:6366-6379` D-466 · `foundations/decisions.md:6351-6364` D-465 ·
  `tests/sim/data.test.mjs:96-171` the tests of the regions, the order and the openers ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` · `.the-way/elements/common/reaching_another_skill.md`
- **Model:** same — edits entries of the foundation through the project skill and two copies of a skill that tests hold equal (orchestrator, plan review)
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `git ls-files -z | xargs -0 rg -U -n "Pustkowie\s+is\s+let\s+through"` finds nothing · `git ls-files -z | xargs -0 rg -U -n "let\s+through,\s+the\s+one\s+map\s+D-448\s+names"` finds nothing · `git ls-files -z | xargs -0 rg -U -n "one\s+map\s+let\s+through\s+by\s+name"` finds nothing
- **Depends on:** Slice 5 · Slice 9, where made · Slice 11

## Notes from the orchestrator

- Read each guideline file and each file of your Read whole (use `offset` and `limit` until every line is read).
- The order of the rows of the game maps' data after the last data slice (`src/browser/sim/data/maps.ts`, commit `cd217a14`; 29 maps), by
  identifier: forestEdge, forest, forestDeep, forestPack, forestDeep2, forestDeep3, forestDeep4, forestClearcut, forestClearcut2, wasteland,
  wastelandDen, wastelandDen2, wasteland2, wasteland3, slope, slopeRidge, slopeRidge2, slopeRidge3, slope2, slope3, forestLair, forestRavine,
  deadZone, deadZone2, deadZone3, forestRavine2, forestRavine3, forestPack2, forestPack3. The order test of `tests/sim/data.test.mjs` writes it out;
  take D-466's *Verification* list and the skill's list from it and from the file, with the names the game composes (D-465: the name of the first map
  of the line that is no rung, a space and the Roman numeral, the first rung taking II).
- The foundation step already wrote D-485 (a line of rungs has from one to three rungs) and a sentence of D-449; do not change them.
  D-379 (price of „Ucisk” 1) was written by Slice 9. Pustkowie's numbers changed in Slice 5 (its frost, -5 degrees), which is why D-448's
  exception ends now: the measurement (`.runs/task-cycles/stopnie-drabiny/reports/executor-11-progression.md`, the final run) shows every map,
  Pustkowie included, harder than the map that opens it.
- The instrument now has 42 reference programs (Slice 8 added two): the skill states "40 programs" in two places; make it say what `programs` prints
  (run `npm run --silent balance -- programs` to read the number; it is a short run).
- The two copies of the skill must stay byte for byte equal (`tests/agent_workflow/test_loop2_balance_skill.py` holds it).
- Decisions are written through the project skill `the-way-record-decision` as `.the-way/task-cycle/skill/foundation_step.md` gives; entries describe what
  holds now, with no account of how it was reached. Also remove from them every place that speaks of the exception of Pustkowie: *Verification*,
  rationale and *Rejected* of D-448 and D-438 (find them by the words "let through", "exception", "Pustkowie").
- `rg` is not installed on this computer: the checks written with `rg` run with the Grep tool or `git grep`.
