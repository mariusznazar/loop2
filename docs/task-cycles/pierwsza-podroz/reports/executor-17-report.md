# Slice 17 — A journey has its chronicle

**Status:** done with concerns

Concerns (for the slices that follow and for the foundation, none is a failing check):

1. `createChronicle(state, outing = "mapRun")`. Slice 22 has to create the journey's memory with `"journey"` and feed both memories every result as `record(result, before, act)`. `game-view.ts` is not in this slice's *Change* and still creates and feeds the map run's memory alone.
2. An event names no outing, so `ofJourney` in `chronicle.ts` decides by the two states: a state that shows the journey in the place of the map run, or `journey` changed with `run` the same object. It takes whole game states (`startJourney`, `inJourney`, `passJourneyTime`) and shown states (`journeyShown`) alike. A result that changed both `run` and `journey` would count as the map run's; no function of the simulation gives one today. Slice 21 (the clock, the journey store) must not join a map result and a journey result into one.
3. Three *Verification* sentences are no longer true (see "Other places").

## Files and commit

Commit `4519841b4` on the slice's branch, not pushed.

| File | + | - |
|---|---|---|
| `src/browser/view/chronicle.ts` | 67 | 21 |
| `src/browser/view/chronicle-entries.ts` | 28 | 15 |
| `src/browser/view/tabs-area.tsx` | 18 | 11 |
| `tests/view/journey-chronicle.test.mjs` | 221 | 0 |

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/journey-chronicle.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/chronicle.test.mjs` | 0 | 33 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 19 pass |
| `npm test -- tests/view/tabs-area.test.mjs` | 0 | 18 pass |
| the journey test with the outing filter and the streak guard removed for one run | 1 | 4 fail, 4 pass |
| the journey test after the restore | 0 | pass |
| `npx eslint` on the four files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | not read (piped through `grep`) | "0 functions and files over a threshold in 1403 files" |
| `npx prettier --check` on the four files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

- The tests were written after the code, not before it. The break run above shows what they catch for the outing filter and the streak guard; the other cases were not seen failing. No invariant's test is in this slice.
- Not run: the whole `npm test`, `tests/view`, `tests/sim` and `tests/quality` (the handoff's limits). The other test files that use `createChronicle` (`chronicle-loot`, `chronicle-picks`, `chronicle-fed`, `run-screen*` and others) are outside *Checks* and were not run; the CI run covers them. I read the `{ run: null }` state of `chronicle-loot.test.mjs` against the new code and expect no failure.
- No long check and no long measurement.

## Own-work check

The requirement most likely to be missed: "each takes only the events of its own, so the two chronicles stay apart". Check: one test feeds both memories with the real results of `send`, `startJourney`, `advanceMinutes`, `advanceJourney` and two acts through `inJourney`, with a map run of the other character going on. It passes, and fails with the filter removed. Not covered: the shape of the results Slice 21's store will give, which does not exist yet (concern 2).

## Walk and screen

- The change alters nothing a user can reach today: no screen shows a journey before Slice 22, and the map run's chronicle behaves as before (its existing tests pass). So there is no walk here.
- Left to Slice 25: the journey's chronicle in the running game (its start and „Restart”, the entry of the return and of a death, no streak entry, the row of filters without „Passa”, the chronicle after a load, apart from that of the map run).
- Screenshot and the look of the filter row without „Passa”: unchecked, since no screen draws it yet. Only the test on jsdom reads the six buttons. No browser was opened.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The outing is a second parameter with the default `"mapRun"` | A required parameter: `game-view.ts` and about 20 test files outside *Change* would change | Low, one argument |
| `Chronicle.outing` is what the row of filters reads | Reading it from the state the area draws: two sources of one fact | Low |
| The outing of a result is read from the states (concern 2) | A mark on each event, or the caller naming the outing: the events are the simulation's, outside *Change*, and the caller would have to sort the results itself | The rule has to be revisited if one result ever holds both |
| A journey's memory drops any entry of the kind `streak` in `add` | Relying on the simulation to send no `streakLost` for a journey | None to the player |
| The entry of the return is of the kind `world`, role `positive`, as „Teraz” colours it | Role `text`: D-344 says "in the words of „Teraz”" and names no role for this entry | Low, one word |

No move ahead of the size threshold: `createChronicle` was at 175 lines of code and stays under 200.

## Rows of the handoff

Rows 16 and 17 came with their words; none was missing.

## Reach beyond the dispatch

- `plan.md`: a search for "chronicle" and the journey store, then the sections of Slices 21 and 22 (lines 675-741) and the *Goal* lines of Slices 2 and 3 that the search printed, to learn which results will reach `record`.
- `src/browser/sim/outing.ts`, `journey.ts` and passages of `run.ts`, `now-next.ts`, `camp-state.ts`, `programs.ts`; `now-lines.ts`, `archetype-words.ts`, `discovery-band-text.ts`, `game-view.ts`; `tests/sim/journey-fixture.mjs`, `tests/sim/outing.test.mjs`: the signatures and states the code and the test use.
- `foundations/decisions.md`: D-425 (the size threshold), the start of D-343 and its *Verification*, and the lines a search for "journey" with "chronicle", "filter" and "Passa" gave.

## Other places that state what changed

Searched with `rg -U` over the tracked files outside `.the-way` and `tests/`: `seven\s+(filter|buttons)`, `chronicle\s+of\s+a\s+journey`, `createChronicle\(`; and `journey` lines of `foundations/decisions.md` for "chronicle", "filter", "Passa".

Changed, all inside *Change*: the header and function comments of `chronicle.ts`, `chronicle-entries.ts` and `tabs-area.tsx`.

Named only, outside my *Change*:

- `foundations/decisions.md:14676` (D-338, *Verification*): "No invariant and no test checks the chronicle of a journey." `tests/view/journey-chronicle.test.mjs` now checks it, with a `decision:` line.
- `foundations/decisions.md:14705` (D-339, *Verification*): "No invariant and no test checks where the chronicle of a journey lives or what of it stands after a load." The load is now tested; that it stays out of the save is not.
- `foundations/decisions.md`, D-344 *Verification*: "No invariant and no test checks the entry of a return." It is tested now.
- `foundations/decisions.md:14882-14884` (D-343): lists the seven filter buttons. I found no sentence of a decision that says a journey's row has no „Passa”; the plan states it (its table of choices, and this slice's *Goal*). The foundation may need it.

No code was taken over from elsewhere, so there is no repeat to merge.

## Working copies

`.runs/slice-17/.runs/executor-17/` (under the task worktree's `.runs/`): an edit script, test logs and a backup of `chronicle.ts` for the break run. Removed.

## Unread material

none

## Searches not found or unclear

none
