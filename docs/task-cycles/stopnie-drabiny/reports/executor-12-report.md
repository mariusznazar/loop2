# Executor report: Slice 12 of `stopnie-drabiny` (the list of maps of the screen Mapy takes the new maps)

**Status:** done

**Worktree:** `the worktree's root` (branch `task/stopnie-drabiny`)
**Slice base:** `cd217a14`
**Commit:** `6f6bda94` (`test: :white_check_mark: expect the maps of the data with the rungs D-464 and D-465 in the list of maps of the screen Mapy, each solved set giving the rungs its maps open`)

## Files changed

- `tests/view/map-lines.test.mjs`: 23 lines added, 2 removed. Test file only; no product code, no screen, no data.

## Changes made

The one failing case, "the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list" (line 81), had expectations written for the 15 maps before the new rows. Each expectation was recomputed from the data's `opensAfter` values in `src/browser/sim/data/maps.ts` and the rule `canSendMap` in `src/browser/sim/game.ts:144` (a map is shown when its `opensAfter` is absent or solved). Only the sets that reach a new row changed:

1. `sendMaps()` with no argument: the full list is now all 29 maps in data order, the same order `tests/sim/data.test.mjs` (order test) holds. The rungs forestClearcut2, wastelandDen2, wasteland2, wasteland3, slopeRidge2, slopeRidge3, slope2, slope3, deadZone2, deadZone3, forestRavine2, forestRavine3, forestPack2, forestPack3 were added to the list.
2. Solved `[forestEdge, forest, forestDeep, forestPack]`: adds `forestPack2` (opened by `forestPack`), at the end after `forestRavine`. The comment now names Las — wataha II.
3. Solved through `forestDeep4`, `wasteland`, `slope` (the all-walls case): adds `wasteland2` (after `wastelandDen`), `slope2` (after `slopeRidge`) and `forestPack2` (after `forestRavine`). The comment now names the rungs Pustkowie II, Zbocze II and Las — wataha II.

Unchanged, and recomputed by hand to agree with the old expectations: `sendMaps([])`, `sendMaps(["forestEdge"])`, `sendMaps(["forestEdge","forest"])`, `sendMaps(["forestEdge","forest","forestDeep"])`, `sendMaps([... forestDeep2])`, and the set through `forestDeep3`. No assertion was removed, weakened or skipped. The other cases of the file name no list of data maps, so none changed.

Each changed expectation's cause is a new row of the data: forestPack2 (D-464/D-465, Las — wataha II), wasteland2 and wasteland3 (Pustkowie II, III), slope2 and slope3 (Zbocze II, III), and so on. Decisions cited: D-466 (order), D-149 (opening), D-464, D-465.

## Checks

| Check | Command | When | Exit code | Result |
|---|---|---|---|---|
| Failing run before the change | `npm test -- tests/view/map-lines.test.mjs` | before editing | 1 | 17 pass, 1 fail: the case at line 81, failing on its first assertion (`sendMaps()`: expected 15 maps, got 29). Log: `.runs/executor-12/run1.txt` |
| Focused check after the change | `npm test -- tests/view/map-lines.test.mjs` | after editing | 0 | 18 tests, 18 pass, 0 fail. Log: `.runs/executor-12/run2.txt` |
| Foundation check (the slice's second check) | `python -B .the-way/elements/common/foundation_check.py` | after editing, before the commit (the file was already tracked) | 0 | `0 errors`. Log: `.runs/executor-12/foundation.txt` |
| Format of the edited file (extra; the full gate runs it) | `npx prettier --check tests/view/map-lines.test.mjs` | after editing | 0 | All matched files use Prettier code style |

Time of each run: the focused test runs take seconds (the test runner reported 95.9 ms of test time; the wall time of `npm test` includes the build, not timed separately). No check ran long; no progression run was started (none is in this slice's checks).

Not run by me: the product's full gate (`npm test` with no file), held back for the orchestrator per the handoff. Not run: the other tests that name the new rows (`tests/sim/data.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/invariants/test_content_identifiers.py`, `tests/invariants/test_map_run_tiles.py`). They are outside this slice's checks; the handoff says the data test passes.

## Own-work check (section 3 of make-change)

- **Requirement most likely unmet:** the expected lists are a hand derivation; a wrong expectation would pass only if the code agrees with it, so the check is whether the code and my derivation agree independently.
- **Check written and run:** I derived each solved-set list by hand from the 29 `opensAfter` values, before the run. The focused run then passed 18 of 18, so the code agrees with the derivation for every set the case names (including the 29-map full list).
- **What it showed:** no mismatch. The first failing run showed the code's 29-map list, which matched the data test's order exactly.

## Mutation check in head

A broken `canSendMap` (for example, a map showing when its opener is unsolved) would fail the case's sets that exclude a map, since each set still names maps that must stay hidden (for example `forestLair` and `forestRavine` hidden until `forestPack` is solved). A wrong order in `maps.ts` would fail the first assertion, because the list is literal. A dropped rung would fail the full list. No assertion was added; none is needed for a test-only slice.

## Reads made beyond the handoff's named files (section 1 "reach" rule)

- `.the-way/task-cycle/change/SKILL.md` (whole), `.the-way/task-cycle/change/slice.md` (whole): the method, read as the handoff requires.
- `tests/sim/data.test.mjs:96-171` and `tests/view/map-lines.test.mjs` whole: the named passages.
- `src/browser/sim/game.ts:144-152` (`canSendMap`), `src/browser/view/map-lines.ts:17-22` (`sendMaps`): to read what the function does, since the expectations depend on it.
- `src/browser/sim/data/maps.ts`, the `opensAfter` lines only (via Grep): the openers of each map.
- `foundations/decisions.md:6135-6151` (D-149, whole) and `:6334-6393` (D-464, D-465, D-466, D-485): read as the handoff's ranges.
- No whole-file read of `src/browser/sim/data/maps.ts`; its rows were taken from the grep of `opensAfter` and the names in the handoff.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read. The slice alters no user-visible behaviour and no screen (test file only), so the method's conditions for reading them do not hold. Stated here, as the method asks.
- `foundations/decisions.md`, D-397 and D-388 (cited in the test's comments, not in my slice's read list): not read; the comments were kept as they stand.
- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md` and `guidelines/coding.md`: read whole, in chunks (the Read tool cut `testing.md` at line 172, then I read lines 173-509 in pieces; the styleguide's 2429 lines in nine pieces). Nothing skipped.
- `src/browser/AGENTS.md`: read whole (9 lines).

## Other places that state what changed

Search: `git grep` for `forestClearcut2` and `forestPack2` across the repo, excluding `dist/` and `.the-way/` (`rg` is not installed on this computer).

- Changed: `tests/view/map-lines.test.mjs`, the `sendMaps` expectations at lines ~87-112 (full list), ~124-137 (Las — wataha case), and ~174-210 (all-walls case). The comments above them were updated to name the rungs.
- Named, not changed and not run: `tests/sim/data.test.mjs` (order, openers, names; passes per the handoff), `tests/sim/catalog-maps.test.mjs` (lists `forestPack2` at lines 14 and 62), `tests/invariants/test_content_identifiers.py` (names of rungs at line 60 and 79), `tests/invariants/test_map_run_tiles.py` (rungs at lines 116 and 208, a list at 275). These are outside this slice's *Change*. I did not open `catalog-maps.test.mjs` to check whether its list is current.
- `src/browser/sim/data/maps.ts`: unchanged by this slice; it is the source of the openers used.

## Searches not found or unclear

- The handoff says `rg` is not installed; I used `git grep` for the search above.
- Unclear: whether `tests/sim/catalog-maps.test.mjs` already holds the full list of 29 maps or only part of it. Not in my slice; not read.

## Working copies

None made for a check. The directory `.runs/executor-12/` holds three logs (`run1.txt`, `run2.txt`, `foundation.txt`), which are evidence of the checks above and not working copies. They are under the ignored `.runs/`; kept for the orchestrator to read.

## Choices made

- Expectations were written out as literal lists, not computed from the data in the test, so the test stays independent of `sendMaps`.
- For the full-list assertion, I used the 29 ids in the order the data test gives (`tests/sim/data.test.mjs:141-170`), rather than the function's own output, so the expectation is independent.
- Comments in the two changed cases now name the new rungs (Las — wataha II, Pustkowie II, Zbocze II). Rejected: leaving the comments as they stood, since they would then describe a list that no longer matches. Cost if wrong: none; comments only.

## Defects left uncorrected

None observed in the lines I read.

## Problems as observed

None in the slice. The first Read of `guidelines/testing.md` was cut at line 172 by the tool's size cap; I read the rest in pieces, as the orchestrator's note asked.

## Handoff note

The commit hook (`rules-on-demand`) blocked the first commit call until the git rule file was read; it was then re-run with the same content. No change to the commit resulted.
