PASS 6a64482a39cb0394a39b5a3da37a23bb3e9c50c7

# Review of slice 2, task samouczek

Range `5e10126b70f2535d060f226ac8e8594db0d8affb..6a64482a39cb0394a39b5a3da37a23bb3e9c50c7` (commits `11e6cd9c`, `6a64482a`); `git rev-parse HEAD` is the head given. Blocking findings: 0. Minor: 1.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **D-482 *Verification* has no clause `tests:` while two tests now hold parts of its sentences.**
   - Place: `foundations/decisions.md:13998` (D-482 *Verification*); the lines `decision: D-482` in `tests/sim/saved-game.test.mjs:2059` and in the case "a new game holds no hint counted as shown and none brought back".
   - What and why: `.the-way/elements/decisions/template.md`, section *Verification*, has the entry name the tests that hold its sentences by the clause `tests: <the parts they hold>`, with the pair of examples kept only for what no test holds. The entry reads "an agent compares a change with the decision" alone, so a reader of the entry does not learn that any part is held by a test. The content of the entry agrees with the code, so this is a departure of form. `foundation_check.py` does not report it. The author names it and leaves it to the return step.

## What was checked against the task and the foundation, with no finding

- **Words, order, places, moments.** The built `HINTS` has the keys `whoGoes, streak, noRule, discovery, ruleOrder, chill, campfire, copyChange` in this order. All eight texts and both reasons are contained word for word in the *Goal* copied into the handoff. Hints 1 and 3 to 8 and both reasons are also contained word for word in `task.md`. The five places leave only `programColumn` for hints 4, 5, 7 and 8, whose elements the moments tell apart.
- **Hint 2 differs from the answer to question 1 of the task** (Choice C4). I verified the ground of the choice: `src/browser/sim/data/maps.ts` has eight rows asking for beaten attacks and one for pieces in the backpack; `meetsSolving` (`src/browser/sim/solving.ts:68`) asks every requirement; `run-header.tsx` writes each requirement in the header. The old sentence „Pełna passa rozwiązuje mapę” is untrue on those maps, D-482 has a change correct such a sentence, and the new words say what the screen shows and give no advice. I raise no finding. The words are a departure from an answer of the task that the human should see in the request, as C4 says.
- **Trust boundary** (`src/browser/sim/saved-game.ts`, `hints()`): `fields` with exactly `shown` and `restored` (symbol keys and `__proto__` counted), `uniqueOf` over `HINTS` (own keys only, no holes, no extra keys, `Array.prototype` only, each once), `flag`. A probe on the built head gave: loads for a new game, all eight hints, none shown with `restored` true, and a null-prototype object; refused as `shape` for `__proto__` from JSON beside or in place of a key, inherited keys, an accessor that throws, a symbol key, a list subclass, a sparse list of length 4294967295, a list of 200000 repeats, boxed boolean and boxed string, a nested list, an item whose `toString` throws, `hasOwnProperty` and `band` as identifiers. Nothing threw. The loaded `hints` shared nothing with the document. A version 17 document is refused as `version`. `readPreviousPrograms` reads versions 17 and 18.
- **Other makers or readers of the game state.** The type check passes, and the search for other literal game states outside `tests/` found only spreads or non-state uses in `balance/` and the view. `previous-programs.ts` takes its upper version from `SAVED_GAME_VERSION`.
- **Tests.** The changes to existing cases follow the raise of the version (D-206); no assertion is weakened. The documents of version 17 stay and are refused. The current document keeps `shown` in an order other than the data's, so a reordering load fails. The sweep of hostile values asserts that it reaches `hints`. I found no code made for a test input.
- **Foundation.** D-04: the state holds neither the start of a moment nor that a hint stood without counting. D-482: the hints shown stand once in the game state. D-18 and `content-identifiers`: the words and the campfire's identifiers stand in the data. `save-version`: the version is raised with the shape. D-207's save after a hint counts as shown has nothing to act on in this slice.
- **Guidelines.** The two edited files agree with the code and with `.the-way/product-guidelines/template.md`; the added table row follows how this product added rows for earlier data files. `src/browser/sim/game.ts` gained one line, and the size test passes.
- **Reserved choice:** none taken. **Screenshots in the range:** none. **Changed invariant test:** `tests/sim/saved-game.test.mjs` (`save-version`).
- **The author's walk:** its judgment that the slice alters behaviour a user sees (an earlier save is discarded) agrees with the change; its cases follow from the requirements, and each unchecked case has a reason. I did not repeat it.

## Declined to judge

- No test in this slice holds the words, places or moments of the data, though settlement row 6 asks for "dane gry — teksty i chwile podpowiedzi, z testem, który trzyma każdą": outside this slice's *Change* and *Checks*; the plan gives the same row (Foundation entries, row 9) to slices 4 and 7 to 14 as well. I did not read those sections, so the review of the whole change has to confirm that each hint ends up held by a test.
- `guidelines/testing.md:176` and `:177` do not name the case of version 17 or the crafted hints and still call 17 current: outside this slice's *Change*; the author's second report assigns them to slice 3, which I did not read.
- `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/previous-programs.test.mjs` fail at this head: announced in the slice's *Goal*, repaired by slice 3.
- Showing, closing and counting a hint, and the save after it counts: later slices.

## Checks

In the reviewed worktree, each `npm test -- <file>`:

| File | Exit | Result |
|---|---|---|
| `tests/sim/saved-game.test.mjs` | 0 | 65 of 65 |
| `tests/sim/saved-game-suppression.test.mjs` | 0 | 5 of 5 |
| `tests/sim/data.test.mjs` | 0 | 63 of 63 |
| `tests/invariants/test_content_identifiers.py` | 0 | 5 |
| `tests/invariants/test_simulation_isolation.py` | 0 | 5 |
| `tests/invariants/test_simulation_type_check.py` | 0 | 4 |
| `tests/quality/test_function_and_file_size.py` | 0 | 2 |
| `tests/view/maps-screen.test.mjs` | 0 | 53 of 53 |
| `tests/view/maps-record.test.mjs` | 0 | 10 of 10 |
| `tests/view/judging-cache.test.mjs` | 0 | 118 of 118 |
| `tests/view/judging-cache-record.test.mjs` | 0 | 70 of 70 |
| `tests/view/judging-cache-gear.test.mjs` | 0 | 11 of 11 |
| `tests/view/headquarters-screen.test.mjs` | 0 | 37 of 37 |
| `tests/sim/saved-game-pieces.test.mjs` | 1 | 22 of 23; the version 13 case, `18 !== 17` |
| `tests/sim/saved-game-spells.test.mjs` | 1 | 14 of 16; the version 14 case and the case of the three spell turns, each `18 !== 17` |
| `tests/sim/previous-programs.test.mjs` | 1 | 36 of 37; the case of each readable version, `18 !== 17` |

- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, quotation of `D-337`. The range changes neither file nor anything under `foundations/`; I did not rerun the check on the base.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 120 info.
- StrykerJS (D-94), in a detached worktree of the head: exit 0, 8 mutants, 8 killed (`saved-game.ts` lines 1843 to 1845: 5; `game.ts` line 450: 3). The config was a copy of `stryker.config.json` with `mutate` = `src/browser/sim/saved-game.ts:1835-1846`, `src/browser/sim/saved-game.ts:1956-1956`, `src/browser/sim/game.ts:450-450`, `src/browser/sim/data/hints.ts`; `tap.testFiles` = `tests/sim/saved-game.test.mjs` alone; `buildCommand` naming the task worktree's `tsc` by absolute path; `$schema` and `incrementalFile` removed. Command: `node <task worktree>/node_modules/@stryker-mutator/core/bin/stryker.js run stryker-review.json`. No mutant was made in `data/hints.ts`, so the run says nothing about the data. The other test files of the simulation took no part.
- Probe of the trust boundary and comparison of the words: one-off Node scripts against the build of the detached worktree (`tsc -p tsconfig.browser.json`, exit 0); results above, no finding rests on them.
- Not run: the full gate and `npm test` with no file (the handoff forbids them). Not checked: a CI result for this commit.

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts`, the writer, the reader helpers and the load: the trust boundary behind the diff.
- `src/browser/sim/previous-programs.ts` (the reader and its version bounds): the second trust boundary, reached by the raise.
- `src/browser/sim/solving.ts`, `src/browser/view/status-row.ts` (a range) and searches of `maps.ts` and `run-header.tsx`: the ground of the new words of hint 2.
- `task.md`, a search for its headings and the line of settlement row 6: the test the settlement asks for.
- `.the-way/elements/decisions/template.md`, section *Verification*: the form of `decision:` lines.
- `.the-way/product-guidelines/template.md` and `coding/template.md`, whole: the range changes guidelines.
- `tests/sim/saved-game.test.mjs`, the earlier version cases and the crafted-document case: the convention of the changed tests.
- Searches of the repository for `madeAtMs`, `solvedMaps:` and pins of version 17; six view test files run: other makers and readers of the game state.
- `git log` on `guidelines/coding-content-data.md`: how rows were added before.
- `stryker.config.json`, `package.json`, `scripts/test-node-file.mjs`: the mutation run.
- `the author's rule file on git` and `scripts.md`: shown by a hook of this computer before git and script commands.

## Working copies

- `.runs/review-2/head`, a detached worktree of the head, holding the build and the StrykerJS run: removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-2/`, with the one-off scripts and logs: removed. No remainder. `git status --short` of the reviewed worktree is empty.

## Unread material

none

## Searches not found or unclear

- The slice's *Goal* names five places of hints and does not say which hint takes which; I judged the author's assignment against the table of the task.
