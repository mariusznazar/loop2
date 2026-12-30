# Handoff — author of the whole change (stage: make-change)

The person who requested this cycle delegated intermediate choices to the orchestrator. You make the change as its one author. Do not ask the human anything; return `questions` to the orchestrator.

- Worktree (work only here, from its root): the task's worktree — branch `task/udzwig`, base 3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author"
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`
- Frozen task (read whole): `.runs/task-cycles/udzwig/task.md`
- Your directory for working copies: `.runs/author/`
- Report path: `.runs/task-cycles/udzwig/reports/author-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory beyond those named here.

## Working copies (copied word for word)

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

## Answers of the two questions at start

- Trust boundary: no file of a trust boundary of the part map is expected to change. If one has to (for example `saved-game.ts` or a `carried-*.ts`), do it, say so in your report, and check crafted input there.
- Irreversible operation: none.

## What to read

- Foundation: D-64, D-379, D-495, D-496 (all four change), D-199, D-200, D-206, D-463, D-492, D-192, D-120, D-376, D-493, D-770 (they stay; open whole those the work touches), and the part-map entries of `simulation` and `browser-view`. Numbers D-1280–D-1289 are reserved for this task; it is expected to need none.
- The new wording of D-64 is the quoted text in the task's *Decisions in play*. Its Rationale and Rejected follow the definition without the sentences on the carcass: `the project definition, a private note of the author`, lines 164–177 (read only those; nothing on places-instead-of-pieces or the carcass goes into this change). The repository may be public: never name the private note or its path in a tracked file.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `guidelines/coding-saved-game.md` if you touch a file it names; `guidelines/coding-balance-instrument.md` if you touch `balance/`. Also `src/browser/AGENTS.md` and `AGENTS.md`.
- Tile and icons: if the branch needs an icon or a drawing, read `.claude/skills/loop2-scene-art/SKILL.md`.

## Saved game version

Judge by D-206 whether this change raises `SAVED_GAME_VERSION` (now 44 on the base), and say in the report why. If a new version is needed, use **46**: 45 is taken by another task that merges earlier, and the next one after 46 belongs to the combat task. Do not use 45. The branch `task/walka-z-zapowiedzia` and its map and save are not yours; do not touch them.

## Rules of this computer (several sessions share its memory)

- Before every test run and build, at least 5 GB of memory must be free; tests run in 2 processes (for `node --test` pass `--test-concurrency=2`).
- `tests/quality`, `npm ci` and any larger batch of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait for a result with a loop that checks for it, never a fixed sleep.
- Break code on purpose only while running just the test meant to catch it.
- Do not run the full gate (`npm test`) locally; CI on the request runs it.
- At most one browser at a time, headless, and only with at least 6 GB free.
- `npm ci` is already running in the background in this worktree (log `.runs/task-cycles/udzwig/npm-ci.log`, ends when `npm ci` exits). Do not start a second one; wait for it before building.

## Commits

Commit messages in English, in the form of the existing commits (`git log`), `git add` by path only, never `-A`. Do not push.
