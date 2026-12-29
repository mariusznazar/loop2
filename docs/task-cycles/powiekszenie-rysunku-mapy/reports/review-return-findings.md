# Findings to fix (the review of the return step)

## Important (blocking)

### 1. The assertion the step adds cannot fail, and D-1100 leaves the part it stands for unnamed as unchecked

**Place:** `tests/view/map-window.test.mjs:190-194` (the added assertion), with its input at lines 32-42 and 183-184; the same input at lines 209-218; `foundations/decisions.md`, D-1100, *Verification*.

**What is wrong.** The new assertion "the line of the window follows it too" compares the two lines after `advanceMinutes(later, 200)`. The map run of the fixture does not change what is drawn in those minutes: its one rule is `explore`, the character stays on (1, 1), one tile is revealed at minute 30 and still one at minute 230, and the line reads `(1, 1): patyk — · jagoda — · mech — · włókno —` before and after. So the comparison holds also for a window that never updates.

The older assertion of the same case, "the large drawing follows the map run", has the same fault. The tile hovered in the second case (lines 209-218) is the only revealed tile, which is the character's own, so the line there reads the same before and after the hover, and that comparison does not show that the line of the window gives the hovered tile.

**Why it matters.** "To do" 4 of the task requires that the drawing and the line in the window change live with the map run, and that the line gives the hovered tile's numbers. D-1100 binds both: "the drawing and the line in the window follow it and share one marked tile". No test holds the following, and *Verification*, which this step corrected in order to name every unchecked part, does not name it. The return report gives this case as the test of the part "the drawing and the line in the window follow the map run", which is not so. A later change could freeze the large map with every test green, and a reader of D-1100 would take the part as held (WAY-419; a test that asserts nothing). The code of the head does follow the map run: this is a fault of the test and of the entry's claim, not of the product.

**Evidence** (patches in this directory, applied with `git apply` to a worktree of the head, then `node scripts/build.mjs` and `node --test tests/view/map-window.test.mjs`):

| Code | Test file | Result |
|---|---|---|
| line of the window frozen at its opening, `review-return-probe-frozen-line.patch` | head | 12 pass, 0 fail |
| whole state of the window frozen at its opening, `review-return-probe-frozen-state.patch` | head | 12 pass, 0 fail |
| head | the character moved to tile (2, 1) in the update, `review-return-probe-moving-run.patch` | the case passes |
| line frozen | the same moving run | fails: "the line of the window follows it too: expected "(2, 1)", got "(1, 1): …"" |
| state frozen | the same moving run | fails: "the large drawing follows the map run" |

**What would settle it.** Give the first case an update that changes the character's tile or the revealed tiles, with a precondition that the small line differs from the one before; the moving-run patch shows that such an input tells the two apart. In the second case hover a tile other than the character's for the comparison of the line. The comment at line 31, "far enough for more than one tile to be revealed", is false for this fixture (one tile is revealed) and goes with it.
