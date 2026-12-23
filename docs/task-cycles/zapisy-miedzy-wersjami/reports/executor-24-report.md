# Executor report — slice 24: one place on the server that says who may restore and start anew

**Status:** done

**Commit:** `78b56570` on `task/zapisy-miedzy-wersjami` (one commit, by path, not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/server/previous-save-access.ts` (new) | 8 | 0 |
| `src/server/account-routes.ts` | 3 | 2 |
| `src/server/database.ts` | 12 | 7 |
| `src/server/account-previous-save.ts` | 2 | 2 |
| `tests/account-owner.test.mjs` | 1 | 1 |

`database.ts` gained one import line (the slice's allowance) and no other line of count; the size test passes.

## What changed

- `previous-save-access.ts` holds `mayRestoreAndStartAnew(previousSaveAllowed: boolean): boolean`, which returns the flag. The route `GET /api/previous-saved-game` (`account-routes.ts`) and the reset inside `resetSavedGame`'s transaction (`database.ts`) both ask it. Nothing else on the server reads the flag for that purpose.
- The reset passes `account.previous_save_allowed === 1`, since it reads the raw row, not the `Account` object. Answers, codes and transactions are unchanged.
- The comment at the mark `afterRefusedLoad` (`database.ts`, on the field of `SaveRequest`) now states the wider meaning: the mark says the save replaces the stored game by another game, so the stored one is kept as the previous save, for the first save after a refused load, a carrying, a rescue, a restore or a partial reset; the name stays because an open older tab sends it. The comment in `writeSavedGame` that named only the refused load now names the mark.
- The comment on the privilege field in `database.ts` says "restore of the previous save and starting anew" instead of "pull".
- The operator's command (`account-previous-save.ts`) prints "it can restore its previous save and start the game anew" on grant, and "it can no longer restore its previous save or start the game anew; the previous save stays in place" on revoke.
- Test `tests/account-owner.test.mjs`: the grant assertion now expects the new sentence.

## Choices

- **Function takes a boolean, not the account.** Rejected: a function taking the `Account` object, which the reset cannot use without a second read. Cost if wrong: none seen; the reset is the only other caller.
- **D-401 citation in the route comment changed to D-544.** The foundation check reported `src/server/account-routes.ts:586: D-401 is withdrawn; name its successor`. `foundations/decisions.md:15071` gives D-401's successor as D-544, which covers bringing the previous save back, the route's use. Cost if wrong: a comment that cites the other decision; the check accepts D-544 now.

## Checks

Test first (red), then the code:

- `npm test -- tests/account-owner.test.mjs` before the code: **exit 1**, the new grant assertion fails on the old sentence (log `.runs/executor-24/owner-red.log`). The other 14 tests of the file pass.
- `npm run typecheck`: **exit 0** (`.runs/executor-24/typecheck.log`).
- `npm test -- tests/account-owner.test.mjs` after: **exit 0**, 15 of 15 (`.runs/executor-24/owner-green.log`).
- `npm test -- tests/account-storage.test.mjs`: **exit 0**, 98 of 98.
- `npm test -- tests/http.test.mjs`: **exit 0**, 97 of 97. The 403 and reset tests pass unchanged.
- `npm test -- tests/quality/test_function_and_file_size.py`: **exit 0**, 2 of 2.
- `python -B .the-way/elements/common/foundation_check.py`: **exit 1, 30 errors**, none naming a file of this slice's *Change* (after the D-544 fix; 31 before). The remaining reports name files outside the slice: `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `tests/view/*.test.mjs`, `tests/sim/*.test.mjs`, `foundations/invariants.md:987` and `:1187`. These are left for the cycle; I did not check them against the base.
- `npx prettier --check` on the five files: **exit 0**.
- `npx eslint` on the five files: **exit 0**, no `--fix`.

Not run: the full gate, and the full `progression` measurement, as the handoff forbids. No mutation run was made; the own-work check is that the 403 test in `http.test.mjs` still stands behind the route, which passes.

## Own-work check (section 3)

Requirement: the route and the reset both answer from the one function, and the answers are unchanged. Check: the two existing test files that cover 403 and the reset (`http`, `account-storage`) and the owner test. They pass, which shows the answers are unchanged. They do not prove the function is the only reader of the flag for that purpose; a grep of `previousSaveAllowed` and `previous_save_allowed` in `src/server` shows the reads at `database.ts` (row mapping and the reset) and `account-routes.ts` (the account response and the route), the latter two read for the browser answer and the mapping, not for restore or reset.

## Other places that state what changed

Searched the repository (excluding `.the-way`) for the old wording "pull the programs", "from zero" and "start the game from zero", and read the hits:

- `.claude/skills/loop2-deploy/SKILL.md:573-574` and `:613-614` state the old operator wording ("can pull the programs of its previous save and start the game from zero"). Outside the *Change*; not changed. Same text in `.agents/skills/loop2-deploy/SKILL.md:573-574` and `:613-614`.
- `foundations/decisions.md:2853` and `:2865` quote "starting its own account's game from zero" in a decision's text. A decision's text stays as it is; not changed.
- The spec's statement that the list in `guidelines/coding.md`, *Logging scope*, changes after this slice: not in this slice's *Change*; not changed. The orchestrator should carry it to the slice that owns that file.
- Foundation glossary row 40 (`foundations/glossary.md:280-285`, "previous-save privilege") and the invariant `previous-save-slot` text were not read or changed; they are not in my *Change*.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-http-application.md`, `guidelines/coding-database-access.md`, `guidelines/testing.md`: not read whole. I used the handoff's copied passages and the code's own conventions.
- `foundations/decisions.md` D-399, D-400, D-435 and the ranges of the foundation entries and invariants: not read; the handoff's copied passages were used. D-400 and D-544 were read only by search for D-401's successor (`decisions.md:15071` and the D-544 heading region).
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` and `task.md`: not opened; the copied passages were used.

## Searches not found or unclear

- The spec's "Logging scope" list in `guidelines/coding.md` — not located in my reads; not changed (above).
- No other unclear item.

## Working copies and removal

No worktree or clone was made. The `.runs/executor-24/` directory holds the command logs named above; they are outputs, not working copies, and are kept there. No process is left running; every command ran in the foreground and ended.
