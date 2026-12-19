PASS 975db1264701b7dabfed29602e70ff36d45babd9

# Review of the return step — task "edycja-reguly"

- Range: `47b3b85b..975db126` (`ece3e96c`, `975db126`), computed with `git diff` / `git log`; `git rev-parse HEAD` = `975db1264701b7dabfed29602e70ff36d45babd9`, the head given. `.the-way` at `33adedc8…`, the commit the gitlink records.
- Judged against: the return step's method (`.the-way/task-cycle/skill/return_step.md`), the frozen task (whole), the foundation step's report (the pairs it wrote and what each held), the return report, and the entries the range changes, read in `foundations/decisions.md` at head.

## Blocking findings

none

## Minor findings

### M-1 — a test name still says "window" for the editing
`tests/view/rule-panel-descriptions.test.mjs:174` — the test title still ends "…, and no window of a rule holds one". It is a D-486 test of the editing (its body checks `mountWindows(...)` editings and asserts "no switch anywhere in an editing"), not D-482 vocabulary. The return report (section "Other places that state what changed") says the test names of this file were changed; this one was missed. WAY-420 asks the return step to correct a test name that states as today what changed. Effect: a reader of the test list reads an old word. D-288 says that a "window of a rule" in another entry means this editing, so nobody is misled about behaviour. Evidence: `git grep -n "no window of a rule holds one" -- tests`.
Related, report accuracy only: the report puts the D-482 titles it leaves on purpose at `tests/view/hints-program-panel.test.mjs` lines 754-1025. Two more D-482 titles with "window" stand outside that range, at `:1229` and `:1281` (decision line `:1226` and `:1279` cite D-482). They are the same vocabulary of task 6, and leaving them is right.

### M-2 — D-288: a part of the sentence on `selected` was taken out of the pair and is named in no clause `tests:`
`foundations/decisions.md:10581`, the binding sentence: "The open row of a condition and the line at the left of its pick, the chosen name of a group of a pick and the chosen cell stand in `selected`." In the foundation step's pair, the complies item was "the open row of a condition, the line at the left of its pick and the chosen cell in `selected`". The return step left "the open row of a condition with the chosen cell of its pick in `selected`" (`:10591`). It dropped "the line at the left of its pick" and did not name it in D-288's clause `tests:` (`:10590`).
A test does hold that part: `tests/view/condition-window.test.mjs:427-431` asserts `border-left: var(--bar-width) solid var(--selected)` on what the open row unfolds. So WAY-419 is not met, because a later review still sees the part broken, and the test passes at head. But the return step's method says that a part removed from a pair is named by the clause `tests:`. Here the Verification no longer says where that part is held. Also, that test's `decision:` line cites D-306, not D-288.
Two smaller points:
- The opening of the pair ("For the cells of actions and targets reached by the keyboard and for the phone layout, …") does not cover the `selected` item that still stands in it.
- Two parts of the same binding text are held by neither a test clause nor a pair: "the chosen name of a group of a pick" in `selected` and "The frames of the editing, a condition and a bracket set no text apart (D-279)". Neither part had a pair at the base or from the foundation step, so the return step took nothing away there.
Suggested fix: add to D-288's clause `tests:` "the line at the left of the pick an open row of a condition unfolds in `selected`". Widen the pair's opening to "for the open row of a condition in `selected`".

### M-3 — the violates item the return step wrote for D-516 breaks D-396, not D-516
`foundations/decisions.md:10917-10918`: "violates: the top line of the frame of a bracket at a page area 360 px wide holding its controls on one line and scrolling the page to the side". D-516's binding sentences (`:10902`, `:10904`) settle where „W nawias” stands and which shared controls the switch and „⋯” are. They do not require the line to break. The *Rationale* says only that it "may break into two lines". A page that scrolls to the side breaks D-396. So the item teaches nothing about D-516's own sentence. Effect: none on code. The pair could be dropped, or its violates item could name a departure from D-516 at 360 px, such as „W nawias” moved out of the top line on a phone.

## Checks of what the handoff names

- **Each pair part removed or shortened is held by a test.** For each entry in the return report's table I opened the clause `tests:` at head and the test or tests that hold it. All hold except M-2:
  - D-507: `tests/view/rule-editing.test.mjs:402-438`, `:443-489` (the `destructive` class).
  - D-124: `rule-pick-view.test.mjs:1045`, `program-panel.test.mjs:471`, `rule-editor.test.mjs:658`.
  - D-288:
    - `rule-editing.test.mjs:224-398`, which covers `panel`, `accent`, no shadow, the breadcrumb, the sentence on `highlight` and the `accent` headings.
    - `rule-editor.test.mjs:1049-1095` and `run-screen.test.mjs:465-530` (in place of the list, on both screens).
    - `rule-editor.test.mjs:294`, `:569-594` (the sentence that wraps; no arrow, „Usuń” or „✕” at 1280 and 360).
    - `condition-frames.test.mjs:186-286` (the frame on `highlight`/`divider`, the bracket on `bracket` with a dashed `bracket-border`, the switch and its line).
    - `condition-window.test.mjs:839` (the moves, „W nawias” and „Usuń warunek” under „⋯”).
    - `rule-drag.test.mjs:265-547`, `:605-653` (the drag with mouse and finger, the 0.4 s hold, a press with no movement, a swipe, no handle, „tu wyląduje”).
  - D-296: `rule-editing.test.mjs:443`, `rule-drag.test.mjs:350`, `rule-editor.test.mjs:569`.
  - D-297: `rule-drag.test.mjs:586-672`, `rule-editor.test.mjs:598` (arrow keys alone and with Alt).
  - D-300: `condition-frames.test.mjs:407`, `:467`, `:515`.
  - D-304: `rule-editor.test.mjs:703`, `:735`.
  - D-290: `rule-picks.test.mjs:57`, `:88`, `rule-pick-view.test.mjs:247`, `:363`.
  - D-306: `rule-pick-view.test.mjs:210`, `:247`, `:406`, `:530`, `:576`, `:817`, `:854`, `:925`, `rule-editing.test.mjs:546-584`, `:611`, `rule-editor.test.mjs:1521`.
  - D-350: `rule-editing-place.test.mjs:397-430`, `program-panel.test.mjs:411-467`, `:1991`, `:2023`.
  - D-486: `descriptions-game.test.mjs:118`, `:140`, `:162`, `rule-panel-descriptions.test.mjs:174`, `rule-legend.test.mjs:109`, `:149`, `:170`, `:197`.
  - D-396: `rule-editor.test.mjs:569`.
  - D-336: `rule-editing-place.test.mjs:435`.
  - D-311: `run-screen.test.mjs:465`, `rule-editing.test.mjs:699`, `hints-program-panel.test.mjs:1616-1645` (not seen under the end window and standing again with its pick open and typed text, phone and computer).
  - D-515: `hints-program-panel.test.mjs:1549-1567`.
  - D-171: `rule-editing-place.test.mjs:322`.
  - D-274: `rule-editing.test.mjs:402` (the `main` class).
  - D-516: `condition-frames.test.mjs:291-347`, `condition-window.test.mjs:321-327`, `:1638`, `rule-editing.test.mjs:588`.
  - D-517: `hints-program-panel.test.mjs:400`, `:509`, `:674`, `:710`, `:783`, `:819`, `:1125`, `:1157`.
  - D-40: `condition-frames.test.mjs:186-213` with its two new lines `decision: D-40`, and `shared-controls.test.mjs:2215` (`--place-control-border` falling back to `--control-border`, decision D-40).
  - D-93: `rule-editor.test.mjs:179-210` (both screens, 1280 and 360).
  - The parts kept in pairs are the ones no test shows: the phone width of the editing, the columns of a pick, the clock during the editing, the row frame in a bracket and its hover, real touch.
- **No binding sentence changed.** `git diff --word-diff` of `foundations/decisions.md`: every changed hunk lies in a field *Verification*. The *Rationale* and *Rejected* paragraphs appear only as context lines.
- **Places the task leaves alone.** D-482, the example „Opisy” of D-42, the *Rejected* of D-486 and of D-288, and the *Rationale* of D-131 are not touched (no hunk there).
- **D-131's new example.** „a drag of the first program rule let go at its own place” agrees with `tests/view/rule-drag.test.mjs:653` ("a rule let go at its own place changes nothing"), so leaving one beaten attack at 1 is right. D-407's `tests:` wording matches the title `hints-program-panel.test.mjs:486`.
- **Comments and test names: no code changed.** Every changed line of `src/` and `tests/` in the range that is not a comment is a string literal: a test title or an assertion message (`git diff -U0 … | grep -v` comment lines, read line by line). `tests/view/descriptions-game.test.mjs:99` keeps the code `assert.ok(window !== null, …)`, with only its message changed. Line 2 keeps "the window's own lasting storage" (the browser window). The source comments I read agree with the code they describe, for example `run-screen.tsx` "draws the editing of a rule in place of its list of rules".
- **The `loop2-play` skill.** `.claude/skills/loop2-play/SKILL.md` and `.agents/skills/loop2-play/SKILL.md` are byte-equal (`cmp`). The new text agrees with `src/browser/sim/data/actions.ts`: „Uderz”, „Kopnij” and „Odskocz” are in `foodAndCombat` = „Żywność i walka” (`:287-312`, `:110`), and „Obchód” is in `gather` = „Zbieranie” (`:179-181`, `:108`).
- **Nothing written that should not be.** There is no new invariant, no new decision, no glossary entry and no part-map change. Three things were added: new `tests:` clauses, shortened pairs, and two new pair items (D-288 violates "in the phone layout the editing narrower than the area of the program", and D-516's violates item, see M-3).

## Declined to judge

- The overflow of the page at 360 px with a condition nested five lists deep: a known defect the return report hands to the request. It is not part of the return step's commits.
- The `run.ts` re-export and N-1 of the last review (`vh` on a phone): outside the return step's commits.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` (no `--skip-test-citations`): exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, "0 error, 0 warn, 126 info".
- `npm test -- <file>`, one file at a time, from 02:37:22 to 02:39:54. Each exited 0: `tests/view/condition-frames.test.mjs`, `condition-window.test.mjs`, `descriptions-game.test.mjs`, `rule-panel-descriptions.test.mjs`, `rule-pick-view.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs`, `hints-program-panel.test.mjs`, `tests/sim/descriptions.test.mjs`, `tests/view/rule-editing.test.mjs`, `rule-drag.test.mjs`, `rule-editor.test.mjs`, `rule-editing-place.test.mjs`, `rule-picks.test.mjs`, `rule-legend.test.mjs`, `program-panel.test.mjs`, `run-screen.test.mjs`, `shared-controls.test.mjs`, `tests/agent_workflow/test_loop2_play_skill.py`.
- `cmp` of the two skill copies: equal.
- Not run: the full gate `npm test` (held back by the cycle, per the handoff). This repository has no CI run that I used, so nothing but the cycle runs the full gate before the merge.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-288, D-274, D-131, D-516, D-517 read whole at head, to judge the pairs against their binding sentences. The other changed entries were read only in their *Verification*, through the word diff.
- `src/browser/sim/data/actions.ts` (group labels and members), to check the skill text.
- `src/browser/program-panel.css` (grep for `selected`), for M-2.
- Test bodies: `tests/view/rule-editing.test.mjs:150-710`, `rule-editor.test.mjs:560-625`, `:1040-1095`, `run-screen.test.mjs:455-530`, `hints-program-panel.test.mjs:1530-1645`, `condition-frames.test.mjs:180-347`, `condition-window.test.mjs:380-433`, `program-panel.test.mjs:380-474`, `rule-editing-place.test.mjs:390-430`, `rule-picks.test.mjs:50-101`, `shared-controls.test.mjs:2205-2224`, `rule-panel-descriptions.test.mjs:170-215`. These were read to check that each named test really checks its part. Other tests were judged from their titles and `decision:` lines only.

## Working copies

- `.runs/review-return/` held the decision diffs, the list of test titles, the code-line diff, the check outputs and the test log. It was removed after this report was written.

## Unread material

- `plan.md`: not read (the handoff lists it; the return step's judgment needed only the task, the foundation report and the entries).
- The return report's other references (`review-whole-report.md`, `fix-report.md` and the slice reports): not read.
- Test files beyond the line ranges listed above: judged by title and `decision:` line, not read whole.

## Searches not found or unclear

- No test found that asserts the chosen name of a group of a pick in `selected`, or the frames of the editing setting no text apart (D-288 paragraph 3, M-2). I searched `tests/view` for `selected` and `condition-open`.
- No test found for a row's frame in a bracket in `bracket-border`, or for its `highlight` under the pointer. I grepped `tests/view` for `bracket-border` and for the place property. This agrees with the return step keeping that item in D-40's pair.
