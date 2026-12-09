# Author fix report — opisy-czynnosci-i-przedmiotow (the fix of the findings of the review of the whole change)

**Status:** done

## Commits (range `af7e1457..f9ad7c48`, none of the eight earlier commits rewritten)

- `d57d6fc3` fix: the StrykerJS list holds `tests/sim/descriptions.test.mjs` (B1)
- `f0673b0c` fix: three descriptions reworded (M1)
- `a608fc08` fix: no-break space between a number and its unit, the campfire's making minutes (M3, M2)
- `2537189c` test: the switch „Opisy” on the game view; the acts take the setting as a required argument (M4)
- `f9ad7c48` refactor: the reading of the switch and the closing of the window move into `rule-window.tsx` (M5)

Files: `stryker.config.json` (+1), `src/browser/sim/data/actions.ts`, `src/browser/sim/data/items.ts`, `src/browser/view/knowledge-facts.ts`, `src/browser/view/program-panel-acts.ts`, `src/browser/view/rule-panel.tsx`, `src/browser/view/rule-window.tsx`, `guidelines/styleguide-browser-view.md`, `tests/view/knowledge-facts.test.mjs`, `tests/view/knowledge-screen.test.mjs`, `tests/view/descriptions-game.test.mjs` (new).

## Findings

- **B1 — fixed.** `"tests/sim/descriptions.test.mjs"` added to `tap.testFiles` of `stryker.config.json`, in the alphabetical place after `dead-zone-program`. `npm test -- tests/quality/test_mutation_test_selection.py` with the list as it stood at `af7e1457` → 1 ("Items in the second set but not the first"); with the line → 0; `python -B -m unittest tests/quality/test_mutation_test_selection.py` → 0. The other tests of `tests/quality/` whose subject is a list of test files or a size threshold: `npm test -- tests/quality/test_node_test_selection.py` → 0, `npm test -- tests/quality/test_function_and_file_size.py` → 0, `npm test -- tests/quality/test_source_tool_scope.py` → 0 (run as `python -B -m unittest tests/quality/<file>` the last three stop at an import of a helper beside them, `gate_fixture` and `test_quality_invariants`, which that form leaves off the import path; through the one command's runner they pass). Search for other explicit lists a new test or view file must join (`rg` over the files git tracks, outside `.the-way`, for the names of existing sibling files): the StrykerJS list was the only one. The part map's *Files* use directory patterns (`src/browser/view/**`, `tests/view/**`, `tests/sim/**`); `package.json` scripts name no test file; `eslint.config.mjs` and `.gitattributes` use patterns; the recipes of `guidelines/testing.md` name test files only for the integration level (the new tests are unit tests); the table "Files of this kind" of `guidelines/coding-browser-module.md` lists files as of its last audit, and its rule says a file added since has no row.
- **M1 — fixed.** „Zawierucha”: „Czar walki, który na chwilę odbiera stworzeniu ruch.” (no count of turns); futro niedźwiedzia: „Gęste futro, materiał na ciepłe ubranie.” (no ranking); toporek: „Narzędzie, które przyspiesza zbieranie jednego zasobu.” (the reach its `serves` holds, without naming it). Each stays one short sentence; `node --test tests/sim/descriptions.test.mjs` → 0. No other file quotes the old wordings (search below).
- **M2 — fixed.** `campfireBaseValues` adds „wytwarzanie 20 min” read from `ACTIONS.craftCampfire.minutes`, as an item with a recipe shows its making minutes; the styleguide's Wiedza rule says so. This reverses the choice of my first report (the making minutes left out as a number of the action).
- **M3 — fixed.** `knowledge-facts.ts` joins every number to its unit or noun with a no-break space (`NUMBER_SPACE`, `withUnit`, and `counted`): „+25 %”, „5 min”, „0,15 °C”, „6 obrażeń”, „−8 %”, „+5 miejsc”. The tests expect the no-break space explicitly (`tests/view/knowledge-facts.test.mjs`, `tests/view/knowledge-screen.test.mjs`); the styleguide's Wiedza rule says the pair stays one piece. The origin line keeps the shared price text of `item-target-pick.ts` as the pick writes it (not changed: the finding names the base-value line).
- **M4 — fixed both ways.** Taken: the case on the game view, `tests/view/descriptions-game.test.mjs`, which builds `createGameView` on jsdom over the window's own lasting storage, opens a rule window on Programy by „+ reguła”, and sees „Opisy” pressed with a description in a cell, and with `loop2-descriptions-1` = `off` stored sees it off with no description. Also made the second argument of `createProgramPanelActs` required, so a new caller that leaves it out fails the type check. Not taken alone: the required argument only — it does not show that the setting is opened over the window's storage. The new cases fail on the code without the change: with `createProgramPanelActs(store, undefined as never)` in `game-view.ts` → `node --test tests/view/descriptions-game.test.mjs` exit 1, 2 of 2 failed; with `openDescriptionsSetting(null)` → exit 1, the stored-off case failed; restored → 0. The broken copies were never committed.
- **M5 — fixed by a small move.** The hook that reads the switch (`useDescribed`) and the closing of the window that first confirms what was typed (`closeConfirmingTyped`, behaviour unchanged, the code of `close()` moved as it stood) now stand in `rule-window.tsx`, beside the other parts that make the panel a window. By a one-time ESLint count with comments and blank lines skipped, `RulePanelView` is 182 lines (threshold 200), `rule-panel.tsx` 727 (800), `rule-window.tsx` 322; `program-panel.tsx` stays at 775 (the fix does not touch it). The product's own run: `node tests/quality/eslint-size-rules.mjs` → 0, "0 functions and files over a threshold in 479 files". The cases of Escape and „✕” confirming a typed number in `tests/view/rule-editor.test.mjs` pass in the focused run below.

## Checks (command → exit code)

- `npm run typecheck` → 0; `npm run build` → 0.
- `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` (12:34:07–12:35:31) → 0, 4108 tests, 4108 pass.
- `npx eslint --max-warnings 0` on the nine changed TS/JS files → 0; `npx prettier --no-config --no-editorconfig --ignore-path .gitignore --check` on them and `stryker.config.json` → 0.
- `node tests/quality/eslint-size-rules.mjs` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors"); `python -B .the-way/instruction-files/check_instructions.py` → 0 ("0 error, 0 warn, 124 info").
- `npm test -- tests/quality/test_mutation_test_selection.py` → 0 (→ 1 on the list of `af7e1457`); `…test_node_test_selection.py` → 0; `…test_function_and_file_size.py` → 0; `…test_source_tool_scope.py` → 0; `npm test -- tests/invariants/test_content_identifiers.py` → 0; `…test_browser_view_framework.py` → 0.

Not run: the full `npm test` (left to CI on the request, as the handoff gives); the browser (a fix reports no walk; the no-break space is held by the tests' strings, not by a look at a narrow column).

## Own-work check

Requirement the fix most likely misses: that the game itself, not the panel alone, shows the switch on by default and keeps it off after a stored off (M4). Check: the two game-view cases, seen failing on the two broken wirings and passing on the change (above). Second: that the no-break space reaches what the screen draws, not only the pure function — `tests/view/knowledge-screen.test.mjs` reads the campfire's line from the drawn screen with ` ` in it → 0.

## Defects left uncorrected

none

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n` for the old wordings („następne tury”, „najcieplejsze”, „przyspiesza zbieranie.”, „zużywa 2 patyki"”): no place left. The campfire's base values and the joined units: the styleguide's rule "The screen Wiedza" changed; D-416's sentence ("each number the game's data hold for the thing that the player feels") and its *Verification* ("the minutes of a making read from the data") hold as they stand. The StrykerJS list: only `stryker.config.json` lists the simulation's test files. My first report's choice that left the campfire's making minutes out is superseded by M2 here.

## Unread material

- `reports/review-whole-report.md`: not read (the findings file gave each finding's evidence).

## Searches not found or unclear

- `python -B -m unittest tests/quality/test_node_test_selection.py` and `…test_source_tool_scope.py`, the form the handoff gives, stop at importing a helper module beside them (`gate_fixture`, `test_quality_invariants`); the same files pass through `npm test -- <file>`, the runner of the one command.

## Working copies

`.runs/author-fix/` of the worktree (logs, a line counter, the fixed copy of `stryker.config.json` and of `game-view.ts` used to restore after the broken runs): removed before return.
