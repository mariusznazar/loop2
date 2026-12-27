You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 25 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-25-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-25/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 25 — the comments that keep old names and one list of a test

- **Goal:** The comments of `element-words.ts` (about line 43), `gear-places.ts` (about line 16) and `rule-picks.ts` (about lines 345 and 362) that name a condition use its new name from the table of the task's point 1. `tests/sim/condition-direction-check.test.mjs` says its list `REVERSIBLE` holds one condition of each kind that has a second direction: it holds `backpackRoomBelow` too, which Slice 10 added. The piece „the word of the direction with its joint, taken from `directions`” stands twice, as `directionPiece` in `src/browser/view/rule-sentence.ts` and inside `conditionWords` of `src/browser/sim/carried-programs.ts`: it stands once, in the simulation, and both use it, with no change of what either writes. `guidelines/coding-content-data.md` (about lines 69-74) says what a `became` row of the former names gives: it says too that a row of a condition may name a direction. The comment of `rule-sentence.ts` at about line 104 that names a condition by an old name takes the new one. `guidelines/styleguide-browser-view.md` (about line 989) lists what an open row of a condition unfolds as the pick of the condition, the number and the target: it names the switch of the direction too, between the pick and the number.
- **Change:** `src/browser/sim/element-words.ts` ·
  `src/browser/sim/gear-places.ts` ·
  `src/browser/view/rule-picks.ts` ·
  `tests/sim/condition-direction-check.test.mjs` ·
  `src/browser/view/rule-sentence.ts` ·
  `src/browser/sim/carried-programs.ts` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md`
- **Model:** same — kept with the cycle's class
- **Risk:** trust boundary — `src/browser/sim/carried-programs.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; `python ../../heavy/heavy.py -- npm test -- tests/sim/condition-direction-check.test.mjs`, and likewise `tests/sim/carried-programs.test.mjs` and `tests/view/condition-lines.test.mjs`.
- **Depends on:** Slice 23

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
