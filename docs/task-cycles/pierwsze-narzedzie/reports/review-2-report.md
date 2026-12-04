PASS 3ba383d4f85e9c3a13406427ac1e04224959f3fa

# Review of slice 2, task pierwsze-narzedzie: a tool's numbers among the numbers of a piece

- Range: `35b1f2f8f794723ec107d11bbdc8c1472e850c04..3ba383d4f85e9c3a13406427ac1e04224959f3fa`, one commit, `3ba383d4` ("feat: :sparkles: a tool kept piece by piece draws its two numbers from its row"). `git rev-parse HEAD` in the worktree gave the head given.
- Files: `src/browser/sim/data/items.ts`, `src/browser/sim/pieces.ts`, `src/browser/sim/saved-game.ts`, `tests/sim/pieces.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `guidelines/coding-saved-game.md` — exactly the slice's *Change*.
- Counts: blocking 0; Minor 4 (of which out of scope 2); out of scope 2.

## What the slice had to do, and what it does

- **Two numbers as a fourth group.** `PieceNumberName` gains `shortening` and `uses` (`items.ts:24-30`); `ItemDef.tool` holds them and `ItemDef.serves` holds `{ verb: ActionId, target: ItemId }` apart from them (`items.ts:116-132`), as Choice 2 asks, the clothing's `minutes` not reused. `NUMBERED.tool` is `["shortening", "uses"]` with limit `uses` (`pieces.ts:47`), appended last, so the order of steps of the generator for the existing kinds is unchanged.
- **Drawing.** `drawPiece`, `pieceOfKind`, `pieceNumberNames`, `samePiece` and `wearLimit` read the tool through `rowOfKind` with no branch of their own; `wearLimit` of a tool piece is its `uses`.
- **Load (trust boundary).** `PIECE_NUMBER_BOUNDS` admits `shortening` and `uses` as safe integers from 1 (`saved-game.ts:733-734`); `piece()` (`saved-game.ts:742-758`) already reads exactly the names the kind names (`fields`), refuses a non-number, a fraction, a number below the least, and a wear at or above `wearLimit`. Version and shape unchanged; no item of the data is a tool (`git grep "tool:" src/browser/sim/data/items.ts` finds only a comment).
- **Tests.** `pieces.test.mjs:343-392` lays a tool row and checks the two keys, the draw ranges (3-5 and 27-33, from centre and width by D-472's arithmetic, independent of the code) and `wearLimit === uses` for 60 seeds. `saved-game-pieces.test.mjs:693-781` adds an edge-load case and a refusal case, both marked `invariant: save-version`.
- **Guideline.** `guidelines/coding-saved-game.md:127` names the tool's shortening and uses, the bound from 1, and the uses as the number a tool breaks at. The edit stands in the body of the existing rule "Wersja podnoszona razem z kształtem"; the form of the file against `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/coding/template.md` is unchanged.
- **Places the foundation step left.** `items.ts:18` comment, `pieces.ts:28`, `:37` area and `:71-75` comments, and the guideline's sentence on wear all now name the tool and the uses.
- **Quotations.** Every D-469 and D-471 quotation in the two test files matches the sentences at `foundations/decisions.md:13715`, `:13717` and `:13747` as they stand; no expectation changed with them.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **`src/browser/sim/saved-game.ts:740` — the doc comment of `piece()` still says the wear is "the blows or the minutes it has borne".** The slice changed the bounds 20 lines above and made a tool's wear count uses (D-471: "the blows, the minutes or the uses it has already borne"), and this is the function at the trust boundary that checks that wear against `wearLimit`. The code is right — it reads the limit through `wearLimit`, so a tool's wear is checked against its uses (the refusal case "wear at its uses" shows it) — but the comment under-states it. The plan's list of places left by the foundation step did not name this line, which is why it was missed. Evidence: the line reads `* minutes it has borne, from 0 and below the number it breaks at (`wearLimit`).` after `its wear, the blows or the`. Fix: "the blows, the minutes or the uses it has borne".

2. **`src/browser/sim/pieces.ts:93` — the refusal of a tool row with no `serves` has no test.** `rowOfKind` throws for a row with `tool` and no `serves`; removing the clause `(given[0] === "tool" && row.serves === undefined)` fails no test (no test file holds a tool row without `serves`; `serves` appears only in the two `AXE` fixtures). The type leaves `serves` optional, so this runtime clause is the only guard of Choice 2's "names apart from them the verb and the target it serves"; if it went, a tool row without them would draw and load, and the later slice that shortens the action would have nothing to read. The executor names this gap itself. Minor because the guard is the executor's addition beyond the plan's text and the data has no tool yet; the existing case "a row of a kind kept piece by piece whose draws name other numbers than those of its kind is named as a fault" in `tests/sim/pieces.test.mjs` is the natural place for one more row.

3. **Out of scope of this slice (outside its *Change*, within the task): `guidelines/testing.md:176`, the trust-boundary row for `src/browser/sim/saved-game.ts`, does not name the two new refusal and edge cases of a tool.** The row lists, by name, the cases that guard "Liczby egzemplarza według rodzaju (D-469, D-471), czyli obrażenia i ciosy broni, izolację i minuty ubrania, redukcję i ciosy tarczy"; the tool's shortening and uses and the cases "a tool kept piece by piece loads at the edges of its numbers, with a wear below its uses" and "a tool kept piece by piece with no shortening or use, a fractional or text number, or a wear at its uses is refused whole as shape" are missing. The boundary still has its marked refusal test, so nothing is unguarded; the table is just behind. For the whole change, not for this slice.

4. **Out of scope of this slice (outside its *Change*): two more comments still give the wear of a piece as blows or minutes.** `src/browser/sim/wear.ts:125` (`wornOnce`: "The piece one unit more worn, a blow or a minute") and `src/browser/view/gear-lines.ts:41` ("is the piece's own blows or minutes (`wearLimit`)", which the executor named). Both functions are generic through `wearLimit`, so behaviour is right; the comments go stale once a tool exists. They belong to the slices that make a tool wear (task, To do 6) and show it.

## Declined to judge

- How a tool piece reads in the line of the gear (`src/browser/view/gear-lines.ts:47-50` falls through to the weapon's wording for any row that is neither clothing nor shield): no item is a tool yet and showing a tool is another slice's work.
- Whether a strike or any other act wears a tool piece: `wear.ts` wears only weapons on a strike; wear by use is task To do 6, a later slice.
- The fixture duplication of the `AXE` row in two test files: style, no consequence.

## Hostile input at the trust boundary (`src/browser/sim/saved-game.ts`)

Read `piece()`, `fields`, `integer`, `count`, `oneOf` (`saved-game.ts:172-260`, `:742-758`). A tool piece from a document is refused as `shape` for: a kind outside the data or counted; a numbers object with a key missing, added, own `__proto__` (`Reflect.ownKeys` count and `own`); a number that is not a safe integer (text, fraction, NaN, Infinity) or below 1; a wear that is not a safe integer from 0 or that reaches the uses. No value of a document reaches `rowOfKind`'s throw, since the kind must already be a piece-by-piece row of the data before `pieceNumberNames` runs. The new refusal case covers shortening 0, uses 0, both fractional, shortening as text, uses missing, wear equal to, above and below the uses; the extra-key and `__proto__` paths are the shared ones the clothing and club cases already cover. The edge case loads 1/1 at wear 0, 1/2 at wear 1 and 4/30 at wear 29, which is the positive control for the refusals (each refused document differs from a loading one only in the piece).

Would the tests catch a broken change (reasoned, not run as mutants): `limit: "shortening"` fails the edge case (wear 29 >= 4) and the pieces test (`wearLimit` 30); a tool missing from `NUMBERED` makes `rowOfKind` throw and both load cases fail by a throw; `shortening.least` 0 was shown failing by the executor (`.runs/executor-2/mutant-shortening0.txt`); `uses.least` 0 is an equivalent mutant (a wear of at least 0 reaches 0 uses, so the piece is refused either way); the `serves` clause survives (finding 2).

## The executor's report

- Its claims checked: the files and lines changed match the diff; the three focused tests pass; the foundation check gives the 7 errors it names, none in this slice's files; Prettier and ESLint pass on the five files.
- Own-work check: it names the weakest point correctly (the load bounds and wear limit) and its mutant of the shortening bound would catch that requirement unmet; it names the untested `serves` clause itself.
- Walk through the running product: none given; none needed, since no item of the data is a tool and nothing a user sees changes. The report does not state that judgment in so many words.
- Choice 5 (fixtures build the document before the row is laid, because `ITEM_IDS` and `DISCOVERABLE_ITEMS` are snapshots at module load): checked in `withAxe`'s comment and in the edge case passing; a fixture constraint, not a product defect, as long as the data stays constant at run time.

## Checks run

1. `npm test -- tests/sim/pieces.test.mjs` — exit 0, 19 of 19 pass.
2. `npm test -- tests/sim/saved-game-pieces.test.mjs` — exit 0, 21 of 21 pass.
3. `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 62 of 62 pass.
4. `python -B .the-way/elements/common/foundation_check.py` — exit 1, 7 errors, none in this slice's files: `tests/sim/data.test.mjs:1042` (D-469), `tests/sim/gear-combat-wear.test.mjs:215`, `:399`, `tests/sim/gear-wear.test.mjs:250`, `:320`, `tests/sim/pressure.test.mjs:224` (D-380), `tests/sim/skills.test.mjs:899` (D-374), `foundations/invariants.md:968` (`action-duration-minimum`). The handoff gives these to slices 4, 7 and 8.
5. `npx prettier --check` and `npx eslint` on the five changed TS and MJS files — exit 0 each.
6. Manual: `git grep "tool:" src/browser/sim/data/items.ts` — only the comment at line 126, so no item of the data is a tool; Grep for `serves` under `tests/` — only the two `AXE` fixtures and quotations.

Not run: StrykerJS on the changed simulation files, which `guidelines/testing.md` "Mutation testing" gives the reviewer. It runs the whole list of `tests/sim` files with concurrency 4, and the handoff says this computer is low on memory and allows only focused checks; its result is unverified. The mutants above were reasoned in its place.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts:172-260` and `:700-806` (the load's helpers, `gear`, `piece`, `pieceList`, `gearPieces`, `agreeCountsWithPieces`): to check hostile input at the boundary.
- `src/browser/sim/wear.ts:1-140`: to see whether any act wears a tool piece and how `wornOnce` reads the limit.
- Grep in `src/browser` for the uses of `wearLimit`, `pieceNumberNames`, `PIECE_NUMBER_BOUNDS` and the per-kind properties (`.clothing`, `.shield`, `reduction`): to find code that enumerates the groups of numbers and would miss the tool.
- `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/coding/template.md`, whole: the method's comparison for a changed guideline.
- `stryker.config.json` and `.gitignore`: to judge whether the mutation run fits the memory limit.

## Working copies

None made: no worktree, clone or probe file. The focused tests rebuilt `dist/` in the reviewed worktree, the product's own ignored output. Logs of the checks were written to `.runs/review-2/` and that directory was removed before returning; the results are recorded above.

## Unread material

- `guidelines/testing.md` read whole; `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`, `.the-way/product-guidelines/coding/SKILL.md` read whole.
- `foundations/decisions.md` read at the handoff's ranges: D-469 `13713-13730`, D-470 `13732-13743`, D-471 `13745-13763`, D-472 `13765-13776`, D-386 `4269-4286`, D-206 `3918-3969`; `foundations/invariants.md` save-version `1048-1056`, simulation-inputs `226-234`; `foundations/part_map.md:34-65`.
- `guidelines/coding-saved-game.md`: only the changed line in the diff and its section headings; the file is not on the handoff's read list.

## Searches not found or unclear

- `serves` in `tests/`: no test of a tool row without it (finding 2).
- Whether a later slice of the plan updates `guidelines/testing.md`'s trust-boundary row and the comments of `wear.ts` and `gear-lines.ts`: unclear, since `plan.md` beyond this slice's section is not mine to read.
