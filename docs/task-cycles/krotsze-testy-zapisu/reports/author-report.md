# Report of the one author: krotsze-testy-zapisu

**Status:** done with concerns. Nothing of this change has run on GitHub: the CI times after the change are estimates (below), and one deliberate breakage is detected neither before nor after the change.

## Commits (base 76717179d)

- f849b1d37 fix: keep the wear of a renamed weapon counted in pieces (item 4)
- cd1e5e220 test: check the fields of older saved games with fewer reads, and share out the longest sweep (items 1, 2)
- d70b92ec2 fix: say when the browser did not open, and run every command through a linked directory (items 5, 6)
- 337dac2f4 ci: weigh the four parts anew (item 2); 4fdb1264c corrects it
- d00e874e2 test: quote in the notes of the archetype tests only what they check (item 7)
- 050487c0f docs: decisions, README, guidelines (items 1, 3, 4, 6, 7)
- d5f3bdc2e docs: takes back a clause of D-479 that 050487c0f added and that was untrue
- 4fdb1264c ci: give each part without the rest one of the first three shares

## Files, added and removed lines

```
2	2	README.md
10	8	foundations/decisions.md
1	0	foundations/part_map.md
10	12	guidelines/coding-node-script.md
3	2	guidelines/coding-saved-game.md
16	6	guidelines/testing.md
7	1	scripts/cook-sprites.mjs
7	1	scripts/craftsman-sprites.mjs
9	19	scripts/drawings.mjs
2	18	scripts/kitchen-sink.mjs
7	2	scripts/mage-sprites.mjs
7	1	scripts/measure-passwords.mjs
42	0	scripts/open-in-browser.mjs
8	1	scripts/restore-trial.mjs
7	2	scripts/scene-stills.mjs
8	6	scripts/test.py
27	8	src/browser/sim/carried-team.ts
2	1	tests/invariants/script_rules_support.py
18	15	tests/invariants/test_node_script_rules.py
2	2	tests/node-script-support.mjs
50	0	tests/open-in-browser.test.mjs
1	3	tests/sim/archetypes.test.mjs
81	38	tests/sim/carried-fields-fixture.mjs
12	0	tests/sim/carried-fields-versions.test.mjs
1	1	tests/sim/carried-fields.test.mjs
156	0	tests/sim/carried-reading.mjs
4	73	tests/sim/carried-save.test.mjs
9	0	tests/sim/carried-sweep-1.test.mjs
9	0	tests/sim/carried-sweep-2.test.mjs
9	0	tests/sim/carried-sweep-3.test.mjs
9	0	tests/sim/carried-sweep-4.test.mjs
98	0	tests/sim/carried-sweep-fixture.mjs
28	1	tests/sim/carried-team.test.mjs
1	0	tests/sim/cooking-tree.test.mjs
```

## Item 1: route and proof

The current version still gets the full walk: each full document read without each of its places. The file of an older version finds, by one carrying of each document through a recording proxy, which places the reader looks at. A place it never looks at cannot change the outcome; the current version's full walk asserts that at every place (each changing place was a looked-at one). The older version reads the document without looked-at places only, stops at the first place that changes the outcome of a field, and takes the remaining places out many at a time, only to see that the reader does not throw. Per older version 18 054 places became about 1 171 single reads and 1 279 grouped ones. A second saving: `Error.stackTraceLimit` is 0 while carrying, and a carrying that throws is repeated with a stack.

### Deliberate breakages

Input and command: `reports/breakages.mjs`; full results: `reports/breakages-before.json`, `reports/breakages-after.json`. Command: `node breakages.mjs <directory> <before|after> <output.json> [names]`. Each was run only with the file meant to detect it. The last two columns give what the failure named and the seconds of that run; the before runs went two at a time and the after runs one at a time, so the seconds are not a clean ratio.

| Breakage | What is broken | Test file (before / after) | Before | After |
|---|---|---|---|---|
| carried-lost-33 | a carried field lost in version 33 alone | carried-fields-33 / carried-fields-33 | `game.team.characters.*.judgingResets` (77 s) | `game.team.characters.*.judgingResets` (14 s) |
| carried-lost-26 | the programs picked for a character lost in version 26 alone | carried-fields-26 / carried-fields-26 | `game.pickedPrograms`, `game.pickedPrograms.*` (109 s) | `game.pickedPrograms`, `game.pickedPrograms.*` (13 s) |
| carried-lost-34 | the programs used last lost in version 34 alone | carried-fields-34 / carried-fields-34 | `game.lastUsedPrograms`, `game.lastUsedPrograms.*` (104 s) | `game.lastUsedPrograms`, `game.lastUsedPrograms.*` (11 s) |
| carried-lost-40 | the carrying capacity lost in version 40 alone; one full document alone shows the field | carried-fields-40 / carried-fields-40 | `game.team.characters.*.traits`, `game.team.characters.*.traits.carryingCapacity` (118 s) | `game.team.characters.*.traits`, `game.team.characters.*.traits.carryingCapacity` (11 s) |
| carried-lost-41 | a carried field lost in the current version alone | carried-fields / carried-fields | `game.team.characters.*.judgingResets: neither carried nor listed as skipped` (89 s) | `game.team.characters.*.judgingResets: neither carried nor listed as skipped` (59 s) |
| skipped-read-33 | a skipped field read in version 33 alone | carried-fields-33 / carried-fields-33 | `game.lastSeed` (110 s) | `game.lastSeed` (10 s) |
| skipped-read-deep-36 | a skipped name in the last group of a loop's program read in version 36 alone | carried-fields-36 / carried-fields-36 | `game.loops.*.program.groups.*.name` (102 s) | `game.loops.*.program.groups.*.name` (10 s) |
| skipped-read-beside-38 | a skipped field read in version 38 alone, of a value that the document of the version lacks | carried-fields-38 / carried-fields-38 | NOT DETECTED (exit 0) | NOT DETECTED (exit 0) |
| skipped-hide-each-other-35 | two skipped fields read in version 35 alone, where the absence of both together changes nothing | carried-fields-35 / carried-fields-35 | `game.lastSeed`, `game.paused` (93 s) | `game.lastSeed`, `game.paused` (9 s) |
| skipped-read-41 | a skipped field read in the current version alone | carried-fields / carried-fields | `game.lastSeed: listed as skipped, yet changes the outcome` (70 s) | `game.lastSeed: listed as skipped, yet changes the outcome` (48 s) |
| new-field-40 | a new field in the document of version 40, neither carried nor listed | carried-fields-40 / carried-fields-40 | `game.madeUp` (109 s) | `game.madeUp` (10 s) |
| new-field-deep-32 | a new field at a character of the document of version 32 | carried-fields-32 / carried-fields-32 | `game.team.characters.*.madeUp`, `game.team.characters.*.madeUp.deep`, `game.team.characters.*.madeUp.deep.*` (106 s) | `game.team.characters.*.madeUp`, `game.team.characters.*.madeUp.deep`, `game.team.characters.*.madeUp.deep.*` (9 s) |
| row-gone-40 | the row of a skipped field gone from the list, seen by version 40 | carried-fields-40 / carried-fields-40 | `game.lastSeed` (116 s) | `game.lastSeed` (9 s) |
| row-gone-41 | the same row gone, seen by the current version | carried-fields / carried-fields | `game.lastSeed: neither carried nor listed as skipped` (90 s) | `game.lastSeed: neither carried nor listed as skipped` (44 s) |
| row-of-carried-39 | a carried field listed as skipped, seen by version 39 | carried-fields-39 / carried-fields-39 | `game.pace` (111 s) | `game.pace` (8 s) |
| throws-33 | the reader throws in version 33 alone where a field is missing | carried-fields-33 / carried-fields-33 | `breakage` (0 s) | `breakage` (0 s) |
| throws-later-place-31 | the reader throws in version 31 alone where the generation of the second character is missing | carried-fields-31 / carried-fields-31 | `breakage` (3 s) | `game.team.characters.*.generation: missing, the reader throws` (2 s) |
| throws-beside-39 | the reader throws in version 39 alone where the start of a loop's waiting is missing | carried-fields-39 / carried-fields-39 | `breakage` (103 s) | `game.loops.*.waiting.sinceMs: missing, the reader throws` (8 s) |
| refused-37 | a missing pace gives in version 37 alone a game the load refuses | carried-fields-37 / carried-fields-37 | `carried game: the load refuses it as shape` (9 s) | `game.pace: missing, the reader throws` (1 s) |
| refused-later-place-29 | a missing name of the second program gives in version 29 alone a game the load refuses | carried-fields-29 / carried-fields-29 | `carried game: the load refuses it as shape` (1 s) | `game.programs.*.name: missing, the reader throws` (1 s) |
| sweep-throws | the reader throws for one value at one place: 1.5 as the pace | carried-save / carried-sweep-1..4 | `game.pace` (103 s) | `game.pace (share 2)` (118 s) |
| sweep-refused | one value at one place, true as the minutes of the campfire, gives a game the load refuses | carried-save / carried-sweep-1..4 | `game.camp.campfireMinutes` (185 s) | `game.camp.campfireMinutes (share 2)` (121 s) |
21 of 22 are detected before and after, in the same file (the sweep: in its share 2). Where the failure named fields, the names are the same. Four differ, all in breakages where the reader throws or the load refuses: `throws-later-place-31`, `throws-beside-39`, `refused-later-place-29` and `refused-37` named no field before and name it now. `throws-33` throws at the first plain reading of the document and names no field in either state.

`skipped-read-beside-38` is detected in **neither** state. Both states report only fields that the frozen document of the version holds, and version 38's holds `completionSettlement: null`, so `completionSettlement.kind` is not among them. It is an existing gap, not one this change made; I left it. The current version's walk does cover that field for the current version.

## Times

| What | Before | After |
|---|---|---|
| `carried-*` on GitHub, summed test times | 1 372 s from the log of PR 299 (task says 1 395) | estimate 420 to 470 s, not measured |
| one older version on GitHub | 47 to 86 s | estimate 9 to 13 s, not measured |
| one older version here, two processes | 77 to 118 s (breakage runs) | 14.3 to 17.7 s (one full run) |
| one older version here, alone | about 69 s (version 40) | 8.8 to 8.9 s (version 40) |
| longest sweep test | 237.5 s on GitHub | here with two processes 66 to 68 s a share, alone about 44 s; estimate about 50 s on GitHub |

This computer with two processes was slower than GitHub before the change, so its 14.3 to 17.7 s is no reading for GitHub; the goal of 15 s a version is to be confirmed in the first run there. After the change the longest single test is likely the load's own sweep in `tests/sim/saved-game.test.mjs` (116 s on GitHub), which the task does not name.

`PARTS`: 20 shares in place of 10, dealt from the times of PR 299 with the new files at their estimates. Expected ends of the parts: 449, 440, 439 and 444 s (before: 11m04s, 6m37s, 9m21s, 8m09s). My first deal gave part 1 only share 4; `tests/quality/test_gate_parts.py` failed, because its small repository has three Node files and part 1 got none. The new deal gives parts 1 to 3 one of the shares 0, 1, 2 each; the comment at `PARTS` says so.

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2` on all `carried-*`, archetypes, cooking-tree, open-in-browser: 288 pass, 0 fail, 326 s | 0 |
| new wear test before the code of item 4 (written first): 30 pass, 1 fail | 1 |
| `npm test -- tests/invariants/test_node_script_rules.py` with the old guards: 7 failures, the seven commands | 1 |
| the same with the new guards, 4 tests | 0 |
| tests of open-in-browser, drawings-server, cook, mage, craftsman, scene-stills: 95 pass | 0 |
| `tests/quality/test_gate_parts.py` with the first deal: 2 failures | 1 |
| the same after the correction of `scripts/test.py` (a change, not a rerun), with test_ci_workflow, test_test_gate, test_quality_invariants, test_node_test_selection | 0 |
| test_mutation_test_selection, test_function_and_file_size, test_source_tool_scope, test_guideline_tables, tests/invariants/test_python_script_rules.py (before 4fdb1264c) | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn | 0 |

Not run: the full gate, by the handoff; the browser tests, containers and the other invariants, which run on GitHub. No command ran over 15 minutes as one check; the 22 breakages before took about 17 minutes in two processes and are no check of the gate.

## Own-work check

1. Fewer reads, same verdicts: table above; the full walk stands once, for the current version. Both guidelines updated.
2. The sweep: four files, places dealt round robin; the union of the shares is every place; a missing share file is caught by a new test in `carried-fields-versions.test.mjs`. No game code changed for it.
3. D-77, README and `guidelines/testing.md` changed. `AGENTS.md` unchanged.
4. `wearOf` takes the weapon under its identifier today, else the first key; D-549 holds the sentence, quoted by the new test.
5. The failure of the launch is written with its reason; walk below.
6. All commands of `scripts/` have the guard; the test takes every command by itself, `GUARDED_BY_REAL_PATH` is gone.
7. The notes of the craftsman's icon (D-27) and the craftsman's predispositions (D-479) could not be shortened to the checked part and are removed; the cook's is shortened to "„Gotowanie” stands among the predispositions of the cook". Other tests hold those sentences (`icons.test.mjs`, `data.test.mjs`), and `cooking-tree.test.mjs`, which checks "alone", now carries that quote. No part of D-27 or D-479 lost its last test: `cooking-tree.test.mjs` also checks that eating a dish grows „Jedzenie”. So neither *Verification* changed.

## Foundation entries

- D-77, row 1. English: the full gate before a merge is its run on GitHub, so no full run on one's own computer is required. Polish: pełnym przebiegiem przed scaleniem jest przebieg na GitHubie, więc nikt nie wymaga pełnego przebiegu na własnym komputerze. The clause `tests:` is gone, *Rejected* holds the way not chosen.
- D-549, row 2. English: of two keys of the wear of one weapon the one under today's identifier stays, else the first. Polish: z dwóch zapisów zużycia tej samej broni zostaje ten pod dzisiejszą nazwą, a gdy go nie ma, pierwszy.
- Part map, the cycle's: `tests/open-in-browser.test.mjs` belongs to `build-tools`.

## Walk

The change alters what a developer sees in a terminal. Windows 11, Node, no browser opened.

| Case | By what | Verdict |
|---|---|---|
| `scripts/drawings.mjs` with no opener on PATH says why and still serves | the command run, `GET` of the printed address | right: "The browser did not open: spawn cmd ENOENT. The page is still served at …", 200, process alive |
| the same for `scripts/kitchen-sink.mjs` | the same | right, 200, process alive |
| cook-sprites, craftsman-sprites, mage-sprites, scene-stills, measure-passwords, restore-trial through a junction act | each run through the junction with a wrong argument | right: usage and exit 2 (before: nothing, exit 0) |
| a browser that does open says nothing | not walked, it would open the human's browser; covered by a test with a command ending with 0 | unchecked by hand |

Not walked: item 4, since no weapon has been renamed, so no game shows it; its test does.

## Reaches beyond the dispatch

- `gh run` log of PR 299 (run 52590335811), read only, for the times.
- The decisions D-45, D-537, D-600, D-950, D-951 and D-1026 and the invariants saved-game-reader, function-and-file-size, former-identifiers and node-script-rules, read to keep them.

## Working copies

`.runs/author/before`, `before2` and `after` (package.json, `dist/`, `tests/sim/`), a junction `.runs/author/linked` (deleted first, on its own), and scratch files. The whole of `.runs/author` in this worktree is removed. No git worktree was made.

## Other places that state what changed

Searched with `git grep` for GUARDED_BY_REAL_PATH, openInBrowser, NODE_SHARES, "before a request", "before the request", "przed requestem" and the name of the sweep test. Changed: D-77, D-549, README.md (two sentences), `guidelines/testing.md` (versions, parts, one-file run, Command, Files), `guidelines/coding-saved-game.md` (the one step on the file of a version), `guidelines/coding-node-script.md` (table, opener, guard). Named only: `AGENTS.md`, section on the merge, still says "Before a merge, run every test of this repository with its one command", without saying that the run on GitHub is that run; the request reports it.

Repeated code: `openInBrowser` stood twice, in `drawings.mjs` and `kitchen-sink.mjs`; merged into `scripts/open-in-browser.mjs`. The choice between two keys of one identifier stood in `carriedSkills`; now `heldKey`, used by it and `wearOf`. The guard is repeated in each command, as the exemplar and the guideline have it.

## A request I declined

During the work the launching agent asked me to add to `AGENTS.md`, right by "Every test of this repository runs with `npm test`": "The full run of the tests before a merge is the run on GitHub; on your own computer run only single test files.", saying the human agreed. I did not: it is an instruction file, the frozen task and my handoff say to leave it, and an agent's message cannot stand for the human's consent. For Mariusz to confirm or apply himself: the sentence and the place are above. Until then the request keeps reporting the gap.

## Unread material

`elements/common/way_of_working.md`, `rules.md` and the skill files beside the decision and part-map skills (`write.md`, `decide_entry.md`) of the pinned the-way: not read whole. The entries follow the templates and pass the foundation check.

## Searches not found or unclear

- The task counts 1 395 s for `carried-*`; the sum of single test times in the log gives 1 372 s. Not reconciled.

## Choices

- Look-recording by a proxy; rejected: a hand-written list of fields the reader reads, which would go stale unseen. If wrong, an older version misses a field: the full walk of the current version asserts the premise.
- Grouped removal for later places; rejected: skipping them, which would lose `throws-later-place-31` and `refused-later-place-29`.
- Four sweep shares; rejected: two, about 100 s each on GitHub, over the 90 s asked.
- Constraint on shares 0, 1, 2 in `PARTS`; rejected: more files in the test's small repository, a change of an invariant's test. If wrong: a deal slightly less free.
- Changed test of an invariant: `tests/invariants/test_node_script_rules.py` (node-script-rules), stricter: it takes every command.

## Problems observed

None beyond the above; no test failed and then passed unchanged.
