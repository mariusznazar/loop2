# Handoff: fox-1 (a correction of numbers the author chose)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`; no other agent writes in it
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`; your variant: a correction after the human's remark. Product guidelines: `guidelines/coding.md`, `guidelines/testing.md`; foundation entries only through the skills `the-way-record-*`
- Task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (frozen, two descriptions, its head says which binds); this correction overrides its creature table for the fox
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/fox-1-report.md`; your directory for working copies: `.runs/fox-1/`

## The correction (the author, 2026-12-30)

The fox has 30 health and blows 4 (the ordinary one) and 10 (the strong one), in place of 24, 3 and 8; it still does not defend; the wolf is unchanged. The attacks on „Las — głębiej” I–IV become rarer (about 6 to 9 fights in one map run). The author knows the fox then has more health than the wolf and is still the easier one, and that „Las — głębiej IV” then comes out harder than „Las — wyręb”; that last is evened after this task, in the measurement at the end of the project, so do not tune „wyręb”, the wolf or the bear.

Measured starting point (`.runs/task-cycles/walka-z-zapowiedzia/reports/measure-1-report.md`, variant c): chance per minute / quiet minutes of I 0.028/54, II 0.030/50, III 0.032/47, IV 0.033/46. Each of the four stays solvable and harder than the map that opens it, the share solved of its best reference program about as the report gives. The jar maps keep their numbers.

## What follows

Change the data (`src/browser/sim/data/creatures.ts`, `maps.ts`), every foundation entry and comment that states the old numbers of the fox or of these four attacks, and every test that asserts them or a consequence of them (search, do not rely on a list). The acceptance test on the fox (`tests/sim/fight-losses.test.mjs`) must still hold. Verify with the instrument (`.claude/skills/loop2-balance/SKILL.md`) on the four maps; the measurement of all maps is ordered by the orchestrator on GitHub after your commit. Compare the failing test names of `tests/sim`, `tests/balance` and `tests/view` before (at the current head, in a copy) and after: no name may be new. Commit by paths. Also correct the fox's numbers in the unmade slices of `.runs/task-cycles/walka-z-zapowiedzia/plan.md`, where it states them.

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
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
