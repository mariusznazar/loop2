FAIL af7e1457ab3b8ecd991101e40342ecff1d415b54

# Review of the whole change — opisy-czynnosci-i-przedmiotow

Range `519f2329ba9f81877cf3705cfd01233a73f53ef9..af7e1457ab3b8ecd991101e40342ecff1d415b54` (eight
commits, 34 files, +1612 −89); `git rev-parse HEAD` in the reviewed worktree gave the head named.
Route: one author, no spec, no plan, so no finding comes from a slice. Counts: 1 blocking, 5 Minor
(all within the task), 0 out of scope; 3 lines under Declined to judge.

## Blocking findings

### B1 — Important — the new simulation test is missing from the StrykerJS list, so the gate's invariant test fails

- **Place:** `stryker.config.json`, key `tap.testFiles` (file not changed by the range); the test file
  `tests/sim/descriptions.test.mjs` added in `7db3c9d8`.
- **What is wrong:** the change adds `tests/sim/descriptions.test.mjs` but does not add it to the
  explicit list of test files of the mutation runner. The invariant `mutation-test-selection` says
  "The StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`", and
  its test `tests/quality/test_mutation_test_selection.py` fails on the head:
  `AssertionError: Items in the second set but not the first: 'tests/sim/descriptions.test.mjs'`.
- **Why it matters:** the one command `npm test`, and so CI on the request, fails on this test; and
  a mutation run of the data files would not run the one test that holds the descriptions (a
  description emptied would survive there). The author's report lists `test_node_test_selection.py`
  as run, not this one, and left the full suite to CI.
- **Evidence:** `python -B -m unittest tests/quality/test_mutation_test_selection.py` in a worktree of
  the head → exit 1; the same in a worktree of the base → exit 0. Output kept in
  `.runs/worktrees/opisy-czynnosci-i-przedmiotow/.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/review-whole-probe-mutation-selection.log`.
- **Fix:** add `"tests/sim/descriptions.test.mjs"` to `tap.testFiles` of `stryker.config.json`.
- **Slice:** none (one-author route; commit `7db3c9d8`).

Contradiction: yes — invariant `mutation-test-selection`

## Minor findings (all within the task)

### M1 — three hand-written descriptions hold a quantity, a ranking or a reach that other fields hold

The acceptance criterion "Ręcznie pisany opis nie podaje liczby ani pochodzenia rzeczy, które dane
gry trzymają w innych polach" is met literally — I read every description (26 actions, 12
conditions, 28 items of which 7 through their resource rows, 3 creatures, the campfire): none holds a
digit or says where its own thing comes from. Three sentences still restate what another field
decides and would turn untrue by a change of data alone, which D-487 means to prevent:

- `src/browser/sim/data/actions.ts:344` — „Zawierucha”: „Czar walki, który odbiera stworzeniu jego
  następne tury.” The plural „tury” restates `combat: { losesTurns: 2 }` (`actions.ts:341`); at 1 the
  sentence is wrong. A wording such as „…odbiera stworzeniu najbliższe ruchy” or one without the
  count keeps it true.
- `src/browser/sim/data/items.ts:374` — futro niedźwiedzia: „Gęste futro, materiał na najcieplejsze
  ubranie.” „najcieplejsze” is a ranking computed from the insulation of other rows (D-478 holds the
  order of the three tunics only); a warmer piece added later makes it untrue.
- `src/browser/sim/data/items.ts:545` — toporek: „Narzędzie, które przyspiesza zbieranie.” The
  hatchet shortens only „Zbierz — Patyk” (`serves: { verb: "gather", target: "stick" }`,
  `items.ts:562`; D-387: it leaves „Obchód — Patyk” and the gathering of other resources as they
  are). In a pick cell, where no base-value line stands, the player is told it speeds gathering in
  general. On Wiedza the line „Zbierz — Patyk o 4 min szybciej” corrects it.

### M2 — the campfire's base values leave out its making minutes, which every item with a recipe shows

- **Place:** `src/browser/view/knowledge-facts.ts:147` (`campfireBaseValues`) against
  `knowledge-facts.ts:139` (`wytwarzanie {n} min` for every item with a recipe); the minutes stand in
  `src/browser/sim/data/actions.ts:199` (`craftCampfire.minutes: 20`).
- **What:** an item with a recipe shows „wytwarzanie 10 min”, the campfire, which the player makes the
  same way, shows no making time. The author's report names the choice (numbers of the action, not of
  the campfire's row). To do 3a leaves the fields to the cycle, so this is consistency, not a missed
  requirement; reading 20 minutes from `ACTIONS.craftCampfire.minutes` would make the two lines alike.

### M3 — a number and its unit can break apart in the base-value line

- **Place:** `src/browser/view/knowledge-facts.ts:78`–`139` (parts such as `+25 % sytości`,
  `0,15 °C na minutę`, `+20 min palenia`).
- **What:** number and unit are joined by an ordinary space, so a narrow column of the phone layout
  may break „+25” from „%” — the author saw it in the phone screenshot. Polish typography and the
  steps line of the same screen (styleguide: „Stopień jest jednym kawałkiem, który się nie łamie w
  środku”) keep such pairs together; a non-breaking space between number and unit does it.

### M4 — the game's switch rests on one optional argument that no test of the game holds

- **Place:** `src/browser/view/program-panel-acts.ts:30` (`descriptions?: DescriptionsSetting`) and
  `src/browser/view/game-view.ts:238` (`createProgramPanelActs(store, openDescriptionsSetting(storage))`).
- **What:** a window given no setting draws no switch and no description — a deliberate boundary the
  author chose so that the existing panel tests stay as they are. The cost is that "on by default"
  and "the browser remembers it across reloads" (D-486) reach the player only through this one line:
  dropping the argument, or a new caller of `createProgramPanelActs` that forgets it, removes the
  descriptions from the game, and every test still passes (the type checker does not notice an
  optional parameter left out). The panel and the setting are tested well on their own
  (`tests/view/rule-panel-descriptions.test.mjs`, `tests/view/descriptions-setting.test.mjs`); what is
  missing is one case on the game view — the harness exists (`viewOf` in
  `tests/view/chronicle-game.test.mjs` builds `createGameView` on jsdom) — opening a rule window and
  seeing „Opisy” pressed and a description in a cell, and with `loop2-descriptions-1` = `off` in the
  window's storage seeing it off; or the parameter made required.

### M5 — `RulePanelView` stands 6 lines under the size threshold

- **Place:** `src/browser/view/rule-panel.tsx:685` (`RulePanelView`); also `rule-panel.tsx` and
  `src/browser/view/program-panel.tsx` as files.
- **What:** by a one-time ESLint run of my own with the two size rules at low thresholds, comments
  and blank lines skipped, `RulePanelView` grew from 187 to 194 lines of code (threshold 200, D-425),
  `rule-panel.tsx` from 702 to 746 (threshold 800), `program-panel.tsx` from 769 to 775. The
  product's own size run reports nothing over a threshold on the base or the head. The author already
  moved the window's top into `rule-window.tsx` (`e6013ebb`) after crossing 200 once; the next
  addition to `RulePanelView` needs another move first. Below the threshold, so Minor (WAY-363).

## Points the orchestrator asked about

- **Descriptions and the acceptance criterion:** see M1; otherwise met.
- **„Skąd: Wytwórz (3 jagody)” against „z 3 jagód”:** the task's sentence gives „suszona jagoda z 3
  jagód” as an example of content („na przykład”), and the wording of the origin line is one of the
  *Questions carried to cycle*. The chosen form is D-363's price notation, the form the player
  already reads in the pick („Wytwórz — Opatrunek (2 mchy)”), and it avoids a genitive singular the
  data do not hold. No finding.
- **`knowledge-facts.ts` from data, not text:** every origin and every base value is read from
  `ITEMS`, `RESOURCES`, `CREATURES` (`loot`), `CAMPFIRE` and the labels of `ACTIONS`; prices come from
  `actionPrice` with no skills (`{}`), so the values are base; no line reads a description. The test
  „a recipe changed in the data changes the line of where its item comes from” holds it. No finding.
- **Phone layout, read before a pick with no hover:** the description stands in every cell at rest,
  on by default, before any pick; the screenshot of the window of the copy at 360 px shows it, and
  the switch changes no rule (tested: no commit, same field open). No finding.
- **A window given no setting draws no switch:** a deliberate boundary; its cost is M4.
- **One setting per browser:** the key `loop2-descriptions-1` holds no account; the task says
  „pamięta przeglądarka” and row 2 „zapamiętany w przeglądarce”, and the setting holds nothing of an
  account. No finding.
- **Screenshots:** I viewed all four at commit `47f35d9451bda4662188464c5e981f218dc22e74` of
  `github.com/mariusznazar/screenshots`, fetched with `gh api` into my working directory and removed:
  `wiedza-komputer.png`, `okno-komputer-opisy.png`, `wiedza-telefon.png`, `okno-telefon-opisy.png`.
  They show what the report says: descriptions under each thing on Wiedza in both layouts, the
  origin and base-value lines at 360 px breaking in their column, „Opisy” before „✕”, the greyed
  „Obchód” with its description in `text-secondary` above its reason. No screenshot file is among the
  commits of the range (WAY-316).

## Trust boundary and irreversible operation

- **`src/browser/view/descriptions-setting.ts`** (new, on the part map's *Trust boundary*): a stored
  value reads off only when `getItem` returns exactly `"off"` (strict `!==`), so `"OFF"`, `" off"`,
  `"off\n"`, `"false"`, `"0"`, JSON, a truncated or lengthened word, a million-character string and a
  non-string answer all read on; `getItem` and `setItem` are each in `try`/`catch`; `null` storage
  and a window whose `localStorage` getter throws (`lastingStorageOf`) give on and keep a change for
  the open page; the value is read once, at the building of the game view, and only compared. Every
  case the handoff names has a case in `tests/view/descriptions-setting.test.mjs` marked
  `invariant: descriptions-setting-reading`, and the row of `guidelines/testing.md` names them. No
  finding.
- **Irreversible operation:** none. No saved-game version or migration, no deletion of stored data
  (the setting writes its own key only on a toggle), no change of deployment.

## Against the foundation entries the change writes

- **D-486 (new):** settlement row 2, its *Rejected* from answer 1's *Not chosen*; its second
  paragraph comes from To do 4 and the second acceptance criterion; its pair of examples is the
  cycle's and fits the phone layout. Code agrees.
- **D-487 (new):** rows 3 and 4; its first clause restates To do 1. Code agrees (M1 is a review
  point its Verification hands to the reviewer, not a contradiction).
- **D-416 (changed):** row 1 plus To do 3a's base values; Verification extended to the tests that
  exist. Code agrees.
- **D-444 (changed):** row 5. Code agrees (`wordsOf`, `items.ts:184`).
- **Invariant `descriptions-setting-reading` (new):** required by the rule "Trust boundaries" of
  `guidelines/testing.md` once the file joins the part map's boundary; it says what the code does.
  No changed invariant test; the new invariant's test is `tests/view/descriptions-setting.test.mjs`.
- **Part map `browser-view`:** sentence and *Trust boundary* updated; agrees.
- **Styleguide** (rules States of shared controls, The kitchen-sink page, The screen Wiedza, The
  window of a rule and of a rule group) and **testing guidelines** (Trust boundaries): compared with
  `.the-way/product-guidelines/template.md` and `styleguide/template.md`; form kept, each change
  cites its decisions, and the code agrees with each rule. Nothing goes beyond the task's settlements
  except what the product's own rules require (the invariant and its row).
- **Reserved choice:** none (the browser's lasting storage is already the part's, D-441; no library).

## Declined to judge

- Descriptions in the gear pick of the screen Postać — the task's *Out of scope*.
- Descriptions of the places of the gear offered by „Puste” — the task's *Out of scope*.
- The author's side observation of the scene's picture wider than its box at 360 px on the screen of
  a map run — no file of the change reaches the scene.

## Checks run

In the reviewed worktree (it changes nothing there):

- `python -B .the-way/task-cycle/change_file_sizes.py 519f2329… af7e1457…` → 0.
- `python -B .the-way/instruction-files/check_instructions.py` → 0 („0 error, 0 warn, 124 info”); no
  warning, so no finding from it.
- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”).

In a worktree of the head (`node_modules` linked from the reviewed worktree):

- `npm run build` → 0; `npm run typecheck` → 0.
- `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` → 0, 4106 pass,
  0 fail (12:21:08–12:23:21).
- `node tests/quality/eslint-size-rules.mjs` → 0, „0 functions and files over a threshold in 478
  files”; on a worktree of the base → 0, „… in 472 files”.
- `python -B -m unittest tests/quality/test_mutation_test_selection.py` → **1** (B1); on the base → 0.
- `python -B -m unittest <name>` from each test's directory for `test_cross_part_imports`,
  `test_content_identifiers`, `test_browser_view_token_values`, `test_browser_view_focus_outline`,
  `test_design_token_contrast` (`tests/invariants/`), `test_node_test_selection`,
  `test_source_tool_scope` (`tests/quality/`) → 0 each.
- `npx eslint --max-warnings 0` on the 25 changed TS/TSX/MJS files → 0; `npx prettier --check` on
  them and the 3 changed CSS files → 0.
- StrykerJS, `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate
  "src/browser/sim/data/resources.ts:32-32,src/browser/sim/data/items.ts:184-187,src/browser/sim/data/campfire.ts:45-45"`
  → 0; 2 mutants (both in `wordsOf`), 2 killed, 0 survived; the description lines got no mutant
  (12:24:28–12:27:09). Run under the configuration of the head, which lacks the new test (B1).
- One-time ESLint size probe (my own configuration, low thresholds) on base and head → 0 (M5).
- Manual: the four screenshots of the author viewed (above); the descriptions read against
  `conditionHolds` in `src/browser/sim/program.ts` and decisions D-25, D-146, D-197, D-375, D-387.

Not run: the full `npm test` (CI is the final gate; it will fail on B1); the rest of the Python
invariant and quality tests, `tests/quality/test_quality_invariants.py` as a whole among them;
`tests/quality/test_test_gate.py`; a walk of my own in a browser (I relied on the author's walk and
screenshots); Firefox, Edge and a real Android phone. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- Decisions D-470, D-471, D-472 (whether the numbers of a piece-by-piece item are "base"), D-197,
  D-25, D-375, D-146, D-387 binding and D-478 binding (truth of the descriptions), D-425 (size).
- Invariant `mutation-test-selection` and its test, after counting the files of `tests/sim/` against
  `stryker.config.json` (B1).
- `src/browser/sim/program.ts` (`actionPrice`, `conditionHolds`), `src/browser/sim/data/items.ts`
  types, `src/browser/view/item-target-pick.ts` (`priceText`), `src/browser/view/program-editor.ts`
  (fields and targets of the pick), `tests/view/chronicle-game.test.mjs` (harness for M4).
- Glossary entries program rule, rule group, Understanding, streak, beaten attack, phone layout,
  computer layout.
- `.the-way/product-guidelines/template.md`, `styleguide/template.md`, the Trust boundaries parts of
  `testing/template.md`, `.the-way/project-level/technology/reserved_choices.md`.
- The screenshots repository, through `gh api`.

## Working copies

All in `.runs/worktrees/opisy-czynnosci-i-przedmiotow/.runs/review-whole/`: a
worktree of the head (`wt-head`) and of the base (`wt-base`), each with a junction to the reviewed
worktree's `node_modules`, the decision index, the diffs, the logs, the size probe script and the four
screenshots. The junctions were removed first (`rmdir`), then both worktrees with
`git worktree remove --force` and `git worktree prune`, then the directory itself; all removed, no
remainder. Kept: the probe output of B1 in `reports/review-whole-probe-mutation-selection.log`.

## Unread material

Of the index of my selection (81 decisions listed in full, 339 by heading), I read 20 decisions
whole: D-416, D-486, D-487, D-444, D-18, D-306, D-288, D-289, D-293, D-363, D-328, D-44, D-396,
D-121, D-131 from the list in full, and D-470, D-471, D-472, D-197, D-375 opened from the headings.
Bearing on the change and not read whole: D-388, D-128, D-143, D-144, D-151, D-376, D-387, D-140,
which the altered cases of `tests/sim/data.test.mjs` and `tests/sim/fox.test.mjs` cite — read as
their binding sentences in the index only (the cases change only by leaving the description out);
D-25 and D-146 read in their binding sentences and the start of their Verification; D-425 in its
binding sentences and Verification. The other decisions listed in full were read as their index
lines; the headings outside the sections were run through.

Guidelines: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`,
`guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md` read whole;
`guidelines/testing.md` whole but the very long rows of the trust-boundary table for
`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`,
`src/browser/view/judging-cache.ts`, `src/browser/view/screen-address.ts`,
`src/browser/view/email-confirmation.ts` and `src/browser/view/password-reset.ts`, read in their
first 400 characters (the new row for `descriptions-setting.ts` read whole);
`guidelines/coding-simulation-module.md` not read (no simulation module outside the data changed).
`.the-way/product-guidelines/testing/template.md` read in its Trust boundaries parts only; the
glossary of the-way not read.

## Searches not found or unclear

- Why StrykerJS made no mutant on the description lines (`resources.ts:32`, `campfire.ts:45`): it
  instrumented two mutants, both in `wordsOf`; unclear whether string literals of these rows are
  excluded by the tool or by the configuration.
- My size counts (M5) come from an ESLint configuration of my own that approximates the product's
  size run; they may differ by a line or two from what `tests/quality/eslint-size-rules.mjs` counts.
