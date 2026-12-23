# Report: executor of slice 1

**Status:** done

## Files and commit

Commits `eeef40b9430cf1686e5d75801a3ee957176dd922` (the slice) and `fb76470a3f587375f1a704307cd77e6d130fec13` (the balance skill, sent back by the orchestrator).

Changed outside my *Change*, on the orchestrator's instruction:

- `.claude/skills/loop2-balance/SKILL.md` +2 / -2 (lines 400-401).
- `.agents/skills/loop2-balance/SKILL.md` +2 / -2, identical to the first (`cmp` exit 0).

Checks after the second commit: `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` exit 0 (3 tests); `check_instructions.py` 0 error, 0 warn; `foundation_check.py` the same one error as on the base.

- `src/browser/sim/data/items.ts` +8 / -0: type `MadeHereKind` (every kind kept piece by piece, and `rope`), with the comment on counted items and combat.
- `src/browser/sim/data/maps.ts` (70 changed lines): `MadeHereCount`, `MadeHereDef`, `SolvingDef.madeHere`, `RungSolvingDef`, `MapDef.keepsOut`, `RungRow.keepsOut?: never`, `madeHereOf`, `solvingOf` composing the counts; comments of `SolvingDef` and `composeRung` updated. No map got either field.
- `tests/sim/laid-map.mjs` +28 (new): `withLaidMap(id, fields, run)`; `run` takes no argument, the helper gives back what it gave; an unknown id is refused.
- `tests/sim/order-data.test.mjs` +249 (new), 8 tests.

`keepsOut` reaches a rung through the existing spread of the opener; no new code for it.

## Checks

- Red run of `npm test -- tests/sim/order-data.test.mjs` with the `maps.ts` of the commit before and an empty `withLaidMap`: exit 1, 8 tests, 6 fail, 2 pass. It failed: the composition with a kit, the refusals, the checker on a composed rung, and the three helper tests. The 2 that pass (order of one item; the data's maps, which hold no order) pass there by nature. The first run was made before the production code; its exit code was lost to a pipe, so the run was repeated on the restored code as above, then `maps.ts` and the helper were restored from the commit.
- `npm test -- tests/sim/order-data.test.mjs`: exit 0 (8/8)
- `npm test -- tests/sim/data.test.mjs`: exit 0 (71/71)
- `npm test -- tests/sim/held-items.test.mjs`: exit 0 (10/10)
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0 (6/6)
- `npm run typecheck`: exit 0
- `npx prettier --check` on the four files: exit 0; `npx eslint` on them: exit 0
- `node tests/quality/eslint-size-rules.mjs`: nothing over a threshold
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, one error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. The same error stands on the slice's base `bf4a94ca`, so it is not this slice's.
- Not run: the full gate and `progression` (limits of the handoff).

### Compile-time refusals (scratch file, `npm run typecheck`, exit 1)

The input is kept beside this report as `executor-1-typecheck-scratch.ts.txt`; it stood as `src/browser/sim/data/zz-scratch.ts` and was removed. Errors:

- one item with a kit: `zz-scratch.ts(3,14): TS2322 ... is not assignable to type 'MadeHereDef'. ... Source has 1 element(s) but target requires 2.`
- several items without a kit, written `as const satisfies MadeHereDef` as the data's rows are: `zz-scratch.ts(33,12): TS1360 ... Property 'kit' is missing in type ... but required ...`. Without `as const` it is refused too, with a less telling message: `zz-scratch.ts(10,7): TS2322: Type 'string' is not assignable to type 'MadeHereKind'.`
- no item: `(13,38): TS2322: Type '[]' is not assignable to type 'readonly [MadeHereCount] | readonly [...]'`
- counted item other than the cord: `(15,13): TS2322: Type '"bandage"' is not assignable to type 'MadeHereKind'.`
- `keepsOut` in a rung's row: `(18,3): TS2322: Type 'string[]' is not assignable to type 'undefined'.`
- a kit in a rung's row: `(22,7): TS2322: Type '{ name: string; many: string; }' is not assignable to type 'undefined'.`

## Own-work check

Requirement most at risk: a rung of an order changes the number and not the item, and has the same list (task, Acceptance criteria). Check: the composition and refusal tests above, red without the code and green with it; and a read of the built `MAPS`: 29 maps, 0 with `keepsOut` or `madeHere` (exit 0).

## Walk

The change alters no behaviour a user sees: no map of the data holds either new field, and nothing reads `keepsOut` or `madeHere` yet outside the composition of rungs.

## Other places that state what changed

Searched `git ls-files` without `.the-way` for `beaten attacks, the pieces`, `kind(s) of solving condition`, `SolvingDef`, `solvingOf` (`rg -U`). Changed: the comments in `maps.ts`. Changed outside my *Change* (sent back by the orchestrator):

- `.claude/skills/loop2-balance/SKILL.md:400-401` and `.agents/skills/loop2-balance/SKILL.md:400-401`: a row with an item of an order the opener lacks is now named as refused. Line 398, "the solving condition's numbers of the kind the opener has", stays true.

Named only, outside my *Change*:

- `src/browser/view/map-lines.ts:98`: the order of the header names streak, attacks and pieces in the backpack; pieces made on the map are not there yet (slice 10 takes it, by the orchestrator).
- `tests/sim/data.test.mjs:363` and the other quotations of D-464: quotations and test names, still true.

Code taken over: none. `madeHereOf` reuses `matchedById`.

## Choices

- `madeHereOf` maps the items to `{ id, count }` to reuse `matchedById`, and casts the result through `unknown` to `MadeHereDef`. Rejected: a second matching function, or widening `matchedById` with a key. Cost if wrong: low; the cast is safe because matching keeps the opener's entries one for one.
- The type of the item is named `MadeHereKind`; the rung's solving condition has its own type `RungSolvingDef`, whose `items` may be empty (not forbidden by the plan; harmless).
- The test of the data tells a rung by the roman numeral ending its composed name (D-465), with a precondition of at least 17 rungs. Rejected: a list of rung ids as in `data.test.mjs`, which a new rung would not join by itself. Cost if wrong: low.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`: the method asks for them.
- `tests/sim/data.test.mjs` (lines 170-200, 500-575), `tests/quality/eslint-size-rules.mjs`, D-425 by search, `tsconfig*.json`, `package.json`: how rungs are told in tests, the size threshold of `maps.ts` (658 code lines before), and what `typecheck` covers.

## Working copies

`.runs/executor-1/base` (worktree of `bf4a94ca` with `.the-way` populated, for the foundation check): removed with `git worktree remove --force`, then pruned. `.runs/executor-1/` (edit scripts and check outputs, made twice): removed. `src/browser/sim/data/zz-scratch.ts` and a `red.log` at the worktree's root: removed.

## Unread material

`guidelines/testing.md`: read lines 1-200 and 282-563; not lines 201-281 (the table and notes of the trust boundaries, none of which this slice touches). All other files and entries the dispatch names: read at the ranges given.

## Searches not found or unclear

none
