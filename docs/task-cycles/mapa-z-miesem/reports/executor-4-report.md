# Report — executor of Slice 4: the stew strengthens „Uderz”

**Status:** done with concerns — one case of `tests/balance/dishes.test.mjs`, a file of the slice's *Checks*, fails because there is now a fourth dish; the *Goal* does not announce it and the file is outside the *Change*.

## Commit and files

Commit `8c4faf775` `feat(sim): :sparkles: add „gulasz”, the dish that strengthens „Uderz”` (base `e87f1d50d`).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/combat.ts` | 8 | 3 |
| `src/browser/sim/cooking.ts` | 12 | 2 |
| `src/browser/sim/data/item-rows-dishes.ts` | 23 | 1 |
| `src/browser/sim/data/items.ts` | 15 | 7 |
| `tests/sim/dish-effect.test.mjs` | 136 | 1 |
| `tests/sim/dishes-data.test.mjs` | 44 | 1 |

## Checks

Memory free before the builds: 17 GB. Test files run one at a time, one `npm test -- <file>` each.

Written first, before the code:

- `npm test -- tests/sim/dish-effect.test.mjs`: exit 1, 5 new cases fail (two by assertion, three by `TypeError` because no `stew` row existed).
- `npm test -- tests/sim/dishes-data.test.mjs`: exit 1, 4 cases fail (the missing row).
- `dish-effect` with the data row and no line in `combat.ts`: exit 1, 3 cases fail by assertion (strike 6 where 10 is expected, twice; the camp case, whose expected value of nature energy was wrong for a cook and was corrected by using a mage).

After the code:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/dish-effect.test.mjs` | 0 | 21 pass (rerun after the quotation fix) |
| `npm test -- tests/sim/dishes-data.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/combat.test.mjs` | 0 | 18 pass |
| `npm test -- tests/sim/combat-spells.test.mjs` | 0 | 8 pass |
| `npm test -- tests/sim/mushrooms-with-berries.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/camp-landing.test.mjs` | 0 | 17 pass |
| `npm test -- tests/balance/dishes.test.mjs` | 1 | 10 pass, 1 fail (below) |
| `npm test -- tests/view/icons.test.mjs` | 0 | 47 pass, the case of `stew.svg` among them |
| `npm test -- tests/sim/import-cycles.test.mjs` (added: new import `combat.ts` → `cooking.ts`) | 0 | 3 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0 | first run: two `decision:` quotations of mine did not begin a sentence (`dish-effect.test.mjs:332-333`); fixed, 0 errors |

Also run on the changed source files: Prettier check (clean) and ESLint with the two size rules, 800 and 200 lines without blank lines and comments (exit 0).

Not run: the full set and the directories (rules of this computer).

### The failing case

`tests/balance/dishes.test.mjs:45`, „the game has its three dishes, each with the property dish and no recipe”: the list of dishes is now `berrySoup, mossBrew, mushroomsWithBerries, stew`. On the slice base `e87f1d50d` the file passes (11 of 11). The cause is the slice doing what its *Goal* asks. The repair is one entry in the expected list and the words „three dishes” in the title and the comment at line 46. I left it: the file is outside my *Change*. The orchestrator decides which slice repairs it.

## Own-work check

Requirement most likely to be missed: the stew does not enter „Las — rozstaje” and enters the maps that ask for a dish (no code of mine does it; it rests on the lists worked out from the data). A probe over `MAPS` showed: `forestCrossroads` keeps out `stew` (and `berrySoup`, `meat`); `forestSaplings` and `slopeAlp` let `stew` in and keep out `meat`. `dishDamage` gave 4 for `stew`/`strike` and 0 for a throw, a kick and a berry.

## Walk

The change alters behaviour, but no player path reaches a stew on this branch: its recipe is given by a map that does not exist yet (Slice 5), and nothing else reveals it. No walk in the browser was made. Left to later slices: To do 6 (the recipe, Slice 5) and the words of To do 7 on the screen (the line under health, the explanation and the description in the knowledge, Slice 9). What the computation does is held by the tests above.

## Choices

- The third effect is `strengthens: { action, damage, minutes }`, read by `dishDamage(item, kind)` in `cooking.ts` and added in `fought`. Rejected: a field fixed to the strike with no action — a second such dish would need a new kind; cost if wrong: a rename in the data and one function.
- `Dish` takes the type of the action as a second parameter, as it takes that of the items: `ActionId` in the row type of `ItemRow` closes a circle of types (`tsc` errors TS2456/TS7022).
- Words of the row, which the task does not give and Slice 9 may change: description „Treściwy gulasz, po którym postać mocniej uderza.”, plural „gulasze” / „gulaszy”, no „porcja” form.

## Other places that state what changed

Searched: the phrases „slows a need”, „hastens a return”, „holds one of the two”, „one effect”, „three dishes”, „third dish”, „dish that slows”, „slows nothing” over the files git tracks outside `.the-way` and `foundations/decisions.md`; `.hastens`, `.slows`, `dishSlowing`, `dishHaste`, `dishMinutes` in `src` and `tests`; „dish” in the glossary, the part map and `.claude/skills`.

Changed: `items.ts` (comment of `DishEffect`), `item-rows-dishes.ts` (header), `cooking.ts` (comment of `dishMinutes`).

Named only, outside my *Change*:

- `tests/balance/dishes.test.mjs:45-46` — „three dishes” (the failing case above).
- `tests/sim/saved-game.test.mjs:114` and `tests/sim/saved-game-dish.test.mjs:53` — comments „the three dishes”.
- `src/browser/view/knowledge-facts.ts:145-171`, `dishParts` — it and its comment know only slowing and hastening, so the knowledge of the stew would give no base values, not even how long it works. Slice 9's words.
- `src/browser/view/body-row.ts` — no line for a dish that strengthens (the line under health). Slice 9.

No code was taken over from elsewhere.

## Reach beyond the dispatch

- `src/browser/sim/data/creatures.ts` (search): the wolf dodges a strike, so the new cases use the fox.
- `tests/sim/camp-fixture.mjs`, `camp-cooking.test.mjs`, `combat.test.mjs`, `counter.test.mjs`: how to set up the new cases.
- `tests/balance/dishes.test.mjs`, `view/knowledge-facts.ts`, `tests/quality/eslint-size-rules.mjs`, `scripts/test.py`, `foundations/decisions.md` D-1310 (inside a printed range): checks and the search above.
- `guidelines/coding.md` and `guidelines/testing.md`: my first print of them was cut off, and I read them whole after the commit; nothing in them asked for a change.

## Working copies

`.runs/executor-4/` of the task's worktree held a worktree of the base at `.runs/executor-4/base` (with `.the-way` initialized and `npm ci` through the shared queue) and my scripts and logs. The worktree was removed with `git worktree remove --force` and pruned, then the directory was deleted. Nothing remains.

**Unread material:** none.

**Searches not found or unclear:** none.
