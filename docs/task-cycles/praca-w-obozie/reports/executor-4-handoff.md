Handoff: executor of slice 4 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-4-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-4/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 4 — The numbers of the camp stand in the data

- **Goal:** New `data/camp.ts` with `CAMP`, each number with its meaning in a comment: `fuelFactor` 12 (fuel burns 12 times longer than on a map: a stick 4 hours, firewood 8 hours; the minutes a branch adds grow the same way), `lightMinutes` 480 (a lighting gives 8 hours). The threshold of hunger is not written again: it is `BALANCE.body.starvingBelow`, 30. In `CAMP_ACTIONS` „Zasil” gets a description for the camp program: „Dokłada opał do ogniska w obozie. Czas palenia nie ma górnej granicy, więc reguła „Zawsze → Zasil” włoży w ognisko cały opał, którego nie zostawisz w skrzynce.” A test holds that text at the camp and the map's own description on a map, and the numbers worked out for the two fuels.

  Foundation entries, row 6: these entries stand in the foundation already, written before slice 1. The cases of `camp-data.test.mjs` that hold one of their sentences get a line `decision: <number> "<sentence>"`, word for word. The report names each part that *Verification* calls unchecked and a test now holds; no slice changes an entry.
- **Change:** `src/browser/sim/data/camp.ts` · `src/browser/sim/data/camp-programs.ts` · `tests/sim/camp-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.runs/task-cycles/praca-w-obozie/task.md:31-34` To do 4 · `src/browser/sim/data/balance.ts` · `src/browser/sim/data/campfire.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/data/actions.ts:360-380` feedCampfire · Foundation entries, row 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/camp-data.test.mjs`, `npm test -- tests/sim/camp-programs.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, `npm run typecheck`.
- **Depends on:** none

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — (new) How long does fuel burn in the campfire of the camp, and when does nature energy come back there? — D-1007

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me the short form your method gives and the report path.

## Entries of the rows named above, written before slice 1, with their ranges now

- Foundation entries, row 6: `foundations/decisions.md:11189-11205` D-1007
