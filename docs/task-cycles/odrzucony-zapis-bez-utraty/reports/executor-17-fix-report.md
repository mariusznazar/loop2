Status: done

# Slice 17 — fix of the review's findings (I-1 and the reviewer's Minor items)

## Commit

- `4fef4e57` fix: :bug: let the saver report whether its mark of the first save after a refused load is still pending, so a save answered no session before any stored save keeps it, and add the D-206 decision lines to the saver's tests (range from `a1d1e44e`; files `src/browser/view/game-saver.ts` +6, `tests/view/game-saver.test.mjs` +45/-1).

## What changed

- I-1 (blocking), the recommended fix (a): `GameSaver` gained `marked(): boolean`, beside `revision()`, returning whether the requests still carry the mark. It is true from a marked saver's creation until a save is answered `saved`; a halt by `signed-out`, `conflict` or `outdated` leaves it as it was. The page can now read the pending mark; Slice 18 carries it through `keep()`, Slice 19 uses it, as the orchestrator's ruling says.
- Test first: the case "the mark stays pending after a save answered no session before any stored save, and a stored save ends it" was written with a stub `marked: () => false` in place, and run: it failed on its own assertion ("no save stored: still pending"); then the real accessor was written, and it passes.
- Minor 3 (no test that the mark stays after a save refused as too large): added in a few lines as "a save refused as too large keeps the mark until a save is answered saved"; it checks the retry is marked and `marked()` stays true until `saved`. With the stub it failed, as expected; with the accessor it passes.
- Reviewer's suggestion, D-206 decision lines: added `// decision: D-206 "The browser marks the first save after every refused load — …"` (the full sentence from `foundations/decisions.md:3961`) to cases 1, 2, 3 and to the two new cases.
- Reviewer's suggestion, case 4 quote: shortened to the clause the saver can break, `// decision: D-204 "The body of the first save after a refused load (D-206) holds as well the field `afterRefusedLoad` with the value `true`"`. The foundation check accepted it (it is a sentence beginning, and the check passes).

## Own-work check (section 3)

- Requirement (I-1): a game built after a refused load keeps the mark pending while its first save is answered no session and nothing is stored; it is ended only by a `saved` answer. Check: the new case with two halves (signed-out with no stored save keeps `marked()` true; saved sets it false), and the too-large case. Result: red on the stub for the right reason, green with the accessor.
- Mutation reasoned, not run: if `marked` were cleared on `signed-out`, the first half of the new case fails; if the accessor returned a constant, the first and second halves fail.
- Checks run after the change:
  - `npm test -- tests/view/game-saver.test.mjs`: exit 0, tests 31, pass 31, fail 0 (red before the accessor: exit 1, 2 failing as above).
  - `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
  - `npx prettier --check src/browser/view/game-saver.ts tests/view/game-saver.test.mjs`: exit 0.
- Rerun pair: none needed; no check failed and then passed on rerun.

## Other places that state what changed

- Searched for `marked` / `afterRefusedLoad` in the saver's consumers: none in the repository yet, since the wiring is Slices 18 and 19. The saver's own doc comment on the `GameSaver` type now states `marked()`. Nothing outside my files changed. Result: none beyond the files I changed.
- The plan's Slice 19 passage ("wherever the load refused (`start.refused !== null`)", `plan.md:638-639`) is the orchestrator's to amend; I did not touch the plan.

## Defects left uncorrected

- None in my change. Not done by design: the wiring of `marked()` into `keep()` (`state-store.ts`) and into the game build (`app.ts`) belongs to Slices 18 and 19, which the orchestrator's ruling assigns; the review's alternative (b), deriving the mark in `keep()` from `revision`, was not taken.

## Unread material

- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-17-report.md`: not read by me; the findings file the orchestrator named was read whole and is the basis of this fix.
- The rest of what the previous report listed as unread (the styleguide lines 1216-1763, D-209 Verification, the foundation report beyond my lines) remains unread; none was needed for this fix.

## Searches not found or unclear

- None new. The wording of the fix's accessor name (`marked`) was my choice; the orchestrator said "e.g.", so `marked()` was judged to fit the saver's `revision()` accessor.

## Working copies

- None made. Scratch files were run logs in the session scratch directory and were deleted after use.
