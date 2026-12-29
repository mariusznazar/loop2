# Report: executor of slice 4

- **Status:** done with concerns (one file outside the slice's *Change*: `src/browser/sim/tutorial.ts`, see "Choices and adaptations").

## Files and commit

Commit `9030ca7dc` feat(simulation): :sparkles: refuse a manual entry and „Restart” while the komplet is short

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/trip.ts` | 43 | 4 |
| `src/browser/sim/game.ts` | 30 | 3 |
| `src/browser/sim/tutorial.ts` | 3 | 1 |
| `tests/sim/whole-take.test.mjs` (new) | 197 | 0 |

`trip.ts` gives `tripKomplet(plan, height, map)` and `tripMissing(plan, chest, height, map)`, both returning `TripEntry[]`. The komplet is ready where `tripMissing` is empty. `height` is `backpackCap` of the character, as in `sendTake`.

## Checks

- Test written first, against empty stubs of the two functions: `npm run build` exit 0, then `node --test --test-concurrency=2 tests/sim/whole-take.test.mjs` exit 1 (9 tests, 7 failed on assertions; the two that passed assert an empty answer or unchanged behaviour).
- Test of the player's send, written before the fix of `tutorial.ts`: `node --test --test-concurrency=2 tests/sim/whole-take.test.mjs` exit 1 (10 tests, 1 failed: the state held `run: { pausedForTutorial: true }` instead of `run: null`).
- `npm run build` exit 0.
- `node --test --test-concurrency=2` on `whole-take`, `trip`, `kept-out-items`, `pieces-transfer`, `restart-seed`, `map-run-repeatability`, `tutorial`, `hints` (all `tests/sim/*.test.mjs`): exit 0, 108 of 108.
- One more test of „Restart” was added after that run; `whole-take` alone after a new build: exit 0, 11 of 11.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on the changed files: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, nothing over a threshold.
- Not run: the full gate and `npm test` (the handoff forbids it); StrykerJS (the reviewer's run).

## Own-work check

Requirement most likely unmet: "the cut has to equal the one of an entry in every case", or a loop waits forever. A probe of 20000 random take lists, chests, heights, map caps and lists of kept-out items asserted that `tripMissing` is empty exactly where `sendTake` equals `tripKomplet`: exit 0 (12058 rounds ready). The probe did not generate gone positions or one item in two positions; the tests cover each with one case.

## Walk

The slice alters behaviour a user can meet only with the switch on, and the view cannot set the switch before Slice 12. Point 3 of the task (the inactive buttons, „Brakuje do kompletu: …”, „Restart” in the header, the end window and the phone menu) is left to Slices 13 and 15, as the *Goal* gives. No walk in the running product was made here. The behaviour without the switch is meant to be unchanged and is held by the tests above.

## Choices and adaptations

- **`src/browser/sim/tutorial.ts`, outside *Change* (adaptation, small mismatch).** `sendPlayer`, the view's only manual send, assumed `send` always starts a run. With a refused send and the first-run window not yet shown, it built a game state whose `run` was `{ pausedForTutorial: true }`. It now returns what `send` returned when the state is unchanged. Rejected: leaving it to a later slice; the plan names `tutorial.ts` in none of the passages given to me, and the broken state is one this slice creates.
- **„Restart” counts the chest as it stands, not as it will be after the map run ends.** A thing of the gear in a slot changed during the run goes to the chest at „Restart” (`teamAtRunStop`) and is not counted, by „the things in the map run under way are not in the chest and do not count”. Rejected: counting the chest after the stop. Cost if wrong: one line in `restart`; „Restart” refuses in a case where the entry would have found the thing.
- **The height at „Restart”** is that of the run's traits and of the gear the next run starts with (after the stop), the same one `startRun` cuts by. Rejected: the gear the team holds before the stop, which would give a komplet other than the entry's.
- **`tripKomplet` and `tripMissing` take `height`, not the character,** as `sendTake` and `tripEntryCut` do. Rejected: a character argument. Cost if wrong: a signature for Slices 5, 13 and 15 to change.
- **One item in two positions:** the chest is shared between them in list order, and each short position is its own row of the answer (the same item can stand twice). The game accepts no such list (D-181).
- No invariant test changed. No size move: `game.ts` stays under the file threshold.

## For later slices

- `send` and `restart` can now return the very state with no event. `maps-entry.ts` and `run-entry.ts` handle that without a fault (read, not walked); `balance/` sends no program with the switch.
- Settlements row 2 (no reservation, the team's order) belongs to the check in each minute, which this slice does not make; nothing here reserves a thing.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method names them.
- `src/browser/sim/tutorial.ts`, `view/run-entry.ts`, `view/clock.ts`, `view/maps-entry.ts`: callers of `send` and `restart`.
- `src/browser/sim/camp-state.ts` `leftCamp`, `gear.ts` `teamAtRunStop` and `teamAtRunEnd`: whether a send or a „Restart” changes the chest before the cut.
- `src/browser/sim/character.ts` `backpackCap`, `data/items.ts`, `data/maps.ts`, `tests/sim/kept-out-items.test.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/program-fixture.mjs`: data and fixtures for the tests.
- `tests/quality/eslint-size-rules.mjs`: the thresholds, since `game.ts` is long.

## Working copies

`.runs/executor-4/` held one probe script; it and the directory are removed. Two temporary files directly in `.runs/` of the worktree (an edit script, a test log) are removed too.

## Other places that state what changed

Searched the files git tracks, without `.the-way` and `foundations/`, for `komplet`, `sendPlayer` and `every start`. Changed: the comments of `send` and `restart` in `game.ts` and of `sendPlayer` in `tutorial.ts`. The hits elsewhere (`view/send-lines.ts`, `view/team-lines.ts`, `sim/types.ts`, the coding guidelines of the saved game) still hold; none needs a change. No code was taken over, so no repeat to merge; `entryCap` was split out of `sendTake` and both cuts use it.

**Unread material:** the plan's rows 1 and 11 of *Foundation entries* and the settlement rows, read as the handoff copies them; every passage of *Read* was read.

**Searches not found or unclear:** none.
