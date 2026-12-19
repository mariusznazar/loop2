FAIL bb4c75eaeae7b7c2ceae5d87406320b61f534154

# Review of the whole change — task "edycja-reguly" (second pass, completed after the orchestrator's message)

Range `d2bed2fb..bb4c75ea` (40 commits, 103 files); head confirmed by `git rev-parse HEAD`; `.the-way` at `33adedc8…`, as the gitlink records. I made none of the change.

Counts:

- blocking (Important): **6**;
- Minor within the task: **7**;
- outside the task: **1**.

Three of the blocking findings fail checks of the full gate on this head: I-1, I-3 and I-6.

## Blocking findings

### I-1. The foundation check fails: five citations in `tests/sim/condition-marks.test.mjs` quote no binding sentence

- **Place:** `tests/sim/condition-marks.test.mjs:46`, `:61`, `:62`, `:83`, `:95`.
- **What is wrong:** `python -B .the-way/elements/common/foundation_check.py` exits 1 with exactly these 5 errors.
  - `:46`, `:83` and `:95` quote „as the function of the simulation that picks the rule gives it”. The check answers "does not begin a sentence of `D-300`": the words are the tail of D-300's first sentence.
  - `:61` quotes „a condition after one that already decided its list included”. That is D-300's *Rationale* ("Accepted with it: …"), not its binding text.
  - `:62` quotes „a list „wszystkie” holding where every part holds, …”. No binding sentence of D-491 holds these words.
- **Why it matters:** `npm test` runs this check, so the full gate fails on this head. The four cases also cite text that does not bind, so a reader cannot tell which sentence each case keeps.
- **Evidence:** the check's output; exit 1, "5 errors". The handoff's doubt 1 still stands: slices 26, 31, 32, 34 and 35 each reported the same five errors.
- **Slice:** 2 (`0003d5a1`).
- Contradiction: no

### I-2. D-299 and the "no current value" part of D-300 lost the only test they had

- **Place:** at the base, `tests/view/rule-editor.test.mjs:2169-2211` held the case "the conditions stand in two columns … no search, no row „ostatnio” and no current value".
  - It cited `decision: D-299 "The pick of the rule panel holds no search field and no row of recent picks"`.
  - It cited `decision: D-300 "The program editor shows no current value beside a condition"`.
  - It asserted `panel.querySelector('input:not([type="number"])') === null`.
  - It asserted `assert.doesNotMatch(panel.textContent, /ostatnio|teraz/)`.
- **What is wrong:** slice 20 deleted the case. No case replaced its last two assertions.
  - At the head no test cites D-299. Comparing the decisions cited by `decision:` lines at base and head, D-299 is the only decision that lost every citation.
  - No case under `tests/view` reads „ostatnio”, a search field, or the absence of „teraz” in the editing.
  - D-299's *Verification* still says "tests: no field to type in and no row „ostatnio” in the rule panel open on the pick of conditions".
  - D-300's *Verification*, as the foundation step wrote it, says "tests: no „teraz” in the editing open on the pick of conditions outside a map run".
  - To do 14 gives this test to this cycle, and the testing rule "Changing an existing test" requires a reason for removing one.
- **Why it matters:** both sentences had a test in the base and now have neither a test nor a pair of examples. A search field, a row „ostatnio” or a value such as „teraz 3” added to the editing would pass the whole suite (WAY-419).
- **Evidence:**
  - `git show d2bed2fb:tests/view/rule-editor.test.mjs | sed -n 2169,2211p`;
  - `git log -S"decision: D-299" d2bed2fb..bb4c75ea -- tests` names only `756fdd53`;
  - `comm -23` of the citation sets (`.runs/review-whole/dec-base.txt`, `dec-head.txt`) gives `D-299` alone.
- **Slice:** 20 (`756fdd53`). The plan gave the replacement to no later slice.
- Contradiction: no

### I-3. The invariant `prettier-source-format` fails on a file the change edited

- **Place:** `src/browser/kitchen-sink/hint-samples.tsx:34-39`.
- **What is wrong:** slice 21 removed the prop `over={null}` from `<ReactHints …>`. That left the element in a layout Prettier rewrites, and no formatter run followed.
  - `npx prettier --check` on the changed files exits 1 on this file alone.
  - The same file at the base passes `prettier --check`.
- **Why it matters:** the invariant test `tests/quality/test_quality_invariants.py::QualityInvariants::test_prettier_source_format` fails, so the full gate fails on this head for a second reason besides I-1. Slice 21's check listed `npx prettier --check` for its own files, and this file was outside them.
- **Evidence:**
  - `python -B -m pytest -q tests/quality/test_quality_invariants.py` gives "1 failed, 7 passed" (`test_prettier_source_format`, message "Code style issues found in … src/browser/kitchen-sink/hint-samples.tsx");
  - `npx prettier --check` of the base copy gives "All matched files use Prettier code style!".
- **Slice:** 21 (`617d13fc`).
- Contradiction: yes — invariant `prettier-source-format` (a file of the change's diff that is not in the formatter's layout)

### I-4. The pick of a condition does not stand on `panel` in the computer layout

- **Place:** `src/browser/program-panel.css:1063-1074` (`.condition-open`, computer layout) against `:1257-1262` (the phone block).
- **What is wrong:** To do 8 requires that the pick of a condition and the pick of an action stand on the background `panel`, as the mockup draws it (`.picker`, line 115). It says this holds also under a row in a bracket, where the frame of a bracket stands against `panel` at the threshold the invariant `design-token-contrast` gives it.
  - The pick of the action has `background: var(--panel)` in both layouts (`.rule-panel-action-open`, `:908-918`).
  - The pick of the condition gets `background: var(--panel)` only in the phone block. In the computer layout `.condition-open` sets no background, and no other rule gives it one. A pick under a top-level row therefore stands on `highlight`, the condition's frame, and a pick under a row in a bracket stands on `bracket`.
- **Why it matters:** in the computer layout one pick stands on three backgrounds, depending on the depth of its row and on whether it is the condition's or the action's.
  - Under a row in a bracket, the cells and the number field are framed in `bracket-border` on `bracket`.
  - The pick then reads as part of the bracket's list rather than as the pick set off under the row, which is what the mockup's `panel` and the task's sentence give.
  - It is a requirement of the task the change claims to meet (the plan's coverage of To do 8 names slices 12 and 14), and it is met in one layout only.
- **Evidence:**
  - `grep -n "condition-open\|rule-panel-pick" src/browser/*.css` finds no background outside the `@media (width < 1280px)` block;
  - `git show 15f85cb1:src/browser/program-panel.css` (slice 12) already sets `background: var(--panel)` only inside the phone block, and `27b14cdf` (slice 14) kept it so.
- **Slice:** spans 12 (`15f85cb1`), which drew the pick under its row, and 14 (`27b14cdf`), which set it in the frames.
- Contradiction: no

### I-5. The styleguide's rule of the menu bar now says the opposite of what To do 21 made the bar do

- **Place:** `guidelines/styleguide-browser-view.md:1337-1338`. It reads: „w układzie telefonu nazwa i „Konto” stoją w pierwszej linii, „Konto” przy prawej krawędzi, a pozycje pod nimi; łamane za pozycjami, „Konto” stawało przy 360 px w osobnej linii (D-396)”.
- **What is wrong:** since slice 32, the bar in the phone layout (every width under 1280 px) stands on one line wherever the name, the items and „Konto” fit. It wraps into the two-line form only where they do not (`menu-bar.tsx`, `fitsOnOneLine`).
  - I measured this in the running product: one line at 1279, 900 and 800 px with the entry „Wróć do przejścia · Skraj lasu · minuta …”; stacked at 700 px.
  - The rule still describes the two-line grid as the phone layout's only form. It says nothing of the one-line state, which To do 21 requires: „gdy mieści się w jednej linii, trzyma go w jednej”.
  - The executor of slice 32 named this place ("Searches", `guidelines/styleguide-browser-view.md` lines 1342–1343), and the plan gave it to no slice.
- **Why it matters:** the rule is binding for review: „Przegląd zmiany czyta pozycje paska, menu i listy wobec tej reguły”. A later change or review held to this sentence would read the one-line bar at 800–1279 px as a fault and restore the grid, undoing To do 21.
  - To do 16 asks the styleguide to say the truth after this change.
  - The menu bar is outside the editor, but the change itself made the sentence false.
- **Evidence:** the walk (Checks); `git diff d2bed2fb..bb4c75ea -- src/browser/styles.css src/browser/view/menu-bar.tsx`; the rule's text at the head.
- **Slice:** 32 (`dd66ccdc`) made the sentence false. Slice 35 (`bb4c75ea`), the styleguide's slice, was not given the place, which is a gap of the plan.
- Contradiction: no

### I-6. The two new simulation test files are missing from the mutation tool's list

- **Place:** `stryker.config.json` (`tap.testFiles`), against `tests/sim/rule-pick-data.test.mjs` and `tests/sim/condition-marks.test.mjs`.
- **What is wrong:** the invariant `mutation-test-selection` requires the list to hold every `tests/sim/*.test.mjs` but `rules.test.mjs`. Its test fails with the two new files missing:
  - `tests/quality/test_mutation_test_selection.py::MutationTestSelection::test_every_simulation_test_except_source_rules_is_listed`;
  - "Items in the second set but not the first: 'tests/sim/rule-pick-data.test.mjs', 'tests/sim/condition-marks.test.mjs'".
- **Why it matters:**
  - The full gate fails on this head for a third reason, besides I-1 and I-3.
  - The mutation testing that `guidelines/testing.md` (rule "Mutation testing") gives the reviewer of a changed simulation file cannot see the tests of the marks. My run on the changed lines left survivors in `joinedConditionMark` and in the `marks` of `judgeProgram` (see "Mutation testing").
  - Those survivors are mutants `condition-marks.test.mjs` would kill, but the tool never runs that file, so the marks of D-300 look unprotected to the one tool meant to judge their tests.
- **Evidence:** `python -B -m pytest -q tests/quality/test_mutation_test_selection.py` gives "1 failed"; `grep condition-marks stryker.config.json` finds nothing.
- **Slice:** spans 1 (`45a858ba`), which added `rule-pick-data.test.mjs`, and 2 (`0003d5a1`), which added `condition-marks.test.mjs`.
- Contradiction: yes — invariant `mutation-test-selection`

## Minor findings within the task

- **M-1 — code left with no user after the change.** The structure part of `whole_change.md`; the plan's slice 1 and To do 19.
  - `actionOfKind`, `src/browser/view/rule-picks.ts:356`, has no caller in `src` or `tests`.
  - The type `PickSection`, `src/browser/view/pick-cells.ts:21`, has no user (named by slice 28's executor).
  - `conditionTarget()`, `src/browser/sim/action-targets.ts:27`, lost its only product reader when slice 28 removed `conditionFields`. So did the data field `target` of every condition (`src/browser/sim/data/conditions.ts`). Only `tests/sim/rule-pick-data.test.mjs:67` reads them now, a test of a fact the game no longer uses.
  - Meanwhile `rule-picks.ts:152-167` keeps a hand-written list of the kinds that name a target (`hereBelow`, `itemBelow`, `itemAtLeast`). The plan's slice 6 replaced that kind of list with `conditionTarget`, and slice 28 brought it back.
  - The variant `combiner-pill` of the shared button (`src/browser/view/controls/react-button.tsx:53`, `src/browser/styles.css:1324-1331, 1636, 1718`) has no screen using it since slice 14 replaced the pills of the connective (named by slice 14's executor). Only the kitchen-sink page still shows it.
  - Either read `conditionTarget` where the hand list stands, or drop the field, the function and its test, together with the other unused names.
- **M-2 — comments and texts that stopped being true.** The rule `### Comments` of `guidelines/coding.md`; "a name that stopped being true". All of these are in files the change touched or that the plan's own check of slice 35 searches. That check — `rg '„Opisy”'` must print no line outside `foundations/decisions.md` — prints `react-switch.tsx:2`, `program-panel-acts.ts:6`, `:26` and `control-samples.tsx:333`.
  - Arrows that are gone: `src/browser/view/program-panel.tsx:71`; `src/browser/view/rule-panel.tsx:119` (with closing „by „✕” or Escape” at `:123`); `src/browser/view/chronicle-entries.ts:52`; `src/browser/view/condition-edits.ts:410-411` („An arrow of the row”).
  - The old button name: `src/browser/view/rule-editing.tsx:170` says „+ dodaj grupę”; the button reads „+ grupa”.
  - The window of a rule:
    - `src/browser/view/condition-field.tsx:2`;
    - `src/browser/view/controls/react-hint.tsx:59`;
    - `src/browser/view/controls/react-switch.tsx:2`;
    - `src/browser/view/program-panel-acts.ts:6`, `:26` (which also say „Opisy”);
    - `src/browser/view/run-screen.tsx:14`;
    - `src/browser/run-screen.css:32`, `:86`, `:2413`;
    - `src/browser/programs-screen.css:98`;
    - `src/browser/styles.css:1030`, `:2052`;
    - `src/browser/tokens.css:156`;
    - `src/browser/sim/data/conditions.ts:8`;
    - `src/browser/sim/data/actions.ts:32`;
    - `src/browser/kitchen-sink/control-samples.tsx:333` (which also says „Opisy”).
  - Styleguide rules that no longer exist under these names: `src/browser/program-panel.css:231`, `:696` and `:937` cite "The window of a rule and of a rule group" and "Program editor", which slice 35 merged into "Program editor and the editing of a rule".
  - Text the kitchen-sink page shows: `src/browser/kitchen-sink/hint-samples.tsx:70` gives as the reason for the disabled state of a hint frame that its „✕” goes out of reach „gdy okno reguły albo grupy reguł zakrywa go w całości”. That no longer happens, and the styleguide no longer says it.
  - An agent's instruction: `.claude/skills/loop2-play/SKILL.md:449-453` (and its copy `.agents/skills/loop2-play/SKILL.md`) still tells an agent to open „the window of that rule, which opens under its row” and to click „the value of the field „Czynność””. Neither exists now.
- **M-3 — lengths in px written from TypeScript** (`src/browser/view/rule-drag.ts:209`, `:210`, `:313`; slice 26; the handoff's doubt 4).
  - The lifted copy's `left`, `width` and `top` are set as `${n}px` strings. `src/browser/AGENTS.md`, word for word, forbids a length in px „in a TypeScript string”.
  - D-43's list of exemptions names the geometry of the terrain drawing and the scene, not the pointer's place in a drag.
  - These are pointer coordinates, which no token could hold. The invariant `browser-view-token-values` passes, and the player sees no effect.
  - The dims `opacity: 35%` and `60%` (`program-panel.css:644`, `:1182`) are exempt as percentages by D-43's letter, with their source in a comment.
  - The fix is a sentence in D-43 that exempts measured pointer geometry, or custom properties set from TypeScript.
- **M-4 — the screenshots for the fourth acceptance criterion predate two slices of the editing** (handoff doubt 9).
  - Nothing stops showing them: `slice12-phone-pick-of-action.png` (52 078 B) and `slice12-phone-targets-of-craft.png` (52 482 B) exist in `mariusznazar/screenshots` at `8a45ae69…`, checked with `gh api`.
  - They were taken at slice 12. Slices 14 (`27b14cdf`) and 16 (`e2584cd6`) then changed the editing's frame and paddings around the picks.
  - The criterion exists so that review can see whether a cell with name, price and time breaks into two lines at 360 px, so the screenshot should be retaken at the head.
- **M-5 — the kitchen-sink page lacks two new states of shared controls.**
  - The rule "The kitchen-sink page" of the styleguide says: „Nowa wspólna kontrolka, nowy stan albo nowa rola trafia na stronę w tej samej zmianie”.
  - The pick cell with a note under its name (slice 7/12; `react-pick-cell.tsx`, `note`) is not on the page. The page does show the pick cell with its description.
  - The menu „⋯” with an action standing off (`react-more-menu.tsx`, `disabled`) is not on the page either.
  - `tests/view/shared-controls.test.mjs` has cases for both, so only the developer page lacks them.
- **M-6 — the phone layout of an open row of a condition departs from the task's wording, and the styleguide follows the code.**
  - To do 16 gives the recalculated rule 17 as „teraz pod wierszem w ramce, bez cofania o kolumnę słów”.
  - In the phone layout, what an open row unfolds goes back over the column of the words and over each bracket, to the frame of the whole condition (`program-panel.css:1257-1311`). The styleguide now says so (`guidelines/styleguide-browser-view.md:1515`: „w telefonie sięga przez kolumnę słów i każdy nawias do ramki całego warunku”).
  - Slice 35's executor raised it (concern 3) and chose the code.
  - The effect on the player is wider cells at 360 px, probably better, but it is a change of the task's settled wording that the human has not seen. The request should name it.
- **M-7 — the comment on the bar of the tabs in the phone layout repeats a height instead of reading it.** `program-panel.css:1233-1235` holds the bar of the editing under the bar of the tabs with `top: calc(var(--touch-target-min) + var(--space-xs))`, which copies the tab bar's height from `run-screen.css`. Slice 16's executor named it: no token `--tab-bar-height`. If the tab bar's room changes, the bar of the editing slips under or below it, with nothing to signal it.

## Out-of-scope findings

- `src/browser/sim/run.ts` holds `export { meetsSolving, solvingRequirements } from "./solving.js";`, a re-export of the kind To do 19 removed from `program-editor.ts`, in a file and an area the task does not reach (named by slice 28's executor). Minor, outside the task.

## Coverage of the task

| Item | Met? | Evidence |
|---|---|---|
| To do 1 — click opens the editing in place of the list, both screens, both layouts; what stands while it stands; hints of the column | yes | `program-panel.tsx` draws `RulePanelView` in place of `RuleListView`; `program-head.tsx:233` hides the copy's section while the editing stands; hint stack `ids` empty while editing (`program-panel.tsx:468`); my walk on the screen of a map run; `rule-editing-place.test.mjs`, `hints-program-panel.test.mjs` pass |
| To do 2 — frame on `panel` in `accent`, no shadow, held bar, sentence, „Kiedy” / „Co robi”, bottom; editing of a group | yes | `program-panel.css:707-819`; my walk: `boxShadow none`, border `rgb(232,168,56)`; `rule-editing.test.mjs` passes |
| To do 3 — closing ways, focus, folding, end window, question, „Teraz” / „Potem”, tabs, history; Escape with „⋯” open | yes | `open-rule.ts`, `rule-panel.tsx:529-535`; my walk of Escape twice and of „Gotowe”; `rule-editing.test.mjs`, `rule-editing-place.test.mjs` pass |
| To do 4 — condition in frames, switch, words, adds, bracket roles, „W nawias”, „poziom {n}”, `selected`, row look | yes | `condition-field.tsx`, `program-panel.css:936-1127`, tokens `--bracket`, `--bracket-border`; `condition-frames.test.mjs` passes |
| To do 5 — ✓ / ✗ from the function that picks the rule | yes | `program.ts` `joinedConditionMark` / `judgeProgram.marks`; my walk saw both marks; the earning loop judged by code only (no case) |
| To do 6 — „⋯” of a row with moves, „W nawias”, „Usuń warunek” | yes | `condition-field.tsx:559-606`; `condition-window.test.mjs` passes |
| To do 7 — action in two steps, questions, notes, time, price | yes | `rule-pick.tsx`, `rule-picks.ts`, `actions.ts` questions; `rule-picks.test.mjs`, `rule-pick-view.test.mjs` pass |
| To do 8 — pick of a condition in four named groups, one pick at a time, columns, **on `panel`** | **partly** | everything but `panel` in the computer layout: I-4 |
| To do 9 — rows and headers as sentences, line over the list, „+ grupa”, no open row, look of rows | yes | `rule-row.tsx`, `rule-list.tsx`; `rule-editor.test.mjs`, `condition-lines.test.mjs` pass |
| To do 10 — drag of the whole line on pointer events | yes | `rule-drag.ts`; `rule-drag.test.mjs` passes; slice 26's walk in Chromium with touch, which I read |
| To do 11 — „Objaśnienia”, legend, descriptions, key kept | yes | `program-head.tsx:45-59`, `rule-list.tsx:137-162`, `descriptions-setting.ts` key unchanged; `rule-legend.test.mjs`, `descriptions-setting.test.mjs` pass |
| To do 12 — second place of the campfire hint in the editing | yes | `rule-editing.tsx:286-323` |
| To do 13 — kitchen-sink: „Objaśnienia”, bracket roles and controls on the bracket | yes, with M-5 | `control-samples.tsx`, `role-samples.tsx` |
| To do 14 — the tests the entries give the task; contrast and names tests | **partly** | contrast pairs and names in `test_design_token_contrast.py`; D-299 and D-300's test missing: I-2; the new simulation tests missing from the mutation list: I-6 |
| To do 15 — the entries | yes | read: D-288, D-306, D-290, D-300, D-296, D-297, D-303, D-304, D-171, D-48, D-516, D-517 whole; binding text and *Verification* of D-124, D-93, D-350, D-486, D-336, D-507; binding text of D-311, D-515, D-40, D-42, D-499, D-501, D-308; the diffs of D-166, D-370, D-396, D-274; D-511 on the withdrawn list with successor D-288; glossary, invariants, part map |
| To do 16 — styleguide | yes, with I-5 and M-6 | section "Program editor and the editing of a rule" (lines 1495-1519) holds rules 1, 2, 4, 5, 6, 8, 13, 17, 19, 21, 22, 24 and „W nawias”; bracket rows in Roles; the sentence of the place's frame (line 327); the plan's slice 35 searches for D-511, `rule-window` and old words in `guidelines/` print nothing |
| To do 17 — `coding-browser-module.md` table, `testing.md` row | yes | table rows of the new files; `testing.md:177` |
| To do 18 — every removed rule named | not checkable | the request is not written; slice 35's report names them |
| To do 19 — editor code split, no re-exports, no mutual import, kinds from data | **partly** | no `export {…} from` in `program-editor.ts`; `pick-cells.ts` breaks the cycle; the hand list of kinds is back in `rule-picks.ts` and `conditionTarget` is unused: M-1 |
| To do 20 — outline of screens that focus themselves | yes | slice 31's walk; only `focusContainer` reaches a container |
| To do 21 — menu bar one line where it fits | yes in the code; the styleguide is now false | my walk at 1279, 900, 800, 700 px; I-5 |
| To do 22 — details chosen | yes | the plan's *Choices*, details of point 22, each in the code |
| Acceptance 1 — screenshots beside the mockup | not checkable by me | the mockup is outside the repository |
| Acceptance 2 — no old look | yes for the UI | `rg` over `src` finds the old words only in comments (M-2) and the key `loop2-descriptions-1`; no „sprawdzane od góry”, „+ dodaj grupę”, „Opisy” label, arrow or „✕” in rows or headers |
| Acceptance 3 — ≤ 127 000 tokens | yes | 163 366 + 104 130 + 18 419 + 30 575 = 316 490 characters ÷ 2.5 = **126 596** |
| Acceptance 4 — screenshots at 360 px | stale | M-4 |
| Settlements row 1 (shared switch and „⋯”, D-508) | yes | D-516 second paragraph; `condition-field.tsx` uses `ReactJoinedSwitch` and `ReactMoreMenu` |
| Settlements row 2 (D-171 sentence) | yes | D-171 third paragraph; `program-head.tsx:233` |
| Settlements row 3 (hints during editing) | yes | D-517; `program-panel.tsx:468` |
| Settlements row 4 („W nawias” of a list in the top line) | yes | D-516 first paragraph; `condition-field.tsx:533-538` |
| Settlements row 5 (D-511 withdrawn, successor D-288) | yes | withdrawn list; no reference left outside `foundations/` |
| Settlements row 6 (place's frame property, styleguide sentence) | yes | `styles.css:426-429`; styleguide line 327-329 |
| Settlements row 7 (notes by action) | yes | D-306 third paragraph; `rule-picks.ts:91-125` |

## Judgement of the handoff's doubts

1. Still stands: I-1.
2. `rule-picks.ts` agrees with D-293, D-363, D-289 and D-486. The order of the reasons is the same as the base's `program-editor.ts`, compared line by line: branch not bought, then no target, then suppressed.
3. The cells follow D-290's order.
   - Groups go Ciało, Plecak, Teren, Inne.
   - Within a group the sort is by `place`, and the sort is stable, so the tie `always`/`opponentHealthBelow` at `other`/1 keeps the data order, „Zawsze” first.
   - The tie depends on the order of the rows of the data, which no test of the pick states.
4. M-3.
5. Walked.
   - The stacked state is not reachable between 800 and 1279 px with the game's real entries.
   - At 700 px the bar stacks, and the menu „Konto” opens under its button inside the window with no sideways scroll.
   - The styleguide is now false: I-5.
6. I accept the evidence of slice 31.
7. The ✗ was seen in the running product, in `rgb(163,145,124)`, named „niespełniony teraz”. The earning loop was judged by code only.
8. 126 596 tokens, under the limit.
9. M-4.

## Declined to judge

- The mockup's look, the legend's words (mockup line 227) and the first acceptance criterion: the mockup lies in the author's private notes.
- The 8 px touch slop against Chrome's own, the Android long-press menu, a pen, Firefox and Edge: all by hand under D-396 (slice 26 named them).
- The description of the request (To do 18, the deviations from the mockup, the details of To do 22): not written yet.
- D-482's sentences on the window of a rule and its *Verification*: they stay for task 6, as the task gives.

## Checks run

| Check | Command / method | Exit / result |
|---|---|---|
| Foundation check (reviewed worktree) | `python -B .the-way/elements/common/foundation_check.py` | 1 — 5 errors, all in `tests/sim/condition-marks.test.mjs` (I-1) |
| Instruction files (reviewed worktree) | `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 error, 0 warn, 128 info |
| Type check (reviewed worktree, no emit) | `node scripts/build.mjs --check` | 0 |
| ESLint on the changed TS/JS | `npx eslint <changed .ts .tsx .mjs>` | 0 |
| Prettier on the changed files | `npx prettier --check <changed files>` | 1 — `src/browser/kitchen-sink/hint-samples.tsx` (I-3) |
| Quality invariants | `python -B -m pytest -q tests/quality/test_quality_invariants.py` | 1 — 1 failed (`test_prettier_source_format`), 7 passed |
| Mutation test selection | `python -B -m pytest -q tests/quality/test_mutation_test_selection.py` | 1 — 1 failed (I-6) |
| Other quality tests the change reaches | `python -B -m pytest -q tests/quality/<t>.py` for `test_node_test_selection`, `test_source_tool_scope`, `test_function_and_file_size`, `test_test_gate` | 0 each |
| Source-reading invariant tests (head worktree) | `python -B -m pytest -q tests/invariants/<t>.py` for `test_cross_part_imports`, `test_content_identifiers`, `test_simulation_isolation`, `test_simulation_inputs`, `test_browser_view_framework`, `test_program_closed_lists`, `test_application_build_kitchen_sink`, `test_simulation_type_check` | 0 each; 01:35:23–01:38:05 |
| Sizes of the changed files | `python -B .the-way/task-cycle/change_file_sizes.py d2bed2fb bb4c75ea` | 0. Growth: `rule-row.tsx` +399 (new), `rule-picks.ts` +369 (new), `program-head.tsx` +338 (new), `rule-editing.tsx` +323 (new), `rule-drag.ts` 267→499, `rule-pick.tsx` 285→486, `program-panel.css` 1147→1326. Shrinkage: `rule-list.tsx` 973→297, `program-panel.tsx` 1055→660, `program-editor.ts` 771→372 |
| Size invariant, head / base worktree | `node tests/quality/eslint-size-rules.mjs` | 0 / 0 — "0 functions and files over a threshold" (565 / 552 files); nothing pushed over a threshold |
| Every changed test file, one at a time (head worktree, after `node scripts/build.mjs`) | `node --test <file>` for the 52 changed or added `*.test.mjs` | 0 for all 52; 01:17:51–01:21:28 |
| Invariant tests (head worktree) | `python -B -m pytest -q tests/invariants/<t>.py` for `test_design_token_contrast`, `test_browser_view_token_values`, `test_design_token_sources`, `test_program_rule_pick`, `test_browser_view_focus_outline` | 0 each |
| Mutation testing of the changed simulation (testing rule "Mutation testing") | `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/program.ts:349-370,src/browser/sim/program.ts:912-956,src/browser/sim/action-targets.ts:22-30"` (head worktree) | see "Mutation testing" below |
| Plan's slice 35 searches | `git ls-files -z -- ':!.the-way' \| xargs -0 rg -n -U` for `D-511`, `rule-window`, the old words in `guidelines/`, `„Opisy”` | the first three print nothing. `„Opisy”` prints `react-switch.tsx:2`, `program-panel-acts.ts:6`, `:26` and `control-samples.tsx:333` (M-2), besides the deliberate `descriptions-setting.ts:4` and `descriptions-game.test.mjs:110` |
| Lost test citations | `git grep -o "decision: D-…"` at base and head, `comm -23` | D-299 alone (I-2); among the quotations of decisions the task did not rewrite, also one D-293 variant, whose sentence other citations still hold |
| Guideline tokens | characters ÷ 2.5 | 126 596 |
| Trust boundary `descriptions-setting.ts` | diff read (comments only; key and reading unchanged); `tests/view/descriptions-setting.test.mjs` with its crafted values | 0; no finding |
| Walk in a real browser (first pass) | `npm run local` from a head worktree (`https://127.0.0.1:54097`), Playwright CLI 0.1.22, own session `rw`, Chromium 1280 × 720, no touch; made-up account `reviewer@example.test` | listed below |

What the walk showed:

1. „+ reguła” on the screen of a map run puts the editing in place of the list, with no shadow and a frame in `accent`, the pick of the condition open, and the focus on the chosen cell.
2. ✓ stands in `rgb(0,188,125)`, named „spełniony teraz”, and ✗ in `rgb(163,145,124)`.
3. A pick moves on to no other field.
4. A click on a row's sentence opens the editing with the focus on „← Program”.
5. Escape with „⋯” open closes the menu alone, and the next Escape closes the editing, with the focus on the row.
6. „Gotowe” brings back the list with the focus on the row.
7. The menu bar: one line at 1279, 900 and 800 px with „Wróć do przejścia”; stacked at 700 px; „Konto” open inside the window.

No screenshot was kept, since none was shown.

No check ran longer than 15 minutes. The longest was the mutation run (see below).

The full gate `npm test` was not run, since the cycle holds it back. It will fail on I-1, I-3 and I-6.

### Mutation testing

The run took 01:22:12–01:31:00, exit 0, 8 min 31 s. It used 4 test-runner processes (the tool's own concurrency) on 46 mutants of the changed lines, in a head worktree. Mutation score 84.78 %: 39 killed, 6 survived, 1 not covered.

How I classify each one:

- `program.ts:362` (empty body of `joinedConditionMark`), `:363` (`if (true)`), `:364` (`return {}`), `:365` (parts mapped to `undefined`), and `program.ts:954` (`marks: {}`). These are real gaps for the tool, but they come from I-6, not from a missing assertion. The tool does not run `tests/sim/condition-marks.test.mjs`, whose cases assert these values: `marksOf` asserts `judged.marks`, and the cases assert `deepEqual` on `{ parts: [...] }` of a list. Each of these mutants would fail those assertions. I read this from the assertions; I did not run it.
- `program.ts:924` (`if (throughWinner && winner !== null) break;` → `if (false) break;`). The line predates the range: `git log -L924,924` shows no commit of the range. It is no part of this review.
- `action-targets.ts:27` (`conditionTarget`, not covered). Only `tests/sim/rule-pick-data.test.mjs` reads it, which the tool does not run (I-6), and the product does not call it at all (M-1).

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`, D-43's binding sentence, `src/browser/sim/game.ts` `ruleSigns` (225–251), `src/browser/view/screen-registry.ts` (grep).
- The base's `tests/view/rule-editor.test.mjs:2165-2215` and `program-editor.ts` (grep); commits `a10be88c`, `fcbfb6e9`, `15f85cb1`, `27b14cdf`.
- `gh api` on `mariusznazar/screenshots`.
- `.claude/skills/loop2-play/SKILL.md` lines 1–110 and 440–460.

## Working copies

All stood in `.runs/review-whole/`:

- The worktrees `head` (`bb4c75ea`) and `base` (`d2bed2fb`), each with a junction `node_modules` to the main checkout's. `base` was removed after the size run. `head` was made again for the second pass (build, tests, mutation run) and removed at the end; see the line below.
- The local start was stopped (`npm run local:stop`, 1 stopped) and the browser session closed.
- Remaining text files in `.runs\review-whole\`:
  - `index.md` (index of my selection of decisions);
  - `sections.md`, `entries1.md`, `entries2.md`, `places.md`;
  - `dec-*.txt`, `q-*.txt`;
  - `size-*.txt`, `build*.txt`, `tests-run.txt`, `stryker.txt`;
  - `eslint.txt`, `prettier.txt`, `hs-base.tsx`, `old.txt`, `cur.txt`;
  - `local.txt`, `changed-tests.txt`.
- The reviewed worktree's `git status` is clean, and its HEAD is `bb4c75ea`.

At the end, the junction of `head` was removed with `rmdir`, and the worktree with `git worktree remove --force`. `git worktree list` shows no `review-whole` entry. The main checkout's `node_modules` was checked intact. The `.stryker-tmp/` and `.runs/stryker/` of the mutation run lay inside that worktree and went with it.

## Unread material

The index of my selection lists 90 decisions in full and 334 by heading. **I read 25 of them whole:** D-288, D-289, D-290, D-291, D-292, D-293, D-294, D-295, D-296, D-297, D-298, D-299, D-300, D-301, D-302, D-303, D-304, D-305, D-306, D-423, D-510, D-516, D-517, D-171 and D-48.

- **Decisions read only in part:**
  - binding text and *Verification*: D-124, D-93, D-350, D-486, D-336, D-507;
  - binding text: D-311, D-515, D-40, D-42, D-499, D-501, D-308, D-43;
  - their diffs only: D-166, D-370, D-396, D-274.
- **Headings outside the topic sections:** not run through one by one.
- **The diff:**
  - Product code (`src/`): read whole at the head for the editing and the view files it touches; diffs read for the rest, CSS and kitchen-sink included.
  - Foundation: as above, with the glossary, invariants and part-map diffs.
  - Guidelines: read whole (below).
  - **Tests (about 830 KB of diff): not read line by line.** I read:
    - `condition-marks.test.mjs` whole;
    - the contrast test's diff;
    - the case titles of the six new view and simulation files;
    - the base case behind I-2.

    I compared every `decision:` citation, base against head, and ran all 52 changed test files.
- **Guideline files: read whole:**
  - `guidelines/coding.md`;
  - `guidelines/coding-browser-module.md`;
  - `guidelines/coding-simulation-module.md`;
  - `guidelines/coding-content-data.md`;
  - `guidelines/testing.md`;
  - `guidelines/styleguide-browser-view.md` (1–1747).
- **Plan, reports and task:**
  - Plan: read whole.
  - Foundation report: read whole.
  - Task: read whole.
  - Executor reports: 26, 31 and 32 read whole. For all the others, the sections "Other places that state what changed", "Concerns", "Questions", "Defects left uncorrected" and "Searches not found or unclear". Their own-work checks and walks I did not read one by one, except 12 (screenshots), 16 (held bar) and 21 (timing).
- **The mockup and the agreements of the mockups:** not read (outside the repository).

## Searches not found or unclear

- A test of D-299 or of the absence of a current value (D-300) at the head: none (I-2).
- A product caller of `actionOfKind`, `PickSection`, `conditionTarget` and the variant `combiner-pill`: none (M-1).
- A background for `.condition-open` outside the phone block: none (I-4).
- The stacked menu bar between 800 and 1279 px: not reachable with the game's real entries.
- Whether D-43's exemptions are meant to cover pointer geometry written from TypeScript: unclear (M-3).
- Whether the task's „bez cofania o kolumnę słów” was meant for the phone layout as well: unclear (M-6).
