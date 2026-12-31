PASS eff25be478aa768d49a3f9a53022cb3152003e00

Review of the fix `2c3e5b097..eff25be47` against `reports/review-whole-findings.md`, nine Minor findings. All nine are fixed, none was contested, and the fix brings no new finding.

## The findings

1. **Fixed** (29ab938b1). In the mended split test rules 7 and 8 start twice each with both seeds. The right split gives the same course; a split without the moved rules, and one with them in reverse order, give another. In the function test all three rules start, and a function with its last two rules swapped gives another course, as does one without its last rule. This also covers what the fix report left unrun for the function test. Both tests fail if a rule in question stops acting. Evidence: `reports/review-fix-probe-course.mjs`.
2. **Fixed** (5bc3cced1). On a phone the pill „grupa spełniona” in a group header is 99 x 19 px, as with the base's rule, where it was 209 px. The headers are 75 px high before the animation and 98 px with the pill while it plays, as before the fix. Evidence: `reports/review-whole-probe-pick.test.mjs`, run again on the new head.
3. **Fixed** (eff25be47). Each of `fittingPlace` and `stepPlace` stands under its own comment; the code did not change.
4. **Fixed** (eff25be47). Both defaults are gone and the type check passes, so a new kind of moment without a case is a compile error. The seven kinds listed in `momentLasts` give the `false` that the default gave.
5. **Fixed** (7ac7f6c42, 29ab938b1, eff25be47). A search of `src` and `tests` finds no "P-8", "P-9", "P-11" and no point of this task. The two references left, in `tests/sim/repertoire.test.mjs` and `tests/sim/tree-entry.test.mjs`, are older than this change.
6. **Fixed** (eff25be47). The header of `program-advice-words.test.mjs` says what stands in for the tracker and names no later slice.
7. **Fixed** (eff25be47). `LayoutReport`, `LayoutHeld`, `nextLayoutAdvice`, `memory.layout` and the report's key `layout`; no old name is left in the repository.
8. **Fixed** (eff25be47). The comment says "the map run".
9. **Fixed** (7ac7f6c42). The layer drops what a step told of its frame once that step is gone. With the new line taken out, the new test fails with "it never stood since: expected [], got ["discovery"]"; with it, it passes. A step that stands still counts: each step is mounted anew by its key and tells of its frame after that, so the reset takes no report of the step that stands.

## New findings in the fix

Critical: none. Important: none. Minor: none.

## Declined to judge

None.

**Parts neither checked nor named:** none

## Checks

In a worktree of eff25be47, built there:

- `npm run build` and `npm run typecheck`: exit 0.
- `node --test --test-concurrency=2` on the seven changed test files and `tests/view/tutorial-step-place.test.mjs`, through the shared queue: 99 pass, 0 fail.
- `node --test tests/view/tutorial-layer.test.mjs` with the reset of finding 9 taken out: 17 pass, 1 fail, the new test, as expected.
- The probe of the courses: exit 0. The probe of the header in Chromium, phone layout, through the shared queue: 2 pass.
- `npx prettier --check` and `npx eslint` on the changed files (the CSS in the first only): exit 0.

In the task's worktree:

- `npm test -- tests/quality/test_function_and_file_size.py` and `python -B .the-way/elements/common/foundation_check.py`: exit 0.

Not run: the full tests. The four commits are not pushed, so CI has given no result on eff25be47; the green run was on 2c3e5b097. CI on this commit is still needed before the merge.

The course probe imports from `../../tests/`; to run it again, copy it into a directory directly under `.runs/` of a built worktree.

Working copies: `.runs/review-fix/head`, removed with its directory, and `git worktree prune` was run. The tracked tree is unchanged.

**Unread material:** the guideline and foundation files were not read again for this fix; the review of the whole change names what it read of them.

**Searches not found or unclear:** none
