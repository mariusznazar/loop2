# Return step: mapy-rzemieslnika

**Status:** done

**Foundation compared with code:** yes, from 25a56f39; corrections in five commits, head `cefbfaba`, not pushed. No number of the game changed.

**Commits**

- `fe74cad4` fix: the sentence under the comparison of walls
- `ca3c93c4` refactor: one place for the builders `all` and `any` in the tests
- `980030b1` docs: unchecked parts narrowed, the file of the order maps' rows named
- `02f88c4b` docs: the full path of that file, since the short name gave 4 warnings of `check_instructions.py`
- `cefbfaba` refactor: one place for the made-up warm map and the median of the progression tests

**Files (added / removed):**

- `balance/progression-text.mjs` 1/1; `foundations/decisions.md` 6/6
- `.claude/skills/loop2-balance/SKILL.md` and its copy in `.agents/` 2/1 each; `.claude/skills/loop2-scene-art/SKILL.md` and its copy 4/3 each
- `tests/balance/`: `progression-fixture.mjs` 24/0 (new), `progression-archetype.test.mjs` 9/27, `quick-progression.test.mjs` 6/16, `progression-character.test.mjs` 3/12, `progression-feed.test.mjs` 2/12, `progression.test.mjs` 1/9, `craftwork.test.mjs` 1/0
- `tests/sim/`, `*.test.mjs`: condition-marks, condition-tree, craftsman-run, gone-parts, joined-program, rule-conditions, rule-faults 1/2 each, gone-part-check 1/1
- `tests/view/`, `*.test.mjs`: condition-edits, condition-frames, condition-lines 1/2 each, gone-part-edits 1/1

## The places named in the handoff

- **`balance/progression-text.mjs:227`: corrected.** The sentence now says that the stock comes from the best program of the character that ran each map, and that for the mage a map measured only with another archetype is left out too (D-468, D-982). No test looks for its words.
- **D-370, first sentence: left.** It stays true: the box of the „Otwarte” buttons is fixed and only its content scrolls. D-370 derives from D-368, which gives the case of the phone; a half sentence here would state one rule twice.
- **F2: settled.** D-466 names as unchecked only the place of a map or a rung a later change adds. D-982 names only the craftsman on a map before the meeting one, which no test measures. For the mage on such a map a test existed without its line `decision:`; it has the line now.
- **F3, second part: settled by the fix in D-368**, D-370 as above. The first part, the small report beside a warning at „Restart”, is for the request.
- **F4: settled.** The sentence under the first table was corrected in `f20d5f7d`, that of the walls here. The sentences of D-438 and D-448 on programs written for a map are read with D-427, which limits a program to its archetype, so they stay.

## Entries corrected

No binding sentence changed; the corrections lie in *Verification*.

| Entry | Correction |
|---|---|
| D-136 | The *complies* example lost its part on pieces brought in or broken, which tests hold. |
| D-438 | The pieces a met archetype makes, standing in the stock, are no longer named unchecked: the test of the leather tunic holds them and now has the line. Two examples that showed checked parts left the pair. |
| D-448 | The *violates* example of the wrong practice left the pair, since a test holds it. Added as unchecked: that a map of the game measures harder than its opener. The tests check the instrument; only a measurement checks the maps. |
| D-427, D-466, D-468, D-477, D-794, D-982, D-368 | Compared, nothing to correct. |

## Settlements and where they stand

| Row | Place |
|---|---|
| 2, 10, 14 | `src/browser/sim/data/map-rows-orders.ts`, joined in `maps.ts` |
| 8, 21 | D-448 |
| 9 | D-982, with pointers in D-438, D-468 and D-477 |
| 15 | `tests/sim/order-data.test.mjs` |
| 18, 22, 23 | `.claude/skills/loop2-balance/SKILL.md` and its copy |
| 19 | D-448 and D-982 |
| 20 | *Rationale* of D-477 and D-468 |
| 25 | `tests/balance/progression.test.mjs` |
| Q3 | D-427 |
| Q4 | D-368 |
| Q1, Q2 | no entry: Q1 is what `AGENTS.md` and D-980 say; Q2 holds for this task alone, in the data of the maps and layouts |

None was missing. No invariant, glossary term or environment fact is needed. The part map claims every tracked file, the new fixture among them.

**Parts and their checks:**

| Part of a binding sentence the change wrote or altered | Held by |
|---|---|
| D-427, the archetype beside a program and who counts it | `tests/balance/progression-archetype.test.mjs` |
| D-438, never requires the player's absence | unchecked, named |
| D-438, pieces a met archetype makes stand in the stock | `tests/balance/progression-character.test.mjs`, the leather tunic (line added here) |
| D-438, the craftsman's own pieces and his one stone | `tests/balance/progression-archetype.test.mjs`; the stone also `tests/balance/craftwork.test.mjs` |
| D-438, practice only from maps of the same archetype | `tests/balance/progression-archetype.test.mjs` |
| D-438, no stock for the mage from a map measured only with others | `tests/balance/progression-archetype.test.mjs` |
| D-448, any difference is enough | unchecked, named |
| D-448, a map of the game measures harder than its opener | unchecked, named |
| D-448, one character of the named archetype on both maps | `tests/balance/progression-archetype.test.mjs` |
| D-448, a best program for each archetype; the map's own conditions | `tests/balance/progression-archetype.test.mjs` |
| D-466, the list of the maps of Las | `tests/sim/data.test.mjs`, `tests/view/map-lines.test.mjs` |
| D-466, the split paragraph on the catalog and the window of the end | `tests/view/map-catalog.test.mjs`, `tests/view/end-window-lines.test.mjs` |
| D-466, the place of a map or rung added later | unchecked, named |
| D-468, candidates by D-982 | `tests/balance/progression-archetype.test.mjs`, `tests/balance/progression.test.mjs` |
| D-477, candidates save those D-982 leaves out | `tests/balance/progression-archetype.test.mjs`, `tests/balance/progression.test.mjs` |
| D-477, the runs of a supplier are never fed | unchecked, named |
| D-477, whose runs give the stock | a pointer to D-982, no rule of its own |
| D-794, the enchantment and its fang leave with the things of D-982 | `tests/balance/progression-character.test.mjs` |
| D-794, nature energy is no part of the stock | unchecked, named |
| D-982, candidates and suppliers of the mage, and who runs them | `tests/balance/progression-archetype.test.mjs` |
| D-982, the things leave for the mage on the meeting map and before it | `tests/balance/progression-character.test.mjs`; `tests/balance/craftwork.test.mjs` (line added here) |
| D-982, they stay for the craftsman on the meeting map | `tests/balance/craftwork.test.mjs` |
| D-982, they stay for the craftsman on a map before it | unchecked, named |
| D-368, the box of three or more „Otwarte” on a phone | `tests/browser/end-window.test.mjs` (not run in this step) |
| D-136 | no binding sentence altered |

## Checks

Free memory 20.7 to 20.9 GB; all tests through the shared queue, one at a time. No measurement ran.

| Command | Exit |
|---|---|
| `npm test --` each of the 8 changed tests of `tests/sim/` and the 4 of `tests/view/` | 0 each |
| `npm test --` each of `tests/balance/` progression, progression-archetype, progression-character, progression-feed, quick-progression, after the last edit | 0 each |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 |
| `npm test --` `tests/quality/test_quality_invariants.py`, `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_cross_part_imports.py`, after the last edit | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` on the head | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` on the head | 0 errors, 0 warnings |

**Not run:** by the handoff, the full gate, `progression --full` and the quick measurement of all maps. By choice, `tests/browser/` (nothing the browser loads changed) and the rest of the tests.

**Own-work check.** Most likely unmet: that the two tests hold the sentences they now quote. I broke the rule in `balance/craftwork.mjs` twice and restored it. With the things standing on the maps before the meeting one, `craftwork.test.mjs` failed on exactly that test. With the things standing on no map for the mage, `progression-character.test.mjs` failed, the test of the tunic among others.

**Walk:** the step alters nothing a player sees: one printed sentence of the instrument, tests, entries and skills.

## Other places that state what changed

- **Changed:** the skills `loop2-scene-art` and `loop2-balance`, both copies: the rows of the order maps and their rungs stand in `src/browser/sim/data/map-rows-orders.ts`.
- **Left as records:** "29 maps" in the *Rationale* of D-488 and in the older timings of the balance skill; "the one map that lays it" in the *Rationale* of D-477.
- **Repeated code, merged:** `all` and `any`, which this change took into `tests/sim/reference-programs.mjs`, stood in 12 test files; `medianOf` in 2 and the made-up warm map in 4 tests of `tests/balance/`, which this change's new test had copied. No copy had drifted; two of the four maps add their own solving condition and still do.
- **Repeated names, left:** `getting`, `withMadeUp` and `fullMeasurement` in `progression-archetype.test.mjs` and `quick-progression.test.mjs` differ in their code (`getting` in the order of its rules). `optionsOf` has the same lines but reads the constants of its own file.
- **Not compared:** `candidateOn` in `tests/balance/fingerprint.test.mjs` and `progression-archetype.test.mjs`; `withMadeUp` of `progression-character.test.mjs`. I searched for repeats only of these helpers, not in all code of the change.

## For the request

- Q1 to Q4 are settled by the day's advisor and not yet confirmed by the author.
- `fe74cad4` changes a file of the instrument, in its text alone. By D-981 the code of the instrument belongs to the fingerprint, so the next measurement may count anew instead of taking saved results.
- The small report beside a warning at „Restart” (F3, first part).

## Choices

- `all` and `any` are taken from `reference-programs.mjs`, which already exports the builders of conditions. Rejected: a new helper file. Cost if wrong: an import path in 12 files.
- The median and the warm map stand in a new `tests/balance/progression-fixture.mjs`, named as the other fixtures. Rejected: importing one test file from another. Cost if wrong: an import path in 5 files.
- The unchecked part of D-982 stays named. Rejected: a new test. Cost if wrong: only a review sees a fault there.

## Reaches beyond the dispatch

`.the-way/elements/decisions/template.md` and `.the-way/task-cycle/skill/foundation_step.md`, for the form of the corrections; WAY-420, for repeated code; `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-content-data.md` and `guidelines/testing.md`; binding parts of D-132, D-133, D-187, D-302, D-314, D-327, D-331, D-351, D-396, D-425, D-428, D-443, D-449, D-464, D-465, D-488, D-498, D-541, D-542, D-561, D-622, D-980, D-981, and `esbuild-metafile-inputs`, to compare the foundation with the code.

## Unread material

- `task.md`: not *Questions to settle*, *Context* and *Decisions in play*.
- `plan.md`: not the slices.
- Reports of executors 1 to 19: only their sections on other places, repeats and concerns.
- `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/coding-content-data.md`: in part, long lines cut. `guidelines/styleguide-browser-view.md`: only the line the change adds.
- The decisions template: from *Verification* on, cut near its end. The tails of a few long *Rationale* lines in the foundation's diff.
- The changed test files: in part, around the change.

**Searches not found or unclear:** none

**Working copies:** none; the scripts and logs of this step under `.runs/` are removed.
