# Handoff — reviewer of slice 14 (method: review-change)

You review one slice of a task cycle of the-way, as an agent that did not make it. You are read-only: you change no file of the product and commit nothing. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval.

## What you review
- Worktree (your working directory root): `the worktree of the task (the repository root)`, branch `task/samouczek`. Range: base `93a0010e` to head `e3f9f0a3` (confirm `git rev-parse HEAD` equals `e3f9f0a3`; compute the diff yourself with `git diff 93a0010e..e3f9f0a3` and `git log 93a0010e..e3f9f0a3`).
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it for a slice. You have no skill tool; a skill a file names by name alone is read as a file under `.the-way`. Read other files it names (`fix.md`, `whole_change.md`) only where its step names them.
- The executor's report: `.runs/task-cycles/samouczek/reports/executor-14-report.md` — claims to verify, not evidence.
- Frozen task (binding; you judge the slice against its passages named below): `.runs/task-cycles/samouczek/task-frozen.md`. Do not open `plan.md` or `cycle.md`.
- Answers of the cycle's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`): check crafted input at that boundary; irreversible operation **yes** (raising the saved-game version makes the server discard earlier saves once deployed; the cycle deploys nothing): check that the change only prepares it.
- Foundation entries of the task were written before the slices (decisions D-482, D-518 to D-530, others): read the ones named in the slice's *Read* whole from `foundations/decisions.md` (find by heading/number), and the guideline files named, each whole.
- Run no full gate (`npm test` without a file). You may run the slice's focused checks (`npm test -- <one file>`).
- Working copies only in `.runs/review-14/` (see below). Report: `.runs/task-cycles/samouczek/reports/review-14-report.md` inside the worktree (never under `the ignored `.runs/` directory of the main checkout `); its FIRST LINE is `PASS <sha>` or `FAIL <sha>` (sha = the head) or `questions`; the report is the input of `task-cycle/remarks_check.py`.

## Working copies (copied word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

Before you return remove your copy (`git worktree remove --force`, then `git worktree prune`), by its path written out in full, never through a shell variable, and state in the report where each stood and that it was removed.

## The slice (copied word for word from the plan; the selection its executor got)

### Slice 14 — the tests of the saved games read version 23

- **Goal:** `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 23, the current one included, and its documents that hold hints hold identifiers of the data; `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` hold 23 where they hold the current version, with no second raise. It makes pass the three files Slice 13 left failing.
- **Change:** `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `tests/sim/saved-game-pieces.test.mjs:170-290` the cases of the current version · `foundations/invariants.md:1048-1056` save-version
- **Model:** cheaper
- **Risk:** trust boundary — the tests that hold the refusals of `src/browser/sim/previous-programs.ts` (previous-save-programs-reader) and of `src/browser/sim/saved-game.ts` (save-version)
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** Slice 13

## Notes of the orchestrator
- This slice makes pass the three files slice 13 left failing. Check that the version-23 document the tests write is the one the code reads (the real shape of the game state, not a stubbed value), that the refusals of version 22 and below stay covered, and that no test was weakened or deleted to pass.


## Report
As the method gives: first line, graded findings (with the slice they come from and the mark of a contradiction with the settlements where one is), checks you ran with command and exit code, each reach, **Unread material**, **Searches not found or unclear**, working copies. Return the first line, a one-line check result and the report path.
