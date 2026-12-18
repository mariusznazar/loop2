Status: done

# Slice 14 report: the tests of the body row after the backpack left it

## Commits and files

- Base: `60e68258` (branch `task/ekran-wyprawy`). Commit: `30927578`, by path, no push, tree clean afterwards.
- `tests/view/body-row-cells.test.mjs`: 9 added, 31 removed.
- `tests/view/body-row-explanation.test.mjs`: 31 added, 15 removed.
- No product code changed (`src/` untouched), as the plan's *Goal* says.

## Checks (command, exit code, result)

Base = the worktree before my edits (commit `60e68258`).

- `npm test -- tests/view/body-row-cells.test.mjs`: base exit 1 (2 of 9 failing); after exit 0 (9 of 9 pass).
  - Failing on base, both reading the backpack line that the row no longer draws:
    - "only the number below its threshold stands in danger, health below 35 included, and the backpack reads its pieces of the cap" (line 209, `TypeError` reading `textContent` of `.backpack-text`, which is null). Repaired as: backpack assertions and the backpack setup removed; test renamed to drop the backpack part.
    - "each cell holds its name and number on one line, ... all four are buttons" (line 308, `TypeError` reading `tagName` of `.backpack-text`). Repaired as: the "backpack is a line with no bar" assertions removed; the comment's "a bar under the backpack" removed.
- `npm test -- tests/view/body-row-explanation.test.mjs`: base exit 1 (1 of 6 failing); after exit 0 (6 of 6 pass).
  - Failing on base: "an open explanation stands in the flow of the row, between the cells and the backpack, so it moves the backpack down" (line 143, the children of the row were `body-cells, body-explanation` with no `backpack-text`). Repaired as: `draw` gives the row `underCells` (the prop the world area uses for what stands under the row), a stand-in `<p class="stand-in-under-row">` placed after the row; the three assertions that read the element after the explanation now read the stand-in; test renamed to "...between the cells and what stands under it, so it moves that down".
- `npx eslint tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs`: exit 0.
- `npx prettier --check tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs`: exit 0 (I ran `npx prettier --write` on both files first; it reported them unchanged, and the check passes).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, output `0 errors`.
- Not run: the full `npm test` (held back for the orchestrator/CI, as the handoff says); no mutation run (no simulation file changed).

## Changes that name their cause

Cause for every removed backpack assertion: To do 9 of the frozen task (the backpack leaves the body row for its card, D-311/D-455 as the task words them), recorded in the handoff's passage. The plan's rule "Changing an existing test" applies: the change follows a requirement, not a failing expectation.
- Removed: the backpack line reads (`Plecak 7/15: patyk 5, jagoda 2`, `Plecak 0/15`) and the backpack's structure checks; the `carryingCapacity` and `backpack` fields of the test character, used only by those reads; decision line `D-64` quoted in the first test (its break was the backpack). The numbers of the backpack are held by `tests/view/item-badges.test.mjs` and `tests/view/world-goods.test.mjs` (other slices).
- Kept verbatim: every decision quote, including the D-450 and D-311 quotes that still say "above the backpack"; they are quotations of the record, not statements of the current layout.
- Header comments of both files updated to describe the row without the backpack.

## Own-work check (WAY-164)

- Requirement: the body row shows the four cells and, on a click, the explanation right under them, moving down what stands under it (D-450, To do 12 and 9); the row no longer draws the backpack.
- Check: the two focused runs above. The explanation flow case checks the row's children order `body-cells, body-explanation, stand-in-under-row` and that the explanation is `display:block; position:static; float:none` in the document; the cases on satiety and health check the explanation stands between `.body-cells` and the stand-in.
- Showed: all 15 cases pass after the change; the two failures on base were the backpack reads, as described.
- Gap, not closed by my files: no case in my two files asserts that the row itself no longer contains a backpack line (the removed assertions were the only ones that could have checked it). `tests/view/world-goods.test.mjs:253` asserts `world.querySelector(".backpack-text") === null`, which may be the case that covers the row's absence; I did not open that test to confirm.

## Walk

Not run. The handoff's general paragraph says this slice alters what a user sees and asks for the walk, but the plan's *Goal* for Slice 14 says "No code changes; no player sees anything: no walk", and my diff is test-only. I followed the plan's Goal. `walkthrough.md` and `ui_check.md` were not read for this reason. Question for the orchestrator: is the plan's "no walk" the intended reading? (If yes, nothing to do; if the walk is wanted, it needs a browser run which is not part of this test-only slice.)

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/SKILL.md` and `slice.md` whole (method).
- Read `guidelines/styleguide-browser-view.md` whole (1659 lines, read in two parts: 1–995 and 996–1659), `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `src/browser/view/body-row-cells.tsx` whole, the two test files whole, and `foundations/decisions.md:12850-12926` (D-450).
- Grep-only: `tests/view/body-row.test.mjs` (lines matching "Plecak|backpack") and `tests/view/world-goods.test.mjs` (`backpack-text`), to find other places. Not read whole.

## Unread material

- `.runs/task-cycles/ekran-wyprawy/frozen-task.md`: only the three passages in the handoff (points 8, 9, 12), as the handoff directs. Not opened whole.
- The plan: only my section (as the handoff directs).
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read (see Walk).
- `tests/view/body-row.test.mjs` and `tests/view/world-goods.test.mjs`: grep lines only (see above).

## Other places that state what changed

- Search: `backpack-text` and `Plecak N/M` in `tests/` (git-tracked files; `rg` over `tests/`, the same wording).
  - `tests/view/world-goods.test.mjs:253`: asserts the world has no `.backpack-text` line. Not in my *Change*; not changed.
  - `tests/view/body-row.test.mjs` (lines 1–63): tests the `backpackText` function ("Plecak 0/15", "Plecak 7/15: patyk 5, jagoda 2"). Not in my *Change*; not changed; it tests a pure function, not the row's drawing, so it may remain correct, but I did not run it.
  - `tests/view/item-badges.test.mjs` and `tests/view/hand-piece-words.test.mjs` matched the pattern; not opened. Not in my *Change*; not changed.
- Decision text: `foundations/decisions.md` D-450 *Verification* still says "opening between the four cells and the backpack" (lines 12877–12880). That is a record of the decision, outside my *Change*; not changed. Flagged for the orchestrator since the plan's To do 12 treats the row's layout as current.
- Searches not found or unclear: I did not search prose in `foundations/` or product code outside `tests/` for other statements that the backpack sits under the row; not searched.

## Working copies

- `.runs/slice-14/` (logs of the checks above: base and after runs, eslint, prettier, foundation check). Removed by full path: `.runs/slice-14`.

## Questions and concerns

1. Walk: see above (plan says no walk; handoff's paragraph says walk). Please confirm.
2. The row-absence gap: no case in my two files checks that the row does not draw a backpack; `world-goods.test.mjs:253` may cover it (not verified). If the orchestrator wants it covered, that is a new case in a file outside my *Change*.
3. The two test files now differ in their `draw` helper (the explanation file adds `underCells`); the explanation file's header says so. Mentioned for the review, not a defect.
