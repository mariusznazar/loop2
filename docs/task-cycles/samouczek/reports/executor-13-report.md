status: done
# Executor 13 report: slice 13, the saved game of version 23

## Status
`done`. Commit `93a0010e` on `task/samouczek` (base `b4c51d4b`), author `mariusznn@gmail.com`.

## Files and commit
- `93a0010e` feat: :sparkles: the saved game is of version 23, its hints are the new identifiers
- `src/browser/sim/saved-game.ts`: 1 added, 1 removed. `SAVED_GAME_VERSION` 22 -> 23. No other change was needed: `hints` already reads `uniqueOf(read.shown, HINTS)`.
- `tests/sim/saved-game.test.mjs`: 78 added, 18 removed.
  - `inShapeOf23` added (raises a document to version 23 by way of `inShapeOf22`).
  - `DOCUMENT_V22` added: the document of version 22, the one before the current version.
  - `DOCUMENT` is now version 23, its game holding `hints` = `{ shown: ["headquartersSteps", "pickAnimation"], restored: true }`.
  - `HEADQUARTERS` is version 23.
  - The server save test uses `SAVED_GAME_VERSION` and refuses version 22 as `version`.
  - "a document of another version is refused as version" also covers 21 and 22.
  - New test "the document of version 22 is refused as version, whatever its game holds", marked `invariant: save-version`, with the D-206 line `decision:`.
  - The shape of the version-20 renamed test now uses version 23 and the current hints.
  - The `hints …` crafted entries use identifiers of the data (`headquartersSteps`, `pickAnimation`, `campfire`) instead of the old `streak`, `whoGoes`, `chill`.
- `guidelines/testing.md`: 2 lines. The `src/browser/sim/saved-game.ts` row gains "od wersji 23 także przypadek „the document of version 22 is refused as version, whatever its game holds”". The `src/browser/sim/previous-programs.ts` row now says versions 1 to 23, 23 the current one.
- Formatting: `prettier --check` was clean on the base, and I formatted the test file once after my edits (`prettier --write`). Only my lines moved.

## Checks (command, exit code)
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0 after the change, 73 of 73 pass (on the base: 42 pass, 30 fail, as the handoff says). Run three times in total: after the edits and before the constant moved (the new v22 case failing, see below), after the constant moved, and once more at the end.
- The invariant test seen failing once: with the constant still 22, "the document of version 22 is refused as version, whatever its game holds" failed with `reason: 'shape'` against the expected `'version'` (its hints are the version-18 ones, which the data lack). After the constant moved to 23 it passes.
- `npm test -- tests/sim/hints.test.mjs`: exit 0, 16 of 16 pass.
- `python -B -c "...guidelines browser-view files…"` (the handoff's third check): printed `126646`, which is 127 000 or less.
- `npx prettier --check tests/sim/saved-game.test.mjs src/browser/sim/saved-game.ts`: clean after formatting.

## Failing tests that the slice leaves failing (Goal names them; Slice 14 repairs them)
Measured on the slice base: I temporarily set the constant back to 22 in the worktree, ran the three files, and restored 23 (`git diff` of the commit shows only 23).
- `tests/sim/previous-programs.test.mjs`: base 39 of 39 pass; with the change 37 of 39 pass. Failing: "a document of each readable version, the current one included, gives its programs in order, a program without a trip plan skipped and named" (precondition `23 !== 22`) and "no value a document can hold, at any place of it, throws out of the reading, and the document is left as it was".
- `tests/sim/saved-game-pieces.test.mjs`: base 23 of 23 pass; with the change 22 of 23. Failing: "a document of version 13 is refused as version, whatever its game holds".
- `tests/sim/saved-game-spells.test.mjs`: base 16 of 16 pass; with the change 14 of 16. Failing: "a document of version 14 is refused as version, whatever its game holds" and "a turn of „Iskra”, one of „Podmuch” and one of „Zawierucha” load into the same state, the last for a character that bought its branch".

The version 13 and 14 cases fail for the expected reason (they hold the current version as 22). I did not read the cause of the two other failures in `previous-programs`/`saved-game-spells` in detail; the failure message points at the version precondition for the first one and is left to Slice 14.

## Other places that state what changed
- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `SAVED_GAME_VERSION`, `wersji 22`, `version 22`, `version: 22`, `wersji 23`.
- Changed by me: `guidelines/testing.md` (the two rows above); `tests/sim/saved-game.test.mjs` (the lines above).
- Named, not changed (Slice 14 or outside my Change):
  - `tests/sim/previous-programs.test.mjs`: "current version 22" comments and `version: 22` at line 354; the test set `SAVED_GAME_VERSION`-based precondition at line 371. Slice 14.
  - `tests/sim/saved-game-spells.test.mjs`: lines 223, 226 and 610 hold `22`. Slice 14.
  - `tests/sim/saved-game-pieces.test.mjs`: lines 282 and 286 hold `22`. Slice 14.
  - `guidelines/coding-saved-game.md:100`: names `SAVED_GAME_VERSION` with no number. No change needed.
  - `.agents/skills/loop2-deploy/references/backup_and_restore.md` and its `.claude` copy: name `SAVED_GAME_VERSION` with no number. No change needed.
  - `foundations/decisions.md` D-206 and D-482 and the `invariants.md` save-version entry state no number beyond history. Not changed.
- No other place in the repository states the number 22 as the current version.

## Own-work check
- Requirement (the slice's Goal): a document of version 22 is refused as `version`, whatever its game holds; the loading of the hints reads them against the data.
- Check: the new test above, plus the existing "a document of another version" loop, which now covers 21 and 22.
- Showed: failing on the constant 22 (`shape`), passing on 23.

## Reaches beyond the handoff
- `src/browser/AGENTS.md` (read whole; it concerns design tokens and does not touch this change).
- `guidelines/testing.md` was edited by following `.the-way/product-guidelines/testing/SKILL.md` for the two rows. That skill's refinement steps were not run, as the handoff says.

## Working copies
- A temporary copy of the base test file for the `prettier` check was made at `.runs/executor-13-base-saved.mjs` (not in `.runs/executor-13/`). It was removed.
- No worktree or clone was made. `.runs/executor-13/` was not created.

## Unread material
- `.the-way/product-guidelines/testing/template.md`, `starting_set.md`, `settle.md`, `task_document.md`, `hand_back.md`, `audit_end.md`, `research.md` and `new_tools.md`: not read. They belong to the refinement path, which the handoff excludes. The change follows the two rows the handoff names.
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `fix.md`: not read. The slice alters no screen and no behaviour a user sees (saved-game load only; no walk in its section).
- `foundations/decisions.md:3910-3962` (D-206) and `foundations/invariants.md:1048-1056` (save-version): read whole.
- `.runs/task-cycles/samouczek/task-frozen.md`: lines 63–65 (To do, item 10) and 185–189 (Q11) read; not whole.
- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-saved-game.md`: read whole.
- `tests/sim/saved-game.test.mjs`: lines 1–60, 1950–2074 and 5000–5040 read, plus the ranges around the edited lines.
- `src/browser/sim/saved-game.ts`: read whole.

## Searches not found or unclear
- None that blocked the work.
- Unclear: the handoff says the foundation check is not named for this slice and that the four-file token count is the third check. I did not run `python -B .the-way/elements/common/foundation_check.py`; the slice does not name it.

## Not run
- The full gate (`npm test` with no file), as the handoff forbids.
- `tests/view/previous-save.test.mjs` and the other tests that import `SAVED_GAME_VERSION`: not run. The slice names no check for them.
- The mutation tool (the testing guidelines' Stryker run): the handoff does not name it for this slice.

## Choices
- The shown hints in `DOCUMENT` are `headquartersSteps` and `pickAnimation` (rather than other identifiers), so the current document holds two valid ones. The alternative (no shown hints) would leave the shown-list branch of the load untested on the current document.
- I raised `inShapeOf23` to be `inShapeOf22` plus a version change, so the judging-reset rename is applied once.
- The server save test now uses `SAVED_GAME_VERSION` instead of the literal 22 (the 22 is now a version refused, asserted separately).
