# Findings of the review of the whole change — for the one fix

Source: `reports/review-whole-report.md` (first line `FAIL af7e1457ab3b8ecd991101e40342ecff1d415b54`), cut in the reviewer's words. The blocking finding is first; the Minor findings within the task that the reviewer listed follow it and are fixed in the same fix (WAY-161). The mark of a contradiction with the settlements stands in the finding.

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
