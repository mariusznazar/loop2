# Handoff — review of slice 1

You are the reviewer of one slice of a the-way task cycle, an agent that did not make the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a slice. Read it whole, and a file it names only when its step comes.
- Range to review: `7e6e02e3..18d73549`, slice 1 of `.runs/task-cycles/zaklinanie/plan.md`.
- The author's report: `.runs/task-cycles/zaklinanie/reports/executor-1-report.md`. The frozen task: `.runs/task-cycles/zaklinanie/task.md`.
- Trust boundary: yes. Check crafted input at the boundary the slice touches (a saved game read from outside).
- Report: `.runs/task-cycles/zaklinanie/reports/review-slice-1-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`. That file is the input of the cycle's scripts, so write it, with **Unread material** and **Searches not found or unclear**. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-slice-1/`. Other files of the record directory are not yours to read.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. Heavy commands (typecheck, build, `tests/quality`, larger batches) go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly.

## The executor's selection (what its handoff named)

## Your slice (copied word for word from the plan)

### Slice 1 — the version of the saved game rises by one, and the document of version 29 is kept in the tests

- **Goal:** `SAVED_GAME_VERSION` is 30 where it was 29, before any shape changes; the later slices of this plan change the shape under that one version, which no saved game outside the branch holds, and a comment above the full document says so, as the guideline asks. The full document of version 29, taken from `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` as it stands now and written out whole, not built from it, joins the documents of the older versions at the end of `tests/sim/carried-documents.mjs` as `DOCUMENT_OF_29`; `tests/sim/carried-versions.test.mjs` shows it carried with its characters, programs, pieces and skills, and `tests/sim/carried-fields.test.mjs` takes it into the list of versions whose fields it checks. The literals of the version in the other files follow. Nothing else changes: no field, no rule of a former name. The orchestrator makes this step again on the number `main` holds just before the merge, so keep it small: one constant, one document appended, the literals. The failing test first: the equality of the constant with 30.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-documents.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/saved-game.ts · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `.runs/task-cycles/zaklinanie/task.md:83-83` To do, point 7 · `foundations/decisions.md:4060-4128` D-206 · `foundations/invariants.md:1067-1075` save-version · `foundations/invariants.md:1417-1425` saved-game-reader · `tests/sim/carried-documents.mjs:1-40` the head of the documents · `tests/sim/carried-documents.mjs:6215-6290` the head of the newest document
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** none

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-206: `foundations/decisions.md:4060-4129`

## Working copies (word for word from the cycle's skill)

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
