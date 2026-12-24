# Handoff: correction 1 for the human's remarks, author

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never call an answer of the orchestrator the human's approval.

- **Worktree (work from its root):** `the task's worktree`, branch `task/nastepcy-dzisiejszych-rzeczy`. `origin/main` is merged (`0232e292`); the pin is `41f4444b` and `.the-way` stands on it.
- **Method:** read `.the-way/task-cycle/change/SKILL.md` whole; your variant is "a correction for the human's remarks". Read a file it names only when the step that names it comes. Foundation entries you write as `.the-way/task-cycle/skill/foundation_step.md` gives.
- **Remarks, binding:** `reports/correction-1-remarks.md` in `.runs/task-cycles/nastepcy-dzisiejszych-rzeczy/`. It is in Polish. Read it whole.
- **Frozen task:** `.runs/task-cycles/nastepcy-dzisiejszych-rzeczy/task.md`. Read it whole. Its part two (items 6 to 11, *Decisions in play*, the answer to Q3) is now due.
- **Request:** https://github.com/mariusznazar/loop2/pull/253. The earlier author's report is `reports/author-report.md` and its probe `reports/author-probe/`. You may read these two; no other file of the record directory except those this handoff names.
- **Report path:** `reports/correction-author-report.md` in the record directory. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- **Directory for your working copies:** `.runs/correction-author/`.
- **Stage boundary:** the change, its focused checks, its foundation entries, the own-work check, commits, the report. No push, no edit of the request, no review.

## The two questions at start

Trust boundary: yes, `assets/sprite-variants/**` and picture files are files from outside. Irreversible operation: no.

## What the remarks ask

1. Into the game: stick variant 1, berry bush 1, moss 3, dust 3, campfire 1; the new campfire everywhere, the picture band of Siedziba and the tutorial window included. The other variants of these five things are removed from the repository.
2. Points 8 and 9 of the remarks are new work in the same request: movements may repeat (decisions, invariant and the tests of PR 252 and PR 257; the finished movements stay; „Idź” and „Idź — ognisko” get the ordinary step with no basket and no brushwood); and three new variants each for the fibre and for the herb, less fairytale-like than today's, on the drawings page beside the present ones. The merge does not wait for that choice. Recommend none and rank none, in the report and elsewhere. Only the human chooses drawings.
3. `main` now holds variants `a`, `b`, `c` of the forest under `assets/sprite-variants/landscapes/forest/`. The human keeps the present forest on the map Las and keeps `a`, `b`, `c` for future maps. Delete none of them. Where D-601 or another statement says variants not chosen leave the repository, write this exception as the human gave it.

## Orchestrator's choice on point 8 (provisional)

"Znika wymóg, że każdy zasób i każda czynność ma ruch i rzecz tylko dla siebie": drop the uniqueness of the movement of a gathering, and of the movement and held thing of an action outside a fight. Each resource keeps a prop picture of its own, because the remarks keep the demand that the character walks to the right thing. Every action still has a movement. The actions of a fight and the creatures are not named by the remark and keep their rules. If the sources you read show this reading to be wrong, return `questions`.

## Read

- Foundation, by identifier: D-18, D-271, D-315, D-316, D-317, D-318, D-349, D-364, D-366, D-373, D-389, D-415, D-600, D-601, D-640, D-710, D-720, D-792, D-832; invariants `scene-picture-coverage`, `sprite-credits`, `sprite-file-content`; the facts `smoke-fire-particle-licence` and `cc-by-3-adaptation-credit`. More by "Reading the foundation" in `.the-way/elements/common/way_of_working.md` where your change reaches further, and name each such reach.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- `.claude/skills/loop2-scene-art/SKILL.md`; `.claude/skills/loop2-play/SKILL.md` before you run the game.

## Looking at the result

Items 8 and 9 of the task are due: the movements of gathering and of the other actions and the landscapes are merged. Look at each chosen thing on each landscape it stands on and on the maps with night, in phone width, and at the movements beside the chosen things (the hand meets the thing, the character does not cover it whole). Night light may be changed only as item 9 of the task gives. Name what you did not look at.

## Limits of this computer

- Before tests or a build, at least 5 GB of memory free; tests with at most 2 processes at once (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger sets of tests run always in the background, through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Do not run the full gate (`npm test`) here; CI on the request is the gate.
- One browser at a time, with at least 6 GB free, headless. Check the memory and stop where it is short. Never end a process you did not start.
- `node_modules` of this worktree: the orchestrator runs `npm ci` through the queue; check it has finished (`node_modules/.package-lock.json` exists) before you build.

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
