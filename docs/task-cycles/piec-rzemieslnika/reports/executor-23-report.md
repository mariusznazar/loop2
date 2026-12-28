# Report: executor of slice 23

**Status:** done with concerns

Concerns: the explanation of temperature got wording that no decision gives, and `status-row.ts` and `types.ts` of the slice's *Change* needed no change (see Adaptations and Choices).

## Files and commits

Commit 79a679fc (base ef7e51f5).

| File | Added | Removed |
| --- | --- | --- |
| balance/trace.mjs | 6 | 3 |
| src/browser/sim/run.ts | 23 | 18 |
| src/browser/view/body-row.ts | 18 | 3 |
| src/browser/view/chronicle-entries.ts | 11 | 2 |
| tests/balance/trace.test.mjs (outside *Change*) | 39 | 0 |
| tests/view/furnace-status.test.mjs (new) | 103 | 0 |

What it does: a new event `furnaceExtinguished` from the world step, in combat minutes too; the chronicle writes „Piec wygasł” (kind `world`, role `text`); the trace writes `furnace out`; on the furnace's tile the explanation of temperature reads „…, a ognisko podnosi ją o 0,5 °C na minutę, piec o 0,5 °C na minutę, najwyżej do 37 °C.”. The note „przy ogniu” and the warming frame already showed the furnace's warmth, through `warmthAt`.

## Checks

Written first, before the code:

- `npm test -- tests/view/furnace-status.test.mjs`: failed on assertions (no line for a furnace going out, also in an encounter; the explanation named the campfire alone). The exit code was not captured, the output was piped. After the code: exit 0, 6 of 6.
- `npm test -- tests/balance/trace.test.mjs`: the new case failed (0 lines `furnace out` against 1, furnace lit at minute 15). Exit code not captured, same reason. After the code: exit 0, 5 of 5.

After the code, each `npm test -- <file>`, exit 0:

- tests/view/chronicle-entries.test.mjs (19)
- tests/view/status-row.test.mjs (20)
- tests/view/body-row.test.mjs (26)
- tests/view/body-row-explanation.test.mjs (10)
- tests/view/body-row-warm-clothing.test.mjs (7)
- tests/view/body-row-clothing.test.mjs (6)
- tests/view/chronicle.test.mjs (33)
- tests/sim/furnace.test.mjs (8)
- tests/sim/campfire.test.mjs (36)

Also: `node tests/quality/eslint-size-rules.mjs .` (0 over a threshold), `python -B .the-way/elements/common/foundation_check.py` (0 errors), `npx eslint` on the changed files (no output), `npx prettier --check` (clean).

Not run: the full gate (the cycle's run); `tests/quality` and `tests/invariants` as a whole; mutation (the reviewer's). No command ran near 15 minutes.

## Own-work check

Requirement judged most at risk: "the strip of the body shows the furnace's warmth where it shows the campfire's" beyond the explanation, that is the note and the frame by a burning furnace. Check: a case in `furnace-status.test.mjs` asserting „przy ogniu” and `warming` from `bodyRowCells`. It passed at its first run, the behaviour being there already; it was not seen failing.

## Walk

No walk: the slice's *Goal* leaves it to slice 27 (no map holds a furnace before it), requirements To do, item 3. Left to slice 27: the chronicle line, the explanation on the furnace's tile, the note and the frame.

## Adaptations of the plan

- `status-row.ts` shows neither the minutes nor the warmth of any campfire (it holds the clock, the requirements, the pause and the discovery text, which names the furnace already), so it is unchanged. The furnace's minutes on its tile already stand in `tile-list.ts` („piec — płonie, zostało N min”), from an earlier slice. The body row shows no campfire minutes either. If the plan meant another place for the minutes, this is the gap to check.
- `GameEvent` lives in `run.ts`, not `types.ts`; `types.ts` is unchanged.

## Choices

- Wording of the explanation: the furnace is added as „, piec o 0,5 °C na minutę” to the campfire's sentence, only where the character stands on the furnace's tile, burning or cold (the campfire's sentence does not depend on a campfire either). Rejected: naming it on every tile of a map with a furnace (it warms only its own tile); a separate sentence; „każde” for both (would assume equal numbers). Cost if wrong: one string and two test expectations. No decision holds the words: D-450 names only the campfire's sentence.
- Event order: campfires first, then the furnace, in one function `extinguishedEvents`. Rejected: a second function called at both places.
- The trace's per-line `fire=[…]` column still lists campfires alone; the slice asks for the going out, not for the furnace's minutes there. Cost if wrong: one line in `lineOf`.
- The trace case stands in `tests/balance/trace.test.mjs`, outside *Change* (a view test would reach into the balance instrument). It puts a furnace on `MAPS.forestGlade` for the case and removes it in `finally`.

## Beyond the dispatch

- `foundations/decisions.md` D-344, D-348, D-425, D-450, D-994, by search: the words, the role and the event of the furnace going out, the size rule, the explanation's text.
- `sim/world.ts`, `sim/body.ts` (`needNotes`), `view/tile-list.ts`, `body-row-cells.tsx`, `balance/engine.mjs`, `map-rows-orders.ts`, `data/maps.ts`, `data/actions.ts`, `tests/sim/furnace.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `reference-programs.mjs`: how the warmth is read, and how to build the test cases.

## Working copies

None. `.runs/executor-23/` was not created. Two temporary files (`.runs/tmp23.py`, `.runs/tmp23.log`) stood in the worktree's `.runs/` and were removed.

## Other places that state what changed

Searched `campfires going out`, `campfire that went out`, `fire out`, `wygasło`, `campfireExtinguished`, `podnosi ją`, `extinguishedEvents` over tracked files outside `.the-way` and `assets` (the last search left out `tests/` and `foundations/decisions.md` from its output).

- Changed, in *Change*: the header comment of `balance/trace.mjs`; the doc comments of `extinguishedEvents` and `minuteBeforePick` in `run.ts`; of `eventEntry` in `chronicle-entries.ts`; of `bodyExplanation` in `body-row.ts`.
- Nothing else named: the other hits are the code of the campfire's own event.
- Repeats of taken-over code: none merged; the furnace's case of `eventEntry` repeats the shape of its neighbour with its own words.

**Unread material:** none.

**Searches not found or unclear:** where the "status" shows the campfire's minutes and warmth: not found (see Adaptations).

## Problems observed

- `balance/engine.mjs` `fullUnderstanding()` lists `CAMPFIRE.id` among the items and not `FURNACE.id`. Seen by reading; its effect on a measurement was not checked. The new trace case lights the furnace all the same.
