# Planner report — samouczek

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/samouczek/plan.md` — 20 slices (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13a, 13b, 14, 15, 16, 17, 18, 19) and 9 rows of foundation entries
- **Size report:** `.runs/task-cycles/samouczek/plan-size.md` — every slice fits; slices 2, 5 and 18 fit by ranges of a test file, slice 19 by ranges of `src/browser/run-screen.css`
- **Check result:** `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/samouczek/plan.md` exit 0. No product test was run (none is the planner's; the human holds the full gate).

## Open design choice

None found. Reading the code showed no entry the change needs beyond the task's rows and *Decisions in play*, except two consequences named as rows 4 and 5 of Foundation entries (see concern 2), and no reserved technology choice.

## Concerns

1. **The guidelines nearly fill the reading of a slice of the browser view.** `guidelines/styleguide-browser-view.md` is 209 816 characters (about 84 000 tokens) and `guidelines/testing.md` 100 087 (about 40 000). A slice that writes tests and code of the browser view must read both plus `guidelines/coding.md` and `guidelines/coding-browser-module.md` — about 357 000 characters of the 375 000 the limit allows — leaving about 18 000 characters for the task, the foundation and the code. So browser work is cut into a slice of tests (failing until the next) and a slice of code that writes no test and needs no `testing.md` (Choice C16). Slices 13b (144 162 tokens), 16 (145 977) and 17 (143 757) stand near the limit, and Slice 1 lengthens the styleguide by perhaps 4 000 tokens before them; 16 and 19 then fit by ranges of `src/browser/run-screen.css`, 13b by ranges of `tests/view/menu-bar.test.mjs`. The size of the two guidelines is a finding for the owners of the guidelines, not of this task.
2. **Two decisions beyond *Decisions in play* change.** D-337 says „the health cell, which is no button and holds the place of their frame”, and D-44 builds of the kind of the button of a cell of the body row only „the cells of temperature, satiety and nature energy”; To do 6 (row 5) makes the health cell a button, so both must change (rows 4 and 5). D-44 also gets the hint frame as a shared control (To do 8). The orchestrator decides whether these fall within what the task carries; I read them as consequences of row 5 and To do 8.
3. **Tests quote decision sentences the foundation step changes.** By `decision:` lines, 109 quotes of D-280, D-285, D-313, D-337, D-40, D-42, D-44 and D-450 stand in about 30 test files. Choice C2 asks the foundation step to add sentences and keep every quoted sentence word for word; the sentence of D-337 on the health cell (quoted in `tests/view/body-row.test.mjs:553`, `tests/view/shared-controls.test.mjs:899`, and by prefix in two more files) and the first sentence of D-450 cannot stay, and Slices 17 and 18 bring those quotes along. Until they are made, the foundation check fails on those quotes if the foundation step rewrites them. The command that lists the quotes: from the worktree root, `grep -rnoE 'decision: D-(313|450|337|44|280|285|40|42) "[^"]{0,70}' tests`.
4. **The plan names the interfaces the test slices and the code slices share** — `HINTS` and its keys, `ADD_RULE_REASON`, `hints: { shown, restored }`, `markHintShown`, `restoreHints`, `ReactHints({ hints, onClose, onShown })`, `momentHolds(id, state, facts)`, `createHintTracker({ get, act, halted })` with `standing`, `stood`, `closed`, `ended`, `observe`, `hints` among the controls of a screen, `onRestoreHints` of `createMenuBar` — so that a test written before its code tests what the code slice makes. A code slice that finds a name unworkable says so; it does not silently write another.
5. **Hint 2 changes its words** (Choice C4): the game at the base solves a map only when every requirement of its solving condition is met, and several maps ask besides the streak for beaten attacks or for stones in the backpack, so „Pełna passa rozwiązuje mapę” is untrue there once the hints come back. Old and new words stand in Choice C4 for the request.
6. **Failing tests between slices, by design:** Slice 2 leaves `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/previous-programs.test.mjs` failing (they pin version 17) until Slice 3; each test slice (5, 7, 9, 11, 13a, 13b, 17, 18) leaves its files failing until the code slice its *Goal* names.
7. **Margins of the rule of size** (D-425), measured at the base with a probe (below): `RuleListView` 198 of 200 lines (Slice 12 adds nothing to it), `EndWindowView` 193 (Slice 16 moves its block of the discovery out first), `RulePanelView` 184 (the second place of hint 7 is put in `rule-window.tsx` instead), `AccountMenu` 165, `CharacterRow` 165, `MapsView` 167, `run-entry.ts` `build` 172, `ProgramPanelView` 159; files `src/browser/sim/game.ts` 789 of 800 (Slice 2 adds only the field of `newGame`), `program-editor.ts` 793, `rule-panel.tsx` 695, `program-panel.tsx` 692, `rule-list.tsx` 642. None stands over a threshold, so no slice of moving begins the plan.

## Guidelines found missing or uncertain

- `guidelines/testing.md` asks that a new state of a shared control get its case in `tests/view/shared-controls.test.mjs`; for a new control whose behaviour needs laid-out boxes (the cover of what lies under the frame), the plan puts that behaviour in a new file, `tests/view/hint-frame.test.mjs`, and the drawing of the control in `shared-controls.test.mjs` (Slice 5). The guideline does not say where such a case belongs.
- `guidelines/coding-content-data.md` and `guidelines/coding-browser-module.md` hold tables of files of their kind; the new files (`src/browser/sim/data/hints.ts`, `src/browser/view/controls/react-hint.tsx`, `hint-moments.ts`, `hint-tracker.ts`) get no row, as a file added after the last audit has none. Not missing, noted.
- The size of the styleguide against the limit of reading of a slice (concern 1).

## Order of work against the styleguide's example

The example orders: environment and library, values in their source, one screen, its states. Here no environment, library or token value changes; the plan writes the rule of the styleguide first (Slice 1), then the shared control with its states and its sample on the kitchen-sink page (Slices 5–6), then the screens one by one (Slices 10, 12, 14, 15, 16, 19). It follows the example where it applies.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md` whole — to learn whether a guideline may be read in part (it may not), which drove concern 1.
- `.the-way/task-cycle/slice_size.py`, its docstring — how *Read* and *Change* are counted.
- `.the-way/task-cycle/remarks_check.py`, its docstring — the form this report's sections must take.
- `foundations/decisions.md` D-337 (11743-11868), D-42 (5121-5136), D-43 (5138-5151), D-41 (5106-5119), D-120 (8072-8113), D-324 (11596-11615) whole — the first because the change goes against its sentence on the health cell, the others read as they stood inside ranges I opened.
- In the main checkout `the main checkout of the repository` (at the base commit, read only): the plan and the size report of the cycle `katalog-przedmiotow` from git history (`git show 53a0988d:docs/task-cycles/katalog-przedmiotow/plan-size.md` and its `plan.md`) — to see how an earlier plan of this product fitted the guidelines into the limit; and its `eslint.config.mjs` and `node_modules` for the size probe below.
- Code and tests read to cut slices: `src/browser/sim/types.ts` (GameState), `src/browser/sim/data/actions.ts:100-215`, `src/browser/sim/data/maps.ts` (solving conditions), `src/browser/sim/solving.ts`, `src/browser/sim/program.ts:580-619`, `src/browser/sim/run.ts:300-327`, `src/browser/sim/body.ts` (health), `src/browser/view/status-row.ts`, `src/browser/view/discovery-band.tsx`, `src/browser/view/discovery-rule.ts:30-60`, `src/browser/view/program-editor.ts:230-244`, `src/browser/view/end-window.tsx:120-160`, `src/browser/view/maps-screen.tsx:197-311`, `src/browser/view/body-row.ts:281-311`, `src/browser/view/rule-window.tsx` (`useCoverBelow`), `src/browser/view/run-screen.tsx:60-120, 250-275`, `src/browser/view/run-entry.ts:1-60`, `src/browser/view/state-store.ts:35-75`, `tests/view/menu-bar.test.mjs:396-414`, `tests/sim/saved-game-pieces.test.mjs:268-285`, `tests/sim/saved-game-spells.test.mjs:215-230, 575-590`, and searches for the version 17 in `tests/`, `guidelines/`, `balance/` and the skills.

## Working copies

- `.runs/planner/` in the worktree (`.runs\planner`): small Python scripts that printed line ranges and character counts of entries, lists of headings and quotes, and `size/`, a copy of `tests/quality/eslint-size-rules.mjs` with the thresholds lowered to 140 and 600 and its config read from the main checkout, run with a junction `size/node_modules` pointing to `the node_modules of the main checkout`. The junction was removed alone first (`cmd /c rmdir` on the junction, the main checkout's `node_modules` checked present after), then the whole directory; both removed.
- Kept beside this report, for the finding of concern 7: `.runs/task-cycles/samouczek/reports/planner-size-probe/size.mjs` (the probe) and `.runs/task-cycles/samouczek/reports/planner-size-probe/out.txt` (its output). Command, from a directory holding the probe and a `node_modules` that resolves ESLint and typescript-eslint: `node size.mjs the main checkout of the repository`.
- No worktree, clone or screenshot was made. `git status` of the worktree and of the main checkout is clean.

**Unread material:**
- `guidelines/styleguide-browser-view.md` read in part: lines 1-90, 424-763, 885-970, 1461-1535, 1768-1957, 2110-2221, 2273-2296 and the list of its headings; not read: 91-423 (values, focus, contrast, states of shared controls), 764-884, 971-1460 (Mapy, Wiedza, Postać, program editor), 1535-1767 (scene), 1958-2109, 2222-2272. Slice 1 and every browser slice read it whole.
- `.claude/skills/loop2-play/SKILL.md`: its headings only; the walking slices read it whole.
- `.runs/orchestrator/index.md`: lines 1-120; `.runs/orchestrator/index-run.md`: not read. I selected and read decisions by identifier instead.
- Decisions the dispatch lists among those that bear on the task, not read whole: D-51, D-54, D-133, D-168, D-170, D-171, D-173, D-216, D-329, D-368, D-370, D-371, D-395, D-397, D-399 and D-401 (their binding sentences in the index only for D-399, D-401 and D-386), D-421, D-443, D-441. Of these the plan's *Read* names D-171, D-329, D-401 and D-386 by range for slices; their bearing is on the moments of hints 8 and 1 and on the reader of previous programs, as the task's passages quote them.
- `.the-way/elements/common/way_of_working.md`: only its section „Reading the foundation”, as the dispatch selects.

**Searches not found or unclear:**
- Whether `foundation_check.py` compares a `decision:` quote with the decision's text as a substring after whitespace is joined — not read; Choice C2 and concern 3 rest on that reading.
- Whether a hint whose moment passed unseen before the hints are ever brought back comes at its next moment: the table's „pierwszy” and To do 3's „podpowiedzi nie zużywa” read two ways; Choice C5 reads it as coming at its next moment, which makes „pierwszy” and „następny” one rule.
- Whether hint 5's moment ends when the copy falls below two rules: the table's end column („Koniec tego przejścia”) says no; the plan keeps it until the end of the run (Slices 7, 8).
- No earlier `plan-size.md` under `.runs/` of this repository or of its worktrees; one found only in git history (`53a0988d`).

## Questions still open, with proposed answers

1. Rows 4 and 5 (D-337, D-44) — written in the foundation step with the task's rows? Proposed: yes; they follow from Settlements row 5 and To do 8 and change no meaning the human did not settle.
2. Hints 4 and 7 stand under the heading of the copy, not right under the band (Choice C12) — acceptable as „przy pasku odkrycia”? Proposed: yes; right under the band they would cover „Zapisz w programie”, which hint 8 points to, and the heading of the copy is the next line under the band.
3. The second place of hint 7 right under the window's header rather than under its action — acceptable? Proposed: yes; under the action it would enter `RulePanelView`, 184 lines of 200, and „✕” uncovers the fields.
