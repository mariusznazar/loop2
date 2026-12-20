# Handoff — review of the whole change (task podzial-game-i-run)

You review the whole change of the task `podzial-game-i-run` as an agent that did not make it. The user's delegation:
the person who requested the cycle has delegated intermediate choices to the orchestrator; ask the human nothing.

- Worktree (work from its root): `the root of the task's worktree`, branch `task/podzial-game-i-run`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), read whole; a file it names only when the step that names it comes. Variant: the whole change (route: one author without a plan, so no slices, no plan, no spec).
- Range: base `0b061a54e8c1df38b42a6d9f5836d9b8c8af4be1` to head `4b01f04d` (six commits: `d3113c99`, `eb2b6410`, `f4bddf66`, `e473ddea`, `430bf1a1`, `4b01f04d`). Read the full diff of the range.
- Frozen task (the requirement; read whole): `.runs/task-cycles/podzial-game-i-run/task-frozen.md`. It binds with its *To do* 1–9, *Acceptance criteria*, *Questions to settle* and their answers, *Decisions in play* and the three rows of *Settlements to record*.
- The author's report: `.runs/task-cycles/podzial-game-i-run/reports/author-report.md` (and, beside it, `reports/stryker-survivors.md`: the survivors of StrykerJS on the base, game.ts and run.ts; `reports/author-stryker-rerun-1.log` and `-2.log`).
- Answers of step 4: touches a trust boundary **yes, by import edits only** (`src/browser/sim/saved-game.ts` imports `run.js`; check that crafted input at that boundary is handled exactly as before and that nothing in it but the import line changed); holds an operation that cannot be undone: no. The task moved no pin.
- You select your own foundation entries and guidelines by the parts of the change (part `simulation`, and `browser-view`/`balance` for importers), by "Reading the foundation" in `.the-way/elements/common/way_of_working.md`, and the guideline files each whole: at least `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`.

## What the orchestrator wants you to check, besides your method's own list

1. Every item of the task: the five comments of *To do* 6 (does each say what the task asks, and meet the rule "Comments" of `guidelines/coding.md`?), the header of `now-next.ts`, the table of `coding-simulation-module.md`, no re-export left in `game.ts`, `run.ts` or the files that come from them, no test that changed an expectation or a check after the first commit (`d3113c99` and `eb2b6410` add tests; the cut `f4bddf66` is to change only import lines of tests).
2. The author's gaps, which I (the orchestrator) did not close: its **Unread material** says D-35, D-425, D-248, D-25, D-190 and D-71 were read only as the decision index gives them (binding sentences and scope). Read those six whole yourself and judge the change against them, in particular D-25 ("Wyczuj" pays energy at once, also with nothing found), D-248 (save time written outside the clock file), D-190 (two details of the clock; the comment over `teamAfterDeath`), D-35 (`game.ts` stays the exemplar: commands that take explicit state and return state and events).
3. Behaviour: the rebuild of `advanceMinutes` (named stages on one state, no dependence on the order of overwriting `team`) and of `minuteBeforePick` (one state of what the activity leaves). Judge by reading that the order of effects, which `team` wins, the energy paid and the practice given are unchanged from the base; the orchestrator compares a full `progression` after your review, so your reading is the first line of defence, not the last.
4. The author made choices the task does not name; judge each against the task and say whether it is a defect or acceptable: the new file `safe-moment.ts` (requireSafeMoment), `teamAfterFirstCompletion` in the clock file, removal of `export { mapRunEnded }` from `run.ts`, `run-readings.ts` as the name for `ruleSigns` + `nowAndNext`, `landUse`/`finishUse` generic over a value holding a landing. Check "Questions to settle" 6: the clock file exposes no `usesAt`, `momentAfter` or `renewalMs`.
5. The author's concerns (in its report): `src/browser/sim/types.ts:23` re-exports ten types, which the new rule (row 1) now forbids for every simulation file; `loop.ts` holds two copies of the safe-moment guard; row 3 of the settlements sits in the balance skill which `AGENTS.md` points to only for balance work. Grade them as your method does, and say whether each is inside this task's scope (the task's *Out of scope* and *Settlements to record* are the measure).
6. The part map and the foundation: run nothing heavy; you may read `foundations/part_map.md` and say whether a file the change adds belongs to the part as claimed.

## What you may run

Not the product's gate (`npm test`), not the `progression` measurement, not a Stryker run over whole `game.ts` or `run.ts` (the orchestrator holds the full runs, one at a time). Allowed: focused `node --test <file>`, `npm run --silent typecheck`, `node tests/quality/eslint-size-rules.mjs`, `python -B .the-way/elements/common/foundation_check.py`, and — the testing guidelines ask for it for changed files of `simulation` — StrykerJS limited to the new files (`--mutate "src/browser/sim/resurrection.ts,src/browser/sim/run-readings.ts,src/browser/sim/landing.ts,src/browser/sim/safe-moment.ts"`), classifying each survivor as the guidelines give. Run commands from the worktree's root; give each command and exit code in your report.

## Working copies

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

Your directory for working copies: `.runs/review-whole/`. You are read-only on the product's tracked files.

## Report

Write the full report to `.runs/task-cycles/podzial-game-i-run/reports/review-whole-report.md`; its first line is `PASS <sha>` or `FAIL <sha>` (or `questions`). The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). If you are refused the write, return the report whole as your answer. `cycle.md` and other files of the record directory are not yours to read beyond those named above. Return the first line, a one-line check result naming what failed or did not run, the report path, questions and concerns, each reach beyond this handoff, **Unread material** (what this handoff names or you selected that stayed unread or was read in part, or `none`), and **Searches not found or unclear** (or `none`). Mark each blocking finding `Contradiction: yes|no` as your method gives, and mark each Minor finding as inside or outside the task's scope.
