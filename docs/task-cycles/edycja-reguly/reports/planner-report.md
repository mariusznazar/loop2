# Planner report — edycja-reguly

- Status: done with concerns
- Plan: `.runs/task-cycles/edycja-reguly/plan.md`
- Size report: `.runs/task-cycles/edycja-reguly/plan-size.md`
- Commits: none
- Check: `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/edycja-reguly/plan.md` exits 0; all 35 slices fit, 10 of them by ranges of one file each. Unchecked by the script: the size of the foundation rows each slice reads (named "Foundation entries, row n", no range yet) and of four files that earlier slices create (estimated below).

## The plan in short

The plan has a *Foundation entries* table of 35 rows, written by one agent before slice 1, and 35 slices:

- Slices 1–2: the simulation. Condition groups, what a condition points at, and the step-2 questions all go into the data. The ✓ / ✗ marks come from `judgeProgram`.
- Slices 3–4: the two bracket roles in the tokens; the frame of a shared control set by its place; the kitchen-sink page.
- Slices 5–7: preparatory work that changes no behaviour. Slice 5 is the size-rule move out of `program-panel.tsx`. Slice 6 does part of To do 19: no mutual import, and condition targets taken from the data. Slice 7 builds the new picks as data in `rule-picks.ts`.
- Slices 8–27: the user interface, as pairs of a tests-first slice and a code slice. Each code slice walks the running product and reads no `guidelines/testing.md`. In order: „Objaśnienia” (8–10), the pick (11–12), the condition in frames (13–14), the editing frame (15–17), the editing in place of the list (18–21), the rows and the drag (22–27, with the size-rule move of the rows in 25).
- Slices 28–30: the rest of To do 19 (no re-exports, dead code removed) and the tests that pointed at what was removed.
- Slices 31–32: To do 20 and To do 21.
- Slices 33–35: the guidelines last. Slice 35 measures the third acceptance criterion.

Why the tests come first: the four guideline files alone are about 124 400 tokens. That leaves about 25 000 tokens per browser-view slice. A slice holding code, tests and a walk together does not fit. So each slice of tests comes before the slice of code, which reads no `guidelines/testing.md`.

## Concerns

1. **The step-4 answer on trust boundaries is wrong for this plan.** The handoff judged no trust boundary. But the part map names `src/browser/view/descriptions-setting.ts` as a trust boundary of `browser-view` (`foundations/part_map.md`, field *Trust boundary*). To do 11 changes its comments, so Slice 10 changes it. Slice 10 is marked `Risk: trust boundary — src/browser/view/descriptions-setting.ts` and gets a review of its own. No slice touches `src/browser/sim/saved-game.ts` or `previous-programs.ts`.
2. **Reading not counted by the script, estimated by hand** (characters ÷ 2.5). Each foundation row is estimated at the size of the current entry; D-288 and D-311 as rewritten are taken at about 20 000 characters each. The files earlier slices create are estimated as: `rule-picks.ts` ~12 000, `program-head.tsx` ~12 000, `open-rule.ts` ~5 000, `rule-row.tsx` ~20 000 (`rule-list.tsx` shrinks by the same). With these added, the estimated reading of the tightest slices is:
   - Slice 14: about 147 800 tokens
   - Slice 21: about 146 900
   - Slice 15: about 146 300
   - Slice 27: about 144 700
   - Slice 16: about 144 000
   - Slices 7, 12, 19: about 142 000 each

   Every other slice stays below about 141 000. The orchestrator's re-run with the current ranges should watch slices 14, 15 and 21 most.
3. **The size rule (D-425) was measured by an approximate count, not by the rule's run.** The worktree has no `node_modules`, and I made no working copy to install them. My counter drops blank and comment lines. It counts:
   - `src/browser/sim/game.ts`: 800 code lines, at the threshold. The plan never changes it: the marks pass through `judgeProgram` in `program.ts`, at about 679 lines.
   - `program-panel.tsx`: about 792 lines; `ProgramPanelView` close to 200. Hence the move in Slice 5.
   - `rule-list.tsx`: about 776 lines. Hence the move in Slice 25.
   - `kitchen-sink/control-samples.tsx`: about 735 lines. The estimate for Slice 4 is +40, so no move.

   Every slice runs `tests/quality/test_function_and_file_size.py` as a focused check, which corrects any miscount.
4. **Foundation rows for D-44 and D-274 may go beyond what To do 15 orders.** The task lists them under „Realizuje część — zapisuje późniejsze zadanie”. Unlike D-40, D-42, D-499 and D-501, To do 15 does not name them for a partial write. I listed them as "the part the code makes true", as `.the-way/task-cycle/skill/foundation_step.md` gives for such entries. The orchestrator may drop those two rows if it reads To do 15 as a closed list.
5. **Stale `decision:` citations after the foundation step.** About 40 test files quote sentences of entries this change rewrites (found with `git grep "decision: D-…"`). The plan leaves them to the WAY-420 handling of the foundation agent's report: a citation in a later slice's *Change* goes to that slice, the rest back to the agent. Every slice's foundation check therefore reads "no failure of a citation in a file of this slice's *Change*", and only Slice 35 runs the check with no such limit.
6. **The list of removed styleguide rules lives outside the repository**, at `a file of the project's refinement notes in the main checkout's ignored folder` (54 024 bytes). Slice 35 names it as plain text, so it is not in the size report; that slice reads about 75 000 tokens without it, about 97 000 with it. The orchestrator gives the path in the handoff, or copies the file into the record directory first.
7. **Plain-text names in *Read*.** Files created by an earlier slice are named in *Read* as plain text — "src/browser/view/rule-picks.ts, which Slice 7 creates", and `open-rule.ts` in the Goals — because the script cannot measure a file that does not exist yet.

## Open design choice, reserved choice

Neither found. The drag runs on pointer events with no library, so D-270 needs no change. Each "how" the plan settles stands in its *Choices* table, which includes the details of To do 22 the cycle chooses.

## Guidelines found missing or uncertain

- **To do 16's list of stale styleguide places is not complete.** These places also stop being true:
  - the rule „Everything is done by touch, and every control holds the touch target” (arrows in rows, the window on the phone);
  - the rule „Main button, secondary action and tab” („+ dodaj grupę”, the switch as pills, small buttons „w oknie reguły”);
  - the rule „Section headings, group headings and cards” (the window's pick headings, „sprawdzane od góry”);
  - the rule „A line at a text takes the colour of that text” (the line under the open condition row in the window);
  - the row `selected` of the table of roles;
  - the bad example of „Usuń warunek” / „Usuń nawias” of the field „Warunek”;
  - the good example of „✕” of the window in „Focus does not fall to the page”;
  - the `hover: none` bullet on the open row in „Two layouts and one threshold between them”.

  Slice 35's Goal names them and has a search check for them.
- **Unclear: does a slice that changes only tests under `tests/view/` read the styleguide?** The styleguide's *When to read* covers any file of `browser-view`, and `tests/view/**` is in that part, so I included it. I left `guidelines/coding-browser-module.md` out of such slices: its *When to read* is a module in `src/browser/view/`.
- **Unclear: is a stylesheet "code" for `guidelines/coding.md`?** I included `coding.md` in the CSS slices.
- **To do 20 gets no automated test.** `guidelines/testing.md`, "Not tested on purpose", leaves a real focus and its outline to a check in the browser. So Slice 31 adds no test and walks instead.

## The plan's order and the styleguide's example

The styleguide's example "Plan of a user-interface change" orders the work: values in their source, shared controls and the kitchen-sink page, one screen, its states. The plan follows it: tokens (3), shared controls and kitchen-sink (4), then the screen part by part. It departs in three places:

- the simulation slices come first, because the screen reads their data and marks;
- the size-rule and To do 19 moves come before the code that adds to those files;
- tests-first slices sit before each code slice, for the size reason above.

## Reaches beyond the dispatch

- `guidelines/coding-simulation-module.md` (header) and `guidelines/coding-content-data.md` (header): the guidelines of the `simulation` slices (1, 2, 28), chosen as `.the-way/product-guidelines/reading.md` gives. I read only their headers; the slices read them whole.
- `.the-way/product-guidelines/reading.md` whole: to settle which guideline files each slice reads.
- `.the-way/task-cycle/skill/foundation_step.md` whole, `.the-way/task-cycle/skill/SKILL.md` lines 485–574, `.the-way/task-cycle/skill/planning.md` whole: who writes the plan's *Foundation entries*, how stale places are settled, how handoff rows are read.
- `.the-way/task-cycle/handoff_rows_check.py` (header) and `.the-way/task-cycle/slice_size.py` (header and code to line 200): how the scripts read the plan. I ran `handoff_rows_check.py` on a copy of Slice 14; it parsed the rows (Settlements to record, rows 1, 3, 4, 5).
- `.the-way/task-cycle/change/walkthrough.md` whole: what a walking slice reads.
- `src/browser/AGENTS.md`: named in the *Read* of every view slice, since `AGENTS.md` requires it.
- Code, read in parts to cut slices:
  - outlines and sizes of the editor files;
  - `src/browser/sim/game.ts` lines 1–340;
  - `src/browser/sim/program.ts` lines 290–349 and 815–937;
  - `src/browser/view/program-panel.tsx` lines 380–939;
  - `src/browser/view/program-editor.ts` lines 1–72;
  - the headers of the other editor files;
  - grep results over `tests/`.
- A listing of `a file of the project's refinement notes in the main checkout's ignored folder` (names and sizes only), to find the list of removed styleguide rules.

## Working copies

All my working copies stood in `.runs\planner\`:
- decision indexes made by `decision_index.py`;
- small helper scripts that measure ranges and count code lines;
- earlier size reports;
- one copy of a slice section for the rows check.

I removed the whole directory with `rm -rf` by its full path; `git status` is clean. Nothing in `reports/` besides this report was needed.

## Unread material

- **The decisions the dispatch names**: D-288, D-306, D-290, D-124, D-93, D-350, D-300, D-486, D-308, D-296, D-297, D-166, D-303, D-304, D-336, D-507, D-396, D-311, D-515, D-40, D-42, D-499, D-501, D-44, D-274, D-48, D-171, D-482, D-511, D-289, D-293, D-363, D-144, D-270, D-173, D-122, D-302 and D-508.
  - I did not read any of them whole in the log.
  - I ran `decision_index.py --decision` for all of them and read only the first ~3 000 characters of its output, which held D-425 and D-410.
  - I measured each entry's line range and size, and read their binding wording as the frozen task quotes it (its sections "Decisions in play" and "Obecne decyzje").
  - The slices name each of them by its current range or by its plan row.
- **The decision indexes for the parts** `browser-view` (326 115 bytes) and `simulation` (216 604 bytes): written, not read.
- **The invariants**: I read whole `rule-state-from-pick`, `design-token-contrast` and `descriptions-setting-reading`.
- **The guidelines**: `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/coding-browser-module.md` — read whole.
- **The frozen task**: read whole.

## Searches not found or unclear

- **`node_modules` is missing in the worktree**, so I could not run the ESLint size rule (`tests/quality/eslint-size-rules.mjs`). I counted code lines by hand instead (concern 3).
- **Unclear: is "the estimated addition" of the move rule gross or net?** This matters for `rule-list.tsx`, which this change partly shrinks. I planned the move (Slice 25) in either reading.
- **Unclear: who writes the step-2 questions in the data.** Q9 says "cykl wpisuje je do danych gry", and Slice 1 does.
- **Unclear: does the D-48 test live in `tests/invariants/test_design_token_contrast.py`?** Its `decision: D-48` line suggests so; I found no other file that tests the token names.
- **Not found: a test that keeps the table *Files of this kind* in step with the files.** So Slice 33 has only the foundation check and the instructions check.

## Questions

None that stop the plan. Proposed answers to the points above:

- Concern 1: record the trust boundary in the cycle's step-4 answer.
- Concern 4: keep the D-44 and D-274 rows, since `foundation_step.md` asks for the part the code makes true.
- Concern 6: name the absolute path in Slice 35's handoff.
