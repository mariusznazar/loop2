You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 20 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-20-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-20/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 20 — „Zdrowie” comes with the first moss or the first attack

- **Goal:** What reveals one thing may be a list of events in its data, the first that happens revealing it: `revealedBy` of a condition takes one event or a list. „Zdrowie” is revealed by the first gathered moss or by the first attack of any creature, and an attack after the moss does not bring it again. Every reader of `revealedBy` of a condition reads both forms: what a game minute reveals, the note of the first chill, and the completing of the Understanding of a carried game, where any event of the list that a held thing proves is enough. A thing with one event keeps its form. The failing test written first is `tests/sim/condition-discovery.test.mjs`: moss first, attack first, each once, and an older save whose player did not know the condition getting it at the next such event. `rule-pick-data.test.mjs` names the groups of today's conditions, „Zapas” and „Wolne miejsca w plecaku” in Plecak, and its line `decision:` quotes D-290 as Slice 2 reworded it. `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs` and `tests/sim/data.test.mjs` are left failing for Slice 21.
- **Change:** `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/understanding.ts` ·
  `src/browser/sim/completed-understanding.ts` ·
  `tests/sim/condition-discovery.test.mjs` ·
  `tests/sim/completed-understanding.test.mjs` ·
  `tests/sim/rule-pick-data.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:61-61` To do, point 5 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:129-131` Context, moss and discovery ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/revealing-events.ts` ·
  `src/browser/sim/data/revelations.ts` ·
  `foundations/decisions.md:9385-9443` D-128 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:7818-7847` D-143 ·
  `foundations/decisions.md:4612-4632` D-548 ·
  `foundations/decisions.md:11737-11762` D-290 ·
  `foundations/invariants.md:1217-1225` understanding-order ·
  `foundations/invariants.md:1447-1455` first-exploration-discovery ·
  `foundations/invariants.md:1207-1215` loop-run-knowledge ·
  `foundations/invariants.md:1457-1465` new-account-first-pass ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — every reader of what reveals a thing
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-discovery.test.mjs`, `tests/sim/completed-understanding.test.mjs`, `tests/sim/rule-pick-data.test.mjs`, `tests/sim/combat-discovery.test.mjs`, `tests/sim/carried-save.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the band and the chronicle at the first moss.
- **Depends on:** Slice 19 · Slice 10

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-128: `foundations/decisions.md:9364-9415`
- D-121: `foundations/decisions.md:9129-9198`
- D-143: `foundations/decisions.md:7821-7845`
- D-548: `foundations/decisions.md:4612-4633`
- D-290: `foundations/decisions.md:11708-11734`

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
