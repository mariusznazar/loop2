# Report — executor of Slice 3 (task cycle `sciany-drabiny`)

**Status:** done with concerns

Concerns in one line: the eight drop tests stop at their precondition (the action row is absent until Slice 4), so their behaviour assertions are not yet exercised; the foundation check shows 18 errors, all quotations of other slices.

## Commits

- `a3cfe32e` test: the action drop has its tests of the simulation, its full-backpack discovery and its data row, failing until its row stands (branch `task/sciany-drabiny`, base `39f88cd3`). Nothing pushed; worktree clean.

## Files changed

| File | Change |
|---|---|
| `tests/sim/drop.test.mjs` | new, +275 |
| `tests/sim/discovery.test.mjs` | +95 −1 (imports of `ACTIONS`, `backpackCap`, `fullUnderstanding`; three new tests and their helpers at the end) |
| `tests/sim/data.test.mjs` | +34 (group order gets `["drop", "gather"]` after `patrol`; `ROWS` gets the `backpackFull` row for `drop`; new test for the row of the action) |
| `stryker.config.json` | +1 (`tests/sim/drop.test.mjs` after `discovery.test.mjs`) |

## What the tests cover (written from the decisions, not from the code)

`tests/sim/drop.test.mjs`:

1. `a carried-out „Wyrzuć — patyk” takes one stick out of the backpack in one game minute, and the piece is on no tile and in no chest` — D-484; game-level, checks one piece out, one minute, tile stocks and `state.team` unchanged. Fault caught: a drop taking several pieces, or leaving the piece on a tile or in the chest.
2. `of a kind kept piece by piece, „Wyrzuć — tłuk” takes the piece that came first to the backpack, whatever its numbers` — D-474 (decision quote is the full sentence). Fault caught: drop taking the last or the more worn piece.
3. `with the club on the gear and none in the backpack, „Wyrzuć — tłuk” is refused as „brakuje 1 × tłuk” and the program picks the next rule` — D-380, D-484. Fault caught: drop taking from the gear, or a refusal that does not pass to the next rule.
4. `with a club on the gear and one in the backpack, „Wyrzuć — tłuk” takes the backpack's and leaves the gear as it was` — D-484. Fault caught: taking the gear's piece.
5. `the targets of „Wyrzuć” are every item of the data, the program check takes each and refuses an identifier the data lack` — D-443, D-363. Fault caught: a target list missing an item, or a check that accepts an unknown identifier.
6. `the price of „Wyrzuć” with a target is one piece of it, and the bare verb costs nothing` — D-363. Fault caught: nature energy or a wrong piece in the price.
7. `„Wyrzuć” adds no practice ...` — no skill's `grownBy` names `drop`, and a carried-out drop leaves `character.skills` unchanged. Fault caught: a practice gained by drop.
8. `a rule of „Wyrzuć” is no action of combat ...` — `combat` and `alsoInCombat` absent on the row. Fault caught: the row marked for combat.

`tests/sim/discovery.test.mjs` (appended):

- `the first game minute after which the backpack holds as many pieces as its height brings „Wyrzuć”, and a minute below that brings nothing` — D-121, D-484; a gather of a known item (the Understanding holds everything but `drop`, so nothing else can be discovered) fills the backpack to `backpackCap` in one minute: discovery `a note of the author's vault`; one piece less: no discovery.
- `a second full backpack reveals nothing new once „Wyrzuć” is known` — Understanding holds `drop`; no discovery and the Understanding unchanged.
- `a gathering that fills the backpack in the minute of the character's death brings no „Wyrzuć”` — D-71, D-122; death by cold in the same minute; events are `characterDied` only.

`tests/sim/data.test.mjs` (changed and added):

- group order test: `["drop", "gather"]` right after `["patrol", "gather"]` (Choice C2, D-290).
- `ROWS`: `{ event: { kind: "backpackFull" }, actions: ["drop"], conditions: [], items: [] }` (Choice C1, D-121).
- new test `„Wyrzuć” is a gathering action of one game minute, revealed by a full backpack, targeting every item by its keeping property, with the trash-can icon`: label `Wyrzuć`, group `gather`, `minutes` 1, `revealedBy` `{ kind: "backpackFull" }`, `itemTargets` `{ property: "keeping" }`, icon `trash-can` and title `Trash can icon` (the icon Slice 2 added in `39f88cd3`), no combat marks, no nature energy, every item row carries `keeping`.

## Checks run

Each with its command and exit code. Runs were made on the commit state before the final commit, which holds the same files.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/drop.test.mjs` (before the first commit, the final run) | 1 | 8 tests, 0 pass, 8 fail. All 8 stop at the precondition `the action drop is in the data` (the row is absent until Slice 4). Their behaviour assertions are not reached. |
| `npm test -- tests/sim/discovery.test.mjs` | 1 | 56 tests, 54 pass, 2 fail: `the first game minute after which the backpack holds…` (assertion: no discovery of `a note of the author's vault`) and `a second full backpack reveals nothing new…` (product code throws `Cannot read properties of undefined (reading 'itemTargets')` because the Understanding names `drop` with no row). The death test passes already; it is a guard that holds before Slice 4. |
| `npm test -- tests/sim/data.test.mjs` | 1 | 64 tests, 60 pass, 4 fail: `each action names its group…` (drop listed, absent from ACTIONS), `each revealing event reveals exactly…` and `every action and condition stands in exactly one row…` (ROWS names drop, ACTIONS lacks it), and the new row test (precondition). |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test, OK: every `tests/sim/*.test.mjs` is listed in `stryker.config.json`. |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 18 errors reported, none from my files. The six of mine that the check first reported were reworded to the decisions' sentences and then pass. The 18 are the other slices' items named in the handoff (see below). |

The full gate `npm test` with no file was not run, as the handoff forbids it. The `npm test` one-command check, the instruction-files check and CI were therefore not run by me; nothing here is a pass for the product's full gate.

Prettier: `npx prettier --check` on the three test files and `stryker.config.json` passes.

## Foundation check — the 18 errors, by owner (none is mine)

- D-456 → Slice 5 and 7: `tests/sim/gear-state.test.mjs:47`, `tests/sim/saved-game.test.mjs:5002`.
- D-64 → Slice 5: `tests/sim/loot.test.mjs:80`, `:103`, `:149`.
- D-187 → Slice 5: `tests/sim/trip.test.mjs:431`.
- D-188 → Slices 5, 21b, 21c, 28: `tests/sim/trip.test.mjs:281`, `:282`; `tests/view/end-window.test.mjs:634`; `tests/view/maps-screen.test.mjs:976`; `tests/view/run-header.test.mjs:383`; `tests/view/trip.test.mjs:157`, `:158`.
- D-439 → Slices 5 and 8: `tests/sim/judging.test.mjs:269`; `tests/sim/pieces-transfer.test.mjs:466`.
- D-468 → Slice 11: `tests/balance/progression.test.mjs:577`, `:604`.
- D-438 → Slice 13: `tests/sim/data.test.mjs:459` (pre-existing line, above my insertions).
- The `trip-transfer` line, `foundations/invariants.md:978`, which the handoff says is no error, is among the 18 lines the check printed; I did not touch it.

## Working copies

- I made no worktree, clone or copy of a tree. I wrote run logs under `.runs/executor-3/` and removed that directory (`rm -rf`) before returning; nothing of it remains.

## Other places that state what changed

- `stryker.config.json` — the list of mutation test files: changed (added `tests/sim/drop.test.mjs`); this is the place it states.
- `tests/sim/data.test.mjs` — the group order list and the `ROWS` table of revealing events: changed as above.
- Searched `tests/sim` and `stryker.config.json` for other lists naming the sim test files: `copy.test.mjs`, `judging-record.test.mjs` and `spells-discovery.test.mjs` name `discovery.test.mjs` only in comments; no list to change. `foundations/part_map.md` covers `tests/sim/**` by glob; no change needed. `guidelines/testing.md` names directories, not files of `tests/sim/`; no change needed.

## Choices I made (with the way rejected and its cost if wrong)

1. Each behaviour test starts with `assert.ok(ACTIONS.drop, "precondition: …")`. Rejected: letting the product's own TypeError stop the test, which names `natureEnergy` or `itemTargets` of undefined and hides the cause. Cost if wrong: after Slice 4 the precondition is always true and harmless; no cost expected.
2. The discovery tests use `KNOWN_BUT_DROP`, the full Understanding minus `drop`, so that only the drop reveal can change a minute's discoveries. Rejected: starting from a new game, where a gathered stick also reveals campfire actions and would blur the assertion. Cost if wrong: none known.
3. The row test does not assert the `status` text (the plan and entries do not fix it); it asserts only that it is a string. Slice 4 has to choose it; the choice is open, not decided here.
4. The chest check is `deepEqual(state.team, …)` (the chest and `chestPieces` live in `team`). Rejected: checking the tile only. Cost if wrong: a team-wide change in one minute would fail the test for a reason other than the drop; none is expected.
5. Test 2's decision quote is the full D-474 sentence, not the example in its Verification (the example is not a binding sentence per the foundation check).

## Own-work check (section 3)

- Requirement most likely not met yet: the behaviour of the drop action (one piece, one minute, lost, refused without a piece, price, no practice). The check I ran is the run of the eight drop tests and of the discovery and data tests. It showed each drop test stops at its precondition, so none of their behaviour assertions has been run against an implementation.
- What I did instead: each assertion was re-read against the decision it quotes (D-484, D-474, D-380, D-290, D-363, D-443, D-121, D-71, D-122). Consequence: the first real verdict on the behaviour comes at Slice 4, which must make these tests pass without changing them.
- Requirement: the new tests must fail for „Wyrzuć” alone. Evidence: every new failure is at the drop row (precondition, ROWS and group order, or the discovery of `drop`). The one product TypeError is reading `itemTargets` of the missing row, which is the same missing row.
- Foundation: my quotes were checked by `foundation_check.py`; after the fixes none of my quotes is reported.

## Unread material

- `guidelines/coding-simulation-module.md` (named by `guidelines/coding.md` for changes of simulation modules): not read, since this slice changes tests only, not a module under `src/browser/sim/`.
- Foundation entries D-193, D-122 (whole text), D-368, D-123, D-469 and D-480: quoted from the existing tests or the handoff, not read whole.
- `src/browser/sim/program.ts`: read only `actionPrice`, `actionRefusal`, `chooseActivity` and the energy/world refusal functions.
- `src/browser/sim/run.ts` and `character.ts`: read by search for the functions the tests call (`newMapRun`, `stepMinute`, `backpackCap`, `newBackpack`), not whole.
- `guidelines/testing.md`: read whole (in parts, because of the read's cap); lines 1–39 read from the first preview.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md`: read whole.

## Searches not found or unclear

- The status text of „Wyrzuć” is named by no foundation entry, the plan or the task: unclear, left open for Slice 4 (see choice 3).
- The `keeping` property is in `ITEMS` rows and the `TargetProperty` type of `items.ts` does not list it yet; `itemTargets` filters by property presence, so targets are all items. Noted for Slice 4; the test asserts only the row's `itemTargets`.
- No revealing event `backpackFull` exists in `src/browser/sim/data/revelations.ts` yet (expected, Slice 4).

## Reaches beyond the dispatch

- Read `guidelines/testing.md` whole, which the handoff names, and `guidelines/coding.md` whole.
- Read the decisions D-484, D-474, D-380, D-290, D-363, D-443, D-121, D-128, D-120, D-71 (whole), the invariant `program-closed-lists` and the part map sections `simulation` and `build-tools` (they were in the handoff's *Read* list).
- Read the simulation's test fixtures and existing tests (`action-targets.test.mjs`, `pieces-run.test.mjs`, `discovery.test.mjs` head and death tests, `data.test.mjs` group and row tests) to follow their harness. This is reading the sim tests, not a reach into the record directory; `cycle.md` was not read.

## Problems observed

- None in the product. Observed for the cycle: the current tests of `data.test.mjs` (group order, ROWS) cannot pass with a row that is only in the tests, so Slice 4 must add the row, the group entry and the event kind together, or those three tests fail again.
