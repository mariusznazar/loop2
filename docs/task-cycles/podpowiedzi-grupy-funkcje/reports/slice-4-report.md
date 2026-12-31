# Slice 4 report — the scroll of the window, and a steady header of a group

**Status:** done with concerns

**Commits:** `b27ea41c5` on `task/podpowiedzi-grupy-funkcje` (base `6d8143e9e`). One commit, six files.

**Files changed** (added / removed lines):

| File | + | − |
|---|---|---|
| `src/browser/view/controls/react-tutorial-window.tsx` | 2 | 1 |
| `src/browser/program-panel.css` | 11 | 0 |
| `tests/view/tutorial-window.test.mjs` | 32 | 2 |
| `tests/browser/screen-layout.test.mjs` | 33 | 0 |
| `tests/view/tutorial-layer.test.mjs` | 1 | 1 |
| `guidelines/styleguide-browser-view.md` | 5 | 3 |

## What the slice did

1. **Window scroll (goal 1).** `makeRoomFor` in `react-tutorial-window.tsx` scrolled with `window.scrollTo`, which marks nothing, so an open bottom sheet (`over-screen.tsx`, `onScroll`) closed on it. It now calls `scrollPageForHint(window, by)` from `tutorial-reach.ts`, as the step does.
2. **Steady group header on the phone (goal 2).** In `program-panel.css`, in the phone media block, `.rule-list-header .rule-list-title` now stacks the name and the count (`.rule-list-meta`) in a column with `align-items: stretch`. Before, the count wrapped as a whole onto its own line only when its words grew (`Wykonano 1234×`), which added a line and moved the rows under it. Measured in Chromium on the first group header, heights were 52.8 px for "1 reguła", "4 reguły", "5 reguł" and 74.98 px for "21 reguł" and "22 reguły" with "Wykonano 1234×".
3. **Styleguide (goal 5).** "Hints of the tutorial": D-1193 added to the Decision list beside D-536; the Good example now says the later step on a phone stands first at the bottom of the window; two rules added (the phone bottom-first placement with the sheet wait, D-536; the bar of tabs counted as above the window, D-1193). Also the program-editor line on the group header (line 1021 of the styleguide) now says the count sits under the name on a phone, so its height does not depend on the numbers.
4. **Quotations (goals 4 and 6).** `tutorial-window.test.mjs` lines 176 and 376 now quote the D-482 sentence as it stands; `tutorial-layer.test.mjs` line 720 quotes the start of the D-536 sentence "That frame stands above each zone kept clear there, …". The foundation check had three errors before the change (tutorial-layer.test.mjs:720; tutorial-window.test.mjs:176 and :376).

## Test first (red, then green)

- Window scroll: new test "the scroll that gives a button of the window its room is a scroll of the hint, not of the player" in `tests/view/tutorial-window.test.mjs`.
  - Red: `npm test -- tests/view/tutorial-window.test.mjs` exit 1, 1 failing (new test), error `expected [ [350,true]], got [ [350,false]]`.
  - Green after the fix: same command exit 0, 16 pass, 0 fail.
- Header height: new test "the header of a group keeps its height on a phone whatever its count of rules and of actions says" at the end of `tests/browser/screen-layout.test.mjs`.
  - Red: `npm test -- tests/browser/screen-layout.test.mjs` exit 1; heights `52.796875, 52.796875, 52.796875, 74.984375, 74.984375`.
  - First CSS attempt (`align-items: flex-start`): exit 1, one failure, the folded group with a mark had its middle covered by the mark ("touchAreasSmallerThan48", `run, a folded group with a mark, phone layout`). The mark's meta lost its full width. Fixed with `align-items: stretch`.
  - Green: same command exit 0, 32 pass, 0 fail.

## Checks run (command, exit code)

- `npm test -- tests/view/tutorial-window.test.mjs`: exit 0, 16 pass (after fix).
- `npm test -- tests/browser/screen-layout.test.mjs`: exit 0, 32 pass (after fix; the browser test ran in Chromium through the local game).
- `npm test -- tests/view/over-screen.test.mjs`: exit 0, 31 pass.
- `npm test -- tests/view/tutorial-layer.test.mjs`: exit 0, 17 pass.
- `python <the shared queue script of the author's machine> -- npm test -- tests/quality/test_styleguide_length.py`: exit 0, 2 tests OK. Styleguide length 147 748 characters, limit 170 000 (D-931).
- `python -B .the-way/elements/common/foundation_check.py`: before the change exit 1, 3 errors (listed above); after the change exit 0, "0 errors" (run twice, the second after the last styleguide edit).
- `npx prettier --check` on the four changed TS/JS files: exit 0.
- `npx eslint` on the three changed TS/JS files: exit 0.

**Not run:** the full `npm test` (the handoff forbids it locally; CI on the request is the gate); the quality tests beyond the styleguide length (ESLint/Prettier/Ruff/ShellCheck invariants of the whole repo, through the queue, not run); `.the-way/instruction-files/check_instructions.py` (not part of my checks). The one command was not run by me; CI on the merge request runs it.

## Own-work check (make-change section 3)

- Requirement: the window's room scroll is a hint's scroll (so it does not close a sheet) — check: the new jsdom test reads `hintScrolls(document)` at the `scrollTo` call. Showed the red result above, green after.
- Requirement: the group header keeps its height on the phone — check: the browser test with five count pairs. Showed the red result above, green after.
- Requirement: the desktop layout unchanged — the CSS change sits only in the `@media (width < 1280px)` block; `screen-layout` computer-layout tests all pass.

## Walkthrough (walkthrough.md)

The change alters what a user sees on the phone: every group header in a map run and in Programy now shows its count under its name. I walked it in the running game:

| Case | By what | Verdict |
|---|---|---|
| The header's height is the same at each count of rules and of actions (1, 4, 5, 21, 22 rules; 0 to 1234 actions) | Chromium, phone layout, 360 px page area, the run screen of the known game; the test above | Checked: same height (74.98 px) at every count after the fix |
| The look: name on the first line, count and actions under it, condition below; the fault mark (`!`) still at the right end of its own line | Screenshot of the phone run screen, group 1 with "21 reguł · Wykonano 1234×" and group 2 with "6 reguł · Wykonano 1×"; the test "the run with a mark standing … fits the phone layout" passes | Checked: the header reads well; the mark case passes in the browser test |
| The same header on the computer layout | Not walked in a browser; CSS scoped to the phone block; the computer-layout tests pass | Not walked by eye |
| The window's room scroll does not close an open bottom sheet, in a real browser | Only the jsdom test (stubbed layout) | Not checked in a browser: no real loss sentence and sheet were set up |
| Amber frame of a changed rule (D-1221) on the phone while a step stands over the list (goal 3) | None | Not checked: the frame lives about one second after an editing closes (D-1221), and a later step's moment cannot be made to stand on demand in the running game. By reading, the frame sits inside its row and under a step's dimming like the rest of the list; that is a reading, not a measurement, and no fault is reported from it. |

**Screenshot.** `the screenshot of a group's header on a phone (published in the screenshots repository, linked from the request)`. It is not pushed to `github.com/mariusznazar/screenshots`, the public repository the loop2-play skill names: that push is an outward publication, and the handoff gives no permission for it. The orchestrator or Mariusz decides whether it goes there.

## Choices and their cost

- **Count always under the name on the phone.** Rejected: letting the name shrink or wrap so the count stays beside it — the height would still depend on the count and the name's length, so the jump would stay in some cases. Rejected: a fixed reserved height — the same visual cost, and fragile against the name's wrapping. Cost: every group header on the phone is about 75 px tall instead of about 53 px when the name and count fit one line, so each group's rows sit about 22 px lower. If Mariusz prefers the one-line header and accepts a jump, revert the CSS block and the test.
- **Quotation of D-482 in the window test.** Quoted the full sentence as it stands (the handoff asked for its words as they now stand). The new scroll test quotes no decision: its rule is the styleguide's sheet rule ("Przewinięcie strony zamyka arkusz, chyba że … podpowiedź"), so no sentence of a decision is held there.

## Unread material

- `tests/view/tutorial-layer.test.mjs` — I changed it at line 720 after reading only lines 1–30 and 700–743; the rest was not read whole before the change. (The file is named in the *Change* of the slice.)
- `src/browser/program-panel.css` — read in ranges 440–485, 575–635, 740–780, 1415–1475 and 1460–1475 after the edit, not whole. (Named in the *Change*.)
- `src/browser/view/over-screen.tsx` — read lines 240–265 only.
- `tests/view/tutorial-step.test.mjs` — read lines 1205–1250 only.
- `.claude/skills/loop2-play/SKILL.md` — read lines 1–120 (the section "Start the game" at 31–69 is included).
- `.the-way/elements/common/foundation_check.py` — read lines 70–140 (the quotation rule), not whole.
- `.runs/task-cycles/podpowiedzi-grupy-funkcje/task.md` — read lines 100–140 (Context at 118–136 and the passage 119–121 included), not whole.
- `.runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md` — not read; the section copied in the handoff was used.

## Searches not found or unclear

- Other places that state the phone header's count layout: a search of `git ls-files` for the layout's phrases found only the styleguide's program-editor line, which I changed. Nothing else found.
- The foundation check's rule for quotations is read from its own docstring (`foundation_check.py`, lines 78–84): a quote must be a substring of a binding sentence and begin a sentence. Only the D-482 and D-536 quotes needed changing; the check now reports 0 errors.

## Other places that state what changed

- `guidelines/styleguide-browser-view.md`, section "Hints of the tutorial": Decision list (D-1193 added), Good example (phone later step at the bottom first), two new rules (D-536 phone placement and sheet wait; D-1193 bar of tabs). Changed.
- `guidelines/styleguide-browser-view.md`, the program-editor rule on the group header (around line 1021): the count's placement on the phone. Changed.
- `src/browser/view/controls/react-tutorial-step.tsx` — its comments on the phone placement were already brought up to date by slices 1–3; not changed here. Not found stating the window's scroll.
- Foundation entries: none changed in this slice (rows 4–5 were already settled before the slice).

## Defects left uncorrected

- none seen. The amber-frame case (goal 3) is unchecked, not known to be a defect.

## Working copies

- `.runs/executor-4/` — created for logs, a probe, the commit message and the screenshot; removed. The screenshot copy is kept in the reports folder (above).
- A probe test file was written once to the main checkout's path `the main checkout's tests/browser/executor-probe.test.mjs` by mistake; it was removed at once; `git status` of the main checkout is clean. A second copy in the worktree was used for the probes and removed before the commit.

## Questions

- none.
