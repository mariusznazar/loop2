done with concerns

# Report of executor 4 — slice 4, task `przedmioty-jako-egzemplarze`

## Commits

- `d371c8f8` feat: a club is made as a piece with numbers drawn from its maker and the generator of pieces, and is put on and taken into the hand as the first piece of the backpack, in a map run (range `930d715c..d371c8f8`).

Files changed (all in that one commit): `src/browser/sim/pieces.ts` (+79), `src/browser/sim/run.ts`, `src/browser/sim/program.ts`, `src/browser/sim/combat.ts`, `tests/sim/pieces-run.test.mjs` (new), `tests/sim/combat.test.mjs`, and — outside the slice's *Change* list, see Concerns — `tests/sim/weapon-wear.test.mjs`, `tests/sim/actions.test.mjs`, `tests/view/chronicle.test.mjs`, `stryker.config.json` (the new test file listed in `tap.testFiles`, D-94).

## What was made

- `pieces.ts`: `type Carried = Pick<RunCharacter, "backpack" | "backpackPieces" | "gear" | "gearPieces">`; `madeInBackpack(backpack, backpackPieces, item, maker, state)` (count +1, a piece drawn by `drawPiece` and put in as the last piece for a kind kept piece by piece; counted kind: count only, state untouched); `putOn(carried, slot, item)` (count and piece together: the first piece of the kind leaves the backpack for the slot, the piece the slot held goes to the backpack as the last; throws where the counts say a piece is there and the list holds none).
- `run.ts`: `Landing` carries `pieceRandom`; „Wytwórz” calls `madeInBackpack` with the run character's skills (the skills the map run started with: nothing in a map run changes `character.skills`) and the run's `pieceRandom`, which is stored back; `minuteBeforePick` takes `pieceRandom` into and out of `landed`.
- `program.ts`: `equipped(character: Carried, item): Carried | null` now goes through `putOn`.
- `combat.ts`: the refill of an empty slot (`withPiece`) goes through `putOn`; a weapon that breaks in `afterBlow` also clears `gearPieces[slot]`; the result already carried the lists (slice 2), now they are as the turns left them.
- Names chosen where the slice left them: `Carried`, `madeInBackpack`, `putOn`.

## Checks (command, exit code)

- Written first, failing: `npm test -- tests/sim/pieces-run.test.mjs` — exit 1, 10 of 11 cases failed on their assertions (the 11th, „Załóż — patyk” leaves the pieces, passed since it asserts no change). Passing after: exit 0 (11 of 11).
- `npm test -- tests/sim/gear-wear.test.mjs` 0 · `tests/sim/gear-combat.test.mjs` 0 · `tests/sim/combat.test.mjs` 0 · `tests/sim/craft-and-tend.test.mjs` 0 · `tests/invariants/test_map_run_repeatability.py` 0 · `tests/quality/test_function_and_file_size.py` 0 · `npm run typecheck` 0.
- Also: `tests/quality/test_mutation_test_selection.py` 0 · `tests/quality/test_node_test_selection.py` 0 · `python -B .the-way/elements/common/foundation_check.py` 0 errors (it first showed 2 errors, both in the `decision:` lines of my new test — a quotation that did not begin a sentence of D-474, and one not in D-145 — corrected) · eslint and prettier on changed files clean.
- Every `tests/sim/*.test.mjs` and `tests/balance/*.test.mjs`, one file per `npm test -- <file>`: exit 0 each, after the fixes below. The 23 `tests/view` files that call `advanceMinutes`, `stepMinute` or `resolveCombat`: exit 0 each, after the fix to `chronicle.test.mjs`. No full gate run.
- Failures that appeared after my change and passed on the base (all hand-built holders of a club with counts and no pieces; fixed, see Concerns): `tests/sim/combat.test.mjs`, `tests/sim/weapon-wear.test.mjs` (one case), `tests/sim/actions.test.mjs` (one case), `tests/view/chronicle.test.mjs` (one case). On the base all four passed (measured as the pre-change run of the same files at the start: the Checks files green; the others by their pre-change state at `930d715c` — not rerun on a separate base copy, the failing message in each was the new throw `pieces: the backpack holds no piece of club`).

## Own-work check

- Requirement most likely unmet: the numbers of a made club come from the skills the map run started with, never from a rank bought during it (D-200, D-473), and the draw moves only the generator of pieces. Checks: the game-level case „a rank bought during the map run, in a pause, changes no number of the club made in it” (a rank of „Mocne wiązanie” bought with `buyBranch` in a pause; the club equals `drawPiece` with the start skills and the stream state of the seed) and „a club made moves the generator of pieces and no other, and a making short of materials draws nothing” (gathering, wandering, attack generators unchanged). Both pass.
- Mutations tried by hand on `pieces.ts`, each caught by `pieces-run.test.mjs`, then restored: first piece taken as the last (1 case failed); the piece of the hand put first into the backpack (2 failed); the made piece put first (2 failed). A made piece not stored in `pieceRandom`, a draw by a making that did not happen, and a broken club leaving its piece in the slot each have a case.
- Walkthrough: the change alters no screen and no text a user sees; the view of the pieces comes in later slices. No walk made.

## Concerns and mismatches with the plan

1. **Tests outside the slice's *Change* list had to change.** Four tests build a club holder by hand with counts only (`weapon-wear.test.mjs` the swap case, `actions.test.mjs` the through-the-game repair case, `chronicle.test.mjs` the refill-and-break case, `combat.test.mjs` which is in the list). They passed on the base and fail with the new `putOn`, which refuses a club the pieces do not hold. I gave them the club's pieces in slice 2's form (`pieceOfKind("club")`). In `actions.test.mjs` the chest and the trip still move counts only (slice 6), so the test puts the club's piece into the run's backpack after `send`; **slice 6 should remove that patch** when the trip carries the piece (it is the lines after `send(...)` in the case „through the game a buyer of „Naprawa” puts the club on and repairs it …”).
2. **Not done, by the slice's goal:** the damage of a strike is still the data's 12 (`combatDamage`), not the damage of the piece in the hand (D-144/D-471), and the wear is still the character's count, with the break emptying the slot and its piece. I read the goal as leaving both to slice 5; if damage from the piece was meant for this slice, it is missing.
3. A recipe whose `uses` named a kind kept piece by piece would move the count and not the pieces (`without` in `run.ts`). No row of the data does; I left it (not in the goal). Task 11's catalogue should check it.
4. „Załóż — tłuk” with a club already in the hand is refused (`już założone`), so the case of D-458 „the piece of the hand goes last” cannot occur with the club alone; the test uses a row of a second kind kept piece by piece (`mace`, laid on `ITEMS` for the case and removed) to show the order.

## Reach beyond the handoff

- `tests/sim/actions.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/view/chronicle.test.mjs` — opened and edited because their hand-built club holders failed after the change (Concern 1); found by running every `tests/sim`, `tests/balance` and the `tests/view` files that step a run.
- `stryker.config.json` — new test file listed (rule in the handoff).
- `foundations/decisions.md:7152-7154` D-145 — opened to correct a `decision:` quotation in my test.

## Working copies

A copy of `pieces.ts` in `.runs/pieces.ts.bak` for the mutations; removed. No worktree, clone or other copy made. `.runs/executor-4/` not used.

## Unread material

- `guidelines/testing.md` read whole. `guidelines/coding.md` and `guidelines/coding-simulation-module.md` read whole. `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: read lines 25-40 and 78-90 (the ranges asked, a little wider); the rest unread. `foundations/decisions.md`: D-22, D-23, D-144, D-145 (first lines), D-200, D-451, D-457, D-458, D-470 to D-474 read; D-425 read for the size rule. `foundations/invariants.md` map-run-repeatability, simulation-randomness, simulation-inputs read. `foundations/part_map.md:34-65` not read. `tests/sim/gear-wear.test.mjs` read to line 120, `tests/sim/gear-combat.test.mjs` not read (only run); the plan's Foundation entries row 5 and the changes of D-23, D-457, D-458 were read as the decisions themselves.

## Searches not found or unclear

- none that blocked the work. The handoff's line ranges for the decisions matched the log.
