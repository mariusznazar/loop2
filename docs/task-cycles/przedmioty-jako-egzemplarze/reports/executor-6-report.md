done

# Report of executor 6 — slice 6, pieces go through the chest and the ends of a map run

## Commits

- `73b3a41b` (on `task/przedmioty-jako-egzemplarze`, range `a3fd3754..73b3a41b`), one commit.

## Files changed (added / removed lines)

- `src/browser/sim/pieces.ts` +80: `samePiece`, `movedToBackpack`, `movedToChest` and the private `firstOfKind`.
- `src/browser/sim/trip.ts` +38 (net, with its removals): `takeTrip` takes the chest's pieces, new `depositTrip`.
- `src/browser/sim/gear.ts` +40: `teamAtRunEnd` merges the gear's pieces.
- `src/browser/sim/game.ts` +34: `startRun`, the completion deposit, the type of `teamAfterDeath`'s last parameter.
- `src/browser/sim/loop.ts` +58: `beginRun`, `startLoop`, `takeEnd`.
- `src/browser/sim/judging.ts` +8: the twelve runs start with the first pieces of the chest.
- `stryker.config.json` +1: lists the new test file (D-94).
- `tests/sim/pieces-transfer.test.mjs` +587 (new; 9 cases).
- `tests/sim/actions.test.mjs`: the hand patch is gone (see below). `tests/sim/trip.test.mjs`: +3.
- Total of the commit: 10 files, 811 insertions, 52 deletions.

## Names I chose (the slice left them to me)

- `pieces.ts`: `movedToBackpack(chestPieces, taken: TripEntry[]) -> { chestPieces, backpackPieces }`;
  `movedToChest(chestPieces, backpackPieces, loot: TripEntry[]) -> Piece[]` (the chest's new list);
  `samePiece(left | null, right | null)` (kind, numbers and wear by value).
  One private `firstOfKind(pieces, kind, count)` serves both moves: the first `count` pieces of the kind, the rest in their order. Moved pieces are copied (`copyPiece`), as the run and the combat copy them.
- `trip.ts`: `takeTrip(plan, chest, capacity, map, chestPieces = [])` now returns `{ chest, backpack, chestPieces, backpackPieces }`; the fifth argument is optional so the balance instrument (`balance/engine.mjs`) and `tests/sim/judging.test.mjs`, which call it with four, still run. New `depositTrip(chest, chestPieces, backpackPieces, loot) -> { chest, chestPieces }`, which game.ts and loop.ts both use for a completion (it replaced the two copies of the count loop).
- `gear.ts`: `teamAtRunEnd(team, characterId, runCharacter: Pick<RunCharacter, "gear" | "gearPieces" | "wear">, taken)`. For a slot not changed by the player the character takes the map run's piece (copied) with its wear; for a changed slot the map run's piece goes to the chest's last place with its count, or is lost where there is no room; where `taken` the pieces go with the gear. A kind kept piece by piece in a slot with no piece **throws** (`pieces: <slot> holds no piece of <item>`), as `putOn` and slice 5 do. `teamAtRunStop` needed no change (it passes the run's character).
- `game.ts` `teamAfterDeath`'s last parameter type gained `"gearPieces"`; `loop.ts` `beginRun` gained a `chestPieces` parameter and returns the chest's pieces left.
- `judging.ts`: `movedToBackpack(state.team.chestPieces, equipment)` once, the same pieces for all twelve runs; nothing written to the state.

No test field or stored name was invented; slice 8 is still to refuse a saved game whose counts and pieces disagree.

## Checks (each as `npm test -- <file>` unless it says otherwise; exit code)

Test written first, failing:
- `npm test -- tests/sim/pieces-transfer.test.mjs` on the head `a3fd3754` plus only the new test file: exit 1, 8 of 8 cases failed at their assertions (empty `backpackPieces` where the first pieces were expected, chest pieces not moved, the gear's piece not given back, the judging stopping with `pieces: the backpack holds no piece of club`). The case added afterwards (the catch-up relation) was not run on the base: the relation holds on any code where both paths share the functions.

After the change, on `73b3a41b` (run once more after the commit):
- `npm test -- tests/sim/pieces-transfer.test.mjs` exit 0 (9 cases)
- `npm test -- tests/sim/trip.test.mjs` exit 0
- `npm test -- tests/sim/gear-transfer.test.mjs` exit 0
- `npm test -- tests/sim/loop.test.mjs` exit 0
- `npm test -- tests/sim/catch-up.test.mjs` exit 0
- `npm test -- tests/sim/judging.test.mjs` exit 0
- `npm test -- tests/sim/death.test.mjs` exit 0
- `npm test -- tests/sim/actions.test.mjs` exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0 (it also passed on the base)
- `npm test -- tests/quality/test_mutation_test_selection.py` exit 0
- `npm test -- tests/quality/test_node_test_selection.py` exit 0
- `npm run typecheck` exit 0
- `python -B .the-way/elements/common/foundation_check.py` exit 0 (0 errors; an earlier run found 10 `decision:` quotations that did not begin a sentence, in my new test; I rewrote them to sentence beginnings)

Other focused runs (all exit 0, run before the commit, after the code stood as committed apart from comments and the test's quotations): `tests/quality/test_quality_invariants.py` (also exit 0 after the last edit); `tests/sim/` gear-acts, gear-state, gear-wear, gear-combat, gear-combat-wear, flow, completion, team, craft-and-tend, weapon-wear-runs, piece-wear, pieces-run, pieces, saved-game-pieces, held-items, judging-record, new-account-first-pass; `tests/balance/` engine, agreement, loop, gear, progression, check-map; `tests/view/trip.test.mjs`.

No test failed that failed on the base; I measured none on a base copy because none failed outside the first run above.

## Tests changed that the task changes expressly

- `tests/sim/trip.test.mjs` case "entry caps, including zero, affect equipment independently of exit caps": it compared the whole return of `takeTrip`; the return now also holds `chestPieces` and `backpackPieces` (empty here). I added the two empty lists to the expected value. Cause: the requirement of this slice (the trip moves the pieces), not a weakening.
- `tests/sim/actions.test.mjs` case "through the game a buyer of „Naprawa” …": slice 4 left a hand patch that put the club's piece into the run's backpack after `send`. I removed it and gave the chest `chestPieces: [{ ...pieceOfKind("club"), wear: 12 }]`, so the trip carries the piece; the assertions are unchanged.

## What `pieces-transfer.test.mjs` holds (the break each case catches)

1. send and restart take the first pieces of the chest (two of three; a restart takes from the chest as it stands and does not give back what was carried) — catches taking the last pieces, or pieces left in the chest.
2. an earning loop's start and its next map run take the first pieces — same, for the loop's path.
3. a completion brings the first pieces of the backpack to the end of the chest, the newer lost (`[THIRD, OLD, FIRST]` from backpack `[OLD, FIRST, SECOND]`) — catches bringing the last, or bringing all.
4. a loop's completion: the loot goes in first, then the changed slot's piece (`[SECOND, OLD, THIRD]`) — catches the other order.
5. the merge puts the changed slot's piece last, and loses it with a full chest — catches no room check or a missing piece.
6. „Zakończ”, „Restart”, „Zatrzymaj” lose the carried pieces and give the gear's piece back as it stands (wear 5 over wear 0 with the same kind and the same counts, so only the piece comparison shows the change) — catches a gear left with the old piece.
7. a death with a use left (gives the piece back, the stick's count as the run left it, 6), with none left, and with none left and no practice (takes the gear and its pieces, stick count 0), in a manual run and in a loop; the chest's clubs keep their wear (`[OLD, SECOND]`); a loop that goes on starts with no carried piece.
8. a judging: twelve runs with the first piece of the chest, the same in each, equal to hand-built runs with that piece; a precondition shows another first piece gives other lines; the chest is left as it was.
9. the catch-up gives the same character, chest and pieces as the open game through a completion and a death that move pieces (no `invariant:` marker: it holds on any code that shares the functions, so I could not see it fail and did not claim it).

Own-work check. The requirement I judged most likely unmet: "a judging takes nothing of the chest and its twelve runs start with the same first pieces". The probe is case 8: it compares the judging with runs built by hand from literal pieces, and it fails if the judging takes the wrong piece or none (the first red run showed the throw). Result: it passes, and its precondition shows the pieces are observable in the result.

Mutations considered in the head: taking last for first (cases 1–2), bringing newer (3), moving no piece on a completion (3, 4), appending without the room check (5), `samePiece` removed from the "nothing changed" check (6 would return the very team and keep the old piece), the death keeping pieces (7), the judging passing `[]` or all pieces (8). I did not run the mutation tool (the reviewer does).

## Walkthrough

The change alters the state the game keeps (what the chest and the backpack hold at the ends of a map run), but no screen reads it yet: the screens still show counts, and the player's acts on the gear (`putOnPiece`, `takeOffPiece`) are not changed here. I made no browser walk; the cases above are the walk of the simulation. The visible screens come in slices 10–12.

## Problems seen and open points

- `putOnPiece` and `takeOffPiece` in `gear.ts` (the player's acts on the screen Postać) still move counts only; for a club they would part the chest's count from its pieces. Not in this slice (slice 7 by the plan's order, as I read the handoff); I did not touch them.
- The balance instrument (`balance/engine.mjs`) calls `takeTrip` with four arguments, so a take list that names the club moves the count and no piece there; its slice is later. Its tests I ran pass because no case takes a club.
- States with a club counted in the chest and no `chestPieces` (hand-built) give a backpack with the count and no piece, which throws at the first `putOn`, as the handoff says for hand-built holders.
- `clipTrip` does not take a repeated entry of one kind out of its source, so a take list naming the club twice would take more counts than the chest holds; that was so before this slice and a program with two entries of one kind is not what the editor builds. The pieces moved stop at what the chest holds.
- `game.ts` stays under the size limit (the test passes); I did not move code out.

## Reach beyond the handoff

- `foundations/decisions.md:13279-13292` D-474 (read whole): the handoff names its row only by number; I needed its sentences for the order of arrival and for the quotations.
- `foundations/decisions.md:856-871` D-425 (read in part, by grep): to know the size limits before adding to `game.ts`.
- `balance/engine.mjs:130-260` (read): to keep `takeTrip`'s callers working.
- `tests/sim/pieces-run.test.mjs:1-140`, `tests/sim/gear-transfer.test.mjs:1-650`, `tests/sim/judging.test.mjs:1-200`, `tests/sim/program-fixture.mjs`, `src/browser/sim/run.ts:420-502`, `src/browser/sim/character.ts:1-70`, `src/browser/sim/types.ts` (by grep): helpers and shapes for the new test.
- `.the-way/elements/common/foundation_check.py` run: the slice's checks do not name it, but the `decision:` lines are checked by it (`make-change` section 2).

## Working copies

None made outside my own scratch directory `.runs/executor-6/` (logs and small scripts), which I removed. No worktree, no clone, no screenshot.

## Unread material

- `foundations/invariants.md:978-997`, `1148-1157`, `1178-1187` (trip-transfer, trip-run-end, catch-up-state, loop-run-knowledge): read whole.
- `foundations/part_map.md:34-65` (simulation): not read; I changed only files of the simulation named in the slice.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`: read whole (testing.md in two reads).
- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:31-43` and `127-131`: read whole. D-145, D-179, D-183, D-190, D-439, D-460: read whole at the ranges the handoff gives. The plan's Foundation entries row 5 and "the changes of D-145 and D-179": read in the decisions themselves (D-474, D-179, D-145), not in the plan.
- `tests/sim/trip.test.mjs:1-120`: read (to line 130).

## Searches not found or unclear

- None unclear. The handoff says "a judging's twelve runs start with the same first pieces"; I took it as the first pieces of the chest by the take list (D-179, D-439), the judging taking nothing.
