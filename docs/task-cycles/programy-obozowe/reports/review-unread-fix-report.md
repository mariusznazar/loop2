PASS 4c95b8d39961d2cf34788e66ddd6e6d52ee995f7

# Review of the fix of the findings on the decisions read late, `818de4c0..4c95b8d3`

## Findings of the findings file

1. The change goes against D-213 and does not say so: **fixed**, by remedy (a). D-992 names `narrows D-213`, says that the load refuses the whole document, and accepts in writing the cost of a list made shorter later. What it says agrees with `checkStoredProgram` (`src/browser/sim/program-check.ts`). `guidelines/coding-saved-game.md` names the exception in both places that said otherwise. The new test, „the strict load refuses a camp program with an action or a condition outside the camp's lists (…)”, fails once the refusal is taken out of the load, and shows that the same rule loads in a map program.
2. D-547 and an element the data still hold (Minor): **fixed**. D-992 names `narrows D-547` and says what the reader does; the test of the rescued camp program holds that sentence.

## New findings in the fix

### Critical, Important

None.

### Minor

None.

## Declined to judge

none

## Checks run

- `npm run build` in the working copy: exit 0.
- `node --test --test-concurrency=2` on `camp-programs`, `carried-programs`, `saved-game-admitted` of `tests/sim`: exit 0, 58 of 58.
- The refusal taken out of `checkStoredProgram` in the source, built, `camp-programs` run: exit 1; the new test and the test of the rescued camp program fail.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings, 150 infos.
- ESLint and Prettier on the two code files: clean. `node tests/quality/eslint-size-rules.mjs`: nothing over a threshold.
- `npm test -- tests/quality/test_guideline_tables.py`: OK.
- Search of `guidelines`, `foundations/decisions.md` and `src/browser/sim` for other places that call the refusal of D-213 the only one, or say that a stored condition is read by its identifier and type alone: `src/browser/sim/program-check.ts:176` speaks of the reading of one condition, which is still so; D-213 itself stays as it is, since the narrower decision carries the relation.

## Checks not run

- `npm test` whole: left to CI by the handoff.
- Stryker and the browser: in `src/` the fix changes a comment alone.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

- `.runs/review-whole`, a worktree `fix` of the head and one log: removed.

## Unread material

none

## Searches not found or unclear

none
