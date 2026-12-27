# Slice 32 report — the other tests of the screens hold both maps

**Status:** `questions`. Four of the five test files are done and committed and pass. The fifth, `tests/view/scene-frost-contrast.test.mjs`, is not changed: it needs the measured ground colours of the two maps, which I did not measure (see Questions).

## Commits

- `66c31d41` (branch `task/wydobycie-rzemieslnika`, on top of `d35ac6d6`): test: hold the maps Zbocze — żleb and Zbocze — żleb II in the strips, the screen Mapy, the end window and the drawings list.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/region-strips.test.mjs` | 14 | 8 |
| `tests/view/maps-screen.test.mjs` | 1 | 1 |
| `tests/view/end-window-lines.test.mjs` | 9 | 2 |
| `tests/view/drawings-list.test.mjs` | 1 | 0 |
| `tests/view/scene-frost-contrast.test.mjs` | 0 | 0 (not changed) |

Totals of the commit: 25 added, 11 removed.

## Changes made

- `region-strips`: the counter of Zbocze is `0 z 12` in both layouts (was 10); the width of the Zbocze strip is 1700 px (was 1420); the last two circles of Zbocze stand at (1480, 72) and (1620, 124), the same numbers as `strip-lines.test.mjs` from the earlier slice; the padlock count of Zbocze is 12 (was 10).
- `maps-screen`: the counter of Zbocze in the catalogue is `0 z 12` (was `0 z 10`).
- `end-window-lines`: after a completion of `slope` the way-on buttons now end with `Otwarte: Zbocze — żleb →` (data order, D-466); a completion of `slopeGully` at minute 240 opens only `Otwarte: Zbocze — żleb II →`; `slopeGully2` joins the maps that open nothing.
- `drawings-list`: the backgrounds of kind `slope` end with `Zbocze — żleb II` (layout `slope7`), after `Zbocze — żleb` (layout `slope6`).

Why these expectations change: the data of the two maps (`src/browser/sim/data/map-rows-ore.ts`, read at HEAD) adds two circles to Zbocze and two entries to the drawings list. No expectation was weakened; each changed expectation was failing on the base for exactly that reason.

## Checks

Base (before my edits, at `d35ac6d6`), each run as `npm test -- <file>` through `heavy.py`, one at a time:

- `tests/view/region-strips.test.mjs`: exit 1, 23 pass / 3 fail (counter 10 vs 12; width 1420 vs 1700; padlock count 10 vs 12).
- `tests/view/maps-screen.test.mjs`: exit 1, 4 pass / 1 fail (region counts `0 z 10` vs `0 z 12`).
- `tests/view/scene-frost-contrast.test.mjs`: exit 1, 3 pass / 1 fail ("every map on which a body cools has its measured ground": `WORST_GROUND` lacks `slopeGully` and `slopeGully2`).
- `tests/view/end-window-lines.test.mjs`: exit 1, 11 pass / 1 fail (way-on buttons after `slope` lack `Zbocze — żleb`).
- `tests/view/drawings-list.test.mjs`: exit 1, 32 pass / 1 fail (slope backgrounds lack `Zbocze — żleb II`).

After my edits, in the same way:

- `npm test -- tests/view/region-strips.test.mjs`: exit 0, 26 pass / 0 fail (run twice, the second after a comment fix).
- `npm test -- tests/view/maps-screen.test.mjs`: exit 0, 5 pass / 0 fail.
- `npm test -- tests/view/end-window-lines.test.mjs`: exit 0, 12 pass / 0 fail.
- `npm test -- tests/view/drawings-list.test.mjs`: exit 0, 33 pass / 0 fail.
- `npm test -- tests/view/scene-frost-contrast.test.mjs`: not run after edits (no edit in the file); its base result stands: exit 1.
- `npx prettier --check` on the four changed files: all pass.

Not run: the full `npm test` (not in this slice's checks, and the handoff forbids a full gate locally); the foundation check (no foundation file changed).

Own-work check. Requirement: the five files hold both maps with the numbers the data gives, and the rest of the tests stay as they were. Check: the four runs above, plus the base runs that failed for the expected reason. What it showed: all failures on the base were the missing rung or the old count, and all pass after the change. The frost file still fails, as the base did.

Failing check of this slice: `tests/view/scene-frost-contrast.test.mjs` (exit 1, as on the base). The plan's *Goal* names it as one of the files this slice repairs, so the slice is not complete.

Walk: none. The change touches tests only and alters no behaviour a user sees.

Mutation testing: not run. The testing guidelines run mutation only for `simulation`; this slice is `browser-view`.

## Questions

1. **The frost test needs the measured ground of `slopeGully` and `slopeGully2`.** `tests/view/scene-frost-contrast.test.mjs`, the table `WORST_GROUND` (lines around 21–48) and the test "every map on which a body cools has its measured ground" (around line 116). Each map needs four colours, one per state (`streak 0`, `the full streak`, `completion`, `after a death of cold`), measured as the file's comment says: the built game in a real browser with the card drawing, the clock held, the frost drawing taken out of the page, at both sizes of the scene, and the outer 16 pixels of the scene read for the worst ground. I did not measure: the repository's skills describe the clock hold and the removal of the canvas (`.claude/skills/loop2-play/SKILL.md`, "Hold the clock" and "Take the drawing away") but not how to remove only the frost drawing, and the four states need composed saves (`compose-state.mjs`). Any colour I wrote would be my own construction, not a measurement.
   - Recommended answer: the orchestrator fixes the measurement procedure first (the element or layer that hides the frost, the two sizes, the sampling rule, the states and how each is reached), then sends this part to one executor that runs the browser one at a time with at least 6 GB free, and writes the eight new colour rows with the date of measurement, as the file's comment requires.
   - What it costs if we leave it: the frost check stays red, and the goal "the frost holds both maps" is unmet for this slice. The measurement itself is about 16 screenshots and their pixel reading.
   - Alternative: carry the frost test as an open item of the cycle and close the slice on the four other files. This is only right if the human accepts a red check in the cycle's record.

## Reaches beyond the dispatch

- `foundations/decisions.md` line ~6920 (D-466, read through grep) and `.runs/task-cycles/wydobycie-rzemieslnika/plan.md` lines 244, 334 and 362 (read through grep, for the numbers and the slice 20, 29 and 32 texts).
- `.claude/skills/loop2-scene-art/SKILL.md` lines 585–615 and `.claude/skills/loop2-play/SKILL.md` lines 1–115 and 391–585, to find the frost measurement procedure. It is not there in full (see Question 1).
- Read whole, as the dispatch names: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (in two pages), `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`, `foundations/part_map.md` (first 40 lines, the dispatch named 3–35).
- The user's rule files `.ai/rules/scripts.md` and `.ai/rules/git.md`, which a hook asked me to read before a script and before the commit.

## Working copies

- No worktree, clone or copy was made. Not applicable: nothing to remove.
- `.runs/executor-32/` holds two run scripts (`baseline.sh`, `run4.sh`) and their logs (`baseline.log`, `run4.log`, `rerun-region.log`). They are run scripts and logs, not working copies, and they stay in this ignored directory.

## Other places that state what changed

- Searched `tests/` for the stale count `"0 z 10"` and the width `"1420"` (`git grep`): none left in the slice's files. The Zbocze counts in `catalog-lines`, `map-catalog`, `strip-lines` and `map-lines` belong to the earlier slice (`d35ac6d6`) and were not touched.
- Searched the comment wording "Zbocze … four order maps": the end-window comment now also names `Zbocze — żleb`; no other place states the way-on list.

## Searches not found or unclear

- A procedure to take out only the frost drawing for a measurement: not found in `.claude/skills/loop2-play/SKILL.md` or `.claude/skills/loop2-scene-art/SKILL.md`.
- "the test of the drawings page holds `slope6` already": no test of the five files names the layout ids `slope6` or `slope7`; `drawings-list.test.mjs` names the maps by their labels, so I added the label of the rung, `Zbocze — żleb II`. If the dispatch meant a check on the layout id, the test does not hold one today.

## Unread material

- `tests/view/scene-frost-contrast.test.mjs` was read whole; it is unchanged.
- The task and the spec were not read: the slice's section names no passage of them.

## Choices

- In `region-strips` I added a position check of the last two circles of Zbocze, beyond the count and the width. The cost if it is wrong: a later change to the rung's position fails this check, which is what it is for.
- In `end-window-lines` I added the check that `slopeGully2` opens no map, to the list of maps that open none. The cost if it is wrong: none known; the data has no map opened by `slopeGully2`.
