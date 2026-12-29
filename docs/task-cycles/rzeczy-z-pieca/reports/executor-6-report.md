# Report — executor of slice 6

**Status:** done with concerns

## Commit and files

`c8e11f8d` test: list the breastplate and the iron pickaxe in the tests of the items (base `6f7afe13`).

| File | + | - |
| --- | --- | --- |
| tests/sim/content-identifiers.test.mjs | 2 | 0 |
| tests/sim/data.test.mjs | 21 | 6 |
| tests/sim/sword.test.mjs | 2 | 2 |
| tests/sim/gear-state.test.mjs (outside Change) | 3 | 0 |
| tests/sim/gear-wear.test.mjs (outside Change) | 5 | 1 |
| tests/sim/mending.test.mjs (outside Change) | 8 | 3 |
| tests/sim/pieces.test.mjs (outside Change) | 3 | 1 |

`catalog-wearables.test.mjs` and `item-sources.test.mjs` passed before any edit and are unchanged.

## Concerns (need the orchestrator)

1. **Two tests of tests/sim still fail, and the fix is in product data, not in a test.** `furnaceWork.grownBy` in `src/browser/sim/data/skills.ts:167-175` holds `{ action: "craft", item: "sword" }` and `{ action: "reforge", item: "sword" }`, but no pair for `breastplate` or `ironPickaxe`. So the making of both grows no skill and „Wytwórz” stays open with no predisposition (task, To do, item 3: making both grows „Praca przy piecu” alone).
   - `tests/sim/action-targets.test.mjs:430` „both verb pairs with the bandage are grown by the tree of tending…” — `craft is closed with no predisposition`, true !== false.
   - `tests/sim/repertoire.test.mjs:331` „Wytwórz and Opatrz with the bandage leave the repertoire without the tree's predisposition…” — `actions` holds `craft`.
   - Probe: both files, 60 tests, 60 pass with the two pairs laid on the built data, by `node --import <probe> --test --test-concurrency=2 tests/sim/action-targets.test.mjs tests/sim/repertoire.test.mjs`, where the probe module imports `SKILLS` from `dist/browser/sim/data/skills.js` and runs `SKILLS.furnaceWork.grownBy.push({ action: "craft", item: "breastplate" }, { action: "craft", item: "ironPickaxe" })`.
   - I changed neither the data nor these tests. I do not see the other slices, so I do not know whether one of them adds the pairs (and the `reforge` pairs). If one does, it also has to update the pair list in `tests/sim/data.test.mjs`, test „the character skills grow the listed pairs of verb and target…”, which passes today without them. If none does, this is a gap of the plan.
2. **Foundation sentences that the new items leave behind** (not my files; checked by reading, the foundation check reports 0 errors):
   - D-998: the first lighting of a furnace "brings „Dołóż do pieca” and the sword"; the data also bring the breastplate and the iron pickaxe, and `data.test.mjs` now expects all three. I found no sentence of the decision log that says the lighting brings the two new things.
   - D-469: sharpening is marked on "the hatchet and the pickaxe" only, and the list of tools kept piece by piece does not name the iron pickaxe; D-561 names the same two targets. D-953 does say the iron pickaxe is sharpened.
   - D-376, *Verification*: it says no test checks the range, step and first number of „Czas palenia pieca”. The line `decision:` this slice added (required by the plan) makes that clause stale.
   - The returns of „Przekuj” for the two new things (3 and 2 ore) come from task item 3; I saw no binding sentence that states them (only D-995's rationale speaks of half of the ore, for the sword).

## Checks

Before editing, `npm test -- tests/sim/<file>` through the queue:

| File | Exit |
| --- | --- |
| data | 1 (8 of 86 failing) |
| content-identifiers | 1 (tripwire) |
| sword | 1 („no recipe but the sword's…”) |
| catalog-wearables | 0 |
| item-sources | 0 |

After editing:

- `npm test -- tests/sim/<file>` for the five files of the Change — exit 0 each.
- `npm test -- tests/sim/<file>` for gear-state, gear-wear, mending, pieces — exit 0 each.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (after `git add`; exit 0 on the base too).
- `npx eslint tests/sim/` — exit 0; `npx prettier --check tests/sim/` — exit 0.
- `node --test --test-concurrency=2 "tests/sim/*.test.mjs"` (my own-work check, run after the first three files were edited): 3372 tests, 3365 pass, 7 fail, 748 s. Five of the seven were lists of items in the four files outside Change, now fixed; the other two are concern 1. It was not repeated after the four fixes.
- Not run: `npm test` whole and the other parts of the gate (CI).

## Own-work check

Requirement most likely unmet: every test of tests/sim that lists the items holds the two new ones, also outside the five files. Check: the run of all of tests/sim above. It found the seven failures.

On the base: the seven failing tests lie in files my first edits did not touch and import nothing from the edited files, so they stood on `6f7afe13`; I did not run them in a separate copy of the base. They are fixed or reported here because the Goal of the slice covers failures that the new items cause.

## Walk

The slice changes tests only; no behaviour a user sees changes.

## Choices

- The lines `decision:` on the test of the furnace conditions quote D-376 and D-994, as the plan asks.
- Added a line `decision:` (D-953) and an assertion of the iron pickaxe's sharpening (1 stone, 20 uses) in `mending.test.mjs`. Rejected: only adding the identifier to the list; cost if wrong: one assertion to remove.
- Test titles that named the old sets were rewritten to name the new ones.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `foundations` for the old test titles and counts (`seventeen the data`, `the sword alone is reforged`, `no recipe but the sword`, `the pickaxe and the whetstone`, `the hatchet and the pickaxe carry`). Hits left: quotations of D-469 in `catalog-wearables.test.mjs:100`, `data.test.mjs:1710`, `hatchet.test.mjs:53`, `pieces.test.mjs:60` (quotations of the decision, stay), the header of `extraction-tools.test.mjs:1` and the title at `data.test.mjs:1595` (both about the pickaxe and the whetstone alone, still true). The foundation places are under concern 2.

## Reaches beyond the dispatch

- Foundation entries D-376, D-953, D-995, D-996, D-998, D-1021, D-456: to find the source of the expected values.
- `.the-way/elements/decisions/template.md`, section Verification: the form of the line `decision:`.
- `src/browser/sim/data/items-worn.ts`, `skills.ts`, and the test files outside Change that failed.
- **A read I should not have made:** one `grep` for `D-998|sword` over `.runs/task-cycles/rzeczy-z-pieca/task.md` printed lines of it beyond lines 27-31 (quoted foundation entries). Nothing in this slice rests on them.

## Working copies

No worktree or clone. Scripts and logs stood in `.runs/executor-6/`; removed before return. No queued or running command of mine is left.

## Unread material

`src/browser/sim/data/items.ts:600-650` read in part (the sword and its neighbours, by search); `data.test.mjs` read by the passages the change touches, not whole; the other changed test files likewise.

## Searches not found or unclear

A binding sentence saying that the first lighting of a furnace brings the breastplate and the iron pickaxe: searched for „first lighting”, „lighting of a furnace”, „iron pickaxe” and „breastplate” in `foundations/decisions.md`, not found.
