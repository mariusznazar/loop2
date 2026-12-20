Status: done

# Executor 6 report — the tests of the load of the current document follow the new load

## Commit

- `6abb6523` test: drop the cases of the saved game that expect the refusal of a well-formed state beyond today's rules and data, and let the chest and the counts of blows beyond their limits load.
- File changed: `tests/sim/saved-game.test.mjs` (+28, -227).

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` (before, at base) | 1 | 2 fail: "a crafted document ... refused whole as shape" (first at "uses spent above the data's count"), "a chest holding exactly its capacity loads, and one piece beyond it is refused as shape" |
| `npm test -- tests/sim/saved-game.test.mjs` (after) | 0 | 77 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`) | 1 | the 7 expected errors only: D-399 quotes x4 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`), D-386 quotes x2 (`tests/sim/team.test.mjs`), `over-limit-game-state` uncited (+ the `previous-save-slot` listing line is part of the same set). Nothing from this slice. |
| `npx prettier --check` and `npx eslint` on the file | 0 | clean |

The full gate was not run (held back).

## What was done

The first failing test stops at its first failing case, so I listed every case of `CRAFTED` the load now admits with a temporary loop that collected the unrefused names (reverted before the commit). 57 cases were not refused; each is a refusal that went (a well-formed state beyond today's rules and data, D-213 row 1, D-386 row 2), none a fault. Removed from `CRAFTED`:

- uses spent above the data's count (the team field, and the death `resurrectionUsed` with 4 and 10);
- nature energy above its cap (100.5);
- a condition number off its step (D-376: read as it stands);
- `enteredWith` out of the order of the data's items (3 cases: out of order, bandage before sticks, rope before sticks);
- every backpack-over-height case (`enteredWith` counts above the carrying capacity or the carrier's height, 4; the combat result's backpack, 4; the map run's, 2; the earning loop's, 2);
- ranks beyond prices or points or practice (a rank above the branch's prices, ranks beyond the points x4 at the team, map run, loop and tending, „Ucisk” above its price, „Mocniejszy zwój”, „Wprawna dłoń”, „Ucisk” with practice 9 and with none, loop's „Ucisk” with no practice, „Mocne wiązanie” with no practice, „Naprawa” with practice 5, a third „Sprawne ręce”);
- refill mark on a kick, a dodge, and on „Załóż” (what uses an item reads the data; Slice 5 did not restore it);
- „Ucisk” with damage x3 (`healsInCombat` reads the data) and turns of „Ucisk” in a combat record of a character with no rank or no skill (a branch bought, read from data);
- the two generated cases of `NOT_COUNTS` for the stick at its limit (8) and beyond (9), which fan out to 10 cases at five places.

Also removed (3 cases that passed but for another reason than they name): "a chest above its capacity", "the chest holding the bandage beyond its capacity", "the chest holding „nosidło ze skóry” beyond its capacity". They refuse because the chest's `chestPieces` list disagrees with `chest.pieces` (count of pieces against the places), not for the capacity, so their names claim a refusal the load no longer makes. Row 1 is the cause.

Kept (guard the eight restored refusals and D-403): everything else, including the deposit-within-the-bring-plan test, "a rank bought in a tree the Understanding lacks", „Załóż” with damage, the broken-weapon mark only on a strike, the turn with no action of the creature, "a refill mark on an exchange with no action of the character", and the cases for a rank of a branch of another tree.

Loading halves (edges): the chest test now holds that a chest of exactly 60 loads and one piece beyond loads, with the D-386 sentence "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted." as its `decision:` line; the counts-of-blows edge test gained "the stick at its limit of 8 at each place" and "the stick beyond its limit at each place". I added no loading case for the uses spent above three or the nature energy above its cap: the plan names their tests to Slices 7 and 8/10 (`team.test.mjs`, the invariant test).

Decision lines of the crafted test: removed the three (D-50, D-64, D-379) that quoted sentences only the removed cases held (chest capacity, backpack height, rank prices); the rest are unchanged and word for word. Comments over the removed cases were rewritten or removed so none states a refusal the load no longer makes (uses spent, the order and height of `enteredWith`, the chest, ranks, „Ucisk”, the combat result's backpack, `NOT_COUNTS`).

## Own-work check

- Requirement most likely unmet: a case that guards a refusal Slice 5 restored (eight agreements, D-403) was removed with the rest. Check: the list of 57 unrefused cases above was read against the eight (a rank in a tree the Understanding holds, „Załóż” damage, broken mark on a strike, the turn with no creature action, move step, deposit within the bring plan, earning loop's map, report line); none of the removed cases is one of them; `npm test -- tests/sim/saved-game.test.mjs` shows all kept guards pass (77 pass).
- Second: the loading halves fail on the code that refused them. At the base run the chest test failed on the beyond-capacity half (refusal), which my new half asserts as a load; it passes now.

## Choices

- Removed the three misnamed chest cases (way rejected: keeping them, as they still pass; cost if wrong: three refusals of a mismatching chest list left unprotected by name — the same agreement is held by the other chest-pieces cases that remain).
- Refill mark on a kick, a dodge and „Załóż” treated as a refusal that went, following the Slice 5 code comment ("a refill ... is not compared"). If the orchestrator holds it a field-agreement of D-213 row 9, these three cases are to be restored and Slice 5's `characterAction` extended.

## Other places that state what changed

- Searched in the file for the removed claims by their distinctive words (`capacity`, `above its`, `beyond its`, `limit`, `within its`) and read the hits; changed the comments named above. Remaining hits (line 2836 "carrying capacity of 15, and the backpack stands at it (D-64)" and the whole-capacity edge cases at 5196, 5462) describe loading edges and stay true.
- Named only: `tests/sim/team.test.mjs` (uses spent, Slice 7), `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`, `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/weapon-wear.test.mjs`, `tests/sim/pressure.test.mjs:672` hold the same kinds of cases and belong to other slices.
- Repeated code taken over: none.

## Unread material

- `.runs/task-cycles/.../task.md:35`, `foundations/decisions.md` D-403 range and the plan's other parts: not opened; I read D-213 and D-386 whole from the log, `guidelines/testing.md` "Changing an existing test" and "Behaviour, not implementation", the Slice 5 fix report's sections on the eight restored refusals, and the Slice 5 report's list of removed refusals. `guidelines/coding.md` not read whole (no product code changed, tests only). The rest of the file (lines outside the cases changed) was read only in the parts listed.

## Searches not found or unclear

- none

## Working copies

`.runs/executor-6/` (scripts for the removal, the list of names) and `.runs/e6.log`, `.runs/orig.mjs` (the test output and a copy of the original test file) stood under the worktree's `.runs/`; all removed.
