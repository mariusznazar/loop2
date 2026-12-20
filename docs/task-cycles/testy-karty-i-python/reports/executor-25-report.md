# Report — executor of Slice 25

**Status:** done

**Commit:** b65a3d9e (base 588ea19c)

## Files changed (added/removed lines)
- src/server/operator-command.ts: new, 89 lines. Holds the exit codes 1-4, `stop`, `existingFile`, `readArguments(usage, actions)` and `changeAccountDatabase(command, change)`. The last one holds the file check, the open, the close, the two refusal sentences, the failure line and the busy / not-busy sentence.
- src/server/account-role.ts (18+, 69-), account-block.ts (19+, 73-), account-previous-save.ts (16+, 69-): each shrinks to its usage, its exit-code comment, `installLastResort` first, the call of the two helpers and its own outcome sentences and events.
- src/server/account-backup.ts (5+, 13-): `existingFile` taken from the module (its own statSync import and copy removed); the exit-code comment now also names 2 and 4.

## Choices
- The backup keeps its own exit constants and sentences ("Nothing was written." and its exit 4 for a failed output differ from the three change commands), so only `existingFile` is shared. Rejected: sharing the sentences with a parameter, which would add a switch for one caller.
- `installLastResort(...)` stays the first statement of each command after the imports; the module runs nothing at import. The imports were hoisted before it on the base too.
- Exit-code comments in the three commands now name 0, 1, 2, 3 and 4 (point 8).
- Standin: `tests/account-database-check-standin.mjs` hooks `node:fs/promises` by the parent URL `/dist/server/account-backup.js`; `account-backup.ts` still imports `mkdtemp`/`rm` from it itself, so the hook still reaches them (account-backup test passes, including the cleanup-fails case).

## Checks (command, exit code)
- `npm test -- tests/account-owner.test.mjs`: 0
- `npm test -- tests/account-backup.test.mjs`: 0
- `npm test -- tests/account-database-check.test.mjs`: 0
- `npm test -- tests/invariants/test_account_server_typecheck.py`: 0
- `npm test -- tests/quality/test_function_and_file_size.py`: 0
- `npm test -- tests/quality/test_quality_invariants.py`: 0
- `git grep -n "function existingFile\|function stop(" -- src/server`: only src/server/operator-command.ts:27 and :33
- `npx prettier --check src/server/*.ts`: ok; `npx eslint src/server`: no output (ok)
- Foundation check and instruction check not run (not in the slice's Checks).
- No test failed, so no base measure was needed.

## Own-work check (WAY-164)
Requirement most likely missed: same sentences and exit codes at the trust boundary for crafted input. Check: ran the built `dist/server/account-role.js` with `toString a@b.c`, `__proto__ a@b.c`, a missing address, an extra argument, `a@@b.c` and a missing file, and `account-block.js block a@b.c` on an empty 0-byte file. Result: usage sentence plus "Nothing changed." exit 2 for each argument case, the address sentence exit 2, the no-tables sentence exit 3 and the file stayed 0 bytes. The action is matched by exact string equality against a fixed list, so inherited property names do not match. I did not run the base for a byte comparison; the existing tests (owner, backup) cover the sentences and codes per D-430/D-436 and pass.

## Walkthrough
Behaviour a user sees is unchanged (same sentences, streams, codes); the only text changes are comments.

## Other places that state what changed
Searched `existingFile`, `noTablesSentence`, `account-role.ts` outside `src/server` (git grep, whole words) and the prose about the commands' exit codes. Found only code and comments in the five files of the Change. Nothing else states the old structure. `guidelines/coding.md` names the commands but not their files' contents. Repeats: the three commands' blocks of `stop`, `existingFile`, argument reading, the two sentences and the catch were identical apart from the command name; all merged. `account-backup`'s `existingFile` merged; its sentences differ on purpose.

## Reach beyond the dispatch
`.the-way/task-cycle/change/SKILL.md` and `slice.md`; `foundations/decisions.md` D-112, D-430, D-436, D-410, D-253 (read whole); `guidelines/coding.md` whole. Not read: the other decisions of the slice's Read list and the `coding-*.md` files for the server (no kind of code covers operator commands), `tests/account-owner.test.mjs:390-420`, `foundations/part_map.md` beyond 66-95.

## Working copies
`.runs/executor-25/` made for crafted-input runs and removed; the test logs removed.

## Unread material
D-137, D-400, D-231, D-354 (only their mentions in D-112/D-430/D-436 and the code comments); `guidelines/testing.md` and `guidelines/coding-*.md` for the server not read (no test was written or changed); task.md passages named in the slice not opened (the handoff carries the slice's text).

## Searches not found or unclear
none
