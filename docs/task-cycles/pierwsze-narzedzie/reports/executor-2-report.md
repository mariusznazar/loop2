# Executor report — slice 2 of task pierwsze-narzedzie: a tool's numbers among the numbers of a piece

## Status

`done with concerns`

Concerns, each detailed below: (1) the foundation check still exits 1 with 7 errors, none of them in this slice's files; (2) the rule that a tool row must name its `serves` is enforced in code but no test covers it; (3) the product's `gear-lines.ts` comment states the old wear wording, outside this slice's *Change*.

## Commits

- `3ba383d4` — `feat: :sparkles: a tool kept piece by piece draws its two numbers from its row` (branch `task/pierwsze-narzedzie`, base `35b1f2f8f794723ec107d11bbdc8c1472e850c04`, the slice's base and head at start).

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/data/items.ts` | new `PieceNumberName` members `shortening` and `uses`; new `ItemDef.tool` (`shortening`, `uses`) and `ItemDef.serves` (`verb: ActionId`, `target: ItemId`); comments on the names and on `drawn` now name the tool; type-only import of `ActionId` from `./actions.js` |
| `src/browser/sim/pieces.ts` | `NUMBERED.tool` = names `["shortening", "uses"]`, limit `uses`; `rowOfKind` refuses a tool row without `serves`; `wearLimit` and comments name the tool's uses and the wear as blows, minutes or uses |
| `src/browser/sim/saved-game.ts` | `PIECE_NUMBER_BOUNDS` adds `shortening` and `uses`, each least 1, most `MAX_SAFE_INTEGER`; comment updated. Wear below uses already comes from `wearLimit`, so no other load change |
| `tests/sim/pieces.test.mjs` | new test for a tool laid on the data (`AXE` row); imports `wearLimit`; D-469 quote on line 64 and D-471 quote on the wear test updated to the sentences as they now stand |
| `tests/sim/saved-game-pieces.test.mjs` | new `AXE` row, `withAxe`, `withAxeInHand`; two tests (edge loads; refusals as `shape`); imports `ITEMS`; eight D-471 quotations updated to the sentence as it stands |
| `guidelines/coding-saved-game.md` | the paragraph listing the numbers of a piece by kind now names the tool's shortening and uses, their bound (from 1), and the wear limit (uses) |

Total: 6 files, +193 / −21 lines (commit stats).

## Checks run (command → exit code)

1. **Failing case first**, before any code change: `npm test -- tests/sim/pieces.test.mjs` → exit 1. The new test "a tool kept piece by piece is drawn with its two numbers from its row, and its uses are the wear it breaks at" failed with `Error: pieces: axe is not a kind of piece with its draws` (the row is not yet a tool). Log: `.runs/executor-2/run1.txt`.
2. After the change: `npm test -- tests/sim/pieces.test.mjs` → exit 0.
3. `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 0 (21 of 21 pass). Earlier runs in this slice were exit 1 and are superseded: the first two failed because my fixture built the document while the row lay on the data (the game's understanding and map-run backpack then hold an `axe` key the load's snapshot lacks). Fixed by building the documents before the row is laid. Logs: `.runs/executor-2/run3-saved-pieces.txt`, `run4-saved-pieces.txt`, `run5-saved-pieces.txt`.
4. `npm test -- tests/sim/saved-game.test.mjs` → exit 0 (62 of 62 pass).
5. `python -B .the-way/elements/common/foundation_check.py` → exit 1, 7 errors (was 17 at the start of this slice). The 10 errors in this slice's files are cleared: `tests/sim/pieces.test.mjs:64`, `:496` and `tests/sim/saved-game-pieces.test.mjs:170, 311, 533, 557, 600, 835, 982, 1084`. Remaining, none mine: `tests/sim/data.test.mjs:1042` (D-469, slice 4); `tests/sim/gear-combat-wear.test.mjs:215, 399`, `tests/sim/gear-wear.test.mjs:250, 320`, `tests/sim/pressure.test.mjs:224` (D-380, slices 7 and 8); `tests/sim/skills.test.mjs:899` (D-374, slice 8); `foundations/invariants.md:968` (`action-duration-minimum`, slice 8). Log: `.runs/executor-2/foundation.txt`.
6. `prettier --check` on the five TS and MJS files → exit 0. `eslint` on the same five files → exit 0. Logs: `.runs/executor-2/prettier.txt`, `eslint.txt`.

Not run: the whole suite (`npm test` with no file), as the handoff forbids. Not run: the mutation tool (StrykerJS) on the changed simulation files; the testing guideline leaves that to the reviewer of the change.

## Invariant test seen failing once

`save-version` (the refusal tests in `saved-game-pieces.test.mjs`): I temporarily set the `shortening` least to 0 in `saved-game.ts`. `npm test -- tests/sim/saved-game-pieces.test.mjs` → exit 1, with "a tool kept piece by piece with no shortening or use, a fractional or text number, or a wear at its uses is refused whole as shape" failing. I restored the bound to 1 (diff of `saved-game.ts` verified as the intended change). Log: `.runs/executor-2/mutant-shortening0.txt`.

## Own-work check (section 3)

- **Requirement:** a tool's two numbers are drawn by its row, and its uses are the number its wear reaches when it breaks; the load admits both as whole numbers from 1 and the wear below the uses; no test of the data changes shape.
- **Check:** the new pieces test draws 60 states and asserts the two keys, the ranges (shortening 3 to 5, uses 27 to 33 at the row's centres and widths), and that `wearLimit` equals the uses. The load tests assert edge admission (1/1 at wear 0, 1/2 at wear 1, 4/30 at wear 29) and refusal (0 and 1.5 and "4" and missing for shortening and uses; wear equal to or above the uses; negative wear).
- **What it showed:** all pass; the mutation above shows the refusal test catches a lowered bound.
- **Gap:** `rowOfKind` refuses a tool row with no `serves` (in `pieces.ts`), and no test exercises that refusal. It is named as a concern.

## Choices made

1. **The tool's shortening is named `shortening`, not `minutes`.** Way rejected: reusing `minutes`, the clothing's wear-limit name (per Choice 2). Cost if wrong: a rename in `PieceNumberName`, `NUMBERED` and the bounds; cheap.
2. **`serves` is a separate row property, `{ verb: ActionId, target: ItemId }`, beside `tool`.** Way rejected: the code naming the gathering of sticks (per Choice 2). Cost if wrong: a later tool serving two actions needs a list there; cheap.
3. **`ActionId` is imported as a type into `items.ts`.** A type-only import cycle with `actions.ts`, which imports from `items.ts` already in type form; the build passes. Cost if wrong: none at runtime.
4. **`rowOfKind` throws for a tool row without `serves`.** Not in the plan's text; it follows the plan's rule that the row names the verb and target. Cost if wrong: a row shape the plan did not ask for, cheap to drop.
5. **Test fixtures build the documents before the axe row is laid.** The game's understanding and the map run's backpack list every item the game knew when built, and the load's `DISCOVERABLE_ITEMS` and `ITEM_IDS` are snapshots taken at module load. A document built while the row lies on the data therefore carries an `axe` key the snapshot refuses. In production the data is constant, so this is a fixture constraint, not a product defect. Cost if wrong: none.
6. **Stale D-469 and D-471 quotations in the two test files were updated to the sentences as they stand**, with no change of any expectation (Changing an existing test: the quotation changed, not the assertion).

## Reaches beyond the dispatch

- `src/browser/sim/data/actions.ts` lines 140–180 and 340–370: to confirm the action id `gather` and how the verbs are named (for `serves`).
- `src/browser/sim/saved-game.ts` lines 376–395, 606–640, 715–830 and the `refuse` helper: to find the load's refusal path and the snapshot lists. A temporary debug line in `refuse` and in a test was used and removed (verified: no debug text remains in the diff).
- `guidelines/coding-saved-game.md` lines 118–141 (the paragraph the plan names), plus a grep of the file. Not in the handoff's read list, but the file the plan changes.
- `src/browser/sim/pieces.ts` read whole, though the dispatch named only a range of comments.
- The user's git rules (`a private note of the author`), read because the rules-on-demand hook required it before the commit. The commit message is English and written with `git commit -m`; files added by path.

## Working copies

None. No worktree or clone was made; I worked in the task worktree. The files under `.runs/executor-2/` are test log text (run and debug logs), not copies, and `.runs/` is ignored.

## Unread material

- `docs/task-cycles/pierwsze-narzedzie/task.md` — only the passages the handoff carries (lines 28, 31–32); the frozen task was not read whole, as the method's slice reading does not require it.
- `docs/task-cycles/pierwsze-narzedzie/plan.md` — read lines 1–60 only (the foundation entries and the start of Slice 1); the Slice 2 section comes word for word from the handoff.
- `foundations/decisions.md` — the passages of the handoff only (D-469 to D-472 read at lines 13713–13776; D-386 at 4269–4286; D-206 at 3918–3969). `foundations/invariants.md` and `foundations/part_map.md` — the handoff ranges only.
- `guidelines/coding-saved-game.md` — only lines 118–141 and a grep (see above).
- `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `testing.md`, `src/browser/AGENTS.md`, `.the-way/product-guidelines/coding/SKILL.md` — read whole.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` — read whole.

## Searches not found or unclear

None for this slice's content. Searches that found places outside the slice are under "Other places" below.

## Other places that state what changed

- `src/browser/view/gear-lines.ts:41` — the comment reads "is the piece's own blows or minutes (`wearLimit`)"; it now also covers uses for a tool. Outside this slice's *Change*: named, not changed.
- `guidelines/testing.md`, the trust-boundary table row for `src/browser/sim/saved-game.ts` — it lists the existing refusal tests by name; the new tool tests are not listed. The table is accurate for what it lists; not changed, since the file is not in this slice's *Change*.
- `foundations/decisions.md:13752` — the D-471 decision itself; the sentence is as the foundation step wrote it, so unchanged.
- `tests/sim/pieces.test.mjs:2` and `tests/sim/saved-game-pieces.test.mjs` header comments — still true; no change needed.

## Defects left uncorrected

None beyond the outside-*Change* comment above.

## Questions

None.
