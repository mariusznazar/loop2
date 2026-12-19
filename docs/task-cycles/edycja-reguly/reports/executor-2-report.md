# Executor report — slice 2, "The mark of each condition from the function that picks the rule"

**Status:** done

**Commit:** `0003d5a1` on `task/edycja-reguly` — `feat: :sparkles: mark each condition of a rule and rule group from the function that picks the rule`

## Files changed

- `src/browser/sim/program.ts` — 46 lines added, 4 removed (commit stat: 50 lines touched)
- `tests/sim/condition-marks.test.mjs` — new file, 109 lines added

`src/browser/sim/game.ts` is unchanged, as the slice's Goal requires: `ruleSigns` passes the judgement on, and the judgement now carries the marks.

## What changed

- `program.ts`: new type `JoinedMark = boolean | { parts: JoinedMark[] }` and new function `joinedConditionMark(run, condition, context?)`. A condition of the closed list is marked by `conditionHolds` with the same context the pick uses; a list is marked as `{ parts }` in the shape of the condition, every part marked (no short-circuit).
- `ProgramJudgement` gained `marks: { groups: Record<GroupId, JoinedMark>; rules: Record<RuleId, JoinedMark> }`.
- `judgeProgram` fills `marks` for each group and each rule it judges, including the rules of a group whose condition does not hold. Under `throughWinner`, rules and groups below the winner get no mark, as they get no bar. The bars, the reasons and the winner are computed exactly as before.

## Choices made

1. **Marks in a separate `marks` record, not inside `RuleJudgement`.** Rejected: adding `marks` to `RuleJudgement`. Existing tests assert `deepEqual` on `judgeProgram(...).rules[n]` (`tests/sim/actions.test.mjs:839`, `tests/sim/pressure.test.mjs:600` and `:613`, `tests/sim/take-back.test.mjs:295`), so putting the marks there would change those expectations without a requirement cause. Cost if wrong: none seen; a later reader wanting one object per rule reads two records.
2. **A mark ignores the repertoire gate (`reach`).** The mark is the raw state of each condition with the same context; a rule the pick refuses as outside the repertoire is still marked by its condition's state. The pick never evaluates such a condition, so this is a reading of D-300 ("whether each condition holds now"), not of the pick's control flow. Cost if wrong: a rule outside the repertoire may show ✓ or ✗ beside a condition the player cannot use yet; the view can hide marks for `blocked` rules without any change in the simulation. This is for the human to confirm, not a blocker.
3. **Shape of a list mark: `{ parts }` without the connective.** Rejected: copying the connective too. The connective is in the condition the editor already has; the mark carries only what the bar needs.
4. **Cost.** A condition of a rule is now evaluated twice per judgement: once for the pick (unchanged), once for its mark. `chooseActivity` calls `judgeProgram` with `throughWinner`, so the extra work is bounded by the rules up to the winner. Not measured; no balance change, since results are unchanged.

## Checks

Each command run from the worktree root; exit code as shown.

| Check | Result |
|---|---|
| `npm test -- tests/sim/condition-marks.test.mjs`, before the change (file written first) | exit 1; 4 of 4 fail with `AssertionError: the judgement carries the marks of its conditions` (the expected reason, not a missing module) |
| `npm test -- tests/sim/condition-marks.test.mjs`, after the change | exit 0; 4 pass, 0 fail (rerun after a quotation fix in a `decision:` line: exit 0) |
| `npm test -- tests/sim/rule-signs.test.mjs` | exit 0; 52 pass, 0 fail |
| `npm test -- tests/sim/joined-program.test.mjs` | exit 0; 12 pass, 0 fail |
| `npm test -- tests/invariants/test_program_rule_pick.py` | exit 0; Ran 10 tests, OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0; Ran 2 tests, OK |
| `npx eslint src/browser/sim/program.ts tests/sim/condition-marks.test.mjs` | exit 0 |
| `npx prettier --check src/browser/sim/program.ts tests/sim/condition-marks.test.mjs` | exit 0 (after `prettier --write` on the two files) |
| `python -B .the-way/elements/common/foundation_check.py` (not a Check of this slice; run to see whether it names my files) | exit 1; 199 errors. None names `program.ts` or `condition-marks.test.mjs`. Named ones are other files, e.g. `tests/view/rule-editor.test.mjs:2173` (a quotation of `D-300` in another test), `tests/view/spells-pick.test.mjs:79` and `:100` (`D-290`), `foundations/invariants.md:498` and `:1488`. These are not from this slice; the foundation check is not a pass. |

Not run by me: the full `npm test` (held back for the cycle's start signal, per the handoff). Tests that also read the judgement and are not in this slice's Checks: `tests/sim/actions.test.mjs`, `tests/sim/pressure.test.mjs`, `tests/sim/take-back.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/view/rule-editor.test.mjs`. They assert `.rules[n]` or `.winner`, whose shape is unchanged; the cycle's full run is their check.

## Own-work check (section 3)

- **Requirement:** each condition of each rule and group is marked by its state now, in the shape of its condition, every part counted as the pick counts it, a part after a deciding part included; the pick, the winner and the bars unchanged; `ruleSigns` unchanged.
- **Checks:** `tests/sim/condition-marks.test.mjs` with four cases: leaf marks by state (rule and group); list shape with `all(NEVER, ALWAYS)`, `any(ALWAYS, NEVER)` and a nested bracket, where the parts after a decided list are present, and the winner stays 12; marks on a rule and group whose group does not hold; a health condition judged in the combat context (40 below 50, 60 not). Rule and group bars, winners and reasons: `rule-signs.test.mjs` (52) and `joined-program.test.mjs` (12) pass unchanged.
- **Mutations in my head:** a short-circuit in the list mark fails case 2; dropping the group's or the rule's mark in an unmet group fails case 3; not passing the combat context fails case 4; a mark omitted from `judgeProgram`'s return fails every case through `marksOf`.
- **Decision line in the test:** `// decision: D-300 "as the function of the simulation that picks the rule gives it"` and the other quoted sentences of D-300 and D-491 are quotations of `foundations/decisions.md`. The D-491 quotation spans a line break in the file (lines 9385–9386); the foundation check reports no error on the test file.

## Working copies

- No working copy was made. I created no worktree, clone or scratch directory under `.runs/executor-2/`; that directory does not exist.
- Probe logs I wrote under the worktree's `.runs/` for the checks were removed.
- A misplaced copy of this report was written to the main checkout's `.runs/task-cycles/edycja-reguly/reports/executor-2-report.md` (outside the worktree, by a wrong path). It is removed as stated in the next line of this section.
- Removed: that misplaced report file, and the directories I had created for it in the main checkout (`.runs/task-cycles/edycja-reguly/reports/` and its parent, removed only where empty).

## Reach beyond the dispatch

- `src/browser/AGENTS.md` read whole before changing `src/browser/sim/program.ts`: a product rule, not named in the dispatch.
- `foundations/decisions.md:865-882` (D-425) read whole: named by the dispatch, read as a sizing check; no change to size rules.
- Guideline files read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`.

## Other places that state what changed

- Searched: `judgeProgram`, `ProgramJudgement`, `ruleSigns`, `joinedConditionHolds` across `src`, `tests` and `foundations` (content search). Result: the statements of the judgement's shape are the doc comments in `src/browser/sim/program.ts` (changed: `judgeProgram`'s comment now says the marks come from it too) and the `RuleSigns` comment in `src/browser/sim/game.ts:206-251`, which names `judgeProgram` and needs no change.
- Named outside my Change, not changed: `.runs/task-cycles/edycja-reguly/task-frozen.md:56` (a line of the cycle's record) states that today `ruleSigns` gives the state of rules and groups, not conditions. It is a record of the cycle, which the orchestrator owns; after this commit that line no longer holds.
- No foundation entry states the judgement's shape. D-300 and the invariant `rule-state-from-pick` state the source of the marks and are unchanged by this slice.

## Defects left uncorrected

- `src/browser/view/rule-list.tsx` and the other view files do not read the new `marks` field yet; this is the intended state of this slice (the view is a later slice), not a defect.
- `none` otherwise: I met no defect in the code beside my change that I did not correct.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `.the-way/task-cycle/change/ui_check.md`: not read. This slice alters no screen and no user-visible answer (the view does not read the new field yet), so neither applies. The slice's section leaves no walk to a later slice.
- Foundation entries named by the dispatch were read in their ranges: `foundations/invariants.md:1228-1237` (`rule-state-from-pick`), `foundations/decisions.md:10794-10808` (D-300), `:9371-9402` (D-491), `:865-882` (D-425). The frozen task passages `:56-56`, `:262-263` and `:297-298` were read within `:54-57` and `:260-299`.
- `src/browser/sim/game.ts` read in `:200-259` only (its `ruleSigns` region); the rest is unchanged and not needed.

## Searches not found or unclear

- An exact one-line search for the D-491 quotation found 0 hits in `foundations/decisions.md`, because the sentence wraps across lines 9385 and 9386. The foundation check, which reads the quotation as a whole, reports no error on the test file.
- The foundation check reports 199 errors across the repository (see the table). I did not investigate them: they are not in this slice's files, and the check is not in this slice's Checks.
