PASS 328f7fc8248574b3ca1a5526b2445df61f528290

Review of the fix, range `d22d69e56..328f7fc82`. Critical: 0. Important: 0. Minor: 0. Out of scope: 0.

## The findings of the findings file

1. **Fixed.** The fallback of the card's pick (D-1015). The new test sets the picked character in an earning loop and in the manual map run, with another character held for the team. It fails when the card falls back to the team's pick, and when the card stays empty.
   - **Contested part: withdrawn.** The author is right that my breakage „stays empty” changed nothing a player sees. It gave `null` in the first pass alone, and the hook's second pass in the same render turns `null` into the first character that takes a pick (`src/browser/view/card-pick.ts`). The same breakage on every pass fails the new test. The other breakage of the finding was sound, so the finding stood.
2. **Fixed.** Where and when a strip opens anew (D-1014). Each of these now fails a test: places kept at a change of the pick; places kept only at the return to „Cała drużyna”; the strip not remounted; no opening place where the character has no map left. The order of the rows and „Rozwiązana” at the character's own map are held too: its own maps put first in either list, or other words on the strip or in the list, each fail a test.
3. **Fixed.** The counters (D-325). The bar, the region's counter in „Postęp”, the tab counters and the counter of „Co daje” each fail the new test when broken.
4. **Fixed.** The long name. With the same probe, 60 letters with no space, the page at 360 px stays 360 px wide (532 px before) and no text runs over its frame. The same holds at 1280 px, and for the name „Kuba”.
5. **Fixed.** The styleguide names the button of the switch as the fourth place. Its numbers match the tokens in `src/browser/tokens.css:438-442`.
6. **Fixed.** The four comments cite D-1013 or D-1014, and so do the others of the same kind. The comments that still cite D-325 or D-331 speak of what those decide.

## What the fix itself changed

- In `src/`, comments and three CSS declarations only. The new tests cite the sentences they hold, and none passes by naming a thing it does not assert.
- **Notes, not findings.** Two breakages of mine leave the tests green. Clearing the stored places when the pressed button is already picked moves no strip in view. Sorting the rows only where the list is drawn escapes, since the test reads the order from the lines the view draws from.

## Declined to judge

none

## Checks run

Every run of tests or breakages went through `heavy.py`, which waits for 5 GB of free memory, in 2 processes. The breakage scripts also check the memory before each run.

- Build in the copy: exit 0, the same output as the worktree's `dist/browser`.
- `tests/view/maps-who.test.mjs`, unbroken: 12 pass, 0 fail.
- Breakages, each alone, against that file: 16 run, 14 seen, the 2 of the notes above unseen.
- `names.mjs` (the long-name probe, headless Chromium): exit 0, results above.
- All of `tests/view/*.test.mjs` in the copy: one file failed, `icons.test.mjs`, since the copy held no `README.md`. In the worktree that file passes, 58 of 58.
- `tests/quality`: function_and_file_size, quality_invariants, styleguide_length, guideline_tables: pass.
- `tests/invariants`: design_token_contrast, design_token_sources, browser_view_token_values, browser_view_focus_outline: pass.
- `eslint` on `src/browser/view` and the changed test, `prettier --check` on `src/browser` and the changed test: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- **Not run:** `npm test` whole, which the handoff forbids here and CI runs; `tests/browser`, which the author reports as passing, 34 of 34.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

- `.runs/review-fix` (a copy with a junction to `node_modules`, scripts, logs): the junction was removed first, then the directory. `node_modules` is intact and `git status` is clean.
- Kept beside this report: `review-fix-probe-mutations-1.py`, `review-fix-probe-mutations-2.py`. They run from the root of such a copy after a build, the first before the second.

## Unread material:

none

## Searches not found or unclear:

none
