<!-- Findings file of the fix of the whole-change review. Blocking findings I-1..I-6 and the Minor findings within the task M-1..M-7 are the reviewer's words; the out-of-scope finding is not to be fixed. Orchestrator's notes on how to fix a few Minor findings stand in the handoff, not here. -->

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

