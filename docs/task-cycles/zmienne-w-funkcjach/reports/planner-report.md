# Planner report — zmienne w funkcjach

- Status: done with concerns
- Plan: .runs/task-cycles/zmienne-w-funkcjach/plan.md, 15 slices
- Size report: .runs/task-cycles/zmienne-w-funkcjach/plan-size.md, exit code 0; four slices fit by ranges of one file each: 4 (`saved-game.ts`), 5 (`saved-game.test.mjs`), 7 (`tokens.css`), 14 (`condition-field.tsx`)
- Open design choice (WAY-135): none found. The two roles the turquoise field and the underline need (D-40, D-42, `design-token-contrast`) follow from Settlements to record, row 16, and from the mockup Mariusz chose; the plan names them under Choices, 7.

## Concerns

1. The size script does not count files an earlier slice creates (`function-variables.ts`, `variable-edits.ts`, `variable-words.ts`, `variable-choice.tsx`), so the reading of Slices 6, 8, 10, 11, 12, 13, 14 and 15 is larger than the report says, by my estimate 5 to 25 thousand characters. Slices 8, 10, 12 and 14 stand near the limit of 375 000. Measure those slices again once Slices 1 and 6 are made; each of the four can drop to ranges of one file it changes. The guidelines of the part `browser-view` with those of the tests take about 295 000 characters of each view slice; that is why there are nine of them.
2. In Slice 4 three tests turn red until Slice 5, which its Goal names.
3. `src/browser/view/rule-editing.tsx` changes in Slices 10 and 12, narrowly; `open-rule.ts` does not change. The other task changes both.
4. The mockups lie outside the worktree, so the size script cannot name them; Slices 7, 10, 11 and 13 name them in *Read* without backticks.
5. The ranges of `foundations/decisions.md` are those of the base; entries written by earlier slices move them. The identifier after each range is the address.
6. The save version is 45 unless `main` brings a higher one first; Slice 4 says what to do then.
7. The hint of the other task („wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie”) stands nowhere in `src/browser/sim/data/hints.ts` at the base, so there is nothing to change here. If that task merges first, its hint skips the step of choosing the variables: worth a word to that task, not a change in this one.

8. The agent of the foundation entries writes all rows but 3 and 22 before Slice 1, so the log describes behaviour that later slices make. Present tests quote sentences of D-93, D-164, D-1141, D-1142, D-1143, D-1147, D-1148 and others in lines `decision:`; that agent keeps the quoted sentences or changes the quotation in the same commit, and runs `python -B .the-way/elements/common/foundation_check.py`.

## Changes after the review of the plan

- The foundation entries left the slices, except the two invariants written with their tests: row 3 in Slice 1 and the new row 22 (the contrast pairs, split off row 16) in Slice 7. Each slice names in *Read* the rows it needs.
- The classes of model are set against an orchestrator of the class Sonnet: `strongest` for Slices 1, 5, 6 and 11, `cheaper` for Slice 9 alone (a move, about 100 000 tokens of reading), `same` for the rest.

## Guidelines missing or uncertain

- No rule says whether each file of the view has to stand in the table of files of `guidelines/coding-browser-module.md`: the files `function-*.tsx` in use are not in it. The plan adds lines only to the table of the simulation, where they are.
- The styleguide rule "A line at a text takes the colour of that text" and the turquoise underline of the chosen mockup do not agree; Slice 7 writes the exception into that rule.

## Order against the styleguide example

The view slices follow the example of the plan of an interface change: values in the source (7), a shared form of the rows (8), then one part of the screen at a time (10 to 14), its readers last (15). The simulation, the check and the save stand before them, since every screen reads them. No library or environment is added.

## Reaches beyond the dispatch

- Read the mockups in `.runs/refine/puste-miejsca/`, which the handoff names; changed nothing there.
- Ran ESLint with a lower limit on lines of a function over files of the view and the simulation, reading only. No test, no build and no browser was run.

## Working copies

None. `.runs/planner/` in the worktree held the source of the plan and short scripts that filled and corrected it; removed before returning.

## Unread material

- Mockups `m1a-wiersz.png`, `m1a-telefon.png` and `m2b-poprawiona-telefon.png`: not opened; `m2b-poprawiona.png`, `m3a-w-funkcji.png` and `m4-wypelnianie.png` seen.
- `guidelines/coding-browser-module.md`: lines 1-29 only in a cut preview; the rest read.
- `src/browser/sim/saved-game.ts`, `carried-programs.ts`, `types.ts`, `game.ts`, `understanding.ts`, `condition-field.tsx`, `condition-edits.ts`, `program-panel.tsx`, `program-head.tsx`, `chronicle-entries.ts`, `end-window-lines.ts`, `rule-list.tsx`: the parts on functions and rules, not whole. `rule-row.tsx`: all but its last lines.
- Foundation entries named by the task: D-126, D-131, D-289, D-306, D-310, D-376, D-440, D-442, D-547, D-992, D-164, D-93, D-206, D-987, D-988 and D-1018 located by range and read through the quotations of the task and the comments of the code, not whole; D-40 and D-42 with their last paragraphs cut; D-990 and D-1140 to D-1150 whole. Every slice that changes one of them reads it whole.
- `.runs/orchestrator/index.md`: the beginning only.
- The tests were read by their names and settings, not whole.

## Searches not found or unclear

- A text of a hint with „Zrób z tego funkcję” in the source of the game: not found, one search over `src`, whose control hit was `rule-editing.tsx`.
- Whether `tests/sim/carried-fields-43.test.mjs` really turns red after Slice 4: unclear without a run; the plan treats it as red.

## Open questions

none
