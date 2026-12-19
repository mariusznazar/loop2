# Report — executor of slice 19, task "edycja-reguly"

**Status:** done

## Commits and files

- `c619fde8` — `tests/view/hints-program-panel.test.mjs` (+510 / -104).

## Checks (command and exit code)

- `npm test -- tests/view/hints-program-panel.test.mjs` — exit 1, 40 tests, 21 pass, 19 fail (output kept in `.runs/task-cycles/edycja-reguly/reports/executor-19-run1.txt`). On the slice's base (before my change) the same command ran with exit 0, 33 of 33 passing. Each of the 19 failures stops at an assertion that names the editing in place of the list, none at a setup error:
  - the four hints of the column standing while the editing stands (`expected [], got ["campfire","copyChange","discovery","ruleOrder"]`, hint 8, hint 5, hint 7's neighbour frame);
  - a row of a rule still standing while the editing stands (the move to another rule, the four closers, Gotowe / ← Program / Escape / deletion);
  - the list standing while the editing stands, in the three cases of the screen of a map run (the tab Program, the band of a discovery in the phone and the computer layout, the window of the end in both layouts).
- Passing in the file after the change, as before it: the cases of hint 7 in the editing (second place, as row 3 and D-517 give it), the two-panel cases, the end of the map run, the focus cases of „↑” and „Usuń”, the field of „Zapisz jako nowy program”, and the case of the tracker changed with no drawing.
- Check that the cases are right beyond their first failing assertion: a throwaway copy of the file (`tests/view/zz-probe.test.mjs`, removed, never added) with the assertions about "the list gone / no hint of the column while the editing stands" skipped ran 40 of 40 passing against the base code, so what follows those assertions (the list and the stack back after „Gotowe”, the frame's „✕” in reach, hints counted as shown once the list is back, the phone tab and window cases) holds on the code that stands. Output: `.runs/task-cycles/edycja-reguly/reports/executor-19-probe-old-code.txt`. This is not a check of the code of Slice 21.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 for failures in other files (the styleguide, `tests/sim/condition-marks.test.mjs`, `tests/view/group-arrows.test.mjs`, `tests/view/account-screen.test.mjs` and others, later slices'); none line names `tests/view/hints-program-panel.test.mjs`. Run after `git add`.
- `npx prettier --check tests/view/hints-program-panel.test.mjs` — exit 0.

## Own-work check (section 3)

Requirement most likely not met: "the hints do not count as shown while the editing stands" and "a hint whose moment came and went during the editing is not counted as shown though it never stood" (D-517, *violates*). A check with `told(game, "stood", id)` stands in three cases: the stack case (four ids, with a control that the same ids are told once the list is back), the case of „+ reguła” (hint 8) and the case of the band that ends during the editing (hints 4 and 7, with the control that hint 4 stands and counts at the next discovery). The mechanism of `stood` is shown working in jsdom with `layOut` and `framesDrawn` by the control halves, which pass on the base too (probe above). Whether Slice 21's code makes the "never told" halves pass is not seen yet.

## What changed in the file

- Header comment: the contract the editing cases hold the code to (the classes `.rule-panel`, `.rule-list`, `.copy-section` / `.copy-line`, `.hint`, `.discovery-band`, `.program-panel`), as `tests/view/rule-editing-place.test.mjs` gives it.
- Rewritten for the editing in place of the list: the stack case (hints 4, 7, 8, 5 none during the editing, told as stood none, once „Gotowe” brings the list back in one stack under `.copy-section`, hint 8 at the line „Niezapisane zmiany.”); hint 8 after save / discard / undo (each closes the editing first); hint 5 from the second rule (stands only after the list is back); the field of „Zapisz jako nowy program” (closes the editing first); the close cases (Gotowe added to ← Program, Escape, deletion; the row under the frame inert and the focus on the frame's „✕” once the list is back); the case that counts a frame as stood (hint 8 never told while its editing stands, told once the list is back).
- Replaced: the two cases of a window over the stack (hint 8 under a new first rule; the editing of a rule group over hint 5) by two cases that no frame stands over the editing, no control is out of reach and the frame's „✕” is in reach once the list is back (cause: D-517 and the task's To do 1, third sub-point: "a window over a frame of a hint no longer happens"; the sentence of D-482 about such a window is the one task 6 removes).
- Replaced: "a window moving to another rule ends nothing of hint 7" (run, programs) by "the editing of another rule opens after the close that ended hint 7, with no frame of it and no beginning told" (cause: another rule opens only after „Gotowe” or „← Program” — the task's To do 3 and D-288 — so no editing moves to another rule; the case now holds that the close ends hint 7 and the next editing begins nothing).
- Added: the band of a discovery that ends while the editing stands (hints 4 and 7 never stood, never counted; hint 4 stands and counts at the next discovery); the tab „Program” of the phone layout (editing in place of the list, tab change and back leaves the same editing with its pick open and the typed „35”); the band of a discovery over the column with the editing open under it and no hint of the column, in the phone and the computer layout; the editing out of sight while the end-of-run window stands and back as it was once it closes, in both layouts. These use the screen of a map run (`createRunScreen`) built with `controlsOver` and the real state of the screen Przejście, as `tests/view/run-screen-phone.test.mjs` builds it.
- Hint 7 at its second place in the editing: the case "once brought back, the pick of „Zapal — ognisko” ..." now also holds that no frame of the column stands beside it. The other hint 7 cases are unchanged except that `windowOf` is renamed `editingOf` and a few messages say "editing".
- `decision:` lines: D-517 (its first sentence up to „(D-171).”), D-515 (the sentence of the tabs; the sentence of the band of a discovery), D-311 (the sentence of the editing and the end-of-run window), D-482 (its existing sentences). The D-482 sentence about "a window of a program rule or of a rule group covers that „✕” whole" is no longer quoted by any case of this file (its two cases were replaced).
- Row 1 (D-288 / D-516 shared controls) and row 4 (W nawias) of the task's settlements are not held by this file: no case here touches the switch, the „⋯” or „W nawias”; the *Goal* of the slice names only row 3 and D-311 / D-515.

## Choices

- A case of the phone layout and the end-of-run window sits in this file because the *Goal* says so; it builds the screen of a map run, not only the panel. Way rejected: leaving them for a file of the screen (the slice's *Change* is this file alone). Cost if wrong: the cases stand twice in later slices.
- The case of the band uses `firstChill()` and the player's „+ reguła”, because the first rule of the copy is the game's at the first chill and no row of a rule exists to click before it. Rejected: a state with a band made by hand (`withCampfireBand`) on the screen — the screen draws the band from the real text of a discovery; `firstChill` is how `run-screen-phone.test.mjs` gets it. Cost if wrong: a later change of how the first chill is written breaks the precondition (it asserts the minute 84 and the discovery).
- I did not test "hint 7 stands in the editing with the band of the campfire still standing": whether the pick begins a moment that the band's discovery began already is not settled by D-517 or the task. Cost if wrong: none now; a case could be added by the slice that settles it.
- The second place of the campfire's hint: kept unchanged, as row 3, D-517 and the task's Q2 give it.

## Reach beyond the dispatch

None beyond the dispatch's own list; I searched the repository for `rule-list`, `.copy-section`, `.copy-line`, `.end-window`, `.discovery-band` and `.tabs button` only inside the files the cases of the slice already build on (`tests/view/run-screen-phone.test.mjs`, `tests/view/rule-editing-place.test.mjs`, `src/browser/view/run-screen.tsx`, `run-screen-state.ts`, `program-head.tsx`, `rule-panel.tsx`, `rule-editing.tsx`) to learn their classes and calls.

## Other places that state what changed

none. The slice changes a test file alone; no count, name, list or path that another file states is altered. A search for the removed titles ("a window of a rule group lies over the stack", "a window moving to another rule ends nothing of hint 7") in `git ls-files` outside `.the-way` found no other file naming them.

Code taken over from code that exists: `controlsOver`, `recordedTracker`, `wiredPanel`, `click`, `key`, `framesDrawn` and `layOut` are the file's own and reused. Two helpers I wrote repeat helpers of other test files, as each test file of this repository keeps its own (`shown` — of `tests/view/run-screen-phone.test.mjs`, `end-window-game.test.mjs`, `hints-run-screen.test.mjs`; `tabNamed`, `firstChill`, `completedRun` — of `run-screen-phone.test.mjs`). Whether `part The rest of the exemplar` of the coding guidelines lists them as repeated on purpose I did not check (not in the dispatch's *Read*); the orchestrator may want them merged into a shared helper, which is outside this slice's *Change*.

## Working copies

A scratch directory `.runs/executor-19/` (a probe script, its outputs, a script making the throwaway test file) and the throwaway `tests/view/zz-probe.test.mjs` stood in the worktree; both removed before returning. Kept in `reports/`: `executor-19-run1.txt` (the failing run) and `executor-19-probe-old-code.txt`.

## Unread material

- The task file outside the ranges named (read lines 28-47, 90-95, 145-160, 278-288, 345-349 only).
- `guidelines/styleguide-browser-view.md` and `guidelines/coding.md`: not read (the slice changes a test file; neither bears on a test's content; `guidelines/testing.md` read whole).
- Foundation entries D-288, D-311, D-515, D-516 and D-517: read whole. D-516 holds rows 1 and 4, not touched by the file.
- `src/browser/view/hint-tracker.ts`, `hint-reading.ts`, `program-panel.tsx`: not read; the cases use the tracker only through `told(...)` and the classes above.

## Searches not found or unclear

- Whether D-517's *Rationale* sentence ("Accepted with it: where the player opens the editing while the band ... lost until the hints are brought back") may carry a `decision:` line: it is no binding sentence, so I wrote the case with no line for it and named it in a comment only.
- Whether a pick of „Zapal — ognisko” begins hint 7 while the band of the campfire's discovery is still standing and its moment began: not settled by D-517, the task or D-482 as written; no case written.
- `python3` was not found in the Git Bash of this session (a heredoc with `python3` failed), `python` runs; the foundation check ran as `python -B …`.
