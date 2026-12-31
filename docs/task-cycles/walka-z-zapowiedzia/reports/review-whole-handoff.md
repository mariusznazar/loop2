# Handoff: review of the whole change (role `review-whole`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: the whole change, the range `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6..HEAD` (HEAD is `a2f062c19`). Commits of `main` were merged into the branch six times; the task's own change is `git diff origin/main...HEAD`. You made none of it. Read-only
- Answers of the cycle's two questions: the change touches trust boundaries (the saved game's reader and the carrying of older games, the programs a player sends, the sprite drawing data) — check crafted input there; the task holds an irreversible operation (carrying saved games) that the change only prepares
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (two descriptions; its head says which binds). Changes the author made after it was frozen, all binding: the fox has 30 health and blows 4 and 10 (more than the wolf, on purpose); the saved-game version of this task is 47 (46 came with `main`); the fight's rows of strength stand under the scene; numbers there show no maximum; the move of tabs and buttons by the creature's row, and a rule row growing by the reason „trwa walka” as on `main`, are accepted
- Plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md`. Spec: none
- Reports of executors: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-<n>-report.md` for each slice the table marks „judged by the whole-change review”; walks are in the reports of slices 4, 16, 21, 25, 26, 27, 42 and in `walk-fix-1-report.md`; fixes and merges: `ci-fix-1-report.md`, `ci-fix-2-report.md`, `fox-1-report.md`, `merge-3-report.md` to `merge-6-report.md`
- Minor and out-of-scope findings of the slice reviews: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-3-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-5-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-15-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-18-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-20-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-37-report.md`, `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-41-report.md`. Judge which of them your report lists
- Known and left for the return step, judge them as you see fit: *Verification* lines of new decisions that say no test checks them; the D-833 example of a sign; D-1060 and the comments `src/browser/styles.css:1676`, `src/browser/run-screen.css:994` that state old lists or counts
- Known and left for the end of the project: Las — wataha, wataha II, wilczy trop and wyręb are not harder than the maps that open them
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-whole-report.md`. The cycle's script `task-cycle/remarks_check.py` reads it; if your harness refuses the write, return the report whole as your answer. Name for each blocking finding the slice it comes from, or that it comes from none
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and other files of the record directory beyond those named here are not yours to read
- All the product's tests run in CI on a branch for this head; do not run the full gate, run only tests named by their file

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries (= Slice 1) | 3d32afc5d | same, the-way-stage, claude-sonnet-5-6 | none | 852e6852b | clean, only decisions.md and the seven quoting test files named in the report | judged by the whole-change review |
| 2 | 852e6852b | same, the-way-stage, asked for sonnet | none | 9129f8d9b | clean, 5 files as Change, checks with exit codes, own-work check present | judged by the whole-change review |
| 3 | 9129f8d9b | same, the-way-stage, asked for sonnet | trust boundary | 281707fc6 | clean, 11 files as Change plus action-targets.ts named in the report; checks with exit codes; own-work check present | review PASS (`reports/review-slice-3-report.md`), 2 Minor kept for the whole-change review |
| 4 | 281707fc6 | same (raised from cheaper: it walks the game), the-way-stage, asked for sonnet | none | 9bb553ebc | clean; 8 files as Change; checks with exit codes; own-work check present; combat-spells and rule-conditions tests (not on the slice's list) are owned by Slices 10 and 6 | judged by the whole-change review |
| 5 | 9bb553ebc | same, the-way-stage, asked for sonnet | trust boundary | 4610e12a3 | clean; 10 files as Change; checks with exit codes; own-work check present; other tests naming kickPaw all owned by later slices | review PASS (`reports/review-slice-5-report.md`), no findings |
| 6 | 4610e12a3 | same, the-way-stage, asked for sonnet | none | 767fad517 | clean; 10 files as Change; one failing test (saved-game-functions) fails on the slice base too and is owned by Slice 19 | judged by the whole-change review |
| 7 | 767fad517 | strongest (claude-opus-5-6), the-way-stage, asked for opus | none | 0aef0d14f | clean; saved-game.ts and scene-fight-frame.ts outside Change (needed by the build and the dodge), two comments changed on the orchestrator's request; checks with exit codes; own-work check present | judged by the whole-change review |
| 8 | 0aef0d14f | same, the-way-stage, asked for sonnet | none | a0b48e6cb | clean; 2 files as Change; checks with exit codes; own-work check present; measurement left to the orchestrator | judged by the whole-change review |
| 15 | a0b48e6cb | same, the-way-stage, asked for sonnet | trust boundary | 7c9dc393b | clean; 9 files as Change; two failing cases of fight-effects fail on the base too (slow and blowCut, Slice 17) | review FAIL (1 Important, 1 Minor), fix 7c9dc393b, review of the fix PASS (`reports/review-slice-15-fix-report.md`) |
| 32 | 7c9dc393b | same, the-way-stage, asked for sonnet | none | e5d71eb93 | clean; 5 test files as Change; 143 of 143; knowledge-trees stays failing for Slice 31 (held) | judged by the whole-change review |
| 34 | e5d71eb93 | same, the-way-stage, asked for sonnet | none | 35f5c3f51 | clean; 3 foundation files and 5 test comment lines; foundation check 131 to 148, the new ones quotes owned by Slices 9, 10, 11, 17, 22, 36 | judged by the whole-change review |
| 35 | 35f5c3f51 | same, the-way-stage, asked for sonnet | none | b0381199c | clean; 8 files as Change plus body.ts and coding-simulation-module.md sent back; 142 of 142 | judged by the whole-change review |
| 36 | c10b2688b | strongest (claude-opus-5-6), the-way-stage, asked for opus | none | 2f852a662 | clean; 7 files as Change, plus opponent-prepares.test.mjs and game.ts sent back; 154 of 154; own-work check present; testing.md read to the trust boundary table (not one) | judged by the whole-change review |
| 44 | 2f852a662 | same, the-way-stage, asked for sonnet | none | b317eeabc | clean; Change plus fight-turns.test.mjs and character-skills.test.mjs; 56 and 24 pass; the other quoted files are held by later slices | judged by the whole-change review |
| 37 | b317eeabc | same, the-way-stage, asked for sonnet | trust boundary | bc31c9123 | clean; Change plus two condition-listing tests; 216 of 216 | review PASS (`reports/review-slice-37-report.md`), 2 Minor kept for the whole-change review |
| 38 | bc31c9123 | same, the-way-stage, asked for sonnet | none | 47f0d8fd2 | clean; Change plus rule-faults.ts and its test sent back; 238 of 238; the executor read a report outside its handoff and said so | judged by the whole-change review |
| 39 | 47f0d8fd2 | same, the-way-stage, asked for sonnet | none | 13b34a753 | clean; checks with exit codes | judged by the whole-change review |
| 40 | 46fc23b96 | same, the-way-stage, asked for sonnet | none | eccc63399 | clean; 2 files as Change plus the skill sentence sent back; 93 of 93; measurement 3 ordered | judged by the whole-change review |
| 41 | eccc63399 | same, the-way-stage, asked for sonnet | trust boundary | e27c3d2af | clean; 3 files; 69 of 71, the two failures announced for Slice 17 | review PASS (`reports/review-slice-41-report.md`), 2 Minor kept for the whole-change review; its three other failures are owned by Slices 31 and 22 |
| 9 | 2d8813888 | same, the-way-stage, asked for sonnet | none | f9b229ff1 | clean; maps.ts, one program, tests; seven test files outside Change fixed and named; 114 of 116, two owned by Slice 45 | judged by the whole-change review |
| 45 | ca56ec704 | same, the-way-stage, asked for sonnet | none | ed23f3a32 | clean; 8 test files; 154 of 154 | judged by the whole-change review |
| 10 | ed23f3a32 | same, the-way-stage, asked for sonnet | none | 36169b644 | clean; test files only; 36 of 36 | judged by the whole-change review |
| 11 | 36169b644 | same, the-way-stage, asked for sonnet | none | d1920d29a | clean; tests only; 116 of 121, five wait for the saved-game reader (Slice 18) | judged by the whole-change review |
| 12 | d1920d29a | same, the-way-stage, asked for sonnet | none | 5cb04d001 | clean; seven test files; 106 of 109, three wait for the saved-game reader (Slice 18) | judged by the whole-change review |
| 13 | 5cb04d001 | same, the-way-stage, asked for sonnet | none | 99ab1b304 | clean; three test files; 124 of 124 | judged by the whole-change review |
| 14 | 99ab1b304 | same, the-way-stage, asked for sonnet | none | 9bbf321ea | clean; test files; 206 of 206 | judged by the whole-change review |
| 16 | e0ea30f40 | same, the-way-stage, asked for sonnet | none | 99bf0a9e9 | clean; 27 of 27; walk passed for wolf, bear, fox in both layouts | judged by the whole-change review; concern: a thrown-over creature is inferred by the view |
| 17 | 99bf0a9e9 | same, the-way-stage, asked for sonnet | none | cd0f4f6c1 | clean; 46 of 46 | judged by the whole-change review |
| 22 | cd0f4f6c1 | same, the-way-stage, asked for sonnet | none | c051d3b14 | clean; six test files and size test pass | judged by the whole-change review |
| 23 | 91352a38a | same, the-way-stage, asked for sonnet | none | 3f68d6113 | clean; 56 of 56 and 35 of 35 | judged by the whole-change review |
| 24 | 3108c59eb | same, the-way-stage, asked for sonnet | none | 393b2ab62 | clean; 140 of 140 and size test | judged by the whole-change review; two repeats of scene-fight-plan.ts named by the executor |
| 42 | 393b2ab62 | same, the-way-stage, asked for sonnet | none | 40b16e915 | clean; 89 tests of eight view files, token and size tests; screenshots of four real fights | judged by the whole-change review |
| 25 | 40b16e915 | same, the-way-stage, asked for sonnet | none | e82dd954a | clean; 142 of 142; walk in both layouts; no jump at 360 px on the long list and the open editor | judged by the whole-change review; two faults of earlier slices found by the walk |
| 26 | 8b9ef1be7 | same, the-way-stage, asked for sonnet | none | 9ddce85ec | clean; 52 tests, size rule, walk in both layouts; one line of conditions.ts outside Change, as the Goal needs | judged by the whole-change review |
| 43 | 9ddce85ec | same, the-way-stage, asked for sonnet | none | e32683ceb | clean; 38 tests, token and size tests | judged by the whole-change review |
| 27 | e32683ceb | same, the-way-stage, asked for sonnet | none | b6f22272f | clean; 280 view tests, token and size tests, walk in both layouts | judged by the whole-change review; concern: the sign greys only inside a disabled button, no screen draws that |
| 28 | b6f22272f | same, the-way-stage, asked for sonnet | none | 020e74eaf | clean; 37 of 37 and loot 14 of 14 | judged by the whole-change review |
| 46 | 020e74eaf | same, the-way-stage, asked for sonnet | none | ee013a6ce | clean; 83 of 83 | judged by the whole-change review |
| 47 | ee013a6ce | same, the-way-stage, asked for sonnet | none | 50bac11e0 | clean; 42 of 42 | judged by the whole-change review |
| 29 | 50bac11e0 | same, the-way-stage, asked for sonnet | none | 0606b2141 | clean; 22 of 22 | judged by the whole-change review |
| 48 | 0606b2141 | same, the-way-stage, asked for sonnet | none | 88617a55d | clean; 30 of 30 | judged by the whole-change review |
| 30 | 88617a55d | same, the-way-stage, asked for sonnet | none | fd634f00a | clean; 95 of 95 | judged by the whole-change review |
| 31 | fd634f00a | same, the-way-stage, asked for sonnet | none | e1981db0a | clean; 67 of 67; expectations of spells updated beyond the Goal, accepted | judged by the whole-change review |
| 18 | e1981db0a | strongest, the-way-stage, asked for opus | trust boundary | 4c13a1bbc | clean; 265 of 265 in review | review PASS (`reports/review-slice-18-report.md`), 2 Minor kept for the whole-change review |
| 19 | 4c13a1bbc | same, the-way-stage, asked for sonnet | none | 2fabade20 | clean; 188 and 126 pass; foundation check 0 errors | judged by the whole-change review |
| 20 | 2fabade20 | strongest, the-way-stage, asked for opus | trust boundary | f7d93ddf0 | clean; 319 and four sweeps pass in review | review PASS (`reports/review-slice-20-report.md`), 2 Minor kept for the whole-change review |
| 21 | f7d93ddf0 | same, the-way-stage, asked for sonnet | none | 036f360c0 | clean; 26 of 26, walk in both layouts | judged by the whole-change review |
| 33 | 3412861c6 | same, the-way-stage, asked for sonnet | none | a2f062c19 | clean; icon and quality tests, foundation and instruction checks 0 errors | judged by the whole-change review |


## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 47 (another task takes 46 and enters main first; merge it before raising the version; where the plan or a description says otherwise, 47 holds). They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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
