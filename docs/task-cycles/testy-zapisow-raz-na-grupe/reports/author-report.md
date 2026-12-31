# Author report — the whole change

**Status:** `done`

## Commits (base fb2698582)

- `188f69fa93329a58d2709b2daef2e2089e97e866` — part A, the division between the machines. **This commit ends part A**; measure it by CI.
- `2ee776727979001bf7e9d2792ded284b97f84b6d` — part B, the full documents once for a group of versions. **Head.**
- No third commit: the division was checked again against the times part B changes and stays even (below).

| File | + | - |
|---|---|---|
| scripts/test.py | 20 | 12 |
| tests/quality/test_gate_parts.py | 41 | 12 |
| tests/sim/carried-fields-fixture.mjs | 142 | 20 |
| tests/sim/carried-fields-versions.test.mjs | 1 | 3 |
| tests/sim/carried-reading.mjs | 4 | 0 |
| tests/sim/carried-version-groups.test.mjs (new) | 171 | 0 |
| guidelines/testing.md | 16 | 6 |
| guidelines/coding-saved-game.md | 11 | 3 |

`git diff --stat fb2698582 HEAD -- src` is empty.

## Part A

A Node test file falls to one of 40 shares by the checksum (CRC-32) of its name, no longer by its place in the sorted list, so a new file moves no other file. There is no list of files to extend (D-77). `PARTS` deals the shares out by weight.

Weighed from the logs of four runs with this set of Node files: 52907006280 (PR 319), 52909186218 (PR 320), 52903927615, 52893490753; mean time of each file. A model of the run (files in the order of names, 3 at a time) gives the measured Node times of the parts within 7 % (52907006280: 23/197/265/528 s by the model, 22.5/211/258/524 measured).

| Seconds of `npm test -- --part` by the model (setup and build, about 75 s, not in it) | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| after part A | 428 | 426 | 416 | 422 |
| after part B | 399 | 385 | 402 | 387 |

These are estimates, not measurements; CI has to confirm them. The machines of GitHub differ: the same Node files of part 3 took 696 s in one run and 1179 s in another, those of part 4 1539 and 847 s. One uneven run therefore proves no uneven division.

Times of the four machines before the change (start to end of the job): 52907006280 — 6:13, 7:35, 5:20, 15:16; 52909186218 — 6:17, 9:55, 7:59, 11:48.

## Part B

- `checkFieldsOfVersion` carries the version's own document in each file. In the file of the first checked version of a group (26 and 27) it also carries the full documents and checks every field they hold, not only those the frozen document has.
- A field of an older document must change the outcome there, or be held by a full document, whose group check shows it carried. A field that only the older document holds must so show itself in that document.
- `GROUPS_FROM = [24, 25, 27, 47]` in the fixture. When 47 stops being current, its own file carries the full documents by itself.
- New `carried-version-groups.test.mjs`, 4 tests: (1) a control of the search for comparisons; (2) the groups are exactly the versions `carried-save.ts` compares `version` with, and any other use of `version` fails; (3, 4) the full documents, whole and without each field, are read alike under every version of 25–26 and of 27–46, a difference naming the field.

Both guards are needed: no full document shows the threshold 27, so a comparison of answers alone would miss such a threshold, and the search of the source alone names no field.

## Deliberate breaks of the reader

Run on copies of `dist/`, `carried-save.ts` and the tests (`old` = fb2698582, `new` = the head's tests). Script `reports/breaks.py`, output `reports/breaks.log`. Command for each: `node --test --test-reporter=tap tests/sim/<file>.test.mjs` in the copy.

| # | Break | Before: fails, naming | After: fails, naming |
|---|---|---|---|
| 1 | `pace` lost in every older version | 26, 27, 38, 46: `game.pace` | 26, 27: `game.pace` (38 and 46 pass, their group is held by 27) |
| 2 | `pace` lost below threshold 27 | 26: `game.pace` (27 passes) | 26: `game.pace` (27 passes) |
| 3 | `pace` lost below 35, a new threshold | 26, 33: `game.pace` | 26, 27: `game.pace`; groups: missing 35, and version 35 read otherwise: `game.pace` |
| 4 | `lastUsedPrograms`, a field of the versions before 35 alone, lost | 26, 33: `game.lastUsedPrograms`, `.*` | 26, 27: the same two names (33 passes) |
| 5 | skipped `lastSeed` read in every older version | 26, 27, 38: `game.lastSeed` | 26, 27, 38: `game.lastSeed` |
| 6 | throws without `hints`, every older version | 26, 27, 38: `game.hints: missing, the reader throws` | the same three |
| 7 | `pace` lost in version 33 alone | 33: `game.pace` | groups: missing 33 and 34; version 33 read otherwise: `game.pace` (file 33 passes) |
| 8 | `lastSeed` read in version 33 alone | 33: `game.lastSeed` | 33 and groups: `game.lastSeed` |
| 9 | throws without `hints` in version 33 alone | 33: `game.hints` | 33 and groups: `game.hints` |
| 10 | new threshold 40 that no document shows | 39 passes: **not caught before** | groups: missing 40 |

In the first run cases 6 and 9 were broken wrongly (the break used a constant before its definition), so they were corrected and run again. After that run I simplified one helper of the fixture (`readUnder`); 3, 6, 7, 8, 9 and 10 were run on the final fixture. 1, 2, 4 and 5 were not rerun: they use only `checkFieldsOfVersion`, which that change did not touch.

## Number of tests

Before, from the log of CI run 52909186218 (PR 320, whose merge is the base): Node 451 + 3029 + 3007 + 3448 = 9935, browser 50, Python 215 + 128 + 102 + 254 = 699; together **10684**. Counted from the lines `ℹ tests` and `Ran … tests`.

After, expected: **10689** = +4 Node (`carried-version-groups.test.mjs`) and +1 Python (`test_a_new_node_test_file_moves_no_other_to_another_part`). No test was removed. The figure after is computed, not counted: the full run is CI's, so read it from the same lines there.

## Time of `tests/sim/carried-*`

- Before: 979 s in 52907006280 (513 s of it the 21 files of the older versions); 1037, 938 and 888 s in the other three runs. Sum of the times of the tests in the log.
- After: about 575 s, an **estimate** for GitHub. It takes the four-run mean (960 s) and puts local times in place of the files part B changes. Measured on this computer, 2 processes: files 26 and 27 about 24 s each, files 28–46 1.8–4.6 s each, the new file 15 s; 113 s together. CI gives the real figure.
- A new version adds its own document (about 5 s) and about 0.6 s in the groups test.
- Files 26 and 27 stay above the 15 s for one version that the earlier task aimed at (they were 20–30 s on GitHub before).

## Checks

All through the queue of heavy commands where they are heavy. Exit 0 unless said.

- New gate test against the old division: `python -B scripts/test.py tests/quality/test_gate_parts.py` with the base's `scripts/test.py` — exit 1, the new test failing on files that moved. In that run and in the first run with the new division a second test failed too, `test_a_part_builds_the_game_before_its_node_tests…`: my first edit of it let the failing Node files hide the browser stage. I corrected the test; then exit 0, 8 tests.
- On part A: `python -B scripts/test.py <file>` for test_quality_invariants, test_ci_workflow, test_function_and_file_size, test_source_tool_scope, test_test_gate, test_node_test_selection, test_invariant_processes (tests/quality) and tests/invariants/test_python_script_rules.py.
- On part B: `node --test --test-concurrency=2 tests/sim/carried-fields*.test.mjs tests/sim/carried-version-groups.test.mjs tests/sim/import-cycles.test.mjs` — 32 pass; test_quality_invariants, test_function_and_file_size, test_mutation_test_selection, test_node_test_selection.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors, on both parts. `python -B .the-way/instruction-files/check_instructions.py` — exit 0, on part B.
- Not run: the full gate, by the handoff; the parts as whole parts (`--part`) on this computer, for the same reason; the `carried-sweep` files, unchanged.
- No check ran longer than 15 minutes.

**Own-work check.** The requirement most likely unmet was "a new threshold without a new group fails a test", for a threshold no document shows. Break 10 is that case and is caught. Also checked: StrykerJS writes its own comparisons into the source, so test (2) skips itself there. A run on the line `version < ANNOUNCED_MOVES_FROM` with the new file ended with exit 0 and its first run of the tests passed; its 3 mutants survived, as expected, since the skipped test is the one that holds that number.

**Walk of the product:** none; the change alters only tests, their runner and guidelines, nothing a user sees.

## Left to the orchestrator

- CI on `188f69fa9` for the four machines after part A, and on the head after part B: the times, the number of tests and the sum of `tests/sim/carried-*`. `reports/times.py <log> <out.json>` gives that sum from `gh run view <id> --log`, run at the worktree's root with the files of the measured commit.

## Foundation entries

None written. D-950, D-77, D-413 and D-206 hold as they stand, and `saved-game-reader` keeps its tests; the two tests that groups are read alike carry its line.

## Choices

- Checksum of the name instead of a list of the longest files: a list has to be extended by hand (D-77) and ages. Cost: the division is not readable by eye, and a new long file can land on a full part; then `PARTS` is weighed anew.
- The full documents in the file of the group's first version instead of a file for each group: the author of a new version adds no second file. Cost: files 26 and 27 are longer than the others.
- Search of the reader's source by the TypeScript parser beside the comparison of answers. Cost: a use of `version` in another form fails the test until the search learns it.
- In the comparison of a group each field is taken out at one place, many fields at once. A break in one version alone that shows only at another place of that field, or is hidden by another absence, is not seen by that comparison; the search of the source still shows the comparison of the version.
- One existing test changed: `test_a_part_builds_the_game…` used three Node files, which the checksum does not spread over the parts. It now uses 30 and fails the Node tests and the browser test in turn, so both are still held.

## Other places that state what changed

Searched `carried-fields`, `pełn… dokument`, `full documents`, `NODE_SHARES`, `node_shares`, `po kolei według`, `one by one`, `order of their names`, `checkFieldsOfVersion`. Changed: `guidelines/testing.md` (the fields of older versions, the parts of the gate, the list of integration tests), `guidelines/coding-saved-game.md` (the author's list), the head comment of the fixture. Nothing else states it. No code was taken over.

## Reach beyond the handoff

`.the-way/task-cycle/skill/foundation_step.md` (whether an entry is due), `foundations/part_map.md` lines 1–60 (which part claims a new file of `tests/sim/`), `.github/workflows/tests.yml`, logs of three CI runs beyond the named one (weights).

## Working copies

All stood in `.runs/author/` of the worktree (`old/`, `new/`, scripts, CI logs) and were removed; StrykerJS's `.runs/stryker/` too. Kept in `reports/`: `breaks.py`, `breaks.log`, `times.py`, `balance.py`, `after.py`. `breaks.py` expects the copies `old/` and `new/` beside it: each with `package.json`, `dist/`, `src/browser/sim/carried-save.ts` and `tests/sim/` of its commit.

**Unread material:** none. `foundations/decisions.md` and `invariants.md` were read by the entries the handoff names.

**Searches not found or unclear:** none.
