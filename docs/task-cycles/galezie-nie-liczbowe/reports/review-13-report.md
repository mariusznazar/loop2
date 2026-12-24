FAIL 8d357980

# Review — Slice 13 (7a0608a7..8d357980)

The diff of the slice holds no defect. The FAIL rests on one finding: the slice's own check command does not pass, because of expectations that earlier slices of this task left stale in a file this slice edits. If the plan already gives these three tests to a later slice (the plan is not mine to read beyond my section), the orchestrator holds that information; nothing else in the slice needs a fix.

## Findings

### Important

1. **Three tests of `tests/sim/spells-data.test.mjs` fail** (within the task; not introduced by this range).
   - Place: `tests/sim/spells-data.test.mjs`, the tests starting at lines 156 ("the group Czary is the sixth ..."), 173 ("the combat spells stand in Żywność i walka ...") and 194 ("the seven spell trees after „Płomyk” ...").
   - What is wrong: they still expect the state before this task. Czary expects `wrap, sense, renew`, the data holds `summon` and `greatRenewal` too. Żywność i walka lacks `throwWeapon` and `kickPaw`. The thresholds of the Wyczucie tree lack 500 and 710, those of the Odnowa tree 220 and 325. The third test also asserts `SKILLS.renewSpell.grownBy` as `[renew]` further down (lines near 225); compare it with D-773 ("one finished „Wielka odnowa” gives one practice") when updating, since the first failing assertion hides the later ones.
   - Why it matters: the task cannot be merged with a red gate, and the slice's Checks list this file. The new expectations are settled by the second paragraph of D-290 and by D-770/D-772/D-773 and D-495, so the data is right and the tests are stale.
   - Evidence: the focused run below, 70 tests, 67 pass, 3 fail; output in `reports/review-13-failing-tests.log`. The slice changes only `icon`, `iconTitle` and comments in `actions.ts`, and only adds one test to this file, so it cannot cause these failures. I did not run the base myself; the executor reports the same three failing there.
   - Contradiction: no

### Minor

None.

## What was checked in the slice and holds

- Trust boundary `assets/icons/**`: each of the five files is byte for byte the page's `ffffff/transparent` download with `fill="#fff"` replaced by `fill="#f4f4f5"`. Each holds one `svg` and one `path`, no other element or attribute, no byte outside printable ASCII. The invariant test `icon-file-content` passes on them.
- Titles: the `h1` of each live page is "Crowbar icon", "Foot trip icon", "Anvil impact icon", "Thrown knife icon", "Magnet icon", and each page links CC BY 3.0. They agree with the data, the environment facts and both test tables. Authors and page addresses agree with the download paths.
- The task's point 11 and points 2, 4, 13, 14, 15: all five icons, credits with "zmienione (bez tła, jasny kolor)", environment facts and *Rests on* of `icon-credits` are there (rows 28 and 29 were written before the slice).
- D-27: files stand in `assets/icons/` and reach the served directory through the build.
- No other place states the borrowing: a search of `foundations/`, `guidelines/`, `src/` and `README.md` for "borrow", "pożycz" and the old icon names found only the actions that still own those icons.
- Comments in `actions.ts` and `credits.ts` agree with the code.
- No invariant test changed. The changes to existing tests only add entries and add action names to `ACTION_ICONS`.

## Declined to judge

- The look of the five icons on the screens: the plan gives it to Slice 16. I took no screenshot.

## Checks

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/icon-credits.test.mjs tests/view/icons.test.mjs tests/sim/spells-data.test.mjs` | exit 1; 67 pass, 3 fail (finding 1) |
| `python -B tests/invariants/test_icon_file_content.py` | exit 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `prettier --check` on the five changed TS/JS files | exit 0 |
| Comparison of the five SVG files and titles with game-icons.net (script, 3 s between requests) | all five identical after the colour change |

Not run: the whole gate and `tests/quality` (the handoff leaves the gate to CI); mutation testing (data and view only); no browser.

## Reaches beyond the dispatch

- D-290 (`foundations/decisions.md`): to see whether the failing expectations or the data are right.
- `tests/sim/spells-data.test.mjs` lines 50-215: the failing tests.
- game-icons.net, five icon pages and five SVG downloads: to check the files from outside.

## Working copies

`.runs/review-13/` (downloads, comparison script, logs) stood under the task worktree and was removed. No git worktree was made. `npm run build` wrote the ignored `dist/` of the reviewed worktree.

## Unread material

`guidelines/testing.md`: lines 1-154 and from "AI in tests" to about line 440 read, each long line cut at 900 bytes; the rest of the range to line 592 (the recipes after "unit test") not read. `guidelines/testing.md:197-198`: seen as a cut extract. The rest of the dispatch's selection that bears on the change was read; the passages of the task as the handoff carries them.

## Searches not found or unclear

none
