done

# Slice 13 report: the end-of-run window, the body row and the gear's words above their limits

## Status

done. Commit `ece89648` on `task/odrzucony-zapis-bez-utraty`, on top of the slice base `5629b0d9`.

## Files changed

| File | Lines changed (added / removed) |
|---|---|
| `src/browser/view/end-window-lines.ts` | 2 / 1 |
| `src/browser/view/body-row.ts` | 2 / 1 |
| `src/browser/view/gear-lines.ts` | 11 / 4 |
| `tests/view/over-limit-lines.test.mjs` | 80 / 9 |

Total: 95 added, 15 removed. No file of the foundation, no invariant and no decision changed.

## What changed

- `end-window-lines.ts`, `endCostLine`: the uses left after a death is `Math.max(BALANCE.resurrectionUses - settlement.usesSpent, 0)`. Before, 5 spent of 3 read "-2 z 3".
- `body-row.ts`, `bodyNumbers`: nature energy is written as `whole(Math.min(natureEnergy, BALANCE.natureEnergy.max))`. Before, 150 of a cap of 100 read "150". The bar already clamped through `percent`, so it was not changed.
- `gear-lines.ts`: a new helper `leftOf(piece)` returns `Math.max(wearLimit(piece) - piece.wear, 0)`. Both `nameAndLeft` (the pocket badge of a tool, through `usesWords`) and `pieceNumbers` (every kind kept piece by piece) use it. Before, a club worn to 23 of 22 blows read "-1/22 ciosów".
- `tests/view/over-limit-lines.test.mjs`: three new cases, written first and seen failing (see the checks). Their expected values are written out: 0 of 3 uses, nature energy 100 and bar 100 %, `0/22 ciosów, 14 obrażeń`, `0/30 użyć, 4 min szybciej`, and the pocket badge `toporek pod ręką (Toporek — 0/30 użyć)`. The file header now names the four files it covers. The existing three cases are unchanged.

## Checks

Each command ran from the worktree root. `npm test -- <file>` builds, then runs that one file.

1. **Written first, seen failing (before the fix):** `npm test -- tests/view/over-limit-lines.test.mjs`, exit 1. Three of the new cases failed for the expected reasons: the end line gave `-2 z 3` (expected `0 z 3`), the nature energy number gave `150` (expected `100`), and `pieceNumbers` gave `-1/22 ciosów, 14 obrażeń` (expected `0/22 ciosów, 14 obrażeń`). The log is in the working copy directory, removed below.
2. `npm test -- tests/view/over-limit-lines.test.mjs`, exit 0, 6 of 6 pass, after the fix.
3. `npm test -- tests/view/end-window-lines.test.mjs`, exit 0, 12 of 12 pass.
4. `npm test -- tests/view/body-row.test.mjs`, exit 0, 25 of 25 pass.
5. Not in the handoff, run because they assert the same end-window line with normal values: `npm test -- tests/view/end-window.test.mjs`, exit 0, 17 of 17 pass; `npm test -- tests/view/end-window-game.test.mjs`, exit 0, 27 of 27 pass.
6. `npx prettier --check` on the four files, exit 1 at first: the test file's imports were wrapped differently. `npx prettier --write` on that file re-wrapped the two import blocks only. Re-check after that, exit 0.
7. `npx eslint` on the four files, exit 0 (both before and after the prettier rewrap).
8. `python -B .the-way/elements/common/foundation_check.py`, exit 1, 4 errors, none caused by this slice:
   - `tests/account-storage.test.mjs:1569`, `:1686`, `:1774` and `tests/http.test.mjs:4619`: "the quotation stands in no binding sentence of `D-399`". The handoff names these as owned by Slices 14 and 15.
   - `foundations/invariants.md:1378`: `previous-save-slot` reads `test`, and its sentence changed while no file citing it changed. This is the item the foundation report lists for the request. My four files cite neither D-399 nor `previous-save-slot`, and I did not touch `foundations/`.
   - The D-386 quote errors in `tests/sim/team.test.mjs` and the missing citation of `over-limit-game-state` no longer appear in this run.
9. Not run: `npm test` without a file (the full gate, held back by the cycle), and `python -B .the-way/instruction-files/check_instructions.py` (not part of the focused checks).

## Own-work check

Requirement (`task.md` row 2, D-386): a game state above a limit of the data reads as full or exhausted, with no negative number and no value outside its range, in the end window's uses left, nature energy, and the words of a piece worn past its limit.

Check: the three new cases above, each run on the base first and then after the fix. Mutation reasoning: removing the `Math.max` in `end-window-lines.ts` fails the first case; removing the `Math.min` in `bodyNumbers` fails the nature energy case; removing the clamp in `leftOf` fails both the `pieceNumbers`/`pieceWords` case and the pocket badge case, since the badge goes through `nameAndLeft` and `leftOf`.

Gaps, unprotected by a test:
- The `clothing` and `shield` branches of `pieceNumbers` share `leftOf`, but no test sends a clothing or shield piece above its limit. The weapon kept piece by piece (club) and the tool (stone hatchet) are covered.
- The end-window line for a usesSpent far above the limit reads 0 through the same clamp. The 5-of-3 case covers it.

## Choices

- **Lower clamp on nature energy, rejected.** I first clamped below zero as well (`Math.max(natureEnergy, 0)`), then removed it. The handoff's scope is states above a limit, and no test covered the below-zero clamp. The cost if below-zero values reach the screen: a negative number under the body row. Nothing in the slice's requirement or the data tells whether the load can admit one; I did not check that.
- **Helper `leftOf` instead of an inline `Math.max` in two places.** The two places (`nameAndLeft` and `pieceNumbers`) computed the same expression. One helper keeps the clamp in one place. The cost: one small function.
- **Clamp in `end-window-lines.ts` inline, not via the simulation.** `src/browser/sim/game.ts:139` already clamps the same count with `Math.max(0, BALANCE.resurrectionUses - spent)`. I wrote the view's clamp in the view, since the slice's *Change* names only the view files. Both now agree.

## Other places that state what changed

Search: for the expressions of the three defects, `resurrectionUses -`, `limit - piece.wear`, `wearLimit(piece) - piece.wear`, `natureEnergy: whole`, `natureEnergy.max`, over `src`, `tests`, `balance` and `scripts`, excluding `dist`. The hits:
- `src/browser/sim/game.ts:139`: `usesLeft: Math.max(0, BALANCE.resurrectionUses - spent)`. Already clamped at zero, not changed. The view now matches it.
- `src/browser/sim/body.ts:37`: returns `BALANCE.natureEnergy.max`, not changed.
- `src/browser/view/body-row.ts:256`: the nature energy bar, `bar(natureEnergy, BALANCE.natureEnergy.max)`, already clamped by `percent`, not changed.

Search for the text "zostały użycia" and "Po tej śmierci": the end line's wording appears in `end-window-lines.ts` (unchanged text) and in the test files `end-window-lines.test.mjs`, `end-window.test.mjs` and `end-window-game.test.mjs`. Only the three over-limit values changed, and none of those test files asserts an over-limit value, so none of them states the old behaviour.

No place outside the slice's *Change* was changed. No documentation states the old behaviour.

**Code taken over or merged:** none. `leftOf` is new, not copied from elsewhere.

**Defects left uncorrected:** none found in the four files beyond the three fixed.

## Walk

The walk does not apply. The changed text shows only for a loaded save above a data limit, which normal play does not reach. I did not run the game in a browser, as the handoff's Walk (WAY-406) asks. I read `.the-way/task-cycle/change/walkthrough.md` before judging this.

## Working copies

- `.runs/executor-13/`: red and green test logs, a copy of the test file before prettier (`before-prettier.mjs`), the foundation check output. Removed after this report was written, as the working-copies rule asks.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1 to 400 (roles, the token rule, contrast, shared-control states). Lines 401 to 1762 (the rest of the styling rules) I did not read. My change is TypeScript logic with no colour, length or font, so no rule in the part I did not read applies to it.
- `foundations/decisions.md` D-386: read the decision's own text and its verification lines. Its relations and origin I did not read.
- `foundations/invariants.md` `over-limit-game-state`: read the entry (lines 1508 to 1516).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md`: searched for D-386 and the invariant name, did not read whole.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`: read line 31 (the To do line) only, through the handoff's passage and the slice's section.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`: read whole.
- `src/browser/AGENTS.md`: read whole (it points to the styleguide and is short).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`: read whole.
- `tests/view/end-window-lines.test.mjs` and `tests/view/body-row.test.mjs`: read the first 120 lines each, as the slice names. I did not read the rest of these files, though I ran them.

## Searches not found or unclear

- None that changed the outcome. The `Math.max` in `sim/game.ts:139` was unclear as to whether the load admits a count above the data: the same question arises for nature energy below zero (see Choices). I did not check the load.
