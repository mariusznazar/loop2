PASS 1c58db2b7584324a3c650f3a650b6c0ac2bc8dcd

# Review of slice 4: version 45 of the saved game (4902ef621..1c58db2b7)

No blocking finding. 4 Minor findings, none out of scope.

What was verified:

- `SAVED_GAME_VERSION` is 45. `origin/main` (3d32afc5d, the same as `git ls-remote`) holds 44, so 45 is the next number.
- `DOCUMENT_OF_44` is deeply equal to `DOCUMENT` of `4902ef621` and holds `version: 44`.
- A document of version 44 is refused by the load as `version` (`saved-game.test.mjs`, both version lists; `saved-game-pieces.test.mjs`). The reader takes it as a carried version, because `carriedSave` bounds the version by `FIRST_CARRIED_VERSION` and `SAVED_GAME_VERSION` (`carried-save.ts:662-664`).
- `DOCUMENT` holds variables of both kinds, joined and action marks, values and a gone value in the list, the copy and its base, and loads (the five test files pass).
- The changed invariant tests have a cause (values in the document) and are not weakened in what they guard. The version assertions fail if the number is not raised.
- Trust boundary: the only product change is the number. No new read of outside input.

## Critical

None.

## Important

None.

## Minor

1. **Two tests are red beyond the three the Goal announces.** Slice 5 has to make these green too.
   - `tests/sim/carried-fields.test.mjs:29` "every field of a full document of the current version is carried or listed as skipped": `values`, `variables`, `nextVariableId`, `thingVariable` and `numberVariable` are "neither carried nor listed as skipped".
   - `tests/sim/carried-save.test.mjs:115` "the full document of the current version, carried, keeps the characters and the programs and reports the outing ended": the carried programs lose `values` of the uses.
   - Cause: `DOCUMENT` now holds the new keys and the reader does not carry them yet. The slice's code is right; the list of expected red tests is incomplete. The executor's report only guessed that reader tests "may fail" and did not run these two.
   - Evidence: the batch run below, 138 pass, 2 fail. That these passed before the slice is inferred from the failure content, not run.

2. **No single-condition mark in the copy or its base.** `tests/sim/saved-game-fixture.mjs`, function 2 of `run.copy.functions` and `run.copy.baseFunctions` (rule 1, changed from a single condition to a joined one).
   - The slice's Goal asks for marks in a condition, in a joined condition and in an action "in the list, the copy and its base". Only the list has a `numberVariable` on a single condition (function 5).
   - After the change the only other rule of function 2 there is `{ gone }`, so the walks over `DOCUMENT` visit no readable single condition inside a function of a copy at all, which the old fixture did.
   - Effect on the product: none seen, since one function list reader serves all three. The loss is coverage, for Slice 5's reader in particular: the path `game.run.copy.functions.*.rules.*.condition.numberVariable` is absent from the field walk.
   - Probe: `.runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-4-probe.mjs`.

3. **Comment names a version that no case of its file asserts.** `tests/sim/saved-game-spells.test.mjs:230` now says versions 17 to 44 are refused, while the cases of that file end at 43 (`:375-378`). Version 44 is asserted in `saved-game.test.mjs` and `saved-game-pieces.test.mjs`, so nothing is unguarded.

4. **The executor's report has no walk judgment.** The raise changes what a player sees (a stored save of version 44 now goes through the reader), and `task-cycle/change/SKILL.md` section 6 asks for the walk, or one sentence why there is none, or the requirements left to a later slice. None of the three is there. A walk makes sense only once Slice 5 has the reader, so the orchestrator should see that it covers opening a version-44 save and a version-45 save that the load refuses.

## Declined to judge

- What the reader does with `variables` and `values` of a version 45 or crafted version 44 document: the Goal leaves the reader to Slice 5.

## Checks

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on `saved-game-pieces`, `saved-game-spells`, `saved-game-functions`, `saved-game`, `saved-game-dish` | exit 0, 182 pass, 0 fail |
| the same runner through `heavy.py` on `saved-game-{camp,extracted-here,fed,made-here,meal,waiting}`, `enchanted-piece`, `furnace-walk`, `carried-functions`, `carried-save`, `carried-waiting-loop`, `carried-fields` | 140 tests, 138 pass, 2 fail (finding 1) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check` and `npx eslint` on the 8 changed files | exit 0, exit 0 |
| deep equality of `DOCUMENT_OF_44` with `DOCUMENT` of `4902ef621` | equal |
| walk over `DOCUMENT` for marks, values and variables | finding 2 |

Not run, unverified:

- `carried-sweep-1..4.test.mjs`: they read `DOCUMENT` and may be red until Slice 5; not run for their length.
- `carried-fields-versions`, `carried-versions`, `carried-fields-43`: announced red.
- `carried-fields-26..42`, `tests/view/*` and the full gate: not run.
- The executor's failing run of the kind check (`program-check.ts:639`) was not repeated.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `carried-save.ts:595-670`: how the reader treats version 44 after the raise.
- `task-cycle/change/SKILL.md:178-295` and `walkthrough.md:1-45` of `.the-way`: what the executor's report owes (finding 4).
- A search of `tests`, `scripts`, `balance`, `src`, `.claude` for other statements of version 44 and users of the fixture; `saved-game-spells.test.mjs:360-380`.

## Working copies

`.runs/reviewer-4/` (the old fixture, two probe scripts, logs) — removed. The probe of finding 2 is rewritten as `reports/reviewer-4-probe.mjs`.

## Unread material

`guidelines/coding-simulation-module.md`, `coding-saved-game.md`, `coding.md`, `testing.md`, D-206 and save-version were read whole. `tests/sim/carried-document-44.mjs` was not read line by line; it was compared by deep equality with its source and its head and tail read. `saved-game-fixture.mjs` was read as its diff and through the walk.

## Searches not found or unclear

none
