# Report — executor of slice 11

- **Status:** done with concerns
- **Commit:** `cc20add4`

## Files changed

| File | + | − |
|---|---|---|
| `src/browser/sim/extraction.ts` (new) | 168 | 0 |
| `src/browser/sim/run.ts` | 49 | 7 |
| `src/browser/sim/program.ts` | 6 | 2 |
| `src/browser/sim/understanding.ts` | 6 | 0 |
| `src/browser/sim/rule-faults.ts` | 6 | 1 |
| `tests/sim/extraction.test.mjs` (new) | 550 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `stryker.config.json` (as the handoff asks) | 1 | 0 |
| `src/browser/sim/data/resources.ts` (outside *Change*, see Adaptations) | 10 | 0 |

## Checks

- First failing test, before the code (the unit existed as an empty function): `npm test -- tests/sim/extraction.test.mjs` — exit 1, „a missed „Odłup” takes 10 uses, brings no ore and gives no practice”, the wear 0 and not 10.
- `npm test -- tests/sim/extraction.test.mjs` — exit 0, 21 tests. One earlier run failed on the precondition of the test of the interrupted extraction (no wolf attacked: the cooldown of the made-up map was not over); the fixture was corrected, the code was not touched.
- `npm test -- tests/sim/gather.test.mjs` — exit 0. `npm test -- tests/sim/actions.test.mjs` — exit 0. `npm test -- tests/sim/rule-faults.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — first exit 1 (6 quotations of mine that did not begin a sentence, corrected), then exit 0. It lists one line that is not of this slice: `foundations/invariants.md:1027`, the sentence of `trip-plan-progress`.
- Beyond the slice's *Checks*, each by `npm test -- <file>` with exit 0: `tests/sim/` hatchet-gathering, simulation-inputs, rules, content-identifiers, data, descriptions, content-revision, program, program-closed-lists, saved-game, saved-game-pieces, fault-marks, rule-faults-reference, repertoire, archetype-reason, made-here, order-run, piece-wear, gear-acts, skills, map-run-repeatability, simulation-randomness, extracted-here-data, loop, purity; `tests/quality/test_mutation_test_selection.py`; `tests/invariants/test_simulation_isolation.py`.
- **Failing, on the base too:** `npm test -- tests/sim/discovery.test.mjs` — exit 1, 74 pass, 1 fails: „the first gathered stone reveals exactly its row of the table, between the finish and the pick”. The test's list lacks the item `pickaxe`, which the data reveal by the first stone. On the base `4b16b24b` the same one test fails with the same difference (`tsc -p tsconfig.browser.json`, `node --test tests/sim/discovery.test.mjs`, exit 1), so it comes from an earlier slice and I left it.
- `npx eslint src/browser/sim tests/sim/extraction.test.mjs` — exit 0. `npx prettier --check` of the changed files — clean. `node tests/quality/eslint-size-rules.mjs` — 0 over a threshold.
- Not run: the full suite (the cycle's run); the tests of `tests/view` and `tests/balance`; the mutation tool (the reviewer's).
- No check ran longer than 15 minutes.

## Own-work check

The requirement most likely missed: the whole path from the pick through the wear to the break, repeated by a program, not a hand-made last minute. Input: `reports/executor-11-own-check.mjs`; it ran as `node .runs/executor-11/walk.mjs 1` and `… 0` from the worktree's root, and its imports expect that depth.
- „Odłup” alone, a pickaxe of 33 uses: attempts end at minutes 15, 30, 45 and 60; wear 10, 20, 30, then the break with its event at minute 60; ore 1, 2, 3, 3; practice 1, 2, 3, 3 (the last was a miss); the counted pieces follow the ore; no fifth attempt starts.
- „Rozłup” first: at minute 15 two ores, the pickaxe broken with its event, one practice, two counted; nothing starts after it.

## Walk

The change alters no behaviour a user sees today: no map of the game holds ore, so „Odłup” and „Rozłup” are never discovered and no program can name them.

## Adaptations

- **`src/browser/sim/data/resources.ts`, outside *Change*.** „za mało rudy” needs the genitive of the material, which the data did not hold, and the slice forbids naming the material in the code. I added a required word `genitive` to the rows of all eight resources, so that a new resource cannot lack it. Rejected: `plural.few`, which reads „rudy” by coincidence and would read wrong for a masculine name; the `genitive` of the item's row, which changes a row that `tests/sim/data.test.mjs` pins whole. No test pins the seven words other than „rudy”.
- `extraction.ts` takes the kind of the action and the items the map asks for besides what the *Goal* lists; without them it can neither tell the two actions apart nor count the ore.

## Choices

- **How the pickaxe is told from other things:** a piece in the main hand whose row carries `tool`. Weapons carry `weapon`, so today only the pickaxe passes. Rejected: a new mark in `items.ts`, outside *Change*. Cost if wrong: a later tool of the main hand that does not extract would chip ore, until its row or the pickaxe's gets a mark.
- **An „Odłup” that ends where no ore can move** (possible only from a loaded state) draws, wears the pickaxe and gives no practice, as a gathering with a hatchet does. **A „Rozłup” that ends where something it asks for is gone** changes nothing, so that no pickaxe breaks for less than two ores (D-954). Rejected: breaking it anyway.
- The wear of 10 uses goes through `wornOnce`, one use after another, and the count of ore through `madeOnOrder`, one piece after another, so neither `wear.ts` nor `made-here.ts` changed. Rejected: a second rule of the break or of the count.

## Reaches beyond the dispatch

- `src/browser/sim/mending.ts`, `landing.ts`, `character.ts`, `pieces.ts`, `skills.ts`, `action-targets.ts`, `program-check.ts`, `solving.ts`, `revealing-events.ts`, a part of `saved-game.ts`: the present words of refusals, units to reuse, and the targets under test.
- `src/browser/sim/data/items.ts`, `actions.ts`, `branches-of-extraction.ts`, `resources.ts`: the marks and effects the unit reads.
- `guidelines/coding-content-data.md`: because of `resources.ts`.
- `foundations/decisions.md`, D-305: quoted by the test of the fault marks.

## Working copies

- `.runs/executor-11/base`, a worktree of `4b16b24b`, removed with `git worktree remove --force` and `git worktree prune`. No `node_modules` was made in it.
- `.runs/executor-11/` with my scripts and logs, removed.

## Other places that state what changed

Searched: „Nothing carries”, „No map of the data holds ore”, „toporek a gathering wore”, the kinds `gather`, `patrol`, `chip`, `split`, and the *Verification* of the entries of my rows. In my *Change* I corrected the comments of `run.ts` and replaced the one of `program.ts`. Only named, all outside *Change*:

- `foundations/decisions.md`: the *Verification* of D-953, D-954 and D-380 says that no test checks what „Odłup” and „Rozłup” take, bring, wear and practise, or the reasons of the two and their order. `tests/sim/extraction.test.mjs` now holds these. The rest of those sentences — the making of the pickaxe, the prices, the reasons of „Naostrz” and „Załataj” — I did not check.
- `src/browser/sim/solving.ts`, `solvingRequirements`: does not read `extractedHere`. In my own check a map asking for ore alone completed at minute 1. The ore is counted now, but nothing compares it with the number.
- `src/browser/sim/revealing-events.ts`, `happened`: „Odłup” and „Rozłup” give no event `gathered`, so the first ore reveals no whetstone (its row: `revealedBy: { kind: "gathered", item: "ore" }`).
- `src/browser/view/rule-sentence.ts`, `RESOURCE_ACTION_KINDS`; `src/browser/view/scene-gathering.ts`; `src/browser/view/scene-actions.ts`; `balance/engine.mjs`, `countMinute`: list the gatherings and not the two kinds.

Repeats, where a merge needs files outside *Change*:

- the pieces of a resource on the character's tile, read as 0 on a tile not revealed: `extraction.ts` (`finishExtraction`), `gathering.ts` (`gatherPieces`), `program.ts` (`stockHere`);
- putting a worn piece back into its slot, or emptying the slot at a break: `extraction.ts` (`finishExtraction`), `gathering.ts` (`finishGathering`), `wear.ts` (`struckPiece`);
- moving pieces from the tile into the backpack: `extraction.ts` and `gathering.ts` (`gatherPieces`); the extraction differs by counting the pieces for the map.

## Unread material

- `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`: read to line 75, beyond the named lines. `foundations/glossary.md`: not named, not read.
- `.the-way/task-cycle/change/walkthrough.md`: not read, since the change alters nothing a user sees.

## Searches not found or unclear

- A mark in the data that says which tool extracts: none; see Choices.
- The genitive of a resource's name: none; see Adaptations.

## Concerns

1. Until `solving.ts` reads `extractedHere`, a map that asks for ore alone completes at once. I did not see the other slices, so I do not know whether one covers it, nor whether one covers `revealing-events.ts`.
2. `tests/sim/discovery.test.mjs` is red on the base.
