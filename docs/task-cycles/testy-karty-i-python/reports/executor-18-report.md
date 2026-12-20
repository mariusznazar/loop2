# Report — executor of Slice 18

**Status:** done

**Commit:** c825b4c2 (base 17e62851)

## Files changed (commit c825b4c2, 8 files, +493 −676)

- `tests/invariants/test_content_identifiers.py` — deleted (−302)
- `tests/sim/content-identifiers.test.mjs` — new (+321)
- `tests/sim/source-text.mjs` — new (+156): `splitSource` moved out of `tests/sim/rules.test.mjs`; no test file
- `tests/sim/rules.test.mjs` — imports `splitSource` (+1 −139)
- `tests/sim/simulation-randomness.test.mjs` — its own lexer port (`segments`, `stringBody`, `unescaped`, `templateText`) removed; `codeOnly` and `stringValues` rebuilt on `splitSource` (net −~210)
- `stryker.config.json` — `tests/sim/content-identifiers.test.mjs` added to `tap.testFiles` (+1)
- `foundations/part_map.md` — `tests/invariants/test_content_identifiers.py` taken from the *Files* of `simulation` (−1). I removed the one path line by hand, following the template's rule for *Files*; the skill's interactive steps (ask, show) were not run (no question existed: a path of a deleted file).
- `tests/invariants/program_fixture.py` — unused `completedByAll` and its comment removed (−7)

## Choices

- **`splitSource` gained two outputs, `plain` and `kinds`** (the code and `strings` it returned are unchanged, so `rules.test.mjs` behaves as before). `plain` is the text with each comment as one space and everything else as written; the content scan needs it because the Python scan read the text with comments cut and strings and regular expressions kept verbatim (`without_comments`). Rejected: re-inserting `strings` into `code` — it would drop the content of regular expressions and read strings unescaped, which changes what is flagged. A name in a regex literal is flagged as before (seen in the failing run below). `kinds` ("string" or "template" per string) lets the randomness test keep its two readings of a template piece and one of a string. Cost if wrong: a divergence in exotic source (see next).
- **Randomness test on `splitSource`.** The old port's string readings were raw body and unescaped body; now only the unescaped body (the raw body equals `crypto` only if the unescaped body does, so the equality check loses nothing). Division/regex decision after a string or template is the same (the marker ends in `@`). Differences left: a comment leaves nothing in `code` of the line comment instead of a space, and the flags of a regex are read as ASCII `\w` instead of Unicode letters. The six tests of the file pass, including the control with each forbidden form. Cost if wrong: a form the old port saw and the new one misses; none found by its control lists.
- **Token pattern** is `(?<![\p{L}\p{N}_$-])…(?![\p{L}\p{N}_$-])` with the `u` flag, because Python's `\w` is Unicode and the entries hold `włókno`, `kamień`.
- **Tripwire** imports `MAPS`, `RESOURCES`, `ITEMS`, `ARCHETYPES` from `dist/browser/sim/data/*.js` (the way `rules.test.mjs` does) instead of building a temporary copy and running a reader; `npm test -- <file>` builds first. Same entry shape `{kind, id, name}`, name `null` where not a string.
- **File list** by walking `src/browser/` recursively (`readdirSync`, as `rules.test.mjs`), filtered by the same four extensions and the data directory.
- **Decision line:** the Python test 1 carried `decision: D-332 "In `#/mapy/{map}`, ..."`. A break of the scan (a view file naming a map by its identifier) is a break of the invariant `content-identifiers`, not of that sentence (a rule about what an address holds); the test only stands on the sentence. I dropped the line; no `decision:` line stands in the new file. D-332 stays held by `tests/view/screen-address.test.mjs:108,159,172` and `tests/view/map-catalog.test.mjs:660`, which carry its line, so no decision is left held by nothing. Each of the five tests carries `// invariant: content-identifiers`.
- The five Python tests became five Node tests with the same entries (ENTRIES transcribed by script from the Python tuple, 100 rows), the same reading, the same tripwire and the same controls.

## Checks (command → exit code)

All run from the worktree root.

- `npm test -- tests/sim/content-identifiers.test.mjs` → 0 (5 tests pass)
- **Seen failing once** (invariant): with a temporary `src/browser/view/zz-probe.ts` (`'berry'`, a `/moss/` regex, `stick` in a comment) → same command, exit 1, flagged berry and moss, not the comment; file removed. With the entry `elementalMage` taken out of ENTRIES temporarily → exit 1 with the tripwire message; file restored. Then → 0 again.
- `npm test -- tests/sim/rules.test.mjs` → 0
- `npm test -- tests/quality/test_mutation_test_selection.py` → 0
- `npm test -- tests/quality/test_node_test_selection.py` → 0
- `npm test -- tests/sim/simulation-randomness.test.mjs` → 0 (changed file; not in the slice's list)
- `npm test -- tests/invariants/test_simulation_isolation.py` → 0 (imports the changed `program_fixture.py`; not in the list)
- StrykerJS on a working copy of the config (`.runs/executor-18/stryker.config.json`, `tap.testFiles` = only `tests/sim/content-identifiers.test.mjs`, reports into `.runs/executor-18/stryker/`): `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-18/stryker.config.json --mutate "src/browser/sim/hex.ts:20-30"` → 0; "Initial test run succeeded. Ran 1 tests" — the scan ran in the sandbox and found files (the test asserts a non-empty list). `.stryker-tmp` removed afterwards.
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")
- `npm test -- tests/quality/test_quality_invariants.py` → 0 (8 tests)
- `npx prettier --write` and `npx eslint` on the four JS files → 0
- Not run: the full gate (not mine, WAY-160).

**Walk against git** (as the slice asks): the walk of `src/browser/` for `.ts/.tsx/.mts/.cts` outside `src/browser/sim/data/` finds 204 files; `git ls-tree -r 17e62851 -- src/browser` with the same filter lists the same 204; `diff` empty.

No test failed for the slice, so no base measure was needed.

## Own-work check (WAY-164)

Requirement most likely missed: "the same reading of a name as a whole token outside comments", in the control text written in Polish with Unicode, and the walk standing in for git. Checks: the Unicode lookaround is exercised by the control that runs every `entry.id` and `entry.name` in code, string, template, object key, icon path (flagged), in comments only, in `wood-X-bush` and `wXCount` compounds (not flagged) — all pass; a failing run showed a regex literal and a string flagged and a comment not; the walk equals git (above); the scan runs in the sandbox of StrykerJS (above). Result: all held.

## Walkthrough

The change alters no behaviour a user sees in the running product: it moves a test and a test helper.

## Reach beyond the dispatch

none beyond reading `foundations/decisions.md` D-332 and the `decision:` lines of `tests/view/screen-address.test.mjs` and `tests/view/map-catalog.test.mjs` (to decide the decision line), `.the-way/elements/part-map/skill/write.md` and `decide_entry.md` (named by the skill) and `tests/invariants/source_lexer.py` (named in *Read*).

## Other places that state what changed

Search: `test_content_identifiers|content_identifiers|completedByAll` over `git ls-files` outside `.the-way`; `source_lexer`; the count of `tests/sim/*.test.mjs` through `stryker.config.json`.
- Changed: `foundations/part_map.md` (the path), `stryker.config.json` (the list), `tests/invariants/program_fixture.py`.
- Found, no stale mention left of the deleted Python file: the other hits are the invariant's name (`foundations/invariants.md`, `foundations/decisions.md`, `guidelines/coding-browser-module.md`), which stays true; the `completedByAll` hits are Node tests using `tests/sim/understanding-fixture.mjs`, a different function.
- **Named, outside my *Change*:** `tests/invariants/source_lexer.py:7-10` — its docstring says the checks of `simulation-isolation`, `simulation-randomness` and `content-identifiers` take their cut from it; after Slices 17 and 18 only `simulation-isolation` and the balance scan (`balance_source_scan.py`) do. Left as is; it needs a one-line change by a slice or the foundation step. `without_comments` in that file is now used only by `test_simulation_isolation.py` (still imports it, so it stays).
- **Code taken over:** the lexer port of `tests/sim/simulation-randomness.test.mjs` merged into the one splitter of `tests/sim/source-text.mjs` (the instruction of the slice). Drift found: the differences listed under Choices. No other copy of a splitter stands in `tests/sim/` (searched `segments(`, `REGEX_AFTER`: only `source-text.mjs`).

## Foundation: decision held by nothing

none. The `decision: D-332` line of the Python test is dropped (see Choices); D-332 remains held by tests in `tests/view/`.

## Unread material

- `foundations/decisions.md` D-77, D-82, D-94 and `foundations/invariants.md` `mutation-test-selection` (named in *Read*): not read whole; I read D-83, D-18, D-332 whole and `tests/quality/test_mutation_test_selection.py` (the check that matters, passes).
- `.runs/task-cycles/testy-karty-i-python/task.md` passages: not opened (the handoff named no copy and the slice's section carries the goal).
- `guidelines/coding.md` and `guidelines/testing.md`: read whole.
- `.the-way/task-cycle/change/walkthrough.md`: not read (no behaviour a user sees changes).

## Searches not found or unclear

none

## Working copies

`.runs/executor-18/` (config copy, logs, walk and git lists) inside the ignored `.runs/` of the worktree stays for the orchestrator to read; the Stryker temp directory `.stryker-tmp` and the reports directory were removed. `.runs-npm.log` at the root is untracked and was there at the start.
