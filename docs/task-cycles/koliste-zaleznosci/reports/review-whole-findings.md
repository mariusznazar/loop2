# Findings — review of the whole change (Minor, within the task)

## Minor

1. `guidelines/testing.md`, recipes `unit test` and `integration test`, field *Files*; the file is `tests/sim/import-cycles.test.mjs`. Within the task.
   - What: the recipe of a unit test takes in every file of `tests/sim/` except those it lists, and says a unit test reads no files. The new test reads every source of `src/browser/sim/` and `tsconfig.browser.json` from disk, so by its resources it is an integration test, but neither list names it.
   - Why it matters: the two lists classify the new test wrongly. No run is affected: the gate and StrykerJS take it by pattern.
   - Evidence: `readdirSync(SIM, …)` and `readFileSync` in the third case; the sentence "Poziom wynika z zasobów używanych przez test, nie z katalogu"; the neighbour `tests/sim/carried-fields-versions.test.mjs`, listed for the same reason. `content-identifiers.test.mjs`, `simulation-randomness.test.mjs` and `rules.test.mjs` read sources too and are not listed, so the gap is older than the change.
   - Fix: name the file in both lists.

2. `guidelines/coding-simulation-module.md`, rule `### Gdzie dochodzi nowa mechanika`. Within the task.
   - What: the rule joins two things under one *Decision* and one *Invariant*. D-1040 and `simulation-import-cycles` carry only the sentence that a mechanic's file does not import a file that indirectly imports it. The main part, the rules of a mechanic in its own file with only an entry in the shared files, is carried by no decision and checked by no test. It comes from row 2 of *Settlements to record*, which goes to the guidelines alone.
   - Why it matters: a reader of the fields can take the green test for a check of the whole rule, while a refusal and a price written straight into `program.ts` pass it. The template has such a rule read `none` and be compared by review.
   - Evidence: the binding sentences of D-1040 say nothing of where a mechanic's rules lie; `.the-way/product-guidelines/template.md`, "An invariant only where a cheap test checks the rule".
   - Fix: say in the text that the test holds only the ban on a circle and review the rest, or split the rule in two.

