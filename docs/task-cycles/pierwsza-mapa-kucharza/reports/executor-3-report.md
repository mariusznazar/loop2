# Report — executor of slice 3

**Status:** done

## Commits and files

- `376105607d51b87a7f62acb002ae63cb9b553c62` refactor: :recycle: hold the ingredients of a dish as a list (base 1502895cb)

| File | + | - |
| --- | --- | --- |
| src/browser/sim/action-price.ts | 1 | 1 |
| src/browser/sim/camp-pick.ts | 18 | 14 |
| src/browser/sim/cooking.ts | 18 | 17 |
| src/browser/sim/data/item-rows-dishes.ts | 2 | 2 |
| src/browser/sim/data/items.ts | 6 | 3 |
| src/browser/sim/waited-things.ts | 1 | 1 |
| tests/sim/cooking-start.test.mjs | 12 | 16 |
| tests/sim/dishes-data.test.mjs | 44 | 2 |

## What was made

`dish.of` is a list of `{ item, count }`; `cookingPieces` returns a list, each entry multiplied by the portions. The map refusal names the first missing entry; the landing needs every entry and takes each; the price and the waited things go over the list. At the camp, `materialsRefusal` and `cookingMaterialsRefusal` now share one new exported function `chestRefusal(store, pieces, made)` in `camp-pick.ts` (leave, then full, then the first missing entry). `lackOf` takes only `chest` and `leaveAtLeast` of the store.

## Adaptations of the plan (small)

- `camp-landing.ts` is in *Change* and needed no edit: its refusal is `cookingMaterialsRefusal` and its taking is `cookingLanded`, both changed where they live.
- `tests/sim/cooking-start.test.mjs` is not in *Change*; its four expectations of `cookingPieces` read one object and now read a list of one entry. Cause: the requirement (task, item 11: the ingredients become a list). Values unchanged.
- In `dishes-data.test.mjs` the two expectations of `dish.of` became lists, same values. Three new tests hold the made-up list of two entries on `chestRefusal`, the function that takes the pieces as an argument.

## Checks

- `npm run build` — exit 0 (base and change).
- Written first, failing: `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs` on a build with `chestRefusal` as a stub returning null — exit 1, 5 failed on assertions (the 3 new tests and the two expectations of `of`), 3 passed.
- First run of the seven files of *Checks* after the code: the build had failed (TS2345, the parameter of `lackOf`), all 7 files failed to load, exit 1. After widening the parameter: `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs tests/sim/cooking-run.test.mjs tests/sim/cooking-start.test.mjs tests/sim/camp-cooking.test.mjs tests/sim/camp-cooking-pick.test.mjs tests/sim/waited-things.test.mjs tests/view/knowledge-facts.test.mjs` — exit 0, 89 of 89.
- `sweep`, seeds 1-100, every reference program of `forest`, `forestDeep` and `slope` (24), before and after, `cmp` — 24 of 24 identical, both runs exit 0. Script: `reports/executor-3-sweeps.mjs` (it stood in `.runs/executor-3/`; run it from that place, its imports are relative). `slopeFlintCamp` took an overlay `measuredBy: "craftsman"` for `slope`.
- Further tests (camp-pick, camp-landing, camp-minutes, camp-together, rule-faults, cooking-tree, saved-game-dish, data, item-sources, simulation-inputs; view camp-cooking-pick, camp-lines, cooking-scene), `--test-concurrency=2` through the heavy queue — exit 0, 262 of 262.
- `npx eslint src/browser/sim` and the two test files — exit 0. `node tests/quality/eslint-size-rules.mjs` — exit 0, nothing over a threshold. Prettier run on the changed files.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 2 errors: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, "the quotation stands in no binding sentence of `D-466`". My diff touches neither file nor `foundations/`, so they stand on the slice's base; not run there separately.
- Not run: the cooking tests on the base for the plan's "before and after, byte for byte" (test output holds timings, so it has no bytes to compare). The test files of *Checks* other than the two named above are unchanged and pass on the change. Full gate, `tests/quality`, `tests/sim/*` as a whole: not run, as the handoff says. Mutation run: the reviewer's.

## Own-work check

Requirement most at risk: "No behaviour changes". The sweeps cannot show it for cooking: the programs swept are those of the mage and the craftsman maps and cook nothing as far as their flags and branches show. What holds the cooking is the unchanged tests of cooking on a map and at the camp (cooking-run, camp-cooking, camp-cooking-pick, waited-things, view cooking files), all passing, and reading the new camp order against the old one for one entry: leave, then full, then missing, as before.

## Walk

The change alters no behaviour a user sees: the data's shape changes, both dishes keep their one ingredient and count.

## Other places that state what changed

Searched the repository (without `.the-way`) for `of: { item`, `dish.of`, `cookingPieces`, "pieces of a dish/cooking/portion", "3 berries"/"three berries" in Polish and English forms in `src/browser/sim`, `guidelines`, `.claude/skills`. Readers found: those changed, and `src/browser/view/knowledge-facts.ts:86-91`, which reads the price list and needs no edit. The sentences in `foundations/decisions.md` ("takes three times its ingredients", 3 berries) stay true. Nothing else named.

Repeats between cooking and `craft`: first named, then merged on the orchestrator's message (section "Second commit").

## Reaches beyond the dispatch

- `src/browser/sim/character.ts` (`holds`, `lacking`), `program.ts:495-520`, `knowledge-facts.ts:80-100`: to read the neighbours of the changed readers and find the repeats.
- `.claude/skills/loop2-balance/SKILL.md`, "A rebuild of the simulation", and `tests/sim/reference-programs.mjs`: the flags of `sweep`.
- `tests/quality/eslint-size-rules.mjs`: `items.ts` has more than 800 physical lines; the rule does not report it.
- `tests/sim/cooking-start.test.mjs`: a reader of `cookingPieces`.

## Choices

- A shared `chestRefusal` instead of a second copy of the making's logic in the cooking; cost if wrong: one function to split again.
- The made-up list of two entries is tested on `chestRefusal`, `lackingFirst` and `takenFrom`. That `cookingRefusal` and `cookingLanded` pass their whole list to them has no two-entry test until a dish with two entries exists.

## Working copies

`.runs/executor-3/` (sweep script, overlay, results, logs): removed; the script is kept in `reports/`.

**Unread material:** `src/browser/sim/landing.ts` and `items.ts` passages of *Read* were read (`items.ts` whole, `landing.ts` 470-529, which holds the `cookDish` case; `cookDish`/`cookPot` there only call `cookingLanded`). The task's and decisions' passages were read at the handoff's ranges. None other unread.

**Searches not found or unclear:** the plan's "the tests of cooking before and after, compared byte for byte" (see Checks).

## Second commit, on the orchestrator's message

`05f0eb536fd8c3e907dfbeb986a9c06dee7fcfbb` `refactor: :recycle: share the reading and the taking of a list of pieces between craft and cooking`. Two functions in `src/browser/sim/character.ts`: `lackingFirst(backpack, needs)`, used by `cookingRefusal` and by `craft` in `worldRefusal` (`program.ts`), and `takenFrom(backpack, needs)`, used by `cookingLanded` and by `craft` in `landUse` (`landing.ts`). No import cycle added: `character.ts` imports data alone. In `landUse` the check of the pieces and their taking now come before the check of the furnace; both return the unchanged state, so the result is the same.

Files changed outside the slice's *Change*: `src/browser/sim/character.ts` (+26), `src/browser/sim/landing.ts`, `src/browser/sim/program.ts`; also `src/browser/sim/cooking.ts` and `tests/sim/dishes-data.test.mjs`, which are in it.

Checks of this commit:

- Written first, failing, with both functions as stubs returning null: `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs` — 2 failed (the two new tests), 8 passed.
- `npm run build` — exit 0.
- Every test file of `tests/sim` and `tests/view` naming a cooking, `craft` or `chestRefusal` (119 files), `--test-concurrency=2` through the heavy queue — exit 0, 2141 of 2141.
- `PYTHONPATH=tests/invariants python -B -m unittest tests.quality.test_function_and_file_size` — 2 tests OK.
- `npx eslint src/browser/sim tests/sim/dishes-data.test.mjs` — exit 0.
- Not run again for this commit: the `sweep` comparison and `foundation_check.py`. The 24 of 24 identical sweeps hold the first commit only.
