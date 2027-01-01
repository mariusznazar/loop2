# Handoff — author of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer here is that person's approval.

## Your stage

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole; a file it names only when its step comes.
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- Boundary: you make the code, the tests and the foundation entries of the task, commit on the task branch and return before review. Do not start a review or open a pull request.
- Worktree: `.`, branch `task/drogowskazy-w-programie`, base `4cd1e2ac5`. Work only there.
- Directory for working copies: `.runs/author/`.
- Report file: `.runs/task-cycles/drogowskazy-w-programie/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of `.runs/task-cycles/drogowskazy-w-programie/` are not yours to read, save the ones named here.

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

## The task

Frozen task, read whole: `.runs/task-cycles/drogowskazy-w-programie/task.md`. Its *Settlements to record* (rows 1–8) and the projected entry quoted in *Decisions in play* ("By what does a program steer a journey?") are yours to write: this task is the one that writes that entry.

## Answers of the start of the cycle

- Trust boundary: yes — the load of a saved game and the check of a program (`src/browser/sim/saved-game.ts`, `program-check.ts`, `carried-*.ts`). Every review checks crafted input there.
- Irreversible operation: no.
- Saved-game version: **54**, not the next free one. Main holds 52, another branch brings 53, and two further tasks take 55 and 56. If main holds 53 when you work, that changes nothing; if main holds 54 or higher, stop and return a question.
- New decisions take numbers from D-1575 to D-1594.

## What to read

- Foundation entries (`foundations/decisions.md`, each whole): D-22, D-26, D-118, D-120, D-126, D-289, D-290, D-305, D-306, D-310, D-375, D-376, D-443, D-486, D-487, D-491, D-548, D-988, D-1161, D-1166, D-1205, D-1471, D-1475, D-418 (where screenshots lie). Find the decisions on the version of the saved game yourself in the section on saving.
- Invariants (`foundations/invariants.md`): program-rule-pick, program-functions-as-rules, program-closed-lists, walk-feasibility, walk-target, program-world-reference, content-identifiers, map-run-repeatability, simulation-randomness, simulation-inputs, simulation-isolation, exploring-reveal, move-reach.
- `foundations/part_map.md`: parts `simulation` and `browser-view`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md` (its section „Gdzie dochodzi nowa mechanika” lists the places every new condition needs), `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`.
- `src/browser/AGENTS.md`, and `.claude/skills/loop2-play/SKILL.md` for the game in a browser (item 9 of the task changes it; check whether a second copy of the skill must stay in line).
- Definition of the project, only if a sentence of the task needs its source: `the project definition, a note of the author`, points 13, 14, 28, 29. It is a private note: never put its path into a committed file, a commit message or a request.

## Acceptance you must show

1. The browser trial of the first criterion (computer and phone 360 × 740): one program, no change during the journey, at least 10 tiles from the camp and back, no editor text outside its place.
2. The second criterion (a game map).
3. The third criterion: programs without the new words give on every map the same runs as before the change. Show it by a comparison of base and head; split it by seeds into parts and run them side by side.

## Rules of this computer and of the requester

- Public repository: no path to a private note, no absolute path of this computer in a committed file or a commit message. Before every push, check the diff and the commit messages of the pushed range for such paths.
- Before every test run and build: at least 5 GB of memory free. Tests in 2 processes. Wait for a result with a loop, not with a fixed sleep.
- `tests/quality`, `npm ci` and larger test batches run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. The same holds for any subagent you start.
- Never run locally the whole set of tests, nor the whole directories `tests/sim` or `tests/view`, and no full gate. Order them on GitHub: push the branch, then `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/drogowskazy-w-programie`, and read the result. Locally run only the files that concern the change. The pull request is opened by the orchestrator, not by you.
- Break code on purpose only together with the test that should catch it, and run only that test.
- Browser: one at a time, at least 6 GB of memory free, headless.
- Screenshots of the computer and the phone are to go into the pull request: store them where D-418 gives (`mariusznazar/screenshots`, directory `loop2/drogowskazy-w-programie/`, branch `loop2/drogowskazy-w-programie`) and give in your report each image's link by commit.
- Comments, identifiers and commit messages in English; texts the game shows in Polish, word for word as the task gives them.

## Questions

Return a question to the orchestrator as your method gives it; do not ask a human.
