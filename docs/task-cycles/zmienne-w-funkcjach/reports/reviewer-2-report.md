FAIL 80a9341aa3cac6b6b456dbabed77420e963e585c

# Review of slice 2 — range 55ea53f7b..80a9341aa

Counts: 1 blocking (Important), 3 Minor, 0 out of scope.

## Findings

### Critical

None.

### Important (blocking)

**1. A value the map lacks is taken in a use that did not hold it, when another use of the function holds it.**

- Place: `src/browser/sim/variable-check.ts`, `refuseAddedValues`: `heldAs` is keyed by function, variable and value, with no rule, and `!held.has(heldAs(each))` answers for every place.
- What is wrong: two rules use one function, the use of rule 1 holds `herb` (not on the forest), the use of rule 2 holds `moss`. An edit in a forest map run that changes rule 2 to `herb` is accepted. The same edit is refused where no other use holds `herb`.
- Why it matters: D-990, written by this task, says "A value of a use (D-1200) that names a resource the map lacks is taken where that use already holds it or where a new use or a new variable begins with it (D-1201, D-1204), and refused where the edit puts it in anew." Here the edit puts it in anew into a use that did not hold it. The slice's Goal says the same ("taken where the use already has it"), and D-990's rationale says the check still guards what the pick does not let through. The map lets the player keep such a value, not spread it into other rules.
- Evidence: `reports/reviewer-2-probe.mjs`, first two lines of its output: `another use holds herb -> ACCEPTED`; control `-> ProgramCheckError program: herb does not lie on the map of the map run`. The test "in a map run a value the map lacks is taken where the use has it or begins with it" has no case with a second use that holds the value.
- Direction of a fix: for a rule number that `previous` has with a use of the same function, take the lacking value only where that place held it. Let another use's value count only for a new rule number, which keeps the copied rule of D-987 (the existing `copied` assertion). Add the two-use case to the test.

### Minor

**2. A rule with a gone initial value can be doubled by an edit.**
`variable-check.ts`, `refuseAddedValues`: a new rule number whose gone value equals the variable's initial one is left out of `added`, so a copy of such a rule is accepted (probe, third line). D-547 says the check refuses an edit that doubles a gone element. D-1201 requires a new use to begin with that initial value, and the check cannot tell a new use from a copy, so the change cannot be refused here without breaking D-1201. It is Minor for that reason. What remains: the copy button of D-987 has to stay off for such a rule in the later slice (`groupHoldsGone` does not read values of uses, as the executor's report notes), and D-547 or D-1201 should say which holds.

**3. D-992's Verification and the check read differently for a camp function.**
D-992 *Verification* lists as a violation "that variable refused above 50, or taking a thing made only at a furnace". The check accepts a camp function whose variable stands at „Wytwórz” with `sword` as its initial value, and the test "a camp function takes only the things and numbers of a camp program" asserts that. The behaviour agrees with D-1202 (a misfit is kept, that rule is passed over), with the slice's Goal, and with `thingsFitting`, which keeps the sword out of the pick. No camp thing can be refused outright, since „Zapas w skrzynce” names any item. I judge the code right and the Verification sentence unclear: the return step should say that it speaks of the pick.

**4. No test of the new boundary's refusal is marked with an invariant.**
`guidelines/testing.md`, "Trust boundaries", asks for a permanent refusal test marked with the boundary's invariant and seen failing, and this slice adds the row `variable-check.ts` with `saved-game-reader`. `tests/sim/function-variables-check.test.mjs` has no `invariant:` line. The invariant speaks of the reader of saved states, which does not carry variables until a later slice, so the marked case can fit there; it must not be forgotten.

## Judged and found sound

- Crafted input: 3248 mutated documents through the four checks (function content stored and edited, uses stored and edited, map and camp) gave no error other than `ProgramCheckError` and no hang. The list of variables is counted before it is walked.
- Marks are refused in a program, in a group condition and in `checkJoinedCondition` (`variables: null`).
- `checkFunctionContent` no longer goes through `checkProgram`; it keeps the same reading, `refuseOutsideKind` and `refuseAddedGoneParts`.
- The new file, its rows in the guidelines and the part map: in order. The changed title in `program-functions.test.mjs` follows the changed behaviour and weakens no assertion.
- The walk (no behaviour a user sees) agrees with the change: no act makes a variable or a value.

## Declined to judge

- `saved-game.ts` `functionList` and `carried-programs.ts` `carriedUse` do not read variables and values: the later slices of the save.
- `function-acts.ts` does not yet pass `variables` to an edit or fill `values` of a new use: the later slices of the acts.
- Refusing a variable name with white space around it: not in the slice's list, but consistent with the game's other stored names; the acts have to trim.

## Checks

| Check | Exit | Result |
| --- | --- | --- |
| `npm run build` in the working copy of 80a9341aa | 0 | (a first run exited 1, before `node_modules` was linked into the copy) |
| `node --test --test-concurrency=2` on `function-variables-check`, `program-functions`, `function-acts`, `function-copy`, `camp-programs`, `import-cycles` of `tests/sim/` | 0 | 102 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node <reports>/reviewer-2-probe.mjs` from the built copy | 0 | findings 1 and 2; fuzz clean |

Not run: the full gate and `tests/quality` (limits of the handoff, CI is the gate), so size rules, ESLint and Prettier rest on the executor's report; Stryker (the reviewer of the whole change runs it).

## Reach beyond the dispatch

- D-991, D-1201, D-1202, D-1203, D-1204, D-1206, D-1207, D-1208 (read with the range that holds the named entries): how a new use begins and what may be added.
- `guidelines/testing.md`, `coding.md`, `coding-simulation-module.md`: the guidelines of the changed files.
- Invariants `save-version`, `saved-game-reader`: finding 4.
- `saved-game.ts` `functionList`, `game.ts` `setProgram`, `gone-parts.ts`, `document-checks.ts`: callers and helpers of the check.
- Task, "To do" items 1 to 16 (the section read whole): the passages the plan names lie in it.

Rows of the plan's section whose words were missing from the handoff: none.

## Working copies

`.runs/reviewer-2/wt` (worktree of 80a9341aa, with a junction `node_modules` to the task worktree's) and the logs in `.runs/reviewer-2/`: the junction was removed first, then the worktree (`git worktree remove --force`, `prune`) and the directory. The probe is kept as `reports/reviewer-2-probe.mjs`.

## Unread material

From the *Read* line of the slice's section: `src/browser/sim/action-targets.ts`, `src/browser/sim/program-functions.ts`, `tests/sim/function-fixture.mjs` and `tests/sim/program-functions.test.mjs:485-620` not read (the last two only run); of `foundations/part_map.md:37-56` only the changed line, from the diff; of `types.ts` the range 40-320, cut at the end of its output inside `ProgramFunction`. The guideline files, the foundation entries and the task passages the handoff names were read whole.

## Searches not found or unclear

- D-992's sentence and Verification on the variables of a camp function (finding 3).

## Review of the fix

PASS b3f1ed8908233bf2ba529b2423545b43826cef35

Range 80a9341aa..b3f1ed890. The first line of this file stays the verdict of the slice review at 80a9341aa.

**Finding 1 (a lacking value spread into a use that did not hold it): fixed.** For a rule the program before the edit has, `refuseAddedValues` now takes a lacking resource only where that rule's use of the same function held it for that variable; another use's value counts only for a new rule number. The probe's first line now refuses, as its control does. The two new cases of the test (another use, a rule that used no function) pin it, and the copied rule of D-987 is still taken. The fix report gives a failing run of the new case before the fix; I did not repeat it. The fix diff shows nothing broken and no code made for a test, and the comment of the function states what now holds.

Minor findings 2 to 4 are outside the findings file and stand as above.

**Declined to judge:** nothing new.

| Check | Exit | Result |
| --- | --- | --- |
| `npm run build` in a working copy of b3f1ed890 | 0 | |
| `node --test --test-concurrency=2` on `function-variables-check`, `program-functions`, `function-acts`, `function-copy`, `camp-programs`, `import-cycles`, `absent-resource-edit` of `tests/sim/` | 0 | 104 pass, 0 fail |
| `node <reports>/reviewer-2-probe.mjs` | 0 | finding 1 refused; finding 2 still accepted, as expected; fuzz 3248 cases clean |
| `python -B .the-way/elements/common/foundation_check.py` in the task worktree | 0 | 0 errors |

Not run: the full gate, `tests/quality`, ESLint, Prettier, size rules (the fix report gives the last three), Stryker.

Reach beyond the dispatch: none. Working copies: `.runs/reviewer-2/` (worktree with a `node_modules` junction, two logs): junction removed first, then the worktree and the directory. Unread material: none. Searches not found or unclear: none.
