# Report: executor-35 (Slice 35)

**Status:** done with concerns

## Commits and files

`6b63c6bd0` feat: :sparkles: hold the resources of a fight and the draw of a dodge in one place

| File | Added | Removed |
|---|---|---|
| src/browser/sim/data/actions.ts | 15 | 0 |
| src/browser/sim/data/archetypes.ts | 22 | 10 |
| src/browser/sim/data/balance.ts | 8 | 0 |
| src/browser/sim/data/creatures.ts | 27 | 0 |
| src/browser/sim/fight-resources.ts (new) | 64 | 0 |
| src/browser/sim/random.ts | 23 | 1 |
| tests/sim/fight-resources.test.mjs (new) | 96 | 0 |
| tests/sim/random.test.mjs | 49 | 0 |

## What Slice 36 and later read

- `characterFightPool(hasNatureEnergy, natureEnergy)` gives `{ resource, max, start, regain }`.
- `creatureFightPool(creature)` gives `{ max, start, cost, regain }`, or `null` for a creature with no defence.
- `fightCost(action, hasNatureEnergy, skills)` gives the cost in the character's resource. A spell costs its `natureEnergyCost` (branch discounts included) for a mage and 0 for stamina.
- `dodgeDraw(seed, minute, round, "character" | "creature")` in `random.ts` gives a number in [0, 1).
- Data: `ACTIONS.<id>.fightCost`, `ACTIONS.dodge.dodgeChance` (70), `CREATURES.<id>.defence` (`kind`, `chance` or `damage`, `against`, `stamina`). Chances are in percent.

## Checks

| Command | Result |
|---|---|
| Written first: `heavy.py -- npm run build`, then `heavy.py -- node --test --test-concurrency=2 tests/sim/fight-resources.test.mjs tests/sim/random.test.mjs`, against stubs | 28 tests, 11 failed on assertions, 17 passed (exit code not captured, output piped). Among the passing: "a dodge draws the same number for the same seed, minute, round and side", which the constant stub satisfies; the neighbouring cases that failed cover it |
| `heavy.py -- npm run build`, first after the implementation | exit 1: 79 type errors, a type cycle from `CreatureDefence.against: ActionId[]` (ActionId, ACTIONS, Revelation, CreatureId) |
| `heavy.py -- npm run build`, after naming the two actions in `against` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` over the six files of *Checks* | exit 0, 88 of 88 |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_simulation_randomness.py"` | exit 5, "NO TESTS RAN": no such file. Plan mismatch: the invariant's test is `tests/sim/simulation-randomness.test.mjs` |
| `heavy.py -- node --test --test-concurrency=2 tests/sim/simulation-randomness.test.mjs tests/sim/fight-resources.test.mjs` (after the quote fix) | exit 0, 19 of 19 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | exit 0 |
| `eslint` on the changed data files, modules and tests | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 150 errors, two of them mine (quotes in `fight-resources.test.mjs` not beginning a sentence of D-1260); fixed, rerun exit 1, 148 errors, all quotation errors in test files outside this slice. It also lists `program-rule-pick` at `foundations/invariants.md:248` for the request. Not compared with the base |

The test run of the six files preceded the edit of the two `decision:` comment lines; `fight-resources.test.mjs` was run again after it. I did not run `tests/sim/data.test.mjs` (not in *Checks*). It pins the whole rows of `ACTIONS.strike`, `kick`, `dodge` and `CREATURES.wolf`, `bear` with old values (for example wolf health 24 against 36 in the data), so by reading it fails on the base already; the added fields are further differences in those rows. The plan gives that file to a later slice.

## Own-work check

- Requirement most likely missed: "no fight reads it yet, so the game plays as before". `git grep` for `fight-resources`, `dodgeDraw`, `fightCost`, `dodgeChance` and `.defence` over `src`, `balance` and `scripts`, the new module and data aside, finds only the declaration of `dodgeDraw`. `hasNatureEnergy` is now derived; `archetypes.test.mjs` passes.
- "key left out" for the fox: asserted with `Object.hasOwn`; `tests/balance/fingerprint.test.mjs` passes.

## Walk

No walk: the change alters no behaviour a user sees, since no screen or fight reads the new data or module.

## Choices

- `hasNatureEnergy` is computed per row by `withEnergyFlag` from `resource`. Rejected: two written fields, which could disagree.
- The character's functions take `hasNatureEnergy`, not an archetype, since a map run holds only that flag. Rejected: an `ArchetypeId` argument; Slice 36 would have no id to give.
- `defence.against` is typed `("strike" | "kick")[]`. Rejected: `ActionId[]`, which makes the types circular. Cost: a third defended action needs the type widened.
- No function compares the draw with a chance: the plan asks `random.ts` for one function giving the number. The caller writes `dodgeDraw(...) * 100 < chance`. Cost if wrong: a few lines in Slice 36; without care it could be written twice, for the character and the creature.
- A spell costs 0 in stamina (D-175: no spells without nature energy). Rejected: `null`, which every caller would have to handle.

## Concerns

- `guidelines/coding-simulation-module.md`, table "Files of this kind", lists every simulation module and does not list `src/browser/sim/fight-resources.ts`. Outside my *Change*; named, not changed.
- The plan's randomness check names a file that does not exist (see Checks).

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md` (head): the method names them.
- `foundations/decisions.md`: D-22 (draw paragraphs), D-1260, D-1261, D-1262, for the rules and the test quotes.
- `plan.md`, searched by `fight-resources`, `data.test` and slice headings: to see what later slices read from the module and who owns `data.test.mjs`.
- `src/browser/sim/run.ts`, `types.ts`, `combat-spells.ts`, `skills.ts`, `data/skills.ts` (passages): to shape the signatures and the discount test.

## Other places that state what changed

Searched: `BALANCE.natureEnergy`, `hasNatureEnergy:`, "kind(s) of draw".

- `src/browser/sim/body.ts:48` and `:61` read the maximum of nature energy (start of a map run, regain outside a fight), and `src/browser/view/body-row.ts:74, 297, 481` reads it for the bar. Outside my *Change*; a later item that changes the maximum would have to reach them too. Named, not changed.
- `guidelines/coding-simulation-module.md` table, as above. Named, not changed.
- Readers of `hasNatureEnergy` are unchanged and still correct.
- No repeated code taken over.

## Working copies

None made under `.runs/executor-35/`. Temporary edit scripts and logs stood in the worktree root (`edit.py`, `build.log`, `t.log`, `r.log`, `s.log`, `f.log`) and are removed.

**Unread material:** `.runs/task-cycles/walka-z-zapowiedzia/task.md` passages were read as copied into the handoff; all named files read whole, `foundations/invariants.md` by the two ranges. None unread.

**Searches not found or unclear:**
- `tests/invariants/test_simulation_randomness.py`, named by the plan's *Checks*, does not exist.

## Addendum: sent back by the orchestrator

Commit `b0381199c` refactor: :recycle: read the cap of nature energy in the fight resources module. Both product files below were **changed outside my Change**, on the orchestrator's order.

| File | Added | Removed | Change |
|---|---|---|---|
| src/browser/sim/body.ts | 3 | 2 | changed outside *Change*: `startingNatureEnergy` and `regainedNatureEnergy` read the cap through `natureEnergyMax()`; behaviour unchanged |
| guidelines/coding-simulation-module.md | 1 | 0 | changed outside *Change*: the table lists `fight-resources.ts` |
| src/browser/sim/fight-resources.ts | 7 | 2 | new `natureEnergyMax()`, also used by `characterFightPool` |

This settles the first concern above and the `body.ts` half of the first point under "Other places". `src/browser/view/body-row.ts` is left to Slice 42, as ordered.

Checks run again:

| Command | Result |
|---|---|
| `eslint` and `prettier --check` on `body.ts` and `fight-resources.ts` | exit 0 |
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on `tests/sim/` `import-cycles`, `fight-resources`, `random`, `archetypes`, `content-identifiers`, `fight-turns`, `simulation-randomness`, `body` (`.test.mjs`) and `tests/balance/fingerprint.test.mjs` | exit 0, 142 of 142 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | exit 0 |
| `foundation_check.py` | exit 1, 148 errors as before; no line names the three files |

Temporary `edit.py` and logs in the worktree root are removed.
