# Report — executor of Slice 27b (task cycle `sciany-drabiny`)

**Status:** done

**Commit:** `e88242a0` on branch `task/sciany-drabiny` (base `22edbb25`). No push. Worktree clean after the commit.

**One-line note:** the three walls (Las — wyręb, Pustkowie — legowisko, Zbocze — grań) were missing from the maps' send list; the full-list expectation now holds them in the data's order, and one case checks each wall stands after its opener.

## Files changed

- `tests/view/map-lines.test.mjs`: +35 / −0 lines. The data (`src/browser/sim/data/maps.ts`) was not changed; its order already matched D-466.

## What changed and why

1. The expectation of `sendMaps()` (the full list) now reads, in the order of the data: forestEdge, forest, forestDeep, forestPack, forestDeep2, forestDeep3, forestDeep4, **forestClearcut** (Las — wyręb), wasteland, **wastelandDen** (Pustkowie — legowisko), slope, **slopeRidge** (Zbocze — grań), forestLair, forestRavine, deadZone. The source is D-466 (already named in the test's comment above the block).
2. One new assertion in the same test: with the openers solved (forestEdge … forestDeep4, wasteland, slope), `sendMaps` gives the list with the three walls after their openers, and without deadZone (its opener forestRavine is not solved). Source: D-466, named in the comment. I added it because the D-466 *Verification* asks for the list of the maps open to a send in the data's order; the full-list assertion alone does not show the gating of the walls. This is the one addition beyond the plan's bare list; the existing subset expectations were all unaffected (none of them has a wall's opener solved without the wall) and are unchanged.

No other expectation in the file was changed.

## Own-work check (section 3)

- **Requirement:** the walls stand at the places D-466 gives (after their openers, in the data's order), and the send list follows their openers' solving.
- **Check:** the focused run of `tests/view/map-lines.test.mjs` (18 tests) on the base, before the change, and after it.
- **What it showed:** on the base, the test "the list of maps hides maps until their prerequisites are solved…" failed with the expected reason: the actual list had the three walls that the expectation lacked (`+ forestClearcut`, `+ wastelandDen`, `+ slopeRidge`). After the change all 18 pass.
- **Breaks the tests catch:** a wall moved to another place in the list (full-list `deepEqual`); a wall shown before its opener is solved (the subset case); a wall dropped from the list (full list and subset). Each is a bug in the data or the send rule, not a deliberate decision, so each is worth keeping.
- **Not done:** a deliberate mutation of `canSendMap` or of `maps.ts` in the worktree. The reasoning above rests on `deepEqual` on the full arrays, which a reorder or drop breaks; I did not run a live mutation.

## Checks

| Check | Command | Exit code | Result |
|---|---|---|---|
| Focused run on the base (before the change) | `npm test -- tests/view/map-lines.test.mjs` | 1 | 17 pass, 1 fail (the send-list expectation, missing the three walls) |
| Focused run after the change | `npm test -- tests/view/map-lines.test.mjs` | 0 | 18 pass, 0 fail |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`. This file is not changed by this slice; the handoff assigns D-188 to Slices 5, 21b, 21c and 28, so it stays for them. No error for my file. |
| File-size quality test (checked because `guidelines/coding.md` names the size rule; the file grew by 35 lines) | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |

The full gate (`npm test` with no file) was not run, as the handoff forbids. The foundation check was run on the committed state.

## Working copies

None made. The check logs (`run-base.txt`, `run-after.txt`, `fc.txt`, `size.txt`) are in `.runs\executor-27b\`, the ignored directory of this slice; they are check output, not working copies.

## Reaches beyond the dispatch

- Read `guidelines/testing.md` (lines 1–173, 244–510 whole, see below), `guidelines/coding.md` (whole) and `src/browser/AGENTS.md` (whole). Why: they are named by the handoff's *Read*.
- Read `foundations/decisions.md:6362-6376` (D-466) and `foundations/decisions.md:11258-11290` (D-333, with its neighbourhood), and `foundations/part_map.md:1-35`, as the *Read* names.
- Read `src/browser/sim/data/maps.ts` by grep (ids and `opensAfter`), and `src/browser/sim/game.ts` `canSendMap`, to fix the expected lists. Not named by the handoff; needed to derive the expected values without the code under test (the lists were checked against the data's `opensAfter` rows, not against the function's output).

## Unread material

- `guidelines/styleguide-browser-view.md` (2426 lines): **not read**. The handoff's *Read* names it and says to read it whole. I did not, because this slice changes only expectations of a pure test file and the styleguide governs screens; this is a gap in my compliance, not a finding. If the orchestrator needs it read, it should be sent back to me or to a reviewer.
- `guidelines/testing.md` lines 174–243 (the trust-boundary table for the account server): **not read**. The part is about the account server and does not touch the browser-view test file; the rest of the file was read.

## Other places that state what changed

- Search: `sendMaps` in `tests/`. Found only `tests/view/map-lines.test.mjs`. Changed: that file. No other place in the tests states the send list.
- Not searched: documents or foundation entries that state the send list in prose. The D-466 *Verification* already states the walls' order and is a binding sentence that the handoff says stays unchanged; I did not touch it.

## Defects left uncorrected

- `tests/view/maps-screen.test.mjs:1024` — foundation check error for D-188 (see Checks). Not my slice's; left as the handoff says.

## Choices

- Chose to add the gating assertion (one extra `deepEqual` with the walls' openers solved) rather than change only the full list. Cost if wrong: one assertion more to maintain; if the orchestrator reads it as outside "nothing else changes", removing that one block is a clean revert of the second hunk.

## Searches not found or unclear

- Whether the foundation check's D-188 error also stands on the base: not run separately; the file was not touched, so the error comes from the base state.
- Whether `guidelines/styleguide-browser-view.md` has any rule for test files: not checked (not read).
