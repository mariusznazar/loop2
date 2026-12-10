# Planner report — warunki-i-laczniki-regul

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`
- **Size report:** `.runs/task-cycles/warunki-i-laczniki-regul/plan-size.md` — `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/warunki-i-laczniki-regul/plan.md`, exit 0: 13 slices, 9 fit, 4 fit by ranges of one file (Slice 2 of `tests/sim/data.test.mjs`, Slice 7 of `tests/sim/saved-game.test.mjs`, Slices 9, 10 and 12 of `guidelines/styleguide-browser-view.md`)
- **Check result:** slice_size exit 0, every slice fits; `private_paths_check.py` on the plan: 0 listed; no product test was run (the planner runs none, and the worktree has no `node_modules`)
- **Probe kept:** `.runs/task-cycles/warunki-i-laczniki-regul/reports/planner-sizes-probe.md` — the sizes of functions and files at the base that Choice „move first” rests on (`program-editor.ts` 793 of 800 lines, `rule-panel.tsx` 727 with `RulePanelView` 182 of 200, `rule-list.tsx` with `RuleListView` 198 of 200, `programs.ts` 715, `program-panel.tsx` 775)

## What the plan does

No open design choice and no reserved choice stands: the task, its answered questions and the decisions list leave the shape of the condition, the version and the look of the controls to the cycle, and the plan takes them under *Choices*. The shape chosen (Choice „one stored form”) keeps a condition of one row as the condition of the closed list it is today, so:

- `tests/sim/reference-programs.mjs` is changed by no slice, and no full `progression` measurement is due before the merge (Choice „reference programs unchanged”); were a slice to change that file after all, the orchestrator runs the measurement;
- the reader of a previous save translates nothing and D-401 gets no sentence; Slice 7 shows it by a test, and the request says it (To do 8, Choice „no D-401 sentence”).

The foundation step before Slice 1 writes Foundation entries, rows 1, 3–11 and 13; Slice 6 writes row 2 of that table (D-23) and Slice 10 row 12 of it (D-288's sentence on the computer layout), each with the test that quotes the sentence it changes. The plan names the passages of D-376, D-121, D-126, D-289, D-290, D-306 and D-288 that tests quote today, so the writer of the foundation step adds words instead of rewriting them.

Risk: only Slice 7 is marked — trust boundary `src/browser/sim/saved-game.ts` (and the tests of the boundary `src/browser/sim/previous-programs.ts`, whose code stays as it is) and cannot be undone (saved games of version 20 discarded after the merge, D-206).

## Order against the styleguide's example

The example "Plan of a user-interface change" (environment and library, then values in their source, then one screen, then its states) is followed in spirit: no library and no value of a token is new, so its first two steps have no slice; the simulation and the pure model of the editor come first, then one part of the screen (the window, Slices 9 and 10) with its states, then the list (Slices 11 and 12). The departure is that the screen is cut in three slices, the window before the list, since the list can only show a joined condition the window has built.

## Guidelines found missing or uncertain

- `guidelines/styleguide-browser-view.md`, table Roles: no role's meaning fits the word of a connective („i”, „lub”) at the start of a line; the mockup gives it `text-label` („Nazwa pola albo sekcji, albo data”). Slices 11 and 12 are told to take a role that fits or to name the question.
- The styleguide gives the dashed look of a button to „+ postać” alone (rule "Main button, secondary action and tab"), while the accepted mockup draws „+ warunek”, „+ nawias” and „+ reguła” dashed; the plan keeps the styleguide (Choice „no dashed look”) and the request names the departure.
- `AGENTS.md` names `the-way-maintain-styleguide` for its named work; whether a task's change of the words of two rules of the styleguide must go through that skill is unclear. The plan follows the earlier plan of the cycle `stopnie-drabiny` (its Slice 2), which changed a rule of the styleguide directly.
- `guidelines/testing.md`, table of the rule "Trust boundaries": the rows of `saved-game.ts` and `previous-programs.ts` list a case for each version, so every rise of the version changes the guideline (Slice 7 does); and the file is 106 KB, which every slice that writes a test reads whole — about 42 000 of the 150 000 tokens a slice may read.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-425 (865-882), the rule of size that `guidelines/coding.md` names, read to cut the move of Slice 1; D-213, D-44, D-40 and D-302 located by identifier for the *Read* of slices (D-44 and D-40 for the look of buttons and roles, D-213 for the saved game).
- `.the-way/product-guidelines/reading.md`, to know whether a guideline file must go whole to a slice.
- `.the-way/task-cycle/slice_size.py`, `handoff_rows_check.py`, `remarks_check.py`, `private_paths_check.py` (their docstrings), `.the-way/elements/common/foundation_check.py` (its docstring, for the rule on test citations of decisions), `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — to write the plan in the form the cycle's scripts read and to place the walks.
- The plan of the earlier cycle `stopnie-drabiny` (`git show ec943c0f:docs/task-cycles/stopnie-drabiny/plan.md`, first 80 lines), as a precedent of the form, of a foundation step before Slice 1 and of a slice changing the styleguide.
- `.claude/skills/loop2-deploy/references/backup_and_restore.md`, found by a search for `SAVED_GAME_VERSION`: a change of the version erases the marker of the test account's saved state (lines about 282–301); see Concern 3.
- The main checkout's `node_modules`, to run ESLint's size rules on the worktree's files read only (the worktree has none); the probe and its output are kept beside this report.
- The picture `po/komputer-programy-okno.png` of the mockup, to see the window it settles.

## Working copies

My directory for working copies was `.runs/planner/` of the worktree: small scripts that located entries by identifier, the lists of ranges and of the test citations of decisions, the size probe's output and the drafts of the size report. It was removed before return (`rm -rf` by its full path); the one probe the report needs is kept as `reports/planner-sizes-probe.md`. No worktree or clone was made.

## Concerns

1. Slices 5, 9, 10 and 12 read close to the limit (148 798, 149 160, 143 263 and 146 700 tokens), and Slices 8 to 12 also read what the script does not count: files earlier slices make, named without backticks (`rule-sentence.ts`, `condition-edits.ts`, `condition-tree-edits.ts`), and the mockup's `notatka.md` with its pictures. Slice 9 may so read some 10 000–20 000 tokens over the limit. Proposed: run `slice_size.py` on the plan again at Slice 8's head, with those files then in backticks, before dispatching Slice 9, and split Slice 9 there if it is too large („+ warunek”, „+ nawias” and the stop of the indent at 360 px can go to a slice of their own).
2. Which existing tests break when „Mam co najmniej” enters `CONDITIONS` is known only for `tests/view/program-editor.test.mjs` (it writes out the keys; Slice 2 leaves it failing and Slice 3 makes it pass) and `tests/sim/data.test.mjs` (in Slice 2's *Change*). Tests that write out the Understanding after the first ingredient (`tests/sim/discovery.test.mjs` and others) may fail too; Slice 2 runs them and its executor reports any.
3. After the merge, which deploys, every saved game of version 20 is discarded (D-206), and per `.claude/skills/loop2-deploy/references/backup_and_restore.md` the change of `SAVED_GAME_VERSION` erases the marker in the saved state of the test account; the deploy after the merge should take that into account.
4. The foundation step writes eleven entries before any code; where its writer cannot word an entry without breaking a passage a test quotes, it returns the question as `foundation_step.md` gives, which stops the cycle before Slice 1.
5. Thirteen slices make a long cycle; the cut follows the measure of reading (the guideline of tests alone is about 42 000 tokens) and the rule of size (D-425), not the count of ideas.
6. The bound of 100 levels of brackets (Choice „depth bound”) is a limit of the code that the task foresees („program tak głęboki, że kod go nie przeczyta, sprawdzenie odrzuca”); an edit that would cross it changes nothing. The request should name it so that the human does not read it as a cap on depth.

**Unread material:**
- `guidelines/styleguide-browser-view.md`: read lines 1–175, 618–929, 1463–1644, 2275–2304 and 2466–2490; not read 176–617 (beyond the headings of "States of shared controls", 243–301 looked over), 930–1462 and 1645–2465.
- `guidelines/testing.md`: read whole save the table rows at lines 185–193 (the server's and the deployment's boundaries), of which the first 200 characters each.
- Decisions read whole: D-23, D-376, D-126, D-127, D-288, D-306, D-290, D-289, D-423, D-418, D-419, D-425. Read only as the task quotes them: D-308, D-310, D-121, D-486, D-93, D-131, D-342, D-401, D-206, D-396, D-270. Not read: D-90, D-91, D-292, D-295, D-296, D-297, D-300, D-301, D-303, D-350 (located by range for the slices' *Read*).
- Invariants read: program-closed-lists, program-rule-pick, simulation-inputs, content-identifiers, function-and-file-size, save-version, previous-save-programs-reader, rule-state-from-pick, streak-program-change, saved-program-edit, copy-save, trip-plan-progress. Not read: descriptions-setting-reading, browser-view-token-values, browser-view-focus-outline (located by range).
- Glossary read: program, program rule, rule group. Not read: repertoire, Understanding, copy, chronicle, phone layout, computer layout (located by range).
- Mockup: `notatka.md` whole and the picture `po/komputer-programy-okno.png`; the other pictures, `makieta.html` and `zrodlo/` not read.
- Code: read as far as needed to cut slices — `types.ts` 35–125, `data/conditions.ts` whole, `program-editor.ts` 370–597 and 596–1020, `rule-panel.tsx` 80–360 and 664–882, the function lists of `rule-list.tsx`, `rule-window.tsx`, `program-panel.tsx`, `program.ts` 786–909, `programs.ts` 135–180 and 280–330, `combat-line.ts` 55–80, `tests/invariants/test_program_closed_lists.py` whole, `tests/view/program-editor.test.mjs` 859–960, `tests/sim/saved-game.test.mjs` 181–214 and 2138–2160 and 2794–2830, `.the-way/elements/common/foundation_check.py` 1–110.

**Searches not found or unclear:**
- Which tests besides `tests/view/program-editor.test.mjs` and `tests/sim/data.test.mjs` write out the keys of `CONDITIONS` or the whole Understanding after the first ingredient: a search for „Zapas poniżej” and `itemBelow` in `tests/` finds 18 and more files, and reading them all was beyond the planner's measure; unclear which fail when the kind is added.
- Whether a task's change of the words of two rules of the styleguide has to go through the project skill `the-way-maintain-styleguide`: `AGENTS.md` names the skill "for their named work" and the earlier plan `stopnie-drabiny` changed the styleguide without it; unclear.
- Whether `balance/describe.mjs` words anything but the conditions of the reference programs: only its header and its function `conditionText` were read; with the reference programs unchanged it meets no joined condition.
- Whether D-288's binding paragraphs stay within the limits of WAY-05 (3 sentences or 300 words a paragraph, 600 words in all) once Foundation entries, rows 11 and 12 add to them: not measured; the foundation check reports it to the writer.

## Questions still open

None that waits for an answer before the plan. Two the orchestrator may want to confirm:

1. The bound of 100 levels (Choice „depth bound”) — proposed: keep it, as the code's limit the task foresees in To do 1, and name it in the request.
2. Writing D-288's and D-306's additions (Foundation entries, rows 10 and 11) in the foundation step, before the window exists — proposed: yes, as entries are written before code; the alternative is to give them to Slices 9 and 11, which would add `foundations/decisions.md` to their *Change* and bring Slice 9 over the limit.
