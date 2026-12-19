# Handoff — reviewer of slice 13 (method: review-change)

You review one slice of a task cycle of the-way, as an agent that did not make it. You are read-only: you change no file of the product and commit nothing. The orchestrator has delegated the intermediate choices of the cycle to itself; nothing here is the human's approval.

## What you review
- Worktree (your working directory root): `the worktree of the task (the repository root)`, branch `task/samouczek`. Range: base `b4c51d4b` to head `93a0010e` (confirm `git rev-parse HEAD` equals `93a0010e`; compute the diff yourself with `git diff b4c51d4b..93a0010e` and `git log b4c51d4b..93a0010e`).
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it for a slice. You have no skill tool; a skill a file names by name alone is read as a file under `.the-way`. Read other files it names (`fix.md`, `whole_change.md`) only where its step names them.
- The executor's report: `.runs/task-cycles/samouczek/reports/executor-13-report.md` — claims to verify, not evidence.
- Frozen task (binding; you judge the slice against its passages named below): `.runs/task-cycles/samouczek/task-frozen.md`. Do not open `plan.md` or `cycle.md`.
- Answers of the cycle's step 4: trust boundary **yes** (`src/browser/sim/saved-game.ts`): check crafted input at that boundary; irreversible operation **yes** (raising the saved-game version makes the server discard earlier saves once deployed; the cycle deploys nothing): check that the change only prepares it.
- Foundation entries of the task were written before the slices (decisions D-482, D-518 to D-530, others): read the ones named in the slice's *Read* whole from `foundations/decisions.md` (find by heading/number), and the guideline files named, each whole.
- Run no full gate (`npm test` without a file). You may run the slice's focused checks (`npm test -- <one file>`).
- Working copies only in `.runs/review-13/` (see below). Report: `.runs/task-cycles/samouczek/reports/review-13-report.md` inside the worktree (never under `the ignored `.runs/` directory of the main checkout `); its FIRST LINE is `PASS <sha>` or `FAIL <sha>` (sha = the head) or `questions`; the report is the input of `task-cycle/remarks_check.py`.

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

### Slice 13 — the saved game of version 23

- **Goal:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` is 23, since the list of the hints shown holds the new identifiers of Slice 12 (the task's *To do*, item 10; D-206); a document of version 22 is refused as `version`, and the loading of the hints still reads them against the data, closed and strict. In `tests/sim/saved-game.test.mjs` the document of the current version is written at version 23 with hints of the new identifiers, the document of version 22 stays beside the earlier ones and gets the case „the document of version 22 is refused as version, whatever its game holds”, and the entries `hints …` of the table `CRAFTED` use the new identifiers. The row `src/browser/sim/saved-game.ts` of the trust boundaries in `guidelines/testing.md` gets „od wersji 23 także przypadek „the document of version 22 is refused as version, whatever its game holds”” and its row of `src/browser/sim/previous-programs.ts` the versions 1 to 23, 23 the current one, through the project skill `the-way-maintain-testing-guidelines`; the four guideline files of browser-view stay together at 127 000 tokens or fewer counted as `slice_size.py` counts (the task's acceptance criteria). Once deployed, the server discards every saved game of version 22 — the human accepted the loss (Q11) — and the cycle deploys nothing. This slice leaves failing `tests/sim/previous-programs.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, which hold version 22 as the current one, and Slice 14 makes them pass; it makes `tests/sim/saved-game.test.mjs` pass, which Slice 12 left failing.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:1-60` its imports · `tests/sim/saved-game.test.mjs:1955-2070` the document of the current version and of version 18 · `tests/sim/saved-game.test.mjs:5005-5040` the crafted hints · `foundations/decisions.md:3910-3962` D-206 · `foundations/invariants.md:1048-1056` save-version · `.runs/task-cycles/samouczek/task-frozen.md:65-65` To do, item 10 · `.runs/task-cycles/samouczek/task-frozen.md:187-189` Q11
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, the loading of the list of hints shown · cannot be undone — raising the version makes the server discard saved games of version 22 once deployed (D-206; Q11)
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` (the case of version 22 written first) · `npm test -- tests/sim/hints.test.mjs` · `python -B -c "import math,pathlib;print(math.ceil(sum(len(pathlib.Path('guidelines/'+f).read_text(encoding='utf-8')) for f in ['styleguide-browser-view.md','testing.md','coding.md','coding-browser-module.md'])/2.5))"` (prints 127000 or less)
- **Depends on:** Slice 12

## Notes of the orchestrator
- This slice leaves three test files failing on purpose (`tests/sim/previous-programs.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`): its Goal names slice 14 as the one that makes them pass. Verify that these are the only failures the version raise causes in `tests/sim/` and `tests/view/` (search for other places that hold the current version 22, e.g. `tests/view/previous-save.test.mjs`) and that the document of version 22 is refused as `version`.
- Check that `guidelines/testing.md`'s row of `saved-game.ts` and of `previous-programs.ts` agree with the new version, and that the four browser-view guideline files stay at 127 000 tokens or fewer.


## Report
As the method gives: first line, graded findings (with the slice they come from and the mark of a contradiction with the settlements where one is), checks you ran with command and exit code, each reach, **Unread material**, **Searches not found or unclear**, working copies. Return the first line, a one-line check result and the report path.
