# Report: executor of slice 11, `podpowiedzi-bledow-programu`

**Status:** done with concerns

**Commit:** `dc4014f7` on `task/podpowiedzi-bledow-programu` (one commit, all three files).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/shared-condition.ts` (new) | 95 | 0 |
| `tests/sim/shared-condition.test.mjs` (new) | 308 | 0 |
| `guidelines/coding-simulation-module.md` (one table row for the new file) | 1 | 0 |

Process: a stub of `sharedConditions` returning `[]` was written first, so the test reached its assertions. The first run of `node --test tests/sim/shared-condition.test.mjs` failed on five assertions (exit 1, log `.runs/executor-11-red.log`). Then the finder was implemented.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Build | `npm run build` | 0 | run twice (stub, then finder) |
| Failing first | `node --test tests/sim/shared-condition.test.mjs` on the stub | 1 | 5 assertion failures, for the expected reason |
| New test | `node --test tests/sim/shared-condition.test.mjs` | 0 | 13 of 13 pass |
| Inputs | `node --test tests/sim/simulation-inputs.test.mjs` | 0 | 2 of 2 pass |
| Isolation | `python -B tests/invariants/test_simulation_isolation.py` | 0 | 6 tests OK |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors. The first run gave exit 1: the quotations in two `decision:` lines did not begin a sentence of D-810. Fixed by quoting sentence starts; the rerun is clean. |
| Extra | `npx prettier --check` on the three files | 0 | clean |
| Extra | `npx eslint` on the two `.ts`/`.mjs` files | 0 | clean |

Not run: `npm test` (forbidden for this cycle); `npm run typecheck` (not in the slice's checks); the Stryker mutation run (left to the reviewer, per `guidelines/testing.md` "Mutation testing"). Commands ran in the foreground; none went through the heavy queue, and no browser was started.

## What the module does

`sharedConditions(program)` returns one entry per fitting group, in order from the top. Each entry has `groupId`, `place` (`whole`, `start`, `end`), `count` (all of the run), `firstRuleId` and `condition`. A group counts only if its own condition is `Zawsze`. A shared condition is not `Zawsze`, and it has no gone part (checked with `goneInCondition`). "Identical" uses `sameData`, which is order-sensitive. Start beats end. Rules in the middle give nothing.

## Tests

- Start, end and whole each: the advice is named, and the advice is carried out by a test-side edit. Winners are compared over the same situations: forest map runs at seeds 3 and 5, each with 0 to 8 sticks. The test asserts that the before-winners take more than one value, so it is not empty.
- Split by another rule, two rules, middle, `Zawsze` as the shared condition, a gone part, a non-`Zawsze` group, start beats end, count of all rules, order of groups, and the reference programs.

## Reference programs: a difference

The Context names five programs. The finder gives:

- `forestDecent`: start, 3 rules. Matches.
- `wastelandWrap`: end, 3 rules. Matches.
- `wastelandDenFight`, `wastelandDenGust`: end, 3 rules. Match.
- `forestDeepNaive`: none. Matches.
- **Not named in the Context:** `wastelandDenEmber` and `wastelandDenFrost` also give `end`, 3 rules, group 4. They are in `REFERENCE_PROGRAMS` now. The Context lists 42 programs; the file now holds 45 entries.

The task's Context does not say these two are good or bad, so the test asserts only the five it names. The finder's output on the two extra programs is reported here, not hidden. Whether they should get the advice is for the cycle to decide.

## Points for the orchestrator

1. **Empty group left behind:** the handoff asks for a test where "an empty group left behind" is included. The three variants of D-810 never leave an empty group: start and end keep the rest of the group, and whole writes the condition into the group itself. So no such test exists. I did not invent a case for it.
2. **Walk:** no walk. The change adds a pure reading with no screen, answer or command; nothing a user sees changes.
3. **No working copy** was made. My logs are in `.runs/executor-11-*.log`, which `.gitignore` covers; no worktree or clone was created, so nothing needed removing.
4. **Other places stating the change:** searched the files that list simulation modules (`guidelines/coding-simulation-module.md`); the table row is the only place that lists files. No other place states the change.
5. **Commit message:** written to a file and committed with `git commit -F`, because the first `git commit -m` call was stopped by a hook that asked for the git rules to be read first. The rules were read and the commit follows them: English, the repo's `feat: :sparkles:` form, explicit paths.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`: read whole.
- `guidelines/coding.md`, `guidelines/testing.md` (lines 1-155 and 284-520).
- `src/browser/sim/rule-faults.ts` lines 1-60 and 300-380, to see how `judgeProgram` gets its inputs.
- `tests/sim/condition-marks.test.mjs` lines 1-80 and `tests/sim/fault-marks-fixture.mjs` lines 1-60, to see how a map run is built for `judgeProgram`.
- `.the-way/elements/common/foundation_check.py` lines 925-975, to see how the quotation rule is checked.
- `src/browser/AGENTS.md`, head only. It is outside the change's files.
- `foundations/decisions.md` lines 15608-15647 (D-810), read in part.
- The commit `6bde5350` stat and `e9cdfe31` stat, not the full diffs.

## Unread material

- `guidelines/testing.md` lines 156-283: not read.
- `src/browser/sim/types.ts` lines 1-25 and 170-845: not read beyond the condition and rule types.
- `src/browser/sim/program.ts`: only lines 75-100 and 890-1046 read.
- `tests/sim/reference-programs.mjs`: only the export list and the five named programs, by grep.
- `foundations/decisions.md` D-810: lines 15641-15647 (Rationale and Rejected) read; the rest of the entry after line 15647 not read.
- `task.md`: read whole (lines 1-134).

## Searches not found or unclear

- The Context says "42 programs" from main `32172129`. The file has 45 entries now (see the reference programs section). Not reconciled.
- The handoff asks for the empty-group test (point 1 above). No case of that kind exists under D-810, as far as I can tell.

## Choices made

- **Rejected:** putting the advice-carrying-out code in the module. It is the player's edit, not the game's, so it lives in the test file only.
- **Rejected:** a `// decision:` line quoting the "start being named" sentence, since that sentence does not begin a sentence of D-810. The quotes used are sentence starts that the foundation check accepts. Cost if wrong: none for the code; the check passes.
- **Chosen:** `sameData` imported from `programs.ts` instead of a copy. Cost: the new module depends on `programs.ts`, which is a large module. It is a pure function, so the import is cheap.
