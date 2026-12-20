Status: done

# Slice 12 — report of the executor (make-change)

**Commits:** `5629b0d9` (on `task/odrzucony-zapis-bez-utraty`, on top of the slice base `5a8f68aa`).

**Check in one line:** focused checks pass (`over-limit-lines` 3/3, `chest-lines` 3/3, `gear-lines` 4/4); `foundation_check.py` exits 1 with 4 errors, all expected and owned by later slices (D-399 quotes, `previous-save-slot`); the full gate was not run (held back by the handoff).

## Files changed

| File | Change |
|---|---|
| `src/browser/view/chest-lines.ts` | `chestShare` now `Math.min(pieceCount / chestCapacity, 1)`: a chest above its capacity reads as full. +3 −2 lines. |
| `src/browser/view/gear-lines.ts` | `wearWords` now `Math.max(blowLimit − wear, 0)`: a weapon counted in pieces worn past its limit reads 0 blows left. +3 −2 lines. Doc comment of `wearWords` extended. |
| `tests/view/over-limit-lines.test.mjs` | New file, 3 tests, +53 lines. |

Total: 3 files, 59 insertions, 4 deletions.

## Checks (command, exit code)

1. Test first, before the code change: `npm test -- tests/view/over-limit-lines.test.mjs`, **exit 1**. Two of three failed for the expected reason: the chest case gave `1.0166…` (61 / 60) where `1` was expected; the weapon case gave `'Patyk — -1/8 ciosów'` where `'Patyk — 0/8 ciosów'` was expected. The third test (the lines that already bear an over-limit state) passed, as the slice says it should.
2. After the change: `npm test -- tests/view/over-limit-lines.test.mjs`, **exit 0** (3 pass, 0 fail). Re-run after the foundation quote fix, **exit 0** (3 pass).
3. `npm test -- tests/view/chest-lines.test.mjs`, **exit 0** (3 pass).
4. `npm test -- tests/view/gear-lines.test.mjs`, **exit 0** (4 pass).
5. `python -B .the-way/elements/common/foundation_check.py`, **exit 1**, after my quote fix. The 4 errors that remain:
   - `tests/account-storage.test.mjs:1569`, `:1686`, `:1774` and `tests/http.test.mjs:4619`: "the quotation stands in no binding sentence of `D-399`" (Slices 14 and 15, expected by the handoff).
   - `foundations/invariants.md:1378`: `previous-save-slot` listed, no citing file changed (the foundation report names it; expected).
   - My first version had 3 errors of mine ("the quotation does not begin a sentence of `D-386`"). I fixed them by quoting the whole D-386 sentence that starts with "The simulation keeps the limits…". The `over-limit-game-state` missing-citation error is gone (Slice 10 wrote its test).
6. Own-work check (see below).

The test was red and green with the same file. The red run is the seen-failing run for the wear line and the chest line, which covers the "name the break" rule: removing the `Math.min` makes the chest case fail; removing the `Math.max` makes the weapon case fail (the red run showed both failing).

Not run: the full `npm test` (held back by the handoff); `check_instructions.py` (part of the one command, not in my slice).

## Own-work check

- **Requirement:** a state above a limit of the data (chest over capacity 60; a counted weapon worn past its blow limit) must not read as a negative number or an out-of-type value on the chest or gear lines; it reads as full or exhausted (D-386, sentence "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted.").
- **Check:** the new test file, with a red run before the code and a green run after. Its three tests cover: share above 1 clamped to 1 (61, 70 + 5, 1000); wear 9 and 20 on stick (limit 8) read `0/8`, in `wearWords` and `mainHandWords`; the lines that already bear such a state (chest tile count 61 shown as stored, weapon at 8 reads `0/8`) stay as they are.
- **Showed:** red before, green after; both breaks are caught.

## Choices

- **The clamp sits in the two view lines, not in the simulation.** Rejected: changing the simulation's limit check (Slices 10 and 11 hardened the simulation; the handoff keeps the view lines in this slice). Cost if wrong: none seen; the view shows "full" or "0 left" as D-386 asks.
- **The chest tile counts are not clamped.** The tile shows the stored count (61 over a limit of 60) — this line already bears the state, so the slice says it stays as it is, and the test says so.

## Outside the named scope (named, not changed)

- `src/browser/view/gear-lines.ts`, `nameAndLeft` (`limit - piece.wear`) and `pieceNumbers` (`wearLimit(piece) - piece.wear`, the `left` of a kept-piece item): the same defect (negative number for a piece worn past its own limit) on the same file. The handoff's Goal names only the blows left of a weapon counted in pieces, and the slice says "do not widen it", so I did not change them. Read from the code, not executed; a check would be `pieceWords` on a club piece with wear above its limit (for instance a club with wear 25 gives a count below zero). Unverified run.
- `src/browser/sim/trip.ts` (named in the task's *To do* 3, the `Math.min(BALANCE.chestCapacity - pieceCount…)` line): not in my *Change*; I did not change it and did not check it. The `freeRoom` function near line 20-22 already reads 0 for a chest at or above capacity.

## Other places that state what changed

- Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "chestShare|wearWords|mainHandWords"`, read the matches.
- Found: `guidelines/styleguide-browser-view.md:1593` describes the words of the wear ("„Patyk — 8/8 ciosów”… {n} to {limit} bez zużycia"). It states the form of the words, not the over-limit case, so it is still true. Not changed.
- Users of the changed functions: `src/browser/view/chest-grid.tsx:146` (`fillShare = chestShare(chest)`, the bar of the chest) and `src/browser/view/character-gear.tsx:130` (`mainHandWords`). Both take the clamped value; no change needed there, not run.
- Tests of the same functions: `tests/view/chest-lines.test.mjs:68-70` and `tests/view/gear-lines.test.mjs:36-42`; they stay green.
- No other file states the old clamp-less behaviour.

## Behaviour a user sees

The change alters the view only for a state above a limit, which normal play does not reach (handoff: Walk, WAY-406). No browser walk was run; no screen shows anything new in normal play.

## Reach beyond the dispatch

- Read `guidelines/styleguide-browser-view.md` only in part (lines 1-915 of 1763, see Unread material); the change does not touch a visible role or token.
- Searched the foundation report by grep for row 2 and read the D-386 entry in `foundations/decisions.md` (the sentence quoted by the test).

## Working copies

None made. Run logs were written to `.runs/` (ignored) and removed before the commit.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1-915 of 1763 read, the rest not read (the slice names the whole file; my change touches no visual rule, and the part I read is the rules index, roles and token rules).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`: lines 25-40 only (the *To do* list, item 3 is the one that names the lines); the rest not read.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: searched by grep for row 2 and `over-limit`, not read whole.
- `tests/view/chest-lines.test.mjs` and `tests/view/gear-lines.test.mjs`: read in part (the head of the chest file, the grep of the chest and gear function calls, the gear test's wear sample), not read whole.
- Not read at all: `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` and `fix.md` (no visible change), `reports/executor-5*`, `executor-6-report.md`, `executor-10-report.md`, `executor-11-report.md` (not named by the section).
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` and `.the-way/task-cycle/change/SKILL.md`, `slice.md`: read whole. The `browser-view` part's `guidelines/` file lists were read in the same pass.

## Searches not found or unclear

- `src/browser/sim/trip.ts`: the task's *To do* 3 names the line `BALANCE.chestCapacity - pieceCount(chest.pieces)` in `Math.min`; I did not confirm its current form, since it lies outside my *Change*.
- `nameAndLeft` / `pieceNumbers` in `gear-lines.ts`: a negative-number defect was read from the code; not confirmed by a run.
