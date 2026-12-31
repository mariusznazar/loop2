# Report — executor of Slice 11

**Status:** done

**Commit:** `ecea58770` feat: :sparkles: hold a generator of the dressing in a map run and at the camp (base `9c3e1366e`). Not pushed.

## Files (added / removed)

- `src/browser/sim/types.ts` 7/0, `run.ts` 2/0, `camp-state.ts` 1/0, `landing.ts` 1/0, `camp-landing.ts` 2/0, `saved-game.ts` 4/0
- `tests/sim/saved-game-fixture.mjs` 6 lines and one comment line, `carried-fields-fixture.mjs` 2/0
- Outside the *Change*, adapted (small mismatch: their hand-made version 48 entries must hold the new field): `tests/sim/camp-fixture.mjs` 1/0, `reset-scope.test.mjs` 1/0, `saved-game-camp.test.mjs` 12/1, `saved-game-dish.test.mjs` 3/0. The last two also assert that a fresh camp entry and a new map run start `dressingRandom` from the stream `dressing`.

## Checks

- Written first, on the base code with the new numbers in the full document: `npm test -- tests/sim/saved-game.test.mjs` exit 1 (the current-version documents are refused by the base reader).
- After the change, `npm test -- tests/sim/<name>.test.mjs`, one file at a time through the heavy queue, all exit 0: random 21, carried-fields 2, carried-fields-47 1, saved-game 107, saved-game-camp 16, camp-landing 17, loop 47, saved-game-dish 15, reset-scope 10, camp-cooking 19 (pass counts, 0 failures).
- `npx tsc --noEmit -p tsconfig.sim.json` 0, `-p tsconfig.browser.json` 0; `npx eslint` on the changed files 0; `prettier --check` 0; `foundation_check.py` 0.
- After the test run only the one comment line of `saved-game-fixture.mjs` changed; Prettier was rerun on that file (0), the tests were not.
- One first start of the check batch ended with exit 127 because my script's directory did not exist yet; no test ran in it. Rerun as above.
- Not run: the full gate (the handoff forbids it).

## Own-work check

Requirement most likely unmet: "a game carried from an older version starts it as it starts the generator of the cooking", and the camp landing carrying the value through. A one-off probe: `carriedSave` of `DOCUMENT_OF_47` gave 3 camp entries, each with `dressingRandom === streamState(seed, "dressing")`; `campLanded` of an ended meal kept `dressingRandom` 1234. Both held. No change to `carried-save.ts` was needed, since it takes entries from `campCharacterOf`.

Limit: nothing draws from the generator before Slice 13, and both landings spread the previous entry or run, so no test catches a landing that only stops passing `dressingRandom`; the type check catches the missing field.

## Walk

The change alters no behaviour a user sees: it adds a state that nothing draws from yet.

## Foundation

No `decision:` line added. D-1312's *Verification* gives the whole decision as unchecked, and its sentence on the own generator concerns the draw, which this slice does not make.

## Other places that state what changed

Searched `cookingRandom`, and with line breaks allowed "stream of cooking", "generator of (the) cooking", "generator of (the) dressing".

- Changed: the comment over the full document in `tests/sim/saved-game-fixture.mjs` (names the cooking's and the dressing's generators).
- Only named, outside the *Change*: `tests/sim/saved-game.test.mjs:113` says the full document holds "the stream of cooking of each"; it now holds that of dressing too.
- Still true, left: `src/browser/sim/carried-save.ts:436` ("the camp seed with its generators (the stream of cooking among them)").

No code was taken over that would need a merge.

## Beyond the dispatch

- Read `src/browser/sim/random.ts`, the passages of `run.ts`, `carried-save.ts`, and D-1312 in `foundations/decisions.md`, to see how the value is carried and whether an entry's sentence is now held.

## Working copies

`.runs/executor-11/` (check script, logs, probe) was removed. The first red log was written to `.runs/executor-11-red.log`, moved into that directory and removed with it.

## Unread material

`tests/sim/saved-game-fixture.mjs` was not read at the two whole ranges of *Read*; I read parts of them and edited by search.

## Searches not found or unclear

none
