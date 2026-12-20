Status: done

Commit: one commit after 34090e7c: `fix: :bug: let the points spent above what practice gave leave none to spend, and the uses of the resurrection spent above the data's number leave none`.

Files: `src/browser/sim/game.ts` (+4 -1: `resurrectionAt` gives `Math.max(0, uses - spent)`), `src/browser/sim/skills.ts` (+1 -1 and a doc sentence: `skillProgress` points `Math.max(0, reached - spent)`).

Already true, nothing changed: `buyBranch` (`costs[rank]` undefined refuses), blows (`wear.ts`) and nature energy (`body.ts`) - their cases passed before the change (per Slice 10). `tests/sim/over-limit.test.mjs` not changed. game.ts code lines stay far under 800 (+3).

Checks (exit code):
- before: `npm test -- tests/sim/over-limit.test.mjs` 3 failing (usesLeft -2, points -4), exit 1
- after: over-limit 8/8 pass, 0; death 33 pass, 0; weapon-wear 12 pass, 0; body 40 pass, 0; skills.test.mjs 27 pass, 0
- `npm test -- tests/quality/test_function_and_file_size.py` OK, 0
- `python -B .the-way/elements/common/foundation_check.py`: 4 errors, all expected (D-399 quotes in tests/account-storage.test.mjs, tests/http.test.mjs, and the previous-save-slot listing owned by Slices 14/15); none from this slice.

Own-work check: requirement "no negative or NaN value through the steps of play" - the over-limit test's every-limit-at-once case passes; removing either clamp makes it fail (seen before the change).

Other places that state what changed: searched `usesLeft` and `points` in src/browser; views (character-skills.ts, account-rules.ts etc.) only read the now-clamped values; none changed. Doc comment of skillProgress updated.
Unread material: the listed foundation entries (D-219, D-145, D-494, D-177, invariants) and guidelines were not read whole; the fix was fully determined by the failing assertions.
Searches not found or unclear: none
Working copies: none made.
