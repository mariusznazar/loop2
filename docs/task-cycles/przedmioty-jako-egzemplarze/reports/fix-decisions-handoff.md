# Handoff — the fix of the blocking finding of correction 1's review

You fix the blocking finding of the review made for correction 1 of a task cycle of the-way, as a fresh agent
of the type that makes a change, dispatched by the orchestrator of `implement-task` (the change was made in
slices by other agents; there is no one author). The person who requested the cycle delegated every
intermediate choice to the orchestrator; nothing you write is that person's approval. You never ask the human;
your questions go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree: `the task's worktree root`, branch
  `task/przedmioty-jako-egzemplarze`. The head is `95fcda62a4aba9af09ac200e0dd1428d288a4637` (the commit that
  removes the cycle's record copy from the branch); your fix range runs from it. `.the-way` is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from the root as `.the-way/<path>`;
  `node_modules` is installed.
- Your stage: **the fix of a review's findings** (`make-change`): read whole
  `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/fix.md`.
- The findings file (the reviewer's words, one blocking finding I-1):
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-decisions-findings.md`. Read it whole; run its probe
  yourself first to see it fail (`npm run build`, then the command the finding gives).
- The task, whole, is `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`; the decisions D-461, D-474, D-463 and
  D-451 of `foundations/decisions.md`, each whole, say what the pick and the act must do.
- **What to do** (the orchestrator's direction, since the reviewer left the way to it): the act of putting on a piece
  the player chose carries the piece the cell showed beside its place — the piece's values (kind, numbers and wear),
  and the act finds that piece in the chest: at the given place where the piece there equals it
  (`samePiece` of `src/browser/sim/pieces.ts`), otherwise the first equal piece of the chest's list, and it
  refuses with the existing refusal `notInChest` where no equal piece stands, putting on nothing and counting no
  change of the gear. A kind named alone (no place, no piece) keeps taking the first piece of the kind, as now.
  The view (`src/browser/view/character-gear.tsx`, `src/browser/view/character-entry.ts`) passes the piece its cell
  shows. Change no decision's binding sentence; where a *Verification* clause or a pair of examples of D-461 that you
  touch needs a word for this, the decisions' rule is that the return step writes them, so do not edit
  `foundations/decisions.md`: say in your report what the clause should say. Keep each exported function that other
  code calls compiling (`npm run typecheck`).
- **Tests first:** write a failing test that holds the finding (a chest of three clubs, the cell of the second
  touched, a club taken from the front of the chest before the act, the act puts on the touched club; and the case
  where no equal piece stands is refused with nothing changed), run it and see it fail, then fix. The test goes into
  the test files of the parts it concerns (`tests/sim/gear-pieces.test.mjs` for the simulation,
  `tests/view/character-gear-pieces.test.mjs` for the view); a new `tests/sim/*.test.mjs` file would have to be
  listed in `stryker.config.json`, so extend the existing files. Read `guidelines/testing.md` whole before you write a
  test, and `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/coding-browser-module.md`
  before you change code of those kinds (each whole, in as many reads as it takes); name any you did not read.
- You run **no full gate** (`npm test` with no file belongs to the orchestrator). Run, one file per `npm test -- <file>`:
  the test files you changed, `tests/sim/gear-acts.test.mjs`, `tests/sim/gear-state.test.mjs`,
  `tests/view/character-gear.test.mjs`, `tests/view/character-gear-pick.test.mjs`, `tests/view/judging-cache-gear.test.mjs`,
  `tests/quality/test_function_and_file_size.py`, `tests/quality/test_quality_invariants.py` (the formatter's check
  included: run Prettier `--write` on the files you changed with the flags of that test before you commit),
  `npm run typecheck`, `python -B .the-way/elements/common/foundation_check.py`.
- Commits by path (`git add <paths>`), messages in English in the repository's style.
- Your directory for working copies: `.runs/fix-decisions/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-decisions-report.md`; its first line is your status; it
  holds your commits, each check with command and exit code, the failing run of the new test before the fix, your
  own-work check, what the *Verification* of D-461 should say, the reach beyond this handoff, **Unread material** and
  **Searches not found or unclear** (`none` where none). Where your harness refuses the write, return the report whole
  as your answer.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Working copies (word for word from the cycle)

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
