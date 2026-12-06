# Findings — review of Slice 6 (blocking only, in the reviewer's words, from reports/review-6-report.md)

### Important

**I-1. The start of an earning loop's map run packing up to the raised height is held by no kept test.**
`src/browser/sim/loop.ts:83` (`backpackCap(character)` in `beginRun`).

What is wrong: the slice replaces the carrying capacity with the backpack's height at four starts —
`send`/„Restart” (`game.ts:355`, `startRun`), the earning loop's start (`loop.ts:83`), a judging
(`judging.ts:84`) and a completion (`trip.ts:122`). Slice 5's tests hold three of them with the item
worn (`tests/sim/trip.test.mjs:801` the send, `:819` the completion, `tests/sim/judging.test.mjs:326`
the judging); no kept test starts an earning loop for a character wearing the item on „Plecy”. No test
that wears `hideCarrier` calls `startLoop`: `tests/sim/loot.test.mjs:338` starts a loop with no item
worn, and the other files that name the item don't start a loop.

Why it matters: the invariant trip-transfer, as the cycle changes it (Foundation entries row 23), says
"At each map-run start equipment is removed from the chest in take-list order up to stock, the
backpack's height (D-64) and entry cap", **Method: test**, its check `tests/sim/trip.test.mjs`. The earning loop's map
run is one of those starts. Task, To do 1: "Wysokość plecaka podniesiona przez przedmiot na „Plecy”
działa wszędzie, gdzie dziś działa pojemność postaci — przy … pakowaniu wyprawy". Today the code is
right (the executor's probe and my reading agree). Nothing in the gate would catch a regression of
that line, and no later review can see it broken (WAY-419).

Evidence: a hand mutation in a worktree of the head. Line 83 of `src/browser/sim/loop.ts` was changed to
`character.traits.carryingCapacity,`. Then each of these passed, exit 0:
`npm test -- tests/sim/loop.test.mjs`, `npm test -- tests/sim/trip.test.mjs`,
`npm test -- tests/sim/traits.test.mjs`, `npm test -- tests/sim/judging.test.mjs`,
`npm test -- tests/sim/gear-state.test.mjs`. The mutation was reverted with `git checkout --` before
the worktree was removed.

Fix: one case beside `tests/sim/trip.test.mjs:801` that does the following:
- a character wears `hideCarrier`, and its take list asks for more than the height;
- it starts an earning loop on a solved map;
- the case asserts that the first map run's backpack holds the carrying capacity plus `ITEMS.hideCarrier.carries.pieces`.

The executor's probe `reports/executor-6-probe-load.mjs:125-133` already builds this state.

Contradiction: no

