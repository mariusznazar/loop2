# Return step — stryker-wzorzec-testow

**Status:** done, one commit added after the reviewed 265c3a33.

Commit: `40efdc895ce4283f0124b11cd129fded62b6b9d3` (foundation only), not pushed. `origin/main` is still the base `2fe597c4`.

## Settlements written and where

| Settlement | Place | Mark | English | Polski |
|---|---|---|---|---|
| Source the change rests on: the negation syntax of the glob package | `foundations/environment_facts.md`, new `glob-pattern-negation`; added to *Rests on* of `mutation-test-selection` | the cycle's | In glob 13.0.6, `!(…)` in a part of a path pattern matches anything that matches none of the patterns in the parentheses. | W glob 13.0.6 zapis `!(…)` w części wzorca ścieżki pasuje do wszystkiego, co nie pasuje do żadnego z wzorców w nawiasie. |
| Unchecked part of the reworded sentence (WAY-419) | D-94 *Verification* | no mark of its own (the meaning of D-94 does not change) | D-94 names the parts no invariant and no test checks: the use of the tool for simulation without a type-checking plugin, who runs it and on what ranges, the limit of the initial test run, when the run is left out, when browser-view joins. | D-94 wymienia części, których nie sprawdza żaden niezmiennik ani test. |

Why the new fact: the invariant's sentence names `!(rules)`, and whether a commit makes it true depends on what the glob package takes that syntax to mean. `stryker-test-file-patterns` says only that the entries are glob patterns. The request puts a `the cycle's` entry before the human. It was not in the reviewed commit.

The row of *Settlements to record* (row 1) was written by the foundation step as `stryker-test-file-patterns`. No glossary term and no other choice that binds after the merge.

## Parts and their checks

- D-94, "takes in every `tests/sim/*.test.mjs` file except `rules.test.mjs` with one pattern": invariant `mutation-test-selection`, test `tests/quality/test_mutation_test_selection.py`.
- D-94, "gives the initial test run of the tool a limit of 60 minutes" (same reworded sentence): unchecked, named in *Verification*.
- Invariant taken away from a part: none.

## Comparison with the code

- D-94, `mutation-test-selection`, `stryker-test-file-patterns` match `stryker.config.json` and the test.
- Part map, `build-tools`: `stryker.config.json` and `tests/quality/**` are claimed; the description still holds. No change.
- Search by the names and words the change adds (`rules.test`, `!(rules)`, the test's class and old case name, `dryRunTimeoutMinutes`), over tracked files without `.the-way`, `docs/task-cycles` and `package-lock.json`: nothing else states the old thing. `tests/sim/source-text.mjs:2` names `rules.test.mjs` for another matter. D-83 *Rationale* stays as the first report named it.
- D-83, D-95: unchanged and still hold.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors, before and after the commit.
- `python -B tests/quality/test_mutation_test_selection.py`: exit 0.
- Source of the new fact read by `curl` at commit `e80cb38a` (tag v13.0.6, the version in `package-lock.json`): exit 0.
- Not run: the full gate and any larger test batch (no code changed).

## Other places that state what changed

none — this commit changes no count, name, list or path that another file states.

## Reach beyond the dispatch

`package-lock.json` and `node_modules/glob` (version), `git ls-remote` of node-glob (commit of the tag), its README.

## Working copies

None, apart from one output file `.runs/fc-return.txt` of the foundation check, removed. It stood directly in `.runs/`, not in `.runs/author/`.

## Unread material

none

## Searches not found or unclear

none
