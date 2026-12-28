Handoff: executor of slice 1 (method `make-change`, variant "a slice, or the retry of a slice").

Delegation: the orchestrator of the task cycle, for the user.

- Worktree (work from its root): the task's worktree, branch task/praca-w-obozie. You commit your slice there.
- Your method, read it whole: .the-way/task-cycle/change/SKILL.md
- Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read the passages your *Read* names).
- Your report: .runs/task-cycles/praca-w-obozie/reports/executor-1-report.md (the input of the cycle's scripts).
- Your directory for working copies: .runs/executor-1/
- You do not read cycle.md, plan.md or other files of the record beyond those named here.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Remove your copies by their full paths before you return and say so in the report.

## Two questions at start
- Trust boundary: yes for the task (src/browser/sim/saved-game.ts and the reading of saves); your slice's *Risk* below says whether it touches it.
- Operation that cannot be undone: no.

## Your slice, word for word from the plan

### Slice 1 — Version 35 of the saved game is frozen as a carried document, and a map that is no text marks the list unreadable

- **Goal:** Tests only, no product code; every test passes at the end. (a) `carried-document-35.mjs` holds `DOCUMENT_OF_35`, today's `DOCUMENT` of `saved-game-fixture.mjs` written out whole, in the pattern of `carried-document-34.mjs`; it never changes again. `carried-fields-35.test.mjs` follows `carried-fields-34.test.mjs`. The version itself is raised to 36 by slice 2, and slice 3 tests what stays of the document of version 35. (b) A case in `carried-save.test.mjs`: a document whose list of opened maps holds an entry that is no text is carried with its readable maps kept and the report naming the part of the maps as unreadable. Today the mutant `read = true` in `openedMaps` of `carried-save.ts` (line 647) survives; the case has to kill it.
- **Change:** `tests/sim/carried-document-35.mjs` · `tests/sim/carried-fields-35.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-34.mjs:1-30` head of the file · `tests/sim/carried-fields-34.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `src/browser/sim/carried-save.ts:630-661` openedMaps
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-fields-35.test.mjs`, `npm test -- tests/sim/carried-save.test.mjs`; the mutant `read = true` made by hand turns the new case red, then is taken back.
- **Depends on:** none

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Return to me the short form your method gives and the report path.
