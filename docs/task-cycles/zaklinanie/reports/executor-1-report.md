# Executor report — slice 1: the saved game version rises to 30, the document of version 29 is kept

**Status:** done

## Commits

- `18d73549` chore: :bookmark: raise the saved game version to 30 and keep the document of version 29 (base `7e6e02e3`, branch `task/zaklinanie`, not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-documents.mjs` | 1633 | 0 |
| `tests/sim/carried-fields.test.mjs` | 7 | 3 |
| `tests/sim/carried-versions.test.mjs` | 9 | 3 |
| `tests/sim/saved-game-fixture.mjs` | 6 | 2 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 11 | 1 |
| `tests/sim/saved-game.test.mjs` | 12 | 0 |

Total: 8 files, 1672 added, 20 removed.

What changed, by file:

- `saved-game.ts`: `SAVED_GAME_VERSION` 29 → 30. Nothing else in the file.
- `carried-documents.mjs`: header comment now says six documents (24 to 29). `DOCUMENT_OF_29` appended at the end, copied whole from `DOCUMENT` of `saved-game-fixture.mjs` (fixture lines 59 to 1680, unchanged, so `version: 29` stays), with a comment saying it is the version-29 document taken before the raise.
- `saved-game-fixture.mjs`: `DOCUMENT` and `HEADQUARTERS` version 29 → 30. A comment above `DOCUMENT` says that version 30 is raised once, that no saved game outside that change holds it, and that this document is rewritten under it without a further raise (D-206).
- `carried-versions.test.mjs`: imports `DOCUMENT_OF_29`; header says versions 24 to 29; `DOCUMENT_OF_29` added to the older-versions loop and to the edited-documents loop; `ROPES` gets `29: 4`.
- `carried-fields.test.mjs`: imports `DOCUMENT_OF_29` and adds it to the list of frozen documents whose fields are checked.
- `saved-game-pieces.test.mjs`: constant asserted as 30; version 29 added to the list of refused older versions.
- `saved-game-spells.test.mjs`: constant asserted as 30 (both places, one with the "no second raise" message); comment says 17 to 29 refused; a refusal case for version 29 added.
- `saved-game.test.mjs`: version 29 is refused as `version` by the server-save test; `29` entry added to `DOCUMENT_OF_VERSION`; comment updated.

The ROPES value `29: 4` is derived from the document, not from the code: the version-29 document has the same rope lines as the version-28 document (chest 2, manual run 1, earning loop run 1), so 2 + 1 + 1 = 4, the same as the comment's own derivation for 28.

After the last edit, two comments changed (in `saved-game.ts` and in the fixture comment above `DOCUMENT`). Those edits are comment-only and were made after the focused checks ran; the checks were not rerun for them.

## Failing test first

- Command: `npm test -- tests/sim/saved-game-pieces.test.mjs` (run through `heavy.py`, log `.runs/executor-1/red-pieces.txt`), after changing only the assertion at `tests/sim/saved-game-pieces.test.mjs:283` to 30.
- Result: `AssertionError: 29 !== 30` at `saved-game-pieces.test.mjs:283`. The failure is the assertion, as the method requires. The wrapper's exit code was not written to the log; the log shows the failing assertion and the test run ended with it, not a build or import error.

## Checks run (all through `heavy.py`, log `.runs/executor-1/green.txt`, `green2.txt`)

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 1 on the first run (ROPES had no 29 entry; `expected undefined` at line 262); after `ROPES = { 27: 3, 28: 4, 29: 4 }`, rerun exit 0, 19 pass, 0 fail (`green2.txt`) |
| `npm test -- tests/sim/carried-fields.test.mjs` | exit 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 0 (green after the constant and the list changes) |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | exit 0 |

The first four of these passed in the run that also included `carried-combat-set.test.mjs` (see below); their last edit before that run was the fixture and test literal edits, which were all in place. The `carried-versions` rerun was the only change after that run, apart from the comment-only edits noted above.

Not run:

- `carried-combat-set.test.mjs`: I added `DOCUMENT_OF_29` to its loop and it failed for version 29 (the version-29 document already holds the spells „Żar” and „Szron”, which that test expects absent for older documents, so the test does not apply to 29). I reverted that edit with `git restore` before the commit; it is not in the commit and the file is unchanged from the base. Not a check of the slice.
- The full suite and the foundation check: not run; the method and the handoff do not require them for a slice (the cycle's full run is separate). `npm run typecheck`: not run; the handoff does not name it.
- Browser tests (`tests/view/*`, `tests/browser/*`): not run; no change of the browser view, the constant is used there only by name.

## Own-work check (section 3)

- Requirement that my work most likely does not meet: the reader must carry version 29 documents into the game and refuse them as `version` in the strict load; no field or former name may change.
- Check: `carried-versions` (the 29 document carried with its characters, skills, programs, pieces, chest and ropes), `carried-fields` (every field of the 29 document carried or listed as skipped), `saved-game` and `saved-game-pieces`/`saved-game-spells` (version 29 refused as `version`, constant 30).
- Showed: all pass. The carry of version 29 was not checked by a mutation; I did not run a mutation of the reader.

## Walkthrough (walkthrough.md)

The change alters no screen and no answer of an API that a user sees, except that a saved game of version 29 is now read as an older version through the carried reader instead of the strict load. The carry of such a document is covered by the `carried-versions` checks above. I did not walk the running product; the change is a version number and the test documents.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` lines 1 to 155 and 195 to 205 (from a saved tool output), `guidelines/coding-saved-game.md` whole, `src/browser/AGENTS.md` (head of it; I did not read it whole), `src/browser/sim/saved-game.ts` whole, `task.md` line 83, `foundations/invariants.md` lines 1067 to 1075 and 1417 to 1425, `foundations/decisions.md` lines 4060 to 4070 (only the first lines of D-206).
- Did not read `guidelines/coding.md` whole; I grepped it for the size rule only.
- Reach to `carried-combat-set.test.mjs`: I edited it and reverted it (see above).

## Working copies

- No working copy was made. The files in `.runs/executor-1/` are logs of the checks above, kept there as check output, not copies of the repository.

## Other places that state what changed

Search: the number 29 as the saved game version across the repository (excluding `.the-way`, `.runs`, `node_modules`, `package-lock.json`), using ripgrep on the phrases "version 29", "wersja 29", "SAVED_GAME_VERSION ... 29", "current version 29" and bare `version: 29`.

- Changed in my Change: all places listed in the file table above.
- Found and not changed: `tests/sim/carried-versions.test.mjs:178` comment ("in version 28 the 1 of the loop's run") is historical and was kept; `tests/sim/carried-combat-set.test.mjs` lists versions 27 and 28 only, deliberately kept (see above).
- Foundation and guideline files: none states the number 29 as the current version (`guidelines/coding-saved-game.md` says `SAVED_GAME_VERSION` without a number). `.claude/skills/loop2-deploy/references/backup_and_restore.md` names the constant, not the number; not changed.
- Other places outside the Change: none found.

## Searches not found or unclear

- `guidelines/coding.md` could not be read whole within this slice's reading; only its size rule was checked (`coding.md` lines 294 to 299 reference function and file size, D-425). No finding depends on it.
- The "decision:" lines: I added none. The existing D-206 sentences quoted in the tests are unchanged. Per the handoff, no foundation entry needed a change from this slice.

## Choices made

- `DOCUMENT_OF_29` is a text copy of the fixture's object (fixture lines 59 to 1680), appended with `export const` and a comment, not built from the fixture at runtime. Chosen because the handoff asks for the document to be written out whole.
- The fixture comment above `DOCUMENT` carries the "raised once, rewritten without a further raise" statement the guideline asks for (`coding-saved-game.md`, the "Dokument w teście wolno przepisać bez podniesienia wersji" paragraph). The alternative was a comment above the constant in `saved-game.ts`; I did not add it there, to keep the source change to one line.
- I did not add the version-29 entry to the combat-set test (rejected: the test covers pre-spell versions only).

## Problems as observed

- The shared queue (`heavy.py`) made my first run wait about 694 seconds behind another session. This is not a check that did not run; the report notes it so the cycle sees the wait.
- The first red run's wrapper exit code was not recorded in its log; the log shows the failing assertion.

## Unread material

- `guidelines/coding.md`: not read whole; only its size rule (lines 294 to 299) was checked by grep.
- `src/browser/AGENTS.md`: read in part (head only); not read whole.
- `foundations/decisions.md` D-206 (handoff range 4060 to 4128): read in part, lines 4060 to 4070 only.
- `foundations/invariants.md` `save-version` (1067 to 1075) and `saved-game-reader` (1417 to 1425): read whole.
- `guidelines/testing.md` (1 to 155, and 199 within 195 to 205): read whole for the named ranges.
- `guidelines/coding-saved-game.md`, `src/browser/sim/saved-game.ts`, `task.md` line 83: read whole.
- Other passages of `tests/sim/carried-documents.mjs`, `saved-game-fixture.mjs` and the test files: read only at the ranges the edits touched.
