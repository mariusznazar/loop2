# Report: executor of slice 2

- **Status:** done
- **Commits:** `37a61926` (on `task/mechanizm-zamowien`, base `fb76470a`)
- **Files changed:** `src/browser/sim/trip.ts` (+18 −5), `tests/sim/kept-out-items.test.mjs` (+210, new)

## What was made

- `admittedTake` (private, `trip.ts`): the working entries of the take list without the items of `map.keepsOut`. `sendTake` and `tripEntryCut` read it; no caller filters.
- New export `tripKeepsOut(plan, map): boolean`: whether a working entry of the take list names a listed item, whatever the chest holds. Slice 11 reads it. It has no caller yet.
- Gear, „Wynieś” and maps without a list behave as before.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/kept-out-items.test.mjs`, before the code, with `tripKeepsOut` returning `false` | 1 | failed on assertions (listed items entered, total counted them, function said `false`); the gear test passed here |
| same, `game.ts` `startRun` temporarily giving `gear: { ...listed.gear, mainHand: null }` (restored by `git checkout`) | 1 | only the gear test failed (6 pass, 1 fail) |
| `npm test -- tests/sim/kept-out-items.test.mjs`, with the code | 0 | 7 of 7 |
| `npm test -- tests/sim/trip.test.mjs` | 0 | 27 of 27 |
| `npm test -- tests/sim/judging.test.mjs` | 0 | 21 of 21 |
| `npm test -- tests/sim/loop.test.mjs` | 0 | 47 of 47 |
| `npm test -- tests/sim/gone-parts.test.mjs` | 0 | 12 of 12 |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | 0 | 2 of 2 |
| `npx eslint src/browser/sim/trip.ts tests/sim/kept-out-items.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | one error, see below |

Not run: full `npm test` and `progression` (limits of the handoff).

**Foundation check error:** `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. It is not from this slice: `git grep -c "invariant: craftsman-first-maps" fb76470a` finds no file on the base (exit 1), and this slice removes no file. I did not run the check itself on a checkout of the base.

## Own-work check

Requirement most likely unmet: every entry reads the filtered list, with no second reader of the take list for an entry. Check: `grep -rnE "\.take\b" src balance` and a grep of `sendTake|takeTrip|tripEntryCut|workingEntries`. Entry goes through `takeTrip` (`game.ts`, `loop.ts`, `balance/engine.mjs`) or `sendTake` (`judging.ts`, „Wejdzie: …” in `view/trip-lines.ts`). The other readers of `tripPlan.take` are the gone-parts listing, the program check, the editor's empty state and the balance tools' list building and descriptions, none of which takes from a chest.

## Walk

The slice changes no behaviour a user sees: no map of the data has `keepsOut`.

## Choices

- `tripKeepsOut` compares the length of `admittedTake` with that of the working entries. Rejected: a second `keepsOut.includes` predicate, which would be the same rule written twice. Cost if wrong: none beyond one more array per call.
- The rung case lays `composeRung` of Las — jar (`forestDeep`) with the list over `forestDeep2`, since rungs are composed at load and a list laid on an opener does not reach them. Rejected: laying the list on the rung alone, which would not show that the rung takes it from its opener.
- The judging case writes the gone position straight into the program list, since an edit refuses one.

## Other places that state what changed

Searched: phrases joining „take list” / „trip plan” with „cut” / „clip”, `sendTake`, „entry cap” and „map's cap”, and the Polish „plan wyprawy … przycię…”, outside `.the-way` and `foundations` (the foundation entries are the plan's own slice).

- `src/browser/sim/types.ts:603-607`, the comment of `Judging`, outside my *Change*, named only: it says the equipment is „the take list cut by the chest, the height of the character's backpack (D-64) and the map's entry cap” and leaves out the list of items that do not go in.
- `src/browser/sim/judging.ts:47-49` already states the list.
- Changed, in `trip.ts`: the comments of `sendTake` and `tripEntryCut`.

No code was taken over.

## Other

- Reaches beyond the dispatch: `tests/sim/laid-map.mjs`, `tests/sim/order-data.test.mjs:1-100` and `composeRung` in `data/maps.ts` (how to lay a rung); `beginRun` in `loop.ts`, `startRun` and `restart` in `game.ts` (that every start reads `MAPS` at call time); passages of `tests/sim/loop.test.mjs`, `actions.test.mjs` and `understanding-fixture.mjs` (test setup); `trip-lines.ts` (the card's line).
- **Working copies:** no worktree or clone. A one-off edit script `.runs/executor-2-edit.py` and check logs `.runs/executor-2-*.log` stood directly under `.runs/` rather than in `.runs/executor-2/`; all are removed.
- **Unread material:** none. `tests/sim/judging.test.mjs` and `trip.test.mjs` were read at the ranges the plan names.
- **Searches not found or unclear:** none.
