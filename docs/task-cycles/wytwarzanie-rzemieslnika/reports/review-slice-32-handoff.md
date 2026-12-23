# Handoff — review-slice-32

You are the reviewer of slice 32 of one task cycle of the-way; you did not make the change. The person who requested
the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range to review: bf4a94ca..dbe2f7e2
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-32-report.md
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md. Spec: none. The slice's section of the plan and the task passages are copied below; do not open plan.md.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-32-report.md (input of the cycle's scripts: write it as a file).
- Your directory for working copies: .runs/review-slice-32/
- cycle.md and other files of the cycle's record directory are not yours to read, apart from those named here.
- Trust boundary of this task: src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json — check crafted input at the boundary this slice touches. Irreversible operation: none.
- Node tests may run in the background, one run at a time; do not run the full gate; no full progression measurement. The mutation run (StrykerJS) does not start with the project's settings; choose its tests by hand if you use it.

## Working copies (copied from the cycle)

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


## Your section of the plan (word for word)

### Slice 32 — the four picked icons are in the game, with their credits

- **Goal:** The SVG files of the four icons slice 5 picked — of the flint, of both „Skrzesaj”, of „Naostrz” and of „Załataj” — lie in `assets/icons/`, hold only the drawn shape as the invariant of icon files asks, and stand in „Autorzy grafiki” with title, author, page, licence and change. The data of the item and of the four actions name them in place of the icons borrowed until now. The titles are those of Foundation entries, row 34. The credits' table of authors gets the four, and the tests that hold the authors, the titles and the order of the credits get them by hand; both „Skrzesaj” give one credit. The files are taken from the same sources as the game's other icons; a picked name that turns out wrong goes back to the orchestrator, it is not changed here.
- **Change:** `assets/icons/<flint>.svg` · `assets/icons/<strike>.svg` · `assets/icons/<sharpen>.svg` · `assets/icons/<patch>.svg` · `src/browser/view/credits.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/actions.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/coding-content-data.md` · `guidelines/testing.md:197-197` Trust boundaries, assets/icons/ · `foundations/decisions.md:5284-5358` D-27 · `foundations/decisions.md:11391-11423` D-291 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-340` icon-credits · Foundation entries, rows 34 and 35 · `assets/icons/hatchet.svg`
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/view/login-card.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 5 · Slice 31

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — four environment facts — the titles of the picked icons — the four environment facts of slice 5
- Foundation entries, row 35 — icon-credits: its *Rests on* gains the four facts

## Passages of the task your section reads (word for word)

none

## Where to work, binding
Another agent writes the task's worktree while you review. Do not build, test or check anything there. Make your own detached worktree of dbe2f7e2 under .runs/worktrees/review-slice-32 (with `npm ci`, or a junction to the task worktree's node_modules), work there, and remove it when done (junction first). Write your report to the path this handoff names. Memory is short: one test file at a time, only with at least 6 GB free.
- The tests of the slice were not seen failing first: judge whether they can fail.
