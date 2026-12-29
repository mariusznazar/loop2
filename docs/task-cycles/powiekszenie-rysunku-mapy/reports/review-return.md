FAIL b53c93dee2efe307dbc40573f0bbd90a71549617

Review of the return step, range `e5605d8d4..b53c93dee`. Blocking: 1. Minor: 0. Out of scope: 0.

## Critical

none

## Important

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

## Minor

none

## What was compared and holds

- Comments of `src/browser/run-screen.css`, `src/browser/view/run-screen.tsx` and `src/browser/view/terrain-drawing.tsx`: they agree with the code. The `pointerup` handler tests `.terrain-drawing`, which both drawings carry; both drawings, both lines and the table take the screen's one key.
- The test name in `tests/view/world-goods-look.test.mjs`: true. The phone layout sets `width: 100%` on the drawing in `run-screen.css`, so the case speaks of the computer layout alone.
- D-1100, the part added to *Verification*: true. The case of a click outside checks that the window closes, and none checks what the click does where it lands.
- The remaining parts of D-1100 against the cases the return report gives, each opened: the opening with heading, drawing and line; one marked tile on both drawings and in the table; the five ways of closing; the leaving through the game's address; the turn of the layout; the end-of-run window; the reopening only by „Powiększ”; no mark left; no button and no window on a phone. Each is held by an assertion that names it.
- The added `decision:` quotations stand word for word at the start of a sentence of D-1100; `foundation_check.py` accepts them.
- Settlements 1-3 stand in D-1100, and settlement 4 in `guidelines/styleguide-browser-view.md`, the rule "A block over the screen closes where the click lands".
- No invariant test changed, no reserved choice taken, no trust boundary or irreversible operation touched, no screenshot among the commits, no branch in product code made for a test.
- The author's own-work check names the right requirement, that what is stated matches the code, but reading the entry against the names of the cases did not catch finding 1; breaking the code would have.
- The author's judgment that the step alters no behaviour a user sees is right: the changes to `src/` are comments only.

## Declined to judge

none

## Checks

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `.the-way` against its gitlink | 0 | the head given; the pinned commit |
| `npm ci` through `heavy.py`, in the worktree of the head | 0 | |
| `node scripts/build.mjs`, there | 0 | |
| `node --test --test-concurrency=2` on `map-window`, `world-goods-look`, `world-goods` of `tests/view`, there | 0 | 25 pass |
| the probes of finding 1 | as in its table | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `prettier --check` on the five changed files of code, style and tests | 0 | clean |
| `eslint` on the four changed code and test files | 0 | |
| `git diff --check` of the range | 0 | |

A first build and test run, before `npm ci`, failed for the missing dependencies of the worktree; it says nothing of the change.

Not run: the full `npm test` (left to CI by the handoff), `tests/browser`, `tests/quality`, and any look in a browser, since the range changes no appearance or behaviour.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md` and `guidelines/coding.md`: `AGENTS.md` requires them for tests and code, and the handoff named no guideline file.
- `src/browser/view/map-card.tsx`, whole, and `src/browser/view/tile-list.ts`: what the comments, D-1100 and the assertion speak of.
- `guidelines/styleguide-browser-view.md`, the rule on blocks over the screen and the lines on the screen Przejście: the place of settlement 4.
- `.the-way/elements/decisions/template.md`, "Verification", and part of its skill: the form of the field and of the lines `decision:`.
- The diff of `run-screen.css` against `76717179d`: whether the comments and the test name are true.
- The search for other places repeated over the files git lists: `on the drawing`, `marked tile`, `rysunek mapy`, `one drawing`, `map-window`, `large map`, `Autorzy grafiki`. No further place contradicts the change.

## Working copies

- `.runs/review-return/wt`, a worktree of the head: removed with `git worktree remove --force`, then `git worktree prune`; its parent directory `.runs/review-return` removed too.
- Kept beside this report: `review-return-probe-frozen-line.patch`, `review-return-probe-frozen-state.patch`, `review-return-probe-moving-run.patch`.

## Unread material

`guidelines/styleguide-browser-view.md`: read in the passages named above, not whole; the range changes no appearance. `src/browser/AGENTS.md` and `guidelines/coding-browser-module.md`: not read; the range changes only comments in `src/browser/`.

## Searches not found or unclear

The handoff names no guideline files for this review; those read are listed under the reaches.
