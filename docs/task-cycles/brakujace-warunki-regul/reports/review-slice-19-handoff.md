You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You review one planned slice that another agent made. Method: `.the-way/task-cycle/review/SKILL.md` — read it whole, a file it names only when its step comes. You are read-only on the product.
- Range to review: `bd601ace..c9bf98bb`, slice 19.
- Author reports: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-19-report.md`.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md`.
- Trust boundary: yes — check crafted input from files and the network at the boundary the range touches. No operation that cannot be undone.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-19-report.md`, its first line `PASS <sha>` or `FAIL <sha>`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-slice-19/`.
- `cycle.md`, `plan.md` and the other files of the record directory are not yours to read, save those named here.

## The slice's section of the plan, word for word

### Slice 19 — „Mam co najmniej” becomes „Zapas”

- **Goal:** The kind `itemAtLeast` is gone from the closed list, and `former-names.ts` says it became `itemBelow` with `opposite: true`, so the reader of older saves, which Slice 11 taught to carry a direction, turns a program's „Mam co najmniej 5 szt. · Patyk” into „Zapas co najmniej 5 szt. · Patyk”. A player who knew „Zapas poniżej” or „Mam co najmniej” knows „Zapas”, once. A document of version 34 that names `itemAtLeast` is refused, as any kind off the list; the version stays 34, since no save of it stands outside this change. „Zapas” is revealed by the first finished exploration in both directions, and the first piece of an ingredient brings no condition. No file of `src/` or `balance/` names `itemAtLeast` but `former-names.ts`; the view names it nowhere since Slices 1 and 9. `program-closed-lists.test.mjs` leaves the kind out. The failing test written first is a case of `tests/sim/former-names.test.mjs`. Left failing: `tests/sim/discovery.test.mjs`, `tests/sim/craft-and-tend.test.mjs`, `tests/sim/summon.test.mjs`, `tests/sim/item-at-least.test.mjs`, `tests/sim/extraction-discovery.test.mjs` and `tests/sim/data.test.mjs` for Slice 21, `tests/sim/rule-pick-data.test.mjs` for Slice 20, and `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-fields.test.mjs`, whose kept documents hold the old kind, for Slice 22. The comment in `types.ts` at about line 48, which names a condition by an old name, takes the new one. Comments in `rule-conditions.ts` (about lines 35 and 148) and `data/conditions.ts` (about lines 98 and 195) that name a condition by an old name take the new one.
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/data/former-names.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/sim/understanding.ts` ·
  `src/browser/sim/rule-conditions.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/program-closed-lists.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:41-41` To do, point 1, Zapas ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:50-51` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:62-62` To do, point 6 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:67-69` To do, point 8 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/coding-saved-game.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:4634-4648` D-549 ·
  `foundations/decisions.md:11595-11611` D-423 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — a trust boundary and a kind that leaves the closed list
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/rule-conditions.test.mjs`, `tests/sim/rule-faults.test.mjs`, `tests/view/program-editor.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/balance/agreement.test.mjs`; `git grep -n itemAtLeast -- src balance`, whose matches stand in `former-names.ts` alone; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the pick of a condition of the backpack.
- **Depends on:** Slice 11 · Slice 14 · Slice 15 · Slice 17 · Slice 18

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-549: `foundations/decisions.md:4634-4652`
- D-423: `foundations/decisions.md:11568-11586`
- D-376: `foundations/decisions.md:9870-9897`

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

## Mechanical check

The range changes five test files outside the *Change* of the slice (the executor report names them). Tests the plan leaves failing for Slices 20-22 are not findings.
