# Findings — the red CI run on the head eda8663e of the request (4 of 4391 tests failed; `tests`, 4 min 45 s)

The run is https://github.com/mariusznazar/loop2/actions/runs/47617987482. No other test failed. The four, with the log's words:

1. `tests/balance/overlay.test.mjs:62`, „a changed number of a map reaches the map runs of the engine, and the restore brings the game's own run back”:
   `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 'death' !== 'solved'` at `tests/balance/overlay.test.mjs:64:10`.
2. `tests/view/body-row.test.mjs:43`, „an empty backpack reads „Plecak 0/15””: `TypeError: Cannot read properties of undefined (reading 'back')` at `backpackCap` (`character.js:21:33`) from `backpackText` (`body-row.js:221:65`), test line 44.
3. `tests/view/body-row.test.mjs:47`, „a backpack holding items reads its count, its cap and each held item in the data's order”: the same TypeError, test line 50.
4. `tests/view/body-row.test.mjs:59`, „the cap is the character's carrying capacity”: the same TypeError, test line 61.

Contradiction: no. The causes, to be established by the fix: the three body-row cases build a character with no `gear`, which `backpackCap` has read since Slice 6; the overlay case plays a map run on a seed or moment that the tuning of Slice 17 (the density of berries of Las) changed.
