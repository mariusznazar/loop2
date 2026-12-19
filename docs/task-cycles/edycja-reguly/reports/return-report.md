# Return report — task "edycja-reguly"

- Status: done
- Commits (range `47b3b85b..975db126`): `ece3e96c` (foundation entries and one test comment), `975db126` (other places that state what changed).
- Check result: `foundation_check.py` without `--skip-test-citations` exit 0 (0 errors); `check_instructions.py` exit 0 (0 error, 0 warn, 126 info); the focused tests below exit 0; the full gate `npm test` not run (held back by the cycle).

## Foundation compared with code

Compared: every entry the foundation step wrote or changed (D-288, D-516, D-517, D-306, D-290, D-124, D-93, D-350, D-300, D-486, D-308, D-396, D-296, D-297, D-166, D-303, D-304, D-336, D-507, D-311, D-515, D-171, D-40, D-42, D-499, D-501, D-274, D-44, D-48, D-370), the invariants `design-token-contrast` and `descriptions-setting-reading`, the glossary entry `editing of a rule`, the part `browser-view` of the map, against the tests and the code of `47b3b85b` (names, tokens, numbers, files).

- Names and numbers that match: `--bracket` and `--bracket-border` in `src/browser/tokens.css` (lines 17 and 22); the hold of 0.4 s and the 5 px slop in `src/browser/view/rule-drag.ts:59,61`; the new files of `src/browser/view/` (`open-rule.ts`, `pick-cells.ts`, `program-head.tsx`, `program-panel-parts.ts`, `rule-editing.tsx`, `rule-picks.ts`, `rule-row.tsx`) all stand in `guidelines/coding-browser-module.md`; no reference to the withdrawn D-511 is left outside the log.
- Invariants: the sentence of `design-token-contrast` (`foundations/invariants.md`) and the docstring and pairs of `tests/invariants/test_design_token_contrast.py` agree (text roles against `bracket` at 4.5:1, `focus` against `bracket` at 3:1, `bracket-border` against `bracket`, `highlight`, `panel` at 3:1); the sentence of `descriptions-setting-reading` and `tests/view/descriptions-setting.test.mjs` agree (the key `loop2-descriptions-1` is kept, as `src/browser/view/descriptions-setting.ts` says). No change of either entry.
- What no longer matched, and its correction: only the pairs of examples (below), one entry that named an arrow (D-131) and one `tests:` clause that named the window (D-407).

### Decisions changed (all in `foundations/decisions.md`, commit `ece3e96c`)

Pairs of examples the foundation step held until tests exist — the part a test holds went into the clause `tests:`, a part no test holds stayed in the pair:

| Entry | Moved into `tests:` | Stays in the pair (no test holds it) |
|---|---|---|
| D-507 | „Usuń regułę” and „Usuń z regułami” drawn as the shared destructive button (`rule-editing.test.mjs`) | the „Porzuć zmiany” items, which were there before |
| D-124 | the whole pair: the editing of the new rule in place of the list with the pick of its condition open (`rule-pick-view`, `rule-editor`, `program-panel` tests) | none; *Verification* is now `tests:` only |
| D-288 | the editing in place of the list on both screens and its parts, the sentence of the row and the header, the frames and the bracket, the switch and the moves under „⋯”, the drag with the mouse and by a hold, no handle and no arrow | the arrow keys among the cells of the action and its target; the phone layout (row text alone, header collapser and text, the editing as wide as the area of the program); the chosen cell of a pick in `selected` |
| D-296 | a click on a group's header putting the editing of the group in place of the list, „Usuń z regułami” destructive at its bottom and in no header, no „✕” | the editing of a group in place of the list in the phone layout at 360 px, and the real phone tap, which were there before |
| D-297 | the whole pair (`rule-drag.test.mjs`, `rule-editor.test.mjs` no key, no arrow) | none; *Verification* is now `tests:` only |
| D-300 | the marks ✓ / ✗ in the editing, in a bracket, after a part that decided its list, for a group, after the end of the run, none on Programy (`condition-frames.test.mjs`) | the items that were there before (the row shows no mark, no „teraz 3”) |
| D-304 | the whole pair (`rule-editor.test.mjs`) | none; *Verification* is now `tests:` only |
| D-290 | the four named groups of the conditions in the data and the pick, the pick opening on the group the rule holds, the names of the groups over its cells (`rule-picks.test.mjs`, `rule-pick-view.test.mjs`) | two columns of cells on a computer and one at 360 px |
| D-306 | the editing opening with no pick open, the two-step pick of the action, one pick at a time, no moving on, the ways back to the list, the notes of the targets in a map run | 8 typed and the focus moved with the mouse; the phone tap with no hold; a number left with no Enter; a tap moving a rule — all there before |
| D-350 | the whole pair (`rule-editing-place`, `program-panel` tests) | none; *Verification* is now `tests:` only |
| D-486 | the switch pressed or not on both screens, no switch in the editing, the legend with its four states, none on Programy, gone while the editing stands | the 360 px touch layout, the descriptions at rest, no second switch for the legend alone |
| D-396 | the row of a rule and the header of a group in the phone layout with no arrow and no deletion (`rule-editor.test.mjs`) | none of the foundation step's items |
| D-336 | a click on „Teraz” or „Potem” while the editing stands (`rule-editing-place.test.mjs`) | the items of „Nowy program” and of the saved program |
| D-311 | the editing in the program panel in place of its list with the tabs and the drawing standing, no tab changed by „← Program”, not seen while the window of the end stands and standing again as it was | the clock going on and the map run not paused while the editing stands |
| D-515 | the whole pair (`hints-program-panel.test.mjs`, the editing in the tab „Program”) | none; the clock and the pause stay in D-311's pair |
| D-171 | the line and three buttons gone while the editing stands, back with the list (`rule-editing-place.test.mjs`) | the role of the line, the chronicle text |
| D-274 | „Gotowe” of the editing a main button (`rule-editing.test.mjs`) | „Pauza” a main button in the header while a rule is edited |
| D-516 | the position of „W nawias”, the shared switch of joined buttons, the shared button „⋯” with Escape | the top line of a bracket broken into two lines at 360 px (a violates example was written as its inverse: one line scrolling the page to the side) |
| D-517 | the whole pair (`hints-program-panel.test.mjs`) | none; *Verification* is now `tests:` only |
| D-40 | a bracket on `bracket` in the frame of the whole condition, its dashed edge in `bracket-border`; the shared controls reading the frame their place gives and falling back to `control-border` | a row's frame in a bracket and its `highlight` under the pointer; a control in a bracket in `control-border`; the frame of a bracket used outside a bracket |
| D-93 | the line over the list on both screens in both layouts (`rule-editor.test.mjs`) | none; the pair is gone |

Decisions changed for what no longer matched:

- D-131 *Verification*: the examples „↑” on the first program rule (an act that changes nothing) became „a drag of the first program rule let go at its own place”; the arrow is gone. Its *Rationale* sentence about „↑” stays as a record.
- D-407 clause `tests:`: „its window of a rule” became „its editing of a rule”.
- D-40: `tests/view/condition-frames.test.mjs:188-189` got two lines `decision: D-40` (the sentence of the background of a bracket and the sentence of its frame), so that the clause `tests:` of D-40 names a test that carries them; the plan item and the foundation report asked for this.

Not changed: D-482, the example „Opisy” of D-42 (task 6), D-486 *Rejected* (a rejected way), D-288's *Rejected*; D-303, D-308, D-166, D-44, D-48, D-499, D-501, D-370 needed no change (their pairs or clauses already match the tests).

- Invariants written or changed: none; their sentences match their tests (above). No rule new from the task, a decision or the human.
- Environment facts: none written. The change rests on no source outside the product the foundation lacks (the mockups are the product's own, quoted in `tokens.css` *Source*).
- Glossary terms: none written; `editing of a rule` was written by the foundation step and every use I found carries its meaning. The code name `rule panel` (`rule-panel.tsx`, the class `.rule-panel`) names the same thing; D-288 says so ("where another entry names the rule panel or the window of a rule … it is this editing").
- Part-map changes: none; the sentence of `browser-view` matches the code, and `foundation_check.py` finds every tracked file claimed.
- Projected entries written whole or in part by this step: none beyond the pair parts above.
- Rows of *Settlements to record*: all seven were written by the foundation step (rows 1 and 4 in D-516, row 2 in D-171, row 3 in D-517, row 5 as the withdrawal of D-511, row 6 in `guidelines/styleguide-browser-view.md:328`, row 7 in D-306); this step wrote none. The sentence „Przytrzymaj regułę, żeby ją przenieść.” (To do 10) stands in no entry; it comes from the task, not from a row, and no row asks for one.

## Other places that state what changed

Search: whole-phrase `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `window\s+of\s+a\s+(program\s+)?rule`, `rule[- ]window`, `RuleWindow`, `window\s+of\s+a\s+group`, `„Opisy”`, `\bOpisy\b`, `under\s+the\s+row`, `lying\s+over\s+the\s+rows`, `„↑”`, `„↓”`, handle and arrow in prose; Polish `okno reguły`, `uchwyt`, `strzałk`; the names `rule-editing`, `rule-picks`, `rule-row`, `open-rule`, `pick-cells`, `program-head`, `place-control-border`, `CONDITION_GROUPS`, `.rule-side`, `menu-bar-stacked`, `rule-window`, `condition-window`, `group-arrows`, `program-panel-parts`, `rule-sentence` outside `.the-way`; the log's binding sentences for `window`, `rule panel`, `arrow`, `handle`.

Changed (commit `975db126`):

- `.claude/skills/loop2-play/SKILL.md:448-453` and its copy `.agents/skills/loop2-play/SKILL.md` (byte-equal, `cmp` and `tests/agent_workflow/test_loop2_play_skill.py` pass): the line said the first step „1 Czynność” holds „Uderz”, „Kopnij”, „Odskocz” and „Obchód” together; „Obchód” stands in „Zbieranie”, the others in „Żywność i walka”. Now it names the six groups and tells which group holds which.
- Comments that said „window” for the editing: `src/browser/view/rule-panel.tsx` (lines 11, 19, 260, 271, 323, 372, 376), `condition-field.tsx` (lines 15, 28, 88, 268, 281-282, 317, 342, 743), `rule-pick.tsx:7`, `program-head.tsx:42`, `open-rule.ts:104`, and `run-screen.tsx:434` ("draws its rule panel under the row it changes" became "draws the editing of a rule in place of its list of rules").
- Test names and comments: `tests/view/condition-frames.test.mjs`, `condition-window.test.mjs`, `descriptions-game.test.mjs`, `rule-panel-descriptions.test.mjs`, `rule-pick-view.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs`, `hints-program-panel.test.mjs` (helper comments), `tests/sim/descriptions.test.mjs:24`. Identifiers (`mountWindow`, `windowOf`, `windows`) are code names and stay.

Named, not changed:

- `src/browser/view/hint-tracker.ts` (lines 6, 24, 67, 285), `src/browser/sim/data/hints.ts` (kind `ruleWindow`), `src/browser/view/rule-editing.tsx` (`HintWindow`, `places: ["ruleWindow"]`) and the D-482 test titles in `tests/view/hints-program-panel.test.mjs` (lines 754-1025), `tests/sim/hints.test.mjs:92`, `tests/view/hint-moments.test.mjs:380`: D-482's vocabulary, which task 6 restates.
- `src/browser/tokens.css:97-98`: the comments `Source:` of the two padding tokens say „in the window of a rule” as the record of the mockup review of 2026-12-11; a source record, kept.
- „Breaks:” comments that describe the old window as what a break would be, `tests/view/condition-window.test.mjs:277,395-396` and `tests/view/rule-editing.test.mjs:223,248,440`: they quote the earlier shape on purpose.
- `guidelines/styleguide-browser-view.md:1171` still names „↑” and „↓” of „Planu wyprawy”; those arrows of the trip plan stand (D-180).
- Entries kept as the task says: D-482, the example „Opisy” of D-42, *Rejected* of D-486 and D-288; the Rationale of D-131 (it says a player who presses „↑”).
- Not fixed on purpose (handoff item 5): the overflow of the page at 360 px with a condition nested five lists deep (a known defect, goes to the request); the `run.ts` re-export (outside the task); N-1 of the last review (`vh` on a phone with its address bar).

## Checks (command and exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (run at the start of this step, after the pair edits and again before the commits; no `--skip-test-citations`).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0 (0 error, 0 warn, 126 info).
- `npx prettier --check` on every changed `ts`, `tsx`, `mjs`, `css` file — exit 0.
- `npm test -- tests/view/condition-frames.test.mjs`, `condition-window.test.mjs`, `descriptions-game.test.mjs`, `rule-panel-descriptions.test.mjs`, `rule-pick-view.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs`, `hints-program-panel.test.mjs`, `tests/sim/descriptions.test.mjs`, `tests/agent_workflow/test_loop2_play_skill.py` — exit 0 each, one file at a time.
- A mistake of my own caught before commit: my first rewrite of `tests/view/descriptions-game.test.mjs` turned the code `assert.ok(window !== null …)` into `editing !== null` and a browser-window phrase („the window's own lasting storage”) into „the editing's”; I restored both before the run (`git diff` read line by line).
- `npm test` with no file not run (held back; nothing but me ran the tests: this repository has no CI run for this branch that I could see).

## Working copies

`.runs/return/` held the extracted *Verification* blocks, the test-title list, the base copy of the log, the hit lists and the edit scripts, and `.runs/fc0.txt` held the first check output; both removed before the commit. No finding rests on a probe input.

## Defects left uncorrected

- The pair of D-42 still names „Opisy” (until task 6).
- The test cases of D-482 still call the editing „window” (until task 6).
- Parts of the pairs that stay (layout, real touch, the clock while the editing stands) are held by no test; a browser check of the walk, which the cycle runs, covers them.
- A real finding for the request, not mine to fix: D-300's first pair item (the row shows nothing beside a condition) and D-306's pre-existing items were left as written; I did not check them against a test.

## Unread material

- The slice handoffs and executor reports (1-35) and `planner-report.md`, `fix-handoff.md`, `fix-findings.md`: not read; read only `foundation-report.md` and, for lines, `review-whole-report.md` (M-2) and `fix-report.md`/`review-fix-report.md` (grep for M-2, N-2).
- `plan.md` and `task-frozen.md`: read in parts (settlement table whole, the slices that name tests by grep), not whole.
- The test files were read by title and the `decision:` lines (extracted list), and whole only where a pair item needed it: `rule-editing.test.mjs` 222-520, `rule-drag.test.mjs` 560-705, `rule-pick-view.test.mjs` 240-345, `condition-frames.test.mjs` 170-220 and 285-360 and 395-545, `condition-window.test.mjs` 390-440, `rule-picks.test.mjs` 50-110, `run-screen.test.mjs` 455-535, `hints-program-panel.test.mjs` 1540-1650, `rule-editor.test.mjs` 186-212 and 700-770, `shared-controls.test.mjs` 2205-2275.
- The code of `src/browser/view/*` was read only at the lines the searches named; `foundations/decisions.md` entries not named above were not read beyond binding-sentence hits.

## Searches not found or unclear

- No test asserts that the editing is as wide as the area of the program in the phone layout, nor the two columns of a pick: I kept both in their pairs. If the browser check of the cycle covers them, a later return can drop the pair items; I could not tell from the files.
- I did not find a test for „the clock going on / no pause while the editing stands” (D-311): kept in the pair.
- Whether the Rationale of D-131 should stop naming „↑” is unclear; the method keeps a Rationale as it is, so it stays.
