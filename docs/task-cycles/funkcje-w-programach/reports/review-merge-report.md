PASS 1519678724601a78ae4a4509f2c44201377332f4

# Review of the merge 53a70903f and of 151967872

The two sides hold together. No blocking finding. One Minor finding.

## Findings

### Critical

none

### Important

none

### Minor

1. *Verification* in `foundations/decisions.md` calls parts unchecked that tests check.
   - D-131: "No invariant and no test checks ... the count of those fed, or the reset at a change of a function." `tests/sim/fed.test.mjs:229` checks the reset of the count of those fed. `tests/sim/function-acts.test.mjs:304` and `tests/sim/function-copy.test.mjs:217` check the reset at a change of a function. The merge's `tests/sim/function-fed.test.mjs` checks both together.
   - D-310: "... or the reason of a folded function." `tests/sim/program-functions-reading.test.mjs:110` checks it, and the merge's new test in `tests/view/function-rows.test.mjs` checks the sentence the merge added (its `decision:` line quotes D-308, which the sentence cites).
   - D-308: "or the signs of a rule of a function" is in part checked by the same new test.
   - Why it matters: an agent that compares a later change by hand takes these parts as having no test. No sentence about behaviour is wrong. Each of these claims about functions or about those fed stood on one of the two sides before the merge; the resolution joined them.

## The resolution and what was changed beyond it

- D-131, D-290, D-308: the sentences, verification examples and rejected ways of both sides are all present (read from `git show --remerge-diff 53a70903f` and the four entries whole). They do not contradict each other or D-1090 to D-1098.
- `programs.ts`: comment only. The sentence "The copy's program number and base stay." stood in the base, the function branch had removed it and the cook kept it unchanged, so leaving it out follows the three-way result.
- `rule-row.tsx`: `RuleRow` keeps the cook's rule (no reason for the running rule or a gone part) over `rule` and `id`, so it holds for an unfolded inner rule.
- `icons.test.mjs`: both meanings.
- `function-rows.tsx`: the folded row of a use with a rule under way names no reason. This agrees with D-308, with the new sentence of D-310 and with `standsAmber` in `tutorial-moments.ts`, which already leaves such a use out. The test fails without the fix (probe below).
- `function-fed.test.mjs`: the three cases follow from the first two points of the task's list "Do sprawdzenia z kodem". The camp case with „Sytość wędrowców” is refused for the condition and not for „Zjedz”: a camp function accepts „Zawsze → Zjedz” (probe below).
- 151967872: restores the sentence of D-310 that `program-functions-reading.test.mjs:111` quotes; the foundation check passes on the head.
- Of the task's list: the fight points and version 44 are not this review's. The merge adds no pick group and no plate colour that takes "Funkcje" or `#1f5f66`.

## Declined to judge

- The cook's own change: reviewed by its own cycle (out of scope).
- The saved game at version 44, its reader and carrying, and whether the text of Slices 13 and 14 of the plan still fits after the merge, as the merge report raises: not this review's (out of scope).

## Checks

- `node --test --test-concurrency=2 tests/sim/function-fed.test.mjs tests/view/function-rows.test.mjs tests/sim/program-functions-reading.test.mjs tests/view/rule-running-reason.test.mjs tests/view/icons.test.mjs`: exit 0, 73 of 73, on the build in `dist/` (it holds the fix).
- `npm run typecheck` through `heavy.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Probe 1: a copy of `dist/`, `tests/` and `package.json`; in `dist/browser/view/function-rows.js` `reason: silent ? null : judged?.reason` changed to `reason: expanded ? null : judged?.reason`; `node --test <copy>/tests/view/function-rows.test.mjs`: 12 pass, 1 fails ("a rule of a function under way names no reason, folded or unfolded", expected null, got "brakuje 1 × jagoda").
- Probe 2: in the same copy, `checkFunctionContent({ rules: [{ id: 1, condition: { kind: "always" }, action: { kind: "eat", item: "berry" } }], nextRuleId: 2 }, null, null, "camp")` returns without an error.
- Not run: a new build, the rest of `tests/`, lint and format, a browser walk. The merge report's two larger batches were not repeated.
- `git -C .the-way rev-parse HEAD` equals the pinned commit; `git status` of the worktree was clean at the end.

## Reaches beyond the dispatch

- `tests/` searched for `decision:` lines of D-131, D-290, D-308, D-310 and for `fedStreak`: to check the verification claims.
- `tutorial-moments.ts`, `useJudgement` in `program-functions.ts`, `standingOf` in `rule-row.tsx`, `function-rows.tsx`: other readers of the running rule.
- The cook's diffs of `camp-pick.ts`, `understanding.ts`, `waited-things.ts`, a search of the cook's added lines for walks over program rules, and the base and both parents of the `programs.ts` comment: places that could miss rules of functions.

## Working copies

`.runs/review-merge/` (probe copy and the typecheck log), `.runs/review-merge-remerge.diff` and `.runs/review-merge-D-*.md` (extracts) of this worktree. All removed. The extracts stood directly in `.runs/`, outside the named directory.

## Unread material

The merge report, the handoff, the method and D-1090 to D-1098, D-308, D-310, D-131, D-290 were read whole. The dispatch names no guideline file, and none was read.

## Searches not found or unclear

none
