PASS b65a3d9e474befe85030e27ce8cc4515f72f1456

# Review — Slice 25 (one module for the operator's commands)

- Range: 588ea19c..b65a3d9e, one commit b65a3d9e; `git rev-parse HEAD` in the reviewed worktree = b65a3d9e474befe85030e27ce8cc4515f72f1456 (matches the dispatch).
- Variant: a planned slice; trust boundary `src/server/**` (part map, `account-server`).
- Blocking findings: 0. Minor: 3. Out of scope: 0.

## Findings

### Critical

none

### Important

none

### Minor

1. **`src/server/account-backup.ts:21-22`: the pointer "as account-block.ts does (D-112, D-436)" now points at the wrong file.** The backup's header comment says it opens the existing database "as account-block.ts does". After this commit `account-block.ts` holds no opening of its own any more. The opening with `existingOnly`, the check of the file and the refusal of a file with no tables are in `changeAccountDatabase` in `src/server/operator-command.ts:63-88`. A reader who follows the pointer to compare the two openings finds a call and no code. Evidence: `git grep -n "account-block.ts" -- src` gives only this line, and `src/server/account-block.ts:36-42` calls `changeAccountDatabase`. The behaviour does not change; this is polish. Fix: name `operator-command.ts`, or just say "as the other operator's commands do".

2. **`src/server/operator-command.ts:17-19`: three exit-code constants are exported that no file imports.** `exitDatabaseFailure`, `exitUsage` and `exitNoDatabase` are exported. Only `exitNoAccount` is imported elsewhere (`account-role.ts:5`, `account-block.ts:5`, `account-previous-save.ts:5`). Meanwhile `src/server/account-backup.ts:43-45` keeps its own constants with the same values 1, 2 and 3. Exporting them suggests the backup could share them, but it deliberately does not: the goal of the slice limits the backup to `existingFile`, and its sentences differ. So the module's exported surface is wider than its use. D-426 keeps no tool that reports unused exports, so nothing else will flag this. Minor, with no effect on behaviour.

3. **`src/server/operator-command.ts:42`: the comment "The action word and the address, or the stop with the usage sentence." says what the function does, not why** (`guidelines/coding.md`, rule "Comments": a comment says why the code is as it is, and a documenting comment stands only where the name and types do not give the contract). The return type `{ action: Action; email: string }` and the `never` of `stop` already carry that contract. Minor style.

## What I checked and how

- **Behaviour at the trust boundary, base against head, on crafted input (the handoff's step-4 answer).** I built `src/server` of 588ea19c and of b65a3d9e with `tsc -p tsconfig.server.json` into two separate output directories of one worktree. I ran both builds on the same inputs with `.runs/review-25/compare.mjs` and compared exit code, stdout (bytes) and stderr (text). There were 220 cases and 0 differed. The inputs:
  - For each of `account-role`, `account-block` and `account-previous-save`, 26 argument shapes:
    - no arguments; the action alone; an unknown action;
    - `__proto__`, `toString`, `constructor` and `hasOwnProperty` as the action;
    - the action in upper case, and with a leading space;
    - an extra word, and an extra empty word;
    - an empty address and a blank address; `a@@b.c`, `@b.c`, `a@`, `noat` and `a@b@c`;
    - mixed-case and padded addresses; an unknown address; a blocked owner account; the normal account for both actions.
  - Each command was also run with both actions under 12 database settings: unset; empty string; spaces; `:memory:`; an absent file; a directory; an empty file; a non-SQLite file; a SQLite file with no schema version; a newer schema (user_version 7); a damaged file; a valid copy.
  - Further cases: bad arguments with an absent file, which shows that arguments are still checked first; and a database held by `BEGIN IMMEDIATE` past the busy timeout.
  - `account-backup`: 5 argument shapes under the same 12 settings, plus a busy database.
  - Every refused static file kept its bytes under both builds.
  - The JSON failure lines (`failure`, `kind`, `code`, `errcode`, `place`) and the event lines on stdout were identical. So were the sentences: busy (with the advice to run again), newer schema and damaged file (without it), no tables, missing file, usage and bad address.
  - The full output of every case is in `.runs\review-25\compare-result.txt`.
- **D-253, `installLastResort` first.** In all three commands and in the backup, `installLastResort(...)` is still the first statement of the module body. The ES imports evaluate before it, as they did on the base. `operator-command.ts` runs nothing at its top level except constants and function declarations. The backup now also loads `account-policy.js` through `operator-command.js` before its handler. That module's top level holds only `const`, `function` and `class` declarations, with nothing that can throw (I checked with grep), so nothing new can fail before the handler. The handler still exits with 1 (`src/server/log-line.ts:92`), and the exit-code comments cover that code. The cases "what no code of the … command handled" in `tests/account-owner.test.mjs` and `tests/account-backup.test.mjs` pass.
- **D-430 and D-436.** The shared `changeAccountDatabase` keeps the order of the base:
  - the file check comes before the open, so nothing is created;
  - the open uses `existingOnly: true`;
  - `isNotAccountDatabase` leads to exit 3 with the no-tables sentence, before any failure line;
  - otherwise `writeFailure(command, "<command>.change", error)` writes the failure line, followed by the busy or not-busy sentence and exit 1.

  The comparison above confirmed this case by case.
- **Point 8.** The exit-code comments in `account-role.ts:28-32`, `account-block.ts:27-31` and `account-previous-save.ts:28-32` name 0, 1, 2, 3 and 4. The comment in `account-backup.ts:34-42` names 0, 1, 3, 2 and 4. These are every code each command ends with, the last-resort handler's 1 included.
- **The stand-in still reaches the backup.** `tests/account-database-check-standin.mjs:89-93` hooks `node:fs/promises` by the parent URL `/dist/server/account-backup.js`. `account-backup.ts:2` still imports `mkdtemp` and `rm` itself; the moved `existingFile` uses `statSync` of `node:fs`, which the stand-in never hooked. The case "a whole backup whose temporary directory cannot be removed …", which relies on the `cleanup-fails` stand-in, passes.
- **Guidelines.**
  - `coding-database-access.md`: every command still opens with `existingOnly`, and no command holds SQL. The test "no SQL and no node:sqlite import stand in src/server outside database.ts" passes.
  - `coding.md`: "Recording a failure" still has one failure line per failure, with the sentence beside it. On "Size of a function and a file", the new file has 89 lines and each command shrank. On "Comments", see Minor 3.
  - `coding-http-application.md` is not reached by this change.
  - `testing.md`: no test changed. I compared the change with the "Trust boundaries" row for `src/server/` (the operator's commands refuse a file with no tables with the missing-file code and write nothing in it); the comparison shows this still holds.
- **Reserved choice.** None: no new library, language or store.
- **Code made for a test** (branches, values or comparisons shaped to fit a test's input): none found in the five files.
- **The executor's own-work check and walkthrough.** The executor named the right weak point (same sentences and codes at the boundary) but did not compare against the base. My comparison covers that gap and agrees with its claim. Its walkthrough says no user-visible behaviour changed and only comments changed text; the comparison agrees.
- **Search for other places that state what changed.** I repeated the search: `git grep` for `existingFile`, `function stop(`, `noTablesSentence`, `noFileSentence`, `account-block.ts`, `account-role.ts`, `account-previous-save.ts` and `operator-command` over `src`, `tests`, `foundations`, `guidelines`, `.agents` and `.claude`. Apart from the code itself, the only hit is the stale pointer of Minor 1. The deploy skill describes only the commands' behaviour, which is unchanged.

## Declined to judge

- Settlement 2 of the task, the coding-guideline rule that a new operator's command uses the shared module, is not in Slice 25's Change list. It belongs to the step of the cycle that records settlements, so I did not judge whether it is written.
- The backup's own copies of the exit constants and of its "Nothing was written." sentences: the slice's goal limits the backup to `existingFile`, and the executor kept them on purpose. Merging them is outside this slice.

## Checks run

| Command | Exit | Time |
|---|---|---|
| `npm test -- tests/account-owner.test.mjs` (15 pass) | 0 | 12 s |
| `npm test -- tests/account-backup.test.mjs` (12 pass) | 0 | 13 s |
| `npm test -- tests/account-database-check.test.mjs` (8 pass) | 0 | 5 s |
| `npm test -- tests/invariants/test_account_server_typecheck.py` (9 OK) | 0 | 21 s |
| `npm test -- tests/quality/test_function_and_file_size.py` (2 OK) | 0 | 17 s |
| `npm test -- tests/quality/test_quality_invariants.py` (8 OK) | 0 | 60 s |
| `git grep -n "function existingFile\|function stop(" -- src/server` (hits: `operator-command.ts:27` and `:33` only) | 0 | — |
| `node .runs/review-25/compare.mjs <worktree>` (base against head, 220 cases, 0 differing) | 0 | 43 s |

- All of these ran in a worktree of b65a3d9e at `.runs/review-25/wt`, with `.the-way` initialised at the pinned fad4c659 and `npm ci` run there. The comparison used builds of 588ea19c and b65a3d9e in that same worktree.
- Not run, because they are outside the slice's Checks and belong to the cycle's own run before the request: the full gate, `foundation_check.py` and `check_instructions.py`.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/account-owner.test.mjs:1-80, 380-440, 468-480, 600-800`, read to build the comparison's databases (busy, newer schema, damaged, no tables) as the tests build them. The slice named only 390-420.
- `src/server/database.ts` imports, and the top-level statements of `src/server/account-policy.ts` (by grep), to judge what the backup now loads before `installLastResort`.
- `src/server/log-line.ts:92` (by grep), for the last-resort exit code.

## Working copies

- `.runs\review-25\wt` (a worktree of 588ea19c, then b65a3d9e, with node_modules and the two server builds) and `…\.runs\review-25\cases` (the crafted databases): both removed, and the worktree pruned.
- Kept as evidence:
  - `.runs\review-25\compare.mjs`
  - `.runs\review-25\compare-result.txt`
  - `.runs\review-25\checks.log`
- The reviewed worktree, its index and its branch are unchanged. `.runs-npm.log`, untracked, was there before the review.

## Unread material

- D-137, D-400, D-410, D-231 and D-354 from the slice's Read list: not opened whole. I read only their sentences quoted in D-112, D-430, D-436 and D-253 and in the code comments. They bear on the commands' outcomes, which the comparison shows unchanged.
- `src/server/log-line.ts`: only line 92 and the uses in the changed files, not the whole file.
- Read whole: task.md; D-112, D-430, D-436, D-425 and D-253; the `account-server` entry of the part map; `guidelines/coding.md`, `guidelines/coding-database-access.md`, `guidelines/coding-http-application.md` and `guidelines/testing.md`; `tests/account-database-check-standin.mjs`; the five changed files.

## Searches not found or unclear

none
