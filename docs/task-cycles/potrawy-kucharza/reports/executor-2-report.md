# Report — executor-2, slice 2 (the two dishes as things of the game)

**Status:** done with concerns

**Commit:** `614372226` on `task/potrawy-kucharza`, "feat: :sparkles: add the two dishes of the cook as counted food things", committed by path.

## Files changed

| File | Change |
|---|---|
| `src/browser/sim/data/item-rows-dishes.ts` | new, 48 lines: `DISH_ROWS` with `berrySoup` and `mossBrew` |
| `src/browser/sim/data/items.ts` | +26 / -1: type `DishNeed`, property `dish` on `ItemDef` and in `ItemRow`, `"dish"` added to `TargetProperty` with its doc, `import` of `DISH_ROWS`, `...DISH_ROWS,` after `mushroom` |
| `tests/sim/dishes-data.test.mjs` | new, 120 lines, 5 tests |
| `tests/sim/data.test.mjs` | +12 / -4: the item key lists (2), the food group line, the exclusion list of resources, the forms table, the revelation row of the cook; comment updated; formatted by prettier |
| `tests/sim/content-identifiers.test.mjs` | +2: the two names in `ENTRIES` |
| `tests/sim/former-names.test.mjs` | +2: the two identifiers in the register |

## Choices made

- **Shape of `dish`:** `dish: { of: { item, count }, slows: { need, percent, minutes }, note }`, with `need` either `"satiety"` or `"cooling"` (type `DishNeed`). The name `note` for the short word „zupa” / „wywar” is my choice; the task names only "the short word of its note". Cost if wrong: a rename in two rows and the type, nothing else reads it yet.
- **`dish` as a target property:** added to `TargetProperty` and its doc comment, so `itemTargets` can read it. No action names `"dish"` in this slice; „Zjedz” takes both dishes through their `food` row, as the task says. Rejected: giving „Zjedz” the `dish` property instead of `food` — it would drop the other food from „Zjedz”. Cost of the choice: none now; an action that wants dishes alone would name `dish` later.
- **Place in `ITEMS`:** `...DISH_ROWS` sits after `mushroom`, so the dishes come after the food rows in the key order. Cost if wrong: the hand-written key lists in the tests follow this order; moving the spread means editing those lists again.
- **Numbers:** satiety 50 and 10, minutes 5, 180 and 240, percent 50 and 25 as D-1023 gives them, marked as starting values (D-18) in the rows file. No `weapon`, `clothing`, `recipe` or other number-carrying property is on either row; the test `dishes-data` pins the exact key list.
- **Icon titles** taken from `foundations/environment_facts.md`: "Cauldron icon" (`game-icons-cauldron-title`) and "Teapot leaves icon" (`game-icons-teapot-leaves-title`); the icon files come with Slice 5 as the plan says.
- **Description** of each dish holds no number and no origin (D-487): "Gęsta zupa z jagód, która długo syci." and "Gorący napar z mchu, który rozgrzewa ciało."

## Plan and code disagreement (small, adapted)

- The plan says `items.ts` "holds 681 lines". The file at the slice's base (`d4013b2d3`) has 900 lines (`git show d4013b2d3:src/browser/sim/data/items.ts | wc -l`), now 925. The plan's figure is stale; adapted, and the size rule still passes (see checks).

## Checks

Each run is named with its command and exit code.

1. `tests/sim/dishes-data.test.mjs` written first, run against the build of the base (dist without the rows): `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs` → exit 1, 0 pass, 5 fail. All 5 fail with `TypeError … reading 'name'` / `'recipe'` / `Cannot convert undefined or null to object`, i.e. the rows are missing. Log: `.runs/executor-2/dishes-fail1.log`. Note: the first failing run is a TypeError on a missing row, not an assertion on a value; the rows did not exist yet, so no assertion could be reached. Log of the run kept.
2. `npm run build` on the base → exit 0 (`build1.log`); after the change, `npm run build` through the shared queue → exit 0 (`build2.log`).
3. Focused set after the rows, before the hand-written lists were updated: exit 1, 168 tests, 7 fail — all in the lists the plan names (content-identifiers, data, former-names, revelation of the cook, the register). Log `focused1.log`. Each then fixed in the test file.
4. Focused set, final: `node --test --test-concurrency=2 tests/sim/dishes-data.test.mjs tests/sim/data.test.mjs tests/sim/content-identifiers.test.mjs tests/sim/former-names.test.mjs tests/sim/catalog-food-fire.test.mjs tests/sim/eating-time.test.mjs tests/balance/craftwork.test.mjs` → exit 0, 168 pass, 0 fail (`focused3.log`).
5. `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors" (`foundation2.log`).
6. `npm run typecheck` (= `node scripts/build.mjs --check`) through the shared queue → exit 0 (`typecheck.log`).
7. `prettier --check` on the six changed files → passes (after `prettier --write` on `tests/sim/data.test.mjs`, one array was reflowed).
8. `eslint` on `items.ts`, `item-rows-dishes.ts` and the four test files → exit 0.
9. Size rule: `node tests/quality/eslint-size-rules.mjs` on the whole tree → "0 functions and files over a threshold in 1137 files", exit 0. `items.ts` stays under 800 code lines.
10. Plan's left-failing set: `node --test` on the 20 files the plan names as left failing → exit 1, 452 tests, 122 fail, 330 pass. Every failing test is in a file the plan names (view: icons, icon-credits, login-card, login-card-focus, accounts-screen, headquarters-screen, own-save-page, owner-panel, previous-save, refused-load-mark, reset-unknown, program-editor, action-suggestion; sim: saved-game, saved-game-camp, saved-game-meal, saved-game-extracted-here, saved-game-made-here, enchanted-piece, furnace-walk). Most messages are `credit-lines: no credit for the icon cauldron` (icons until Slice 5), the rest are the item lists and save documents the plan expects to change later. Log `left-failing.log`.
11. Tests not in the plan's list that read the item lists: `camp-minutes`, `camp-pick`, `discovery`, `warm-meal` (sim) and `camp-lines`, `camp-report`, `item-verb-panel`, `knowledge-facts` (view): exit 0, 168 pass, 0 fail (`unlisted.log`).

Not run: the full `npm test` (the cycle's run, and CI on the request, per the handoff); `tests/browser` (no browser check in this slice); `tests/quality` and the invariant tests (a data slice; the gate runs them in CI). The one-command gate has not run on this slice.

Own-work check. Requirement: both dishes exist, are counted food, hold no numbers of their own, „Wytwórz” offers no dish, „Zjedz” takes both. Check: `dishes-data.test.mjs` (5 tests) plus the focused set. Result: all pass after the change; the first run failed for the expected reason (rows missing). Mutation thought: a wrong satiety number, a dish given a `recipe`, or a dish missing from „Zjedz” each fails a test above; a dish that loses `keeping: "counted"` fails the exact key list only if the key is dropped — the test checks `keeping` by value too.

## Walk of the running product (walkthrough.md)

The change alters what a user can see: after the meeting of the cook, the Understanding lists two new things, without an icon until Slice 5. The plan gives the walk of the dishes in the list of things and in the pick of „Zjedz” to Slice 5 (task item 2, `task.md` lines 32-36). I did not start the running product in this slice; the cases that this slice can check are the data-level ones in `dishes-data.test.mjs` and the revelation row of the cook in `data.test.mjs`, which pass. Left to Slice 5: the walk in the browser of the list of things and the pick of „Zjedz” with the dishes.

The plan of cases for this slice (what the data says, by which way):
- the soup and the brew are revealed by the meeting of the cook, read from the revelation table — checked by test (data level), verdict: holds;
- both are food, counted, with their numbers — checked by test, verdict: holds;
- „Wytwórz” offers neither — checked by test on `itemTargets("craft")`, verdict: holds;
- „Zjedz” offers both — checked by test on `itemTargets("eat")`, verdict: holds.
Not checked in the running product: the screens (left to Slice 5), and the reveal in the game session (no browser run here).

## Other places that state what changed

Searched `git grep -n "driedBerry"` and `hideCarrier` over the repository outside `.the-way`: the hand-written lists of all items or of the food group are the ones changed above. Other hits name the id of one item in a row or a branch (`src/browser/sim/data/skills.ts` names `driedBerry` as a craft target; several fixtures and tests name it as an item of one case). None of these lists every item, so none needed a change; the tests that run them pass (see check 11). Searched for prose that states a count of items: none found.

## Working copies

No working copy stands in `.runs/executor-2/` beyond the logs listed above (`.runs/executor-2/*.log`, kept as the evidence of the checks). Two copies I made to compare the base (`data-head.mjs`, `items-head.ts`) were removed.

## Reaches beyond the dispatch

- `src/browser/sim/action-targets.ts` (`itemTargets`) and `src/browser/sim/revealing-events.ts` — to know how `TargetProperty` is read; `src/browser/sim/data/actions.ts` lines 75-90 for the `itemTargets` shape.
- `tests/sim/rule-pick-data.test.mjs` — to see the helper shape of the tests on targets.
- `foundations/decisions.md` D-425 (line 898-902) — the size rule.
- `foundations/decisions.md` D-443 at line 9983 — to check the quote used in `dishes-data.test.mjs`.
- `guidelines/coding-content-data.md` — read whole; it is the file of the data kind the rows follow, and it holds the former-names rule (D-549) that the register test pins.

## Unread material

- `foundations/decisions.md` D-121, D-541, D-195, D-58, D-71, D-18: referenced by the dispatch's entries, not read whole (I read the entries of D-68, D-1017, D-1018, D-1023, D-1025 whole, and the invariants `content-identifiers` and `former-identifiers` whole).
- `.runs/task-cycles/potrawy-kucharza/task.md`: read lines 28-61 (items 2, 8, 12 and the start of the acceptance criteria), not the whole file.
- `src/browser/AGENTS.md`: read whole; `guidelines/styleguide-browser-view.md` not read (no file of `browser-view` changed).

## Searches not found or unclear

none

## Questions

none
