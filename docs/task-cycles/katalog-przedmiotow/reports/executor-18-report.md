# Report — executor of slice 18 (A beaten attack leaves its loot)

**Status:** `done with concerns`

Concerns in short: (1) the walkthrough of the running product was not performed (see section "Walkthrough"); (2) four existing test expectations were changed for the new loot (see "Choices and changed expectations"); (3) two combat tests and one pressure test fail, and they fail on the base too, so they are not this slice's.

## Commit

- `d03e8cff` on `task/katalog-przedmiotow` (base `9f6c0609`). Nothing pushed.

## Files changed (from `git show --stat d03e8cff`)

| File | Change |
|---|---|
| `src/browser/sim/loot.ts` | new, 48 lines added |
| `src/browser/sim/run.ts` | 8 lines added (import, one event union member, one call block in `finishMinute`) |
| `src/browser/sim/data/creatures.ts` | 10 lines changed (`loot` field in `CreatureDef`, three rows) |
| `tests/sim/loot.test.mjs` | new, 293 lines added |
| `stryker.config.json` | 1 line added |
| `tests/sim/data.test.mjs` | 7 lines added (`loot` in the wolf and bear rows) |
| `tests/sim/fox.test.mjs` | 2 lines added (`loot: []` in the fox row) |
| `tests/sim/encounters.test.mjs` | 4 lines changed (event order, see below) |
| `tests/sim/gear-combat.test.mjs` | 15 lines changed (fixture keys and the backpack expectation, see below) |

Total: 9 files, 384 insertions, 4 deletions. `src/browser/sim/types.ts` is not changed: the event type lives in `loot.ts` and the creature loot uses the existing `TripEntry`.

## What was built

- `src/browser/sim/loot.ts`: `lootBeaten(character, creature, minute)` returns the character with the loot in its backpack and a `looted` event, or `null` for the event where the creature has no loot. Pieces come in the row order while `backpackCap - backpackCount` has room; the rest is lost. The module does not change its inputs.
- `src/browser/sim/run.ts`, `finishMinute`: after the `combatEnded` event, when the outcome is `creatureDefeated`, it calls `lootBeaten` and pushes the event. The event is not stored in the game state.
- `src/browser/sim/data/creatures.ts`: `loot` rows: wolf `wolfHide` 1, `wolfFang` 1; bear `bearFur` 1; fox none.

## Checks run

Test written first, red run before any product code (`npm test -- tests/sim/loot.test.mjs`): exit **1**, 10 tests, 6 failing, 4 passing. The 4 passing are the no-loot cases (fox, flight by „Podmuch”, turn limit, death); they assert absence, so they pass before the code too. The 6 failing are the loot assertions (`0 !== 1` on the backpack and the rows test).

Then:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/loot.test.mjs` | 0 | 10/10 pass (also rerun after Prettier formatting: 0, 10/10) |
| `npm test -- tests/sim/encounters.test.mjs` | 1 first, then 0 | first run: 1 failing (event order, see changed expectations); after the change: 29/29 |
| `npm test -- tests/sim/combat.test.mjs` | 1 | 18/20. Failing: "a weapon laid on the data is a target of the strike and deals the damage its own row gives", "the program check accepts the strike with a weapon of the data and refuses it with any other target or none". **Same 2 fail on the base `9f6c0609`** (measured in a base worktree, see "Working copies"). Not this slice's. |
| `npm test -- tests/sim/loop.test.mjs` | 0 | 46/46 |
| `npm test -- tests/sim/catch-up.test.mjs` | 0 | 35/35 |
| `npm test -- tests/invariants/test_minute_span_split.py` | 0 | 9 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK (run.ts stays under the 800-line rule) |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test OK (stryker lists `tests/sim/loot.test.mjs`) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors", run before the commit and again on the committed state |
| `npx prettier --check` on `loot.ts`, `creatures.ts`, `run.ts`, `loot.test.mjs` (written with `--write` once, then OK), `encounters.test.mjs`, `data.test.mjs`, `fox.test.mjs`, `gear-combat.test.mjs` | 0 | all OK |

Further focused runs of the sim and balance tests that touch combat events, creature rows or backpacks (all after the change, unless noted):

| File | Exit | Result |
|---|---|---|
| `tests/sim/data.test.mjs` | 1, then 0 | first run: 2 failing (wolf and bear rows lacked `loot`); after the change 61/61 |
| `tests/sim/fox.test.mjs` | 1, then 0 | first run: 1 failing (fox row lacked `loot`); after the change 4/4 |
| `tests/sim/gear-combat.test.mjs` | 1, 1, then 0 | first run: 1 failing (backpack after the beaten wolf); the second run still failed with `NaN` for the loot keys, caused by a fixture backpack without those keys; after the fixture and expectation change 8/8 |
| `tests/sim/pressure.test.mjs` | 1 | 15/16. Failing: "the targets of „Ucisk” are the items the data give a healing…". **Fails on the base too** (measured). Not this slice's. |
| `tests/sim/weapon-wear-runs.test.mjs` | 0 | 9/9 |
| `tests/sim/repertoire.test.mjs` | 0 | 34/34 |
| `tests/sim/completion.test.mjs` | 0 | 27/27 |
| `tests/sim/trip.test.mjs` | 0 | 24/24 |
| `tests/sim/held-items.test.mjs` | 0 | 10/10 |
| `tests/sim/copy-actions.test.mjs` | 0 | 35/35 |
| `tests/sim/combat-spells.test.mjs` | 0 | 9/9 |
| `tests/sim/saved-game.test.mjs` | 0 | 61/61 |
| `tests/sim/judging.test.mjs` | 0 | 20/20 |
| `tests/sim/rozblysk.test.mjs` | 0 | 5/5 |
| `tests/sim/skills.test.mjs` | 0 | 26/26 |
| `tests/sim/saved-game-spells.test.mjs` | 0 | 16/16 |
| `tests/sim/program-list.test.mjs` | 0 | 34/34 |
| `tests/invariants/test_saved_program_edit.py` | 0 | 4 tests OK |
| `tests/view/chronicle.test.mjs` | 0 | 33/33 |
| `tests/balance/agreement.test.mjs`, `engine.test.mjs`, `pieces.test.mjs`, `progression.test.mjs`, `check-map.test.mjs`, `overlay.test.mjs` | 0 each | all pass |

## Checks not run

- The full gate `npm test` with no file: not run (the handoff forbids it in this cycle).
- Stryker mutation run on the simulation files: not run here. The testing guidelines (section "Mutation testing") name the reviewer as the one who runs StrykerJS on simulation files, so I left it to the reviewer; I did not mutate by hand beyond the reasoning in the own-work check.
- Not in the handoff's list and not run: `tests/balance/campaign.test.mjs`, `cli.test.mjs`, `gear.test.mjs`, `loop.test.mjs`, `progression-feed.test.mjs`, `trace.test.mjs`; the other `tests/view/*` files (combat-line, combat-line-spells, body-blow, body-row-motion, scene, scene-picture, held-items-bar, run-header and others that name combat events or creatures); `tests/sim/saved-game-pieces.test.mjs`, `saved-game-suppression.test.mjs`, `pieces-transfer.test.mjs`, `run-record.test.mjs`, `team.test.mjs`, `gear-transfer.test.mjs`, `catalog-loot-weapons.test.mjs`, `understanding` tests. They were not reached by the grep for combat events or backpack counts, or were judged out of this slice's reach; the orchestrator should run them with the full gate.
- The other `tests/sim/*` files were not run one by one; a full run is the cycle's job.

## Own-work check (section 3)

Requirement that the work most likely misses: the loot must land in the minute the turns resolve, as one event after the turns, and must respect the cap with the exact order and no time spent; plus the loot must reach the chest only through the trip plan.

Check: the new test file, with the cases the handoff names. Shown: wolf with room → skin and fang in the backpack, event `looted` directly after `combatEnded` with `taken` in row order; wolf with room for one → skin taken, fang lost (15 in total); full backpack → both lost; bear → fur; fox → no event; flight, turn limit and death → no event and no backpack change; earning loop with a trip plan bringing `wolfHide` → chest holds 1 after completion. All 10 pass.

Gaps I see: (a) that the event is not stored in the game state is true by construction (the event is only returned from `finishMinute`), but no test asserts it; (b) "no time spent" is checked only as `run.minute === 1` in the resolve minute, not by a time comparison with the program's next action; (c) the cap is the character's `backpackCap` only; a map's stricter cap (D-179) does not apply to loot in this code, as it does not apply to gathering either.

## Walkthrough (`walkthrough.md`)

The change alters what the player sees: after a beaten wolf the backpack count on the screen rises. So the walk is due. **It was not performed in this stage.** The way to the running product is `.claude/skills/loop2-play/SKILL.md` (Playwright CLI, `npm run local`); the cases need a forest map run that meets a wolf and beats it with a program written on the screen, which is a long session on a computer the cycle reports as short of memory. I did not start it. The orchestrator should decide whether to send a walk. Plan of cases, all unchecked:

| Case | By what | Verdict |
|---|---|---|
| A beaten wolf with room: the backpack on the screen shows the skin and the fang after the fight | the browser, `npm run local` (loop2-play) | unchecked: walk not performed |
| A beaten wolf with room for one piece: skin in, fang lost, the screen shows 15 pieces | the browser | unchecked: walk not performed |
| A beaten bear: the fur appears in the backpack on screen | the browser | unchecked: walk not performed |
| An attack not beaten (flight by „Podmuch”): no change in the backpack on screen | the browser | unchecked: walk not performed |
| Loot in an earning loop reaches the chest at completion per the trip plan (`Wynieś`) | the browser, earning loop on Las | unchecked: walk not performed |
| The chronicle entry of the loot | not part of this slice (slice 25) | left to slice 25 |
| Side observation | none recorded: nothing was looked at in the running game | unchecked |

## Choices and changed expectations

Choices made (way rejected, cost if wrong):

1. The loot logic is in `loot.ts`, with `run.ts` only calling it. Rejected: writing the loop into `finishMinute`, which would push `run.ts` toward the 800-line limit. Cost if wrong: small.
2. No `looted` event for a creature with no loot (the fox). Rejected: an empty event. Cost if wrong: small; the chronicle slice can change it.
3. The event lists only pieces with a non-zero count. Rejected: lists with zero counts. Cost: small.
4. The loot is added after the combat result's backpack, so it sits on top of the turns' gear and backpack changes.
5. Rejected a `?? 0` fallback for a missing backpack key: the type says every item key is present (`newBackpack` builds them all, and gathering adds to the keys the same way). The one fixture without the keys was fixed instead (see below). Cost if wrong: a silent `NaN` in any hand-built backpack.

Changed existing expectations (named, each with its cause, D-480 under the requirement of the loot):

- `tests/sim/encounters.test.mjs` "M+5 starts ordinary work immediately…": the event before the next action is now `looted`, after `combatEnded`. Cause: the requirement of the loot event after the turns (D-480, D-340). Expectation changed from `at(-2)` = `combatEnded` to `at(-3)` = `combatEnded` and `at(-2)` = `looted`.
- `tests/sim/data.test.mjs` wolf and bear rows, `tests/sim/fox.test.mjs` fox row: the rows gained a `loot` field. Cause: D-480 (the rows of the creature data). Values: wolf 2 items, bear 1, fox `[]`.
- `tests/sim/gear-combat.test.mjs` "the map run takes the gear and the backpack its fight left…": the beaten wolf now leaves `wolfHide` 1 and `wolfFang` 1. Cause: D-480. Also the fixture's backpack now carries `wolfHide: 0, wolfFang: 0` in this test only, because the test's backpack had only five keys and the loot code (as the game's gathering) adds to existing keys; the other expectations of that file are unchanged.

## Working copies

- `.runs/executor-18/base`: a worktree of the base `9f6c0609`, created to measure the failing combat and pressure tests. Its `.the-way` was filled from the main checkout's copy at the same pinned commit (`a1037baf`, excluding its git link), and its `node_modules` was a junction to the main `node_modules`. The junction was removed with `rmdir` (link only, `node_modules` intact), then `git worktree remove --force`, then `git worktree prune`. Removed.
- `.runs/executor-18/`: logs and the base directory. Removed (`rm -rf` by its full path).
- `dist/` in the main worktree is the build output of `npm test`; it is git-ignored product output, not a working copy of mine, and I left it.

## Other places that state what changed

Search: the words `loot`, `łup`, `leaves nothing`, `no loot`, `nothing is won`, `zostawia łup` across the worktree (excluding `.the-way`, `.runs`, `node_modules`, `dist`). Found: lines in `foundations/decisions.md` that are *Rejected* alternatives or Rationale of D-144, D-480 and D-187, or unrelated text in D-137 and D-183 (no present-tense statement of the old behaviour); D-340's Verification says "For the entry of the loot, which no test holds yet": still true, since the chronicle entry is slice 25. `foundations/decisions.md` D-480's own text already states this change, so nothing else to change.

Changed by me outside my *Change*: none. Named, not changed: none.

**Result: none** — no other place states what my change made false.

## Defects left uncorrected

Not my fix to make; each fails on the base too or was seen beside my work:

- `tests/sim/combat.test.mjs`: two tests expect the weapon-target list without `stoneKnife`, `spear`, `fangKnife` (slice 17 added them); fails on base `9f6c0609` (2 of 20).
- `tests/sim/pressure.test.mjs`: "the targets of „Ucisk” are the items the data give a healing…" fails on base `9f6c0609` (1 of 16).
- `tests/sim/gear-combat.test.mjs` `carrying()`: builds a five-key backpack, which the `Backpack` type does not allow; I worked around it in one test only. Not corrected more widely.

## Unread material

Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`; `src/browser/sim/data/creatures.ts`; `foundations/decisions.md` D-480 (7416-7453), D-64 (6837-6856), D-460 (13542-13553), D-146 (7298-7321), D-141 (7095-7120), D-179 (9204-9224), D-340 (12204-12275); `foundations/invariants.md` minute-span-split (548-557), catch-up-state (1148-1157), trip-transfer (978-987), function-and-file-size (1428-1437); `foundations/glossary.md` beaten attack and combat turn (168-178); `foundations/part_map.md` simulation (34-65); `.the-way/task-cycle/change/SKILL.md` whole; `slice.md` whole; `walkthrough.md` whole.

Read in part only (not whole):
- `src/browser/sim/run.ts`, which I changed: lines 1-84, 212-271, 586-914 were read, plus grep hits; lines 85-211 and 272-585 were not read. The file is not whole-read.
- `src/browser/sim/types.ts` lines 1-140 and 234-260, 312-318, 343-346 (not changed).
- `src/browser/sim/loop.ts` lines 280-340; `src/browser/sim/pieces.ts` lines 26-60, 120-150, 185-235; `src/browser/sim/character.ts` (grep only); `src/browser/sim/game.ts` lines 530-593.
- `tests/sim/encounters.test.mjs` lines 336-375; `tests/sim/data.test.mjs` lines 607-660; `tests/sim/fox.test.mjs` lines 46-60; `tests/sim/gear-combat.test.mjs` lines 25-60 and 225-265. These are the only parts of these files I read, and I changed only those parts.
- Not read at all: the task passages were taken from the handoff copy; I did not open `.runs/task-cycles/katalog-przedmiotow/task.md`, as the handoff asked me not to read the task.
- The D-425 threshold text was read in part (lines 854-866).

Reaches beyond the dispatch (what, where, why):
- `tests/sim/catalog-loot-weapons.test.mjs` (whole): as the model for the loot tests and the item data.
- `tests/sim/loop.test.mjs` lines 1-215, 381-397: as the model for an earning loop and for the chest check.
- `tests/sim/combat.test.mjs` lines 1-130 and `tests/sim/combat-spells.test.mjs` lines 1-40, 85-110: as the model for encounters and the flight by „Podmuch”.
- `.the-way/task-cycle/change/SKILL.md` and `walkthrough.md`: the method, read as the dispatch names.
- `.claude/skills/loop2-play/SKILL.md` lines 1-60: to name the way to the running product for the walk plan.
- `guidelines/testing.md` was read in three pages because the tool truncates it; it was read whole.

## Searches not found or unclear

- The handoff's note says `run.ts` is "766 lines of code at the base". I did not count it myself; `function-and-file-size` passes, which is the test that counts it.
- Whether `foundation_check` checks the quoted sentences of the `decision:` lines in the test files: it reported 0 errors with them; I do not know how exhaustively it compares wrapped quotes (D-480's quotes span lines in the file).
- Whether `tests/view/*` screens show the backpack count of a beaten fight through the loot: not checked (no walk).

## Problems observed

- The gear-combat fixture's partial backpack produced `NaN` for the loot keys with `+=` (observed, verified by the test output). The fix in the test is a fixture change; the code is unchanged.
- No other problems seen in the touched code.
