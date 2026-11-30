# Executor report — Slice 12 (stage `make-change`, a slice)

**Status:** done with concerns

## Commits

- `5dbd86b5` feat: the counts of blows in the game state, read and written by the saved game (base `176fc89b9ddc228a5726acbd6e0743cfe0651e8f`).

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `src/browser/sim/types.ts` | 26 | 4 |
| `src/browser/sim/wear.ts` (new) | 30 | 0 |
| `src/browser/sim/data/items.ts` | 12 | 3 |
| `src/browser/sim/game.ts` | 7 | 3 |
| `src/browser/sim/run.ts` | 8 | 2 |
| `src/browser/sim/combat.ts` | 3 | 1 |
| `src/browser/sim/saved-game.ts` | 47 | 9 |
| `stryker.config.json` | 1 | 0 |
| `tests/sim/weapon-wear.test.mjs` (new) | 288 | 0 |
| `tests/sim/data.test.mjs` | 33 | 21 |
| `tests/sim/combat.test.mjs` | 3 | 0 |
| `tests/sim/gear-combat.test.mjs` | 1 | 0 |
| `tests/sim/gear-combat-wear.test.mjs` | 1 | 0 |
| `tests/sim/pressure.test.mjs` | 7 | 0 |
| `tests/sim/team.test.mjs` | 3 | 0 |

The commit holds 470 insertions and 43 deletions.

## What the slice made

- `ItemDef.weapon` carries `blows`: the stick 8, the club 20 (`src/browser/sim/data/items.ts`). The new type `WeaponId` is derived from the rows: the items whose row carries `weapon`.
- `Wear = Record<WeaponId, number>` in `types.ts`. It is the field `wear` on `Character`, on `RunCharacter` and on `CombatResult`. `CombatCharacterAction.broke: boolean` is always false in this slice.
- `src/browser/sim/wear.ts`:
  - `weaponItems()` gives the items whose row has `weapon`, read from `ITEMS` at each call, as `itemTargets` and `newBackpack` do.
  - `newWear()` gives 0 for each weapon.
  - `blowLimit(skills, weapon)` gives the data's `blows` plus `bindingBlowsOf` (Slice 11). It throws on an item that is not a weapon.
- `createCharacter` gives `newWear()`.
- `newMapRun` takes a ninth argument, `wear: Wear = newWear()`, and copies it.
- `startRun` passes `listed.wear`.
- `finishMinute` gives the run's character `{ ...result.wear }` when the turns resolve.
- `resolveCombat` returns `wear: { ...character.wear }` and `broke: false` on every turn.
- `saved-game.ts` gets a new reader, `wear(value, skills)`: exactly the weapon items, each `count` (a safe integer from 0) and below `blowLimit` for the skills it is given. It reads the team character against its own skills, and both the run character and the combat result against the run character's skills. The turn's `broke` is read by `flag`. `SAVED_GAME_VERSION` stays 12.
- `stryker.config.json` lists `tests/sim/weapon-wear.test.mjs`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/weapon-wear.test.mjs`, written first, run against stubs (`wear.ts` returning `{}`/0, the fields set to placeholder values) | 1: all 6 cases fail at their assertions (first run: 5 failed and the refusal case passed vacuously; I added a precondition that the unchanged document loads, and the rerun had 6 of 6 failing) |
| `npm test -- tests/sim/weapon-wear.test.mjs` with the code | 0 (6/6) |
| invariant tests (`save-version`) seen failing: `>=` broken to `>` in the limit check and the strike-only check of `broke` removed, then `npm test -- tests/sim/weapon-wear.test.mjs` | 1 (the two refusal cases fail, 4 pass); code restored; rerun 0 |
| `npm test -- tests/sim/combat.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm run typecheck` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 (0 over a threshold in 389 files) |
| `npx eslint` on the 14 changed `.ts`/`.mjs` files | 0 |
| `npx prettier --check` on the changed files and `stryker.config.json` | 0 (after `--write` on `weapon-wear.test.mjs` and `data.test.mjs`) |
| `python -B .the-way/elements/common/foundation_check.py` | 1: one error, `tests/sim/gear-combat-wear.test.mjs:155: the quotation stands in no binding sentence of D-145`. **It is the same on the base** (line 154 there; my change added one line above it). It is not my slice's. |
| tests of the code I touched: each of `tests/sim/*.test.mjs` (57 files), `tests/view/*.test.mjs` and `tests/balance/*.test.mjs` (92 files), run one by one with `node scripts/test-node-file.mjs` on the built change | see below |
| `npm test -- tests/invariants/{test_simulation_inputs,test_copy_save,test_character_team,test_restart_seed,test_map_run_repeatability}.py` | 0 each |

Not run: the full gate `npm test`, which the handoff reserves for the orchestrator or CI. Stryker was not run: the testing guidelines leave it to the reviewer.

### Failing tests and their result on the base

I measured on a worktree of the base, in my directory for working copies.

- **Failed after my change and passed on the base, fixed in this commit.** These were whole-object expectations that the new fields change, the cause lying in the requirement (the new state of row 1):
  - three cases of `tests/sim/combat.test.mjs`, one of `tests/sim/gear-combat.test.mjs`, one of `tests/sim/gear-combat-wear.test.mjs` and four of `tests/sim/pressure.test.mjs`: the turn record now holds `broke: false`. I added it to the expected records: 3, 1, 1 and 7 objects.
  - `tests/sim/team.test.mjs`, "a created character joins the end of the team's list…": the character now holds `wear`. I added `wear: { stick: 0, club: 0 }`.
  - `tests/sim/data.test.mjs`, "the items are the five resources…": the rows' `weapon` now carries `blows`. The test takes `blows` out of the weapon and checks it by shape (a whole number from 1), as it already does with the bandage's balance figures. It keeps `damage` 6 and 12 and the rest of the rows by equality. It never writes 8 or 20, per the Goal.
  - After the fixes these files pass: combat, gear-combat, pressure, team and data.
- **Fail on the base and after the change with the same set of failing cases (compared by name).** They are no failing checks of this slice:
  - `tests/sim/saved-game.test.mjs`: 25 cases, the hand-written current-version document and the cases built on it.
  - `tests/sim/gear-combat-wear.test.mjs`: "a stick put on in a turn is the stick the strike of the next turn takes…" fails with `TypeError … reading 'alsoInCombat'`.
  - `tests/sim/rules.test.mjs`: S2 fails with `src/browser/sim/previous-programs.ts holds the literal "stick"`.
  - `tests/view/chronicle.test.mjs`, `tests/view/combat-line.test.mjs`, `tests/view/gear-words.test.mjs` and `tests/view/icons.test.mjs`.
  - The foundation-check error above.

## Own-work check (section 3)

- **The requirement most likely unmet:** "the run's character takes the result's counts when the turns resolve". In this slice no rule changes the counts, so a result always carries the counts the run started with. A wiring that dropped them or left them as `{}` would therefore pass the three Goal cases.
- **The check:** the save and load of a state the game itself makes after a fight. It is the pressure case "a saved game whose fight holds turns of „Ucisk”… loads". That state runs through `advanceMinutes`, `finishMinute` and `resolveCombat`, then `savedGame`, then `loadSavedGame`. A run character or result whose `wear` is missing or `{}` is refused by the strict reader, so `loaded.ok` would be false.
- **What it showed:** it passes after the change (`pressure.test.mjs` exit 0). It failed before the `broke` expectation was added, for that reason alone.
- My own `documentAtTheEdge` case also loads a run whose `lastCombat.result.wear` comes from `resolveCombat`.

## Walk

The change alters no behaviour a user sees: no rule moves the counts yet, no screen reads them, and a turn's mark is always false.

## Reaches beyond the handoff

- `src/browser/sim/skills.ts` (`bindingBlowsOf`, `skillBonus`): read to build `blowLimit` on Slice 11's bonus.
- `src/browser/sim/character.ts` and `src/browser/sim/action-targets.ts`: the patterns `newBackpack`/`newGear` and `itemTargets`.
- `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/gear-state.test.mjs` (head) and `tests/sim/skills.test.mjs` (the D-379 cases): the style of tests and the decision lines.
- `tests/sim/saved-game.test.mjs` (the comments on the documents, and the round-trip test).
- `foundations/decisions.md` D-379 (lines 7689–7724): read whole for the decision line of the limit case.
- `.the-way/elements/decisions/template.md`, lines 273–283: the form of a `decision:` line.
- **Six test files outside the slice's *Change*:** `tests/sim/data.test.mjs`, `combat.test.mjs`, `gear-combat.test.mjs`, `gear-combat-wear.test.mjs`, `pressure.test.mjs` and `team.test.mjs`, changed as above. This is a small plan/code mismatch: the plan's *Change* misses the tests whose whole-object expectations the new fields alter.

## Working copies

- `.runs/executor-12/base`: a detached worktree of the base, with a junction `node_modules` pointing to the task worktree's. The junction was removed, then `git worktree remove --force` and `git worktree prune` were run.
- `.runs/executor-12/`: run outputs and a temporary copy of `saved-game.ts` for the break of the invariant test. The whole directory was removed.
- No remainder.

## Choices, with the way rejected

1. **Field names `wear` and `broke`, type `Wear`, functions `newWear`, `blowLimit`, `weaponItems`.** Rejected: `blowsLost`/`weaponWear`. If wrong: a rename in later slices, at no other cost.
2. **`blows` inside `weapon`** (`weapon: { damage, blows }`), not a separate property of the row. The limit is a number of the weapon, as its damage is. If wrong: one data field moves.
3. **`WeaponId` derived from the rows' types**, so `Wear` lists the stick and the club in the type ("every such item present"). Rejected: `Partial<Record<ItemId, number>>` with the rule held by the loader only.
4. **The limit for the counts of a map run's character and of its encounter's result is computed from the run character's skills; for the team's character, from its own skills.** The Goal says "the character's ranks". The run's skills are the skills at the start of the run (D-200), and those are the ranks its strikes wear against.
5. **The load also refuses `broke: true` on a turn that is no strike.** This is beyond the Goal's "a boolean", by the guideline's "Wolno odmówić więcej". Slice 13 must keep the mark to strikes, or drop this check. If wrong: one line.
6. **Saved-game refusal tests in the new file.** Beside the three Goal cases there is an edge case that loads, the refusals at each of the three places, and the mark. All are marked `// invariant: save-version` and were seen failing. They are built on a state the game makes, round-tripped. `tests/sim/saved-game.test.mjs` stays untouched, as the version stays.
7. **The default `wear = newWear()` in `newMapRun`** also catches a JS caller passing a character without `wear`, such as hand-built test characters, since `undefined` triggers the default.

## Concerns

1. **The earning loop and the judging start their map runs with a new character's counts.** `src/browser/sim/loop.ts:81` and `src/browser/sim/judging.ts:92` call `newMapRun` without `wear`; both files are outside this slice's *Change*. Task item 6 and Q1 want the count to last "między przejściami, ręcznymi i w pętli". Unless a later slice gives the loop the character's counts, this requirement stays unmet for the loop. Judging starting fresh may be intended, or may need a decision.
2. **`tests/sim/saved-game.test.mjs` fails on the base and goes on failing.** It already failed for an earlier slice's reason. Its hand-written current-version document also lacks the new keys now. It stays failing until Slice 16 raises the version and rewrites the document, as the guideline requires (version 12 is on `main`, so the document cannot be rewritten without a raise).
3. **The foundation check's error at `tests/sim/gear-combat-wear.test.mjs:155` (D-145 quotation) predates this slice.** Its decision line quotes a sentence D-145 no longer holds. It belongs to whoever owns the foundation step's note on decision lines.

## Unread material

none. I read every guideline whole in parts, read `foundations/part_map.md:34-126` and every decision and invariant the handoff names by its range, and the task passages were given in the handoff.

## Searches not found or unclear

- Whether the earning loop is meant to take the character's counts in this slice: the Goal names only `startRun`, and `loop.ts` is not in *Change*. Concern 1 above.
- Which slice repairs the base's failures in `tests/sim/saved-game.test.mjs`, `tests/sim/gear-combat-wear.test.mjs` ("alsoInCombat"), `tests/sim/rules.test.mjs` (S2, `previous-programs.ts`) and the four view files: not named in this handoff.
