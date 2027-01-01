# Executor 5 — slice 5, „pemikan” and „polewka ziołowa” in the simulation

- **Status:** done
- **Commit:** `72b931743` on `task/kolejne-mapy-kucharza-s5`, working tree clean.

## Files changed

| File | + | − |
| --- | --- | --- |
| `src/browser/sim/body.ts` | 24 | 2 |
| `src/browser/sim/cooking.ts` | 7 | 4 |
| `src/browser/sim/data/item-rows-dishes.ts` | 45 | 0 |
| `src/browser/sim/data/items.ts` | 6 | 3 |
| `src/browser/sim/run.ts` | 2 | 1 |
| `tests/sim/dish-effect.test.mjs` | 188 | 20 |
| `tests/sim/dishes-data.test.mjs` | 92 | 1 |

`src/browser/sim/camp-minutes.ts`, named in *Change*, needed no edit: the camp asks `regainedNatureEnergy`
of `body.ts`, which now asks the dish for `natureEnergy` by name, and the camp has no health.

## Checks

Each test ran through the shared queue with `--free 5` (waits for 5 GB of memory); 52 GB of disk were free.
Each command is one test file, so it ran in one test process.

| Command | Exit code |
| --- | --- |
| `npm test -- tests/sim/dish-effect.test.mjs`, with the rows of data and the tests, before the rule | 1: 26 passed, 5 failed |
| `npm test -- tests/sim/dish-effect.test.mjs`, after the rule | 0, 31 passed |
| `npm test -- tests/sim/dishes-data.test.mjs` | 0, 14 passed |
| `npm test -- tests/sim/mushrooms-with-berries.test.mjs` | 0, 12 passed |
| `npm test -- tests/sim/body.test.mjs` | 0, 40 passed |
| `npm test -- tests/sim/camp-cooking.test.mjs` | 0, 19 passed |
| `npm test -- tests/quality/test_dish_effect_types.py` | 0, 2 passed |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 1: three quotations of D-387 in my test did not begin a sentence |
| the same, after the quotations were corrected | 0 |
| `npm test -- tests/sim/dish-effect.test.mjs`, after that correction | 0 |
| `node tests/quality/eslint-size-rules.mjs` | nothing over a threshold (exit code not recorded) |
| `npx eslint` on `src/browser/sim` and the two test files | 0 |
| `npx prettier --check` on the changed files | clean |

The five failures of the first run, each an assertion: health after the broth 50.05 in place of 50.25; with one
rank of „Szybkie gojenie” 50.1 in place of 50.3; after the 240 minutes 32.05 in place of 80.05; nature energy
with the broth 12.5 in place of 10.5; nature energy at the camp with the broth 35 in place of 15.

Seen passing at their first run, not failing, since the rows of data alone give them through the effect that
exists: the two cases of „pemikan” (map and camp), the broth while chilled, starving and in combat, and a dish
eaten after either. They were not seen failing. The two new cases of `dishes-data.test.mjs` were first run after
the data stood, so they were not seen failing either.

Not run: the tests the *Goal* announces as left failing (lists of things in `tests/sim` and `tests/view`, the two
icons, `tests/balance/dishes.test.mjs`, the full document of the saved game, the recipe without a map). I did not
run them, so which of them fail is not measured here. No whole directory and no full suite was run, as the
constraints give.

No check ran longer than 15 minutes; no long measurement is left to the orchestrator.

## Own-work check

Requirement judged most at risk: both dishes cooked by „Ugotuj” and „Ugotuj w garnku” on a map and at the camp, and
let into the maps that ask for a dish but not into those with people fed. A probe on the built simulation (a script
in my directory, removed) showed:

- each dish cooked by both actions on a map and at the camp: 1 portion and 3 portions, the ingredients gone;
- both are targets of `cookDish`, `cookPot` and `eat`, and not of `craft`;
- of the rows of all maps, only `forestCrossroads` and `forestUprooted` keep the two dishes out, and they keep the
  soup out too; `forestSaplings` and `slopeAlp`, which ask for a dish, let both in.

## Walk

The change alters behaviour of the running game, but no map gives the two recipes yet, so no player can reach
either dish. No walk was made. The words and the walk of To do 8, 9 and 10 are left to Slice 8, as the *Goal* says,
and the recipes of To do 7 to the slice of the maps. Until Slice 8 the screens would say two wrong things of the
broth:

- `src/browser/view/knowledge-facts.ts`, `dishParts`: the card says it hastens the return of nature energy by 400 %;
- `src/browser/view/body-row.ts`, `dishSentence`: the explanation of health says „przyspiesza ten powrót o 400 %”,
  while the task wants „dodaje do tego powrotu 0,2 na minutę”.

## Choices

- The percent is 400, as the *Goal* gives, and a comment in the row says it means five times as fast.
- `healthRegainOf(dish, added)` in `body.ts` holds the rule "the base alone is hastened, the ranks come beside it";
  `run.ts` only passes the ranks. Rejected: the sum written in `run.ts`, as before — the rule would stand in the
  shared file. Cheap to change.
- Both returns share the private `hastenedReturn`, in place of a second copy of the formula.
- Words neither the task nor the plan passages I read give, chosen by me: the descriptions „Mięso ubite z
  jagodami, które syci na bardzo długo.” and „Lekka polewka z ziół, po której szybciej wraca zdrowie.”, and the
  plurals „pemikany / pemikanów” and „polewki ziołowe / polewek ziołowych”. Cheap to change.
- In `dish-effect.test.mjs` the camp set up inside the stew's test became the function `livedAtCamp`, used by three
  tests; the assertions of the stew's test are unchanged.

## Other places that state what changed

Searched with `rg -U` over the files git lists: `dishHaste`, `one\s+effect`, `hastens\s+the\s+return`,
`return\s+of\s+nature\s+energy`, `mushroomsWithBerries`, `mushrooms-with-berries`; in `foundations/`: `pemikan`,
`polewka`.

- Changed: the comments of `cooking.ts` and `items.ts` that said a dish hastens nature energy alone.
- Only named, outside my *Change*:
  - `src/browser/view/knowledge-facts.ts:147`, comment and words of `dishParts`; `src/browser/view/body-row.ts`,
    comment of `dishLine` and words of `dishSentence` (Slice 8);
  - `foundations/decisions.md:7538`, *Verification* of D-387: says no test checks the regain of health while
    „polewka ziołowa” works; `dish-effect.test.mjs` now does;
  - `foundations/decisions.md:7930`, *Verification* of D-1023: says no test checks the numbers of the two dishes and
    their work at the camp; `dishes-data.test.mjs` and `dish-effect.test.mjs` now do;
  - the lists that name `mushroomsWithBerries` as one of the dishes, for the slices the *Goal* names:
    `tests/sim/data.test.mjs`, `former-names.test.mjs`, `action-targets.test.mjs`, `kept-out-items.test.mjs`,
    `content-identifiers.test.mjs`, `saved-game.test.mjs`, `saved-game-fixture.mjs`,
    `tests/view/action-suggestion.test.mjs`, `tests/balance/dishes.test.mjs`.
- Repeated code, named and not merged: `livedAtCamp` of `dish-effect.test.mjs` repeats `atCamp` with `livedAtCamp` of
  `tests/sim/mushrooms-with-berries.test.mjs`. The difference: mine takes the character, that one always uses a mage.
  The repeat stood there before, inline in the stew's test. Its shared place would be `tests/sim/camp-fixture.mjs`,
  outside my *Change*.

## Reaches beyond the dispatch

- `src/browser/sim/worn.ts` (`dishSlows`, `dishMinute`): that the slowing of satiety takes another percent unchanged.
- `src/browser/view/body-row.ts` and `knowledge-facts.ts`, the tables by kind of effect: that the wider type passes
  the type check.
- `tests/quality/eslint-size-rules.mjs`: the limit of a file, since `items.ts` and `run.ts` are long.
- `plan.md` and `task.md`, searched by the dishes' names for words of a description: none found.

## Working copies

`.runs/wt-5/.runs/executor-5/` held the edit scripts, the
probe and the outputs of the runs. Removed.

**Unread material:** none

**Searches not found or unclear:** none

**Problems:** none beside the above.
