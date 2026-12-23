# Executor report — slice 35: the restore instructions check that a game was carried

**Status:** done

## Commits

- `ecb7a2b4` docs: :memo: say that the restore carries a save of version 24 or newer (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

- `.claude/skills/loop2-deploy/references/backup_and_restore.md`: 33 added, 22 removed
- `.agents/skills/loop2-deploy/references/backup_and_restore.md`: 33 added, 22 removed (now byte-identical to the `.claude` copy, as the deploy skill test requires)

## What changed (both copies)

- Paragraph about the save version (about line 281 of the old text): a save of version 24 or newer is carried to the deployed `SAVED_GAME_VERSION` with the notice „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”; a save older than 24 is discarded with the existing „Zapis pochodził z innej wersji…” sentence. The constant `FIRST_CARRIED_VERSION = 24` (`src/browser/sim/carried-save.ts`) is the source of the 24.
- Trial paragraph about a change of `SAVED_GAME_VERSION` (about line 301): the marker survives a change when the old version is 24 or newer; it is erased only below 24.
- Trial "Not proven" paragraph: states that versions below 24 are discarded and the others carried (this sentence also stated the old rule, so it was changed too).
- Step 7 of "Restoring over the server's database" (about line 501): the check passes when the characters, the chest and the programs of the restored save are there, with the carrying notice where the backup's version is older. A new game in place of a save of version 24 or newer is a failure. The only case that passes with a new game is a backup whose save is older than 24.
- Step 8, both places that say to run again with a larger number after `tail -n`: now conditioned on the printout having as many lines as that number.

## Checks

1. `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py`
   - First run, after the first edit of the `.claude` copy only: exit 1. `test_both_copies_are_byte_identical` failed because the `.agents` copy wrapped its lines differently (the word streams were equal). Not a regression of the text; the copies had to be identical in bytes.
   - Fix: copied the `.claude` file over the `.agents` file (`cmp` identical).
   - Rerun: exit 0, 5 tests OK.
2. `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 133 info lines (info only).
3. `npx prettier --check` on the two `.md` files: exit 1. The HEAD version of the `.claude` file also fails the same check (verified by checking the HEAD blob in place, then removing it). Markdown is outside the Prettier scope the coding guidelines set (D-32, TS/JS). Not a regression; not fixed here.
4. `npx eslint`: not run. The files are Markdown, outside ESLint's scope.
5. Not run: the whole gate (`npm test` with no file) and any `progression` measurement, as the handoff forbids.

## Own-work check (section 3)

- Requirement most at risk: that step 7 and the reading of the carry rule match the code. Check: read `FIRST_CARRIED_VERSION` and `openedSave` (`src/browser/view/opened-save.ts`), which shows a carried save with its notice and a discarded one with its sentence. Result: consistent with the text.
- Requirement: byte identity of the two copies. Check: the deploy skill test (check 1). Result: passes after the fix.

## Reaches beyond the dispatch (section 1)

- `src/browser/sim/carried-save.ts` lines 60–100 and `src/browser/view/opened-save.ts` (whole) read to confirm the version 24 rule and the sentences. Reason: the handoff gave the slice's goal but not the carry rule's source.
- `src/browser/view/carried-notice.ts`: grep only, for the notice text „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”.
- `.agents/skills/loop2-deploy/references/backup_and_restore.md`: read in parts before editing (its wrapping differs from the `.claude` copy; it is now identical).

## Assumptions and choices

- Choice: the text says a save of version 24 or newer is carried to `SAVED_GAME_VERSION`; it does not mention a save newer than the deployed code, which the code discards (`discardedSentence` in `opened-save.ts`). Way rejected: adding that case, because the slice does not ask for it. Cost if wrong: a reader may expect the carry for newer saves too; low.
- Assumption, not verified by a test: that the carrying notice „Gra ma nową wersję…” is shown for any carried save whose version is older than the deployed one. The step 7 text says so. If the notice is shown in other cases, step 7 is still correct, since it only requires the notice where the version is older.

## Other places that state what changed (section 1 search)

- Search: phrases „innej wersji”, „discards … saved”, „starts a new game”, and `SAVED_GAME_VERSION` with a marker, over all tracked files outside `.the-way`.
- Changed: both copies of `backup_and_restore.md` (the places listed above).
- Named, not changed (outside the slice):
  - `.claude/skills/loop2-play/SKILL.md:461` mentions the „innej wersji” sentence „for another version". It is still accurate for versions below 24; not changed.
  - `foundations/decisions.md` (D-96, D-206 and others) and the tests `tests/view/page-saved-game.test.mjs`, `tests/view/page-carried-save.test.mjs`, `tests/http.test.mjs` and `tests/account-storage.test.mjs` state the discard rule in their own words. They belong to the foundation or other slices; not touched.
- Searches not found or unclear: none.

## Defects left uncorrected

- none observed in the restore reference beyond the Prettier warning above, which predates this change.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, `guidelines/coding.md`, `.claude/skills/loop2-deploy/references/backup_and_restore.md`: read whole.
- `.agents/.../backup_and_restore.md`: read in parts before editing; identical to the `.claude` copy after the fix.
- The frozen task and plan were not opened (the handoff says the slice's passages are its complete source).

## Working copies (section 3 of the method)

- Made: `.runs/executor-35/` with the original copies and word-stream files for comparison, and a temporary HEAD copy of the `.claude` file inside the `.claude` references directory (checked by Prettier, then removed).
- Removed: `.runs/executor-35` (rm -rf by full path); the temporary file in the references directory was removed right after its check. No worktree was created.
- Remainder: none.

## Remarks for the cycle

- Requirement for the cycle's remark scripts: this report's header line reads `**Status:** done`.
