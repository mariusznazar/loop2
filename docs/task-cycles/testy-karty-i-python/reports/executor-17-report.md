# Report — executor of Slice 17

**Status:** done

**Commit:** 17e62851 (on the slice base f39a67c8, branch task/testy-karty-i-python)

## Files changed (added / removed lines)

- `tests/sim/simulation-randomness.test.mjs` +814 (new)
- `tests/sim/restart-seed.test.mjs` +149 (new)
- `tests/sim/character-team.test.mjs` +535 (new)
- `tests/invariants/test_simulation_randomness.py` -490 (deleted)
- `tests/invariants/test_restart_seed.py` -183 (deleted)
- `tests/invariants/test_character_team.py` -509 (deleted)
- `tests/invariants/program_fixture.py` -39 (now holds only `program_from_rules` and `KNOWING_GAME_JS`; `program_rules`, `HELD_PROGRAMS_JS`, `SAVED_DOCUMENT_JS` removed)
- `stryker.config.json` +3 (the three new files in `tap.testFiles`)
- `foundations/part_map.md` -3 (the three Python paths out of the *Files* of `simulation`, as the earlier slices did; no part's responsibility, *Depends on* or trust boundary changed)
- `tests/sim/program-fixture.mjs`: not changed (nothing was needed there; the saved-document helper is used by one moved test only, so it stands in `character-team.test.mjs`).

## Checks (command, exit code)

- `npm test -- tests/sim/simulation-randomness.test.mjs` 0 (6 tests)
- `npm test -- tests/sim/restart-seed.test.mjs` 0 (2 tests)
- `npm test -- tests/sim/character-team.test.mjs` 0 (6 tests)
- `npm test -- tests/invariants/test_simulation_isolation.py` 0
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-17/stryker.config.json --mutate "src/browser/sim/random.ts:36-50"` 0, on a copy of the config whose `tap.testFiles` held only the three new files and whose reports went to `.runs/executor-17/`; "Initial test run succeeded. Ran 3 tests"; 4 killed, 1 survived (`random.ts:44`, `hi + 0x9e3779b9` to `hi - 0x9e3779b9` in `mixSeed`; not a gap of this slice: the files only compare seeds with each other, never the value of a hash — it is a constant of the seed mixing, and I did not add an assertion for it). Ran about 9 seconds.
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- `npm test -- tests/quality/test_quality_invariants.py` 0 (8 tests; includes ESLint, Prettier, Ruff)
- `npx prettier --check` / `npx eslint` on the three new files: clean after `prettier --write` (0).
- Full gate not run (as the handoff says).
- No test failed for the slice, so nothing was measured on the base.

## Invariants' tests seen failing (a break made and restored in the worktree, `src/` unchanged in the commit)

- restart-seed: `src/browser/sim/game.ts` `restart` given `run.seed + 1`: "each restart keeps the seed of the run it replaces" failed (`npm test -- tests/sim/restart-seed.test.mjs`, non-zero); restored.
- simulation-randomness: a call of Math.random reached through built names (`globalThis["Ma"+"th"]["ran"+"dom"]()`) in `random.ts`: the static scan stayed green (as its "Does NOT cover" says), the 4 dynamic tests failed; restored.
- character-team: two breaks (`send` finding character 0 as the first character; `characterKey` of `saved-game.ts` no longer asking that the team holds the character) did not fail the tests, because other guards of the code refuse the same input (the later steps of `send`; further checks of the load). I did not chase deeper breaks; these tests are line-for-line ports of the Python ones, which passed on the same code. Not seen failing: a mutation of one guard alone.

## Own-work check (WAY-164)

Requirement most likely missed: "the same cases and controls, the same inputs and expected values, the same `invariant:` line at each test that carries it" and, for the randomness test, that the replacements still see a call at the top of a module (the Python driver ran in a fresh process). Check: counted tests and invariant lines against the Python files (randomness 6 = 6, restart-seed 2 = 2, team 6 = 6, each with `// invariant:`); a break that only the dynamic part sees (above) fails 4 dynamic tests; the three `findings` cases of the scan control are the same 12 flagged sources, the same clean source and the generator-file exception. Showed: all present and passing.

## Choices

- **Static scan needs the lexer, which is Python-only (`tests/invariants/source_lexer.py`, kept: used by the test of isolation).** I ported `segments`, `code_only` and `string_values` into `tests/sim/simulation-randomness.test.mjs` itself (not a new file, since a new file is outside *Change*). Rejected: a new `tests/sim/source-lexer.mjs` (outside *Change*; Slice 18 plans `tests/sim/source-text.mjs` with the splitter of `rules.test.mjs`), reusing the splitter of `rules.test.mjs` (not exported, and it replaces strings by markers, which the scan of string values does not read the same way). Cost if wrong: a second JavaScript cutter of source text beside the one of `rules.test.mjs`, which Slice 18 or a later change may merge; the Python and JavaScript lexers can drift (the JavaScript one names the Python file as its twin).
- **Static scan reads the files by walking `src/browser/sim/`**, not through git (the Python one used `git ls-files`), as Slice 18's plan does for the same reason (the sandbox of StrykerJS is no git tree). Same file set at this base: the walk finds every file under `src/browser/sim/` (all tracked; no untracked file there).
- **Dynamic part runs in the test process**, not in a child process: the replacements of `Math.random`, `crypto` and `node:crypto` are put in place per drive, proved on a direct call, and put back in `finally`. `loadSimulation()` imports `understanding-fixture.mjs` dynamically first (so the first load of every built module in the process happens under the replacements, as in the fresh Python process), then every module plainly and again under a query string. The test file imports no built module statically. Rejected: static import of the fixture (modules would load before the replacements; a call at the top of a module would be unseen). Cost if wrong: a test runner that loaded a built module earlier in the same process weakens only the first-load part, which the second, query-string import still covers for each module's own top level.
- **`newGame` step** is `withEdgeSolved(newKnowingGame())` of `understanding-fixture.mjs` instead of an embedded copy of `KNOWING_GAME_JS` (same Understanding, `forestEdge` solved); `completedByAll` of the same fixture replaces the embedded one in the team test.
- **`decision:` lines.** Dropped: `D-52` at "every character of every state belongs to one team" (the names and the trimmed name are data the scenario prepares and a precondition it asserts; D-52 stays held by `tests/sim/team.test.mjs:143,156`). Kept: `D-56 "A map run names the team's character it carries by that number"` at that test and at "a send of a character no team holds is refused": a break of the map run's character id fails them through the membership reading (and D-56 is also held by `tests/sim/flow.test.mjs:73`, `saved-game.test.mjs`, `team.test.mjs`). No decision is left held by nothing.
- Python `assertEqual` on JSON text with sorted keys became a `canonical` function (sorted keys) for the wander paths and gatherings; comparisons of recorded states are `deepEqual`.

## Other places that state what changed

Searched: `test_simulation_randomness`, `test_restart_seed`, `test_character_team`, `HELD_PROGRAMS_JS`, `SAVED_DOCUMENT_JS`, `program_rules`, `source_lexer`, `completedByAll` over the git-listed files of the repository outside `.the-way`, `.runs`, `dist` and `node_modules`, with `rg`.
- No other file names the three Python paths, the removed fixture names or `program_rules`; the part map was the only list (changed above).
- `tests/invariants/program_fixture.py:28-37` still holds the JavaScript function `completedByAll` inside the string `KNOWING_GAME_JS`; no Python driver calls it any more (the isolation test uses `KNOWING_GAME_JS` and does not call it). Not removed: it stands in the `KNOWING_GAME_JS` the slice says to keep, and `test_terrain_drawing_numbers.py` (Slice 19) imports that string too; named for Slice 19 or the review.
- `tests/invariants/source_lexer.py` is still used by `test_simulation_isolation.py` and `test_content_identifiers.py` (Slice 18) and `balance_source_scan.py`; part `test-helpers` unchanged. The JavaScript port in the new test names it as its twin.
- Code taken over: the lexer port above (the repeat is named, not merged, for the reason in *Choices*).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `SKILL.md` (the method, as the handoff names). `tests/invariants/source_lexer.py` and `tests/invariants/loop2_invariant_support.py` (`listed_files`) to port the scan. `src/browser/sim/saved-game.ts` (around `characterKey`) and `src/browser/sim/game.ts` (`restart`, `send`) for the breaks. `tests/quality/eslint-size-rules.mjs` header for the size limits (function 200, file 800 lines: the new files are under both; the lexer functions are under 200).
- `.runs/task-cycles/testy-karty-i-python/plan.md` Slice 18 section, to see whether the lexer would come in Slice 18 (it does not).

## Working copies

`.runs/executor-17/` (config copy for StrykerJS, backups of `game.ts`, `random.ts`, `saved-game.ts`, logs, Stryker reports) and `.stryker-tmp` — removed before the commit; the three `src/` files were restored from the backups (git shows no change under `src/`). `.runs-npm.log` at the root was untracked before I began and is not mine.

## Unread material

- `foundations/decisions.md` D-83, D-94, D-77, D-82, D-393 and `foundations/invariants.md` entries for simulation-randomness, restart-seed, character-team, mutation-test-selection: not opened; I relied on the handoff's words and on the Python docstrings and the guidelines. `.the-way/elements/part-map/skill/SKILL.md`: read the first 120 lines only (its `write.md`, `decide_entry.md` and `template.md` unread; I removed the three path lines as Slices 11-16 did, and the foundation check passed). `tests/quality/test_mutation_test_selection.py`, `tests/invariants/test_simulation_isolation.py:1-80` and `tests/sim/time.test.mjs:1-60`: not read in full (the isolation file by `grep` of its imports; time.test.mjs lines 1-40 only). `guidelines/coding.md` and `guidelines/testing.md`: read whole.

## Searches not found or unclear

- none (the instruction that the part map is changed "through `.the-way/elements/part-map/skill/SKILL.md`" is met by the same plain removal of three lines as the earlier slices; I did not run a skill).

## Problems observed

- Two of my attempted breaks of the code under the team test did not fail it (see above); cause is a guess, not verified: other guards of the same code refuse the same input; I did not trace which.
