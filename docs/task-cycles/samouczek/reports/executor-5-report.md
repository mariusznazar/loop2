Status: done

# Executor report — slice 5 (the rules of the hint places under the body row go)

## Commits
- `b873a925` refactor: :recycle: the rules of the hint place under the body row go with their tests (on `task/samouczek`, base `f8fd96c9`)

## Files changed
- `src/browser/run-screen.css`: removed the rule `.body-row > .hint-place` with its comment (computer layout, the stack under the cells of the body row), and in the phone block `@media (width < 1280px)` (the layers of the phone layout) removed the rule `.body-row > .hint-place { position: relative; z-index: 2; }`; the comment of that block lost its clause about the hint under the cells of the body row. Lines of the handoff were stale: the rules stood at 956-963 and 2399-2402 and the comment at 2385-2387, not at 984-995 and 2410-2432; the content matched.
- `tests/view/run-screen-phone-look.test.mjs`: the test "the bar of the tabs stands over the program column, … and a hint under the body row over the bar" is renamed without the hint clause and no longer creates or checks a `.hint-place` under `.body-row`; its comment lost the sentence on the hint under the body row. The assertions on the bar (`z-index` 1) and the program column (`position` relative, `isolation` isolate) stay.
- `tests/view/end-question.test.mjs`: the three `place.panel.filter((name) => name !== "hint-place")` calls became `place.panel`; the comment "The stack of the hints of the copy takes no height…" went.
- Totals: 3 files, 6 insertions, 37 deletions (per `git diff --stat` before the commit).

## Checks (exit codes, run on the slice's HEAD after the edits)
- `npm test -- tests/view/run-screen-phone-look.test.mjs` — exit 0, 9 of 9 pass.
- `npm test -- tests/view/end-question.test.mjs` — exit 0, 17 of 17 pass.
- `npm test -- tests/view/body-row.test.mjs` — exit 0, 25 of 25 pass.
- No failing test; so no base comparison was needed. No foundation check named by the slice; none run. Full gate not run (per orchestrator).
- Own-work check: the requirement is "nothing a player sees changes and no rule or comment of the stack under the body row is left in `run-screen.css` or the two tests". Check: `rg` for `hint-place` in the three files and the CSS `body-row > .hint-place` selector — the only remaining `hint-place` references are in other files (see below). The three focused runs above show the screens still render with the expected panel order and bar/column stacking.

## Other places that state what changed
- Searched: `hint-place`, `body-row > .hint-place`, "under the cells of the body row", "under the body row", "hint under the body row", "stack of hints" over the repository excluding `.the-way/`.
- Changed: the three files above.
- Named, not changed (outside the slice's *Change*):
  - `src/browser/view/world-area.tsx:21` — a comment says the screen draws under "Teraz" and under the cells of the body row its hints (D-482). It now states an old thing; it belongs to a later slice or the orchestrator's decision.
  - `src/browser/run-screen.css:2300` and `:2306` mention "under the body row" for the backpack and the goods card; they do not concern the hint place, so no change.
  - `tests/view/hints-program-panel.test.mjs:573` and `:589` mention "the stack of hints in the column of the program" and query `.hint-place` in the program column; not under the body row, so not a stale place of this change.
  - `foundations/decisions.md` (D-515 text "under the body row", lines 12365 and 12744) concern the band of a discovery, not the hint place; no change.
- `guidelines/styleguide-browser-view.md` contains the hint-place rules only in its "States of shared controls" and "Contrast" sections (D-482 in the kitchen-sink list); none states a rule for `.body-row > .hint-place`. Not changed.

## Unread material
- `guidelines/styleguide-browser-view.md`: my read returned lines 1-930 of 1748 (the tool's view was partial); lines 931-1748 are unread. The slice removes rules, adds no value, so I judged the rules of values and roles unaffected; a reviewer should confirm nothing in the unread part names the removed rule.
- `.runs/task-cycles/samouczek/task-frozen.md:42` (the To do item 1, last bullet) — not read by me; the slice's *Goal* was enough for the change. (Named in the handoff's *Read*.)
- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` — not read. Reason: this slice alters no behaviour and no screen a player sees (the handoff's "Risk: none; nothing a player sees changes"); the removed rules targeted a place no panel draws. This is a judgement, not a check.
- `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md` — read whole (the last read through the tool's cap; the SKILL.md file was read whole).

## Searches not found or unclear
- Handoff line numbers for `src/browser/run-screen.css` (984-995 and 2410-2432) did not match the file; the content is at 956-963 and 2399-2402 (and comment 2380-2388). Unclear whether the orchestrator's numbering came from an earlier state of the branch; the content matched, so I acted on the content.

## Reaches beyond the handoff
- Read `.the-way/task-cycle/change/SKILL.md` whole, and `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md` whole; read `guidelines/styleguide-browser-view.md` partly (see above). Grepped `src/browser` and `tests/view` for `hint-place` and `body-row` to confirm the body row has no hint child (`body-row-cells.tsx` renders the row without one).

## Defects left uncorrected
- None found within the slice's files. The `world-area.tsx:21` comment above is a stale description, named and not changed.

## Working copies
- None created. Logs of the three test runs sit in `.runs/executor-5/` (`t1.log`, `t2.log`, `t3.log`); they are logs, not working copies, and remain there (ignored by `.gitignore` under `.runs/`).

## Choices made
- Removed the phone rule `.body-row > .hint-place` together with its computer-layout counterpart rather than keeping an empty block; the `@media` block keeps its two remaining rules and its D-396 comment.
- Renamed the test title to drop the hint clause instead of deleting the test, because its bar/column assertions still hold (the slice says it "keeps what it says of the bar of the tabs and the program column").
