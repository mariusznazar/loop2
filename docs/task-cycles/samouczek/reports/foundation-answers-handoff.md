# Handoff: foundation entries, answers and places to change, task samouczek

Your stage, boundary and rules are those of `reports/foundation-handoff.md`.

## Answers to your questions

- **Q1, D-04: your way a.** Reason: *To do* 3 („do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu”) and *To do* 4 (the second place of the hint on the campfire from the pick until the window closes) are accepted behaviour that a saved game of hints shown alone cannot give; a memory of the page is the smaller reading, and keeping those facts in the saved game would cost a version of the save to undo.
- **Q2, D-207: your way a.** Reason: *To do* 3 and row 2 of *Settlements to record* have a hint counted as shown not come back on any device, which needs the state that counts it saved.

Both entries are marked `the cycle's`; keep in your report the passages of the accepted task that give each outcome, quoted, and any added pair word for word.

## Places that still state the old thing (WAY-420)

Your report names them; no slice of the plan holds their files, save the one in your own file. Change them, and commit them:

- `foundations/decisions.md`, D-42: the gloss of `window-frame` as the frame of the window of a rule or of a rule group. Keep word for word a sentence or a part of one that a test quotes by a line `decision:`.
- `foundations/invariants.md`, design-token-contrast: the same gloss, with the same care for what a test quotes by a line `invariant:`.
- `tests/invariants/test_design_token_contrast.py`: its docstring that repeats the gloss — the docstring alone, no check.

Run `npm test -- tests/invariants/test_design_token_contrast.py` and `python -B .the-way/elements/common/foundation_check.py` after.

The places your report names in `guidelines/styleguide-browser-view.md`, in `src/browser/view/` and in the tests of the body row belong to later slices; leave them.

Add your answer to the report as a second report file, `.runs/task-cycles/samouczek/reports/foundation-report-2.md`, with the same sections.
