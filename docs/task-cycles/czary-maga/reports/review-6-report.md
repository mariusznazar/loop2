PASS f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893

# Review of slice 6 of `czary-maga` — the reader of previous programs reads version 15

Range `c0ecb393..f01ba35e` (one commit, `f01ba35e`); `git rev-parse HEAD` confirmed as the head given. Three test files changed; `src/browser/sim/previous-programs.ts` unchanged.

## Findings

Blocking: none. Minor: none. Out of scope: none.

What I checked, and why it holds:

- **The reader needs no code edit.** `readableVersion` in `src/browser/sim/previous-programs.ts` (the function with `value <= SAVED_GAME_VERSION`) takes its bound from `SAVED_GAME_VERSION`, which slice 5 set to 15. The plan's "Change" lists the file; leaving it unedited is right and matches D-401 ("from 1 up to the game's current one") and the invariant `previous-save-programs-reader`. Hard-coding 15 would have drifted at the next bump.
- **Trust boundary (crafted input).** The reader is untouched, so the hostile-input behaviour is the earlier one. The test `tests/sim/previous-programs.test.mjs:1079-1103` still refuses `SAVED_GAME_VERSION + 1` (now 16), 0, 1.5, -1, "5", 2**53, null, undefined and a missing version. The table entry for version 15 and the loop over 6..15 catch an off-by-one in the bound from both sides (a `<` instead of `<=` fails at version 15; a bound too high fails at 16). The precondition `SAVED_GAME_VERSION === 15` (line 274) keeps the table's last row tied to the current version. Version 14 stays in the table among the earlier ones, as the plan's goal says.
- **The expected values are literals**, not read from the code under test (testing guideline on where the expected value comes from): the version 15 document is written out; `team.test.mjs` lists the five spell trees as literal keys (`wrapSpell`, `sparkSpell`, `gustSpell`, `senseSpell`, `renewSpell`, each `{ practice: 0, ranks: {} }`); `tree-entry.test.mjs` expects exactly `["wrapSpell"]` and does not filter the probe tree out, so a change of the first chill's reveals still breaks it.
- **`team.test.mjs` and `tree-entry.test.mjs` edits** are the minimal ones the orchestrator gave this slice (rows 15 and 1, D-121, D-379); the comments name the cause. The two `tree-entry` tests keep their meaning (the probe's tree does not enter); the weakened `?.`/`?? []` forms became direct reads, which is stricter, not looser.
- **Code that passes a test without meeting the requirement:** none in the range (no product code changed).
- **Reserved choice:** none taken. No screenshot file in the range. No foundation entry written or changed by this slice, so no invariant test changed beyond the version constant already moved by slice 5.
- **Executor's claims:** the change list, the "no code edit" adaptation and the check table agree with the diff and with my runs. The executor's mutation reasoning (`<` vs `<=`) matches the code I read; I did not run that mutation either.

## Declined to judge

- Whether version 15 programs that hold the new spell actions are read by `checkProgram`: that is slice 7's (program check and the remaining actions), per the orchestrator's note; this slice's test document for 15 holds only existing actions.

## Checks I ran (worktree `the task's worktree`, head `f01ba35e`)

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` | 0 (31 pass, 0 fail) |
| `node scripts/test-node-file.mjs tests/view/previous-save.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/team.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/tree-entry.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 ("0 errors") |

Not run: the "failing on the base" half of the checks (I did not check out the base; the executor reports the failures, and the diff shows the cause: the precondition `15 !== 14` and the five missing spell keys). The full gate and the mutation tool, by the handoff.

## Reaches beyond the dispatch

- `src/browser/sim/previous-programs.ts` (first ~150 lines) and `tests/sim/previous-programs.test.mjs:1079-1103`: to check the bound and the refusal test the change relies on.
- `.the-way/task-cycle/review/SKILL.md`: the method.

## Working copies

None made; nothing to remove.

## Unread material

The foundation ranges, the guideline files and the passages the handoff embeds were taken as embedded in the handoff; I did not reopen `foundations/decisions.md`, `foundations/invariants.md`, `foundations/part_map.md` or the guideline files from disk, and I did not read `.runs/task-cycles/czary-maga/task.md` itself. Nothing else was left unread.

## Searches not found or unclear

none
