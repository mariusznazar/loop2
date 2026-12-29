FAIL 751a24f61514ac0a2e9fb9bf7c18760325bca236

Review of the whole change, range 76717179d..751a24f61. Two blocking findings, three Minor, none out of scope.

## Critical

None.

## Important (blocking)

### I1. The test of an older version misses a breakage the old test caught: places of a repeated part of the game are never taken out

- **Place:** `tests/sim/carried-fields-fixture.mjs`, `firstHeld` and its use in `checkFieldsOfVersion` (`later.filter(firstHeld(document, held))`), commit cd1e5e220. No plan, so no slice.
- **What is wrong:** once a field has changed the outcome in one document, its places in a later document are dropped wholly, not even grouped, where the same part of the game (`team`, `loops`, `camp`, `programs`, `understanding`) stood with equal text in an earlier document. The reader does not read the parts apart: `teamBesideOutings`, `readOutings`, `heldByOuting` and `closed` (`carried-closing.ts`) read the team against the run and the loops, and what they do depends on whether the run goes on, ended in a death or was completed. In the full documents the `team` of "a run that ended in a death, its copy's program deleted" equals the one of "a run going on with unsaved changes of its copy and a loop", and the `team` of the unsettled completion equals the one of the settled one. So for an older version a death is not read with a place of the team missing when that field already changed the outcome in an earlier document; the same holds for the unsettled completion.
- **Evidence:** `reports/review-probe.mjs`, breakage `death-reads-missing-generation`: in version 33 alone the reader throws where the character of a run that ended in a death has no `generation`. `carried-fields-33` before the change: DETECTED (exit 1, 35 s). After: NOT DETECTED (exit 0, 11 s).
- **Why it matters:** the task's hard condition is the same detected breakages, and "a breakage which the test of one older version catches today is still caught by the test of that version". This is a plausible fault of the reader, on a trust boundary where a throw keeps the player out of the game. The sweep and the full walk do not see it, since they read the current version. The author's list has no breakage that depends on two parts of the game.
- **Also untrue because of it:** `guidelines/testing.md` says the remaining places are taken out many at a time; those of a repeated part are not taken out. The author's report does not name this saving either.
- **Cost of a fix, measured:** with the filter removed the file of version 33 passes in 11.8 s against 10.6 s here, and the breakage is DETECTED with the name `game.team.characters.*.generation`. Add this breakage to the list the request shows.

### I2. `AGENTS.md` is changed, and nothing I can read shows the human's own "yes" that the task requires

- **Place:** `AGENTS.md`, paragraph "Every test of this repository runs with `npm test`", commit 751a24f61.
- **What is wrong:** *To do* item 3 and question 6 (answer b) say `AGENTS.md` stays unchanged, the request reports the gap, and the added sentence enters only after Mariusz's "yes". The only trace of that "yes" is the handoff, which says it came through the advisor session. That is a message of an agent about consent, not the consent. The author declined the same edit for that reason. The file instructs every agent, so the condition is not a formality. I do not say the consent was not given: I could not verify it.
- **What resolves it:** either Mariusz confirms the sentence himself (in the session or on the request) before the merge, or the commit is taken out and the request reports the gap, as answer b gives. No change of code is needed.
- **The sentence itself:** it agrees with D-77 and D-413; see M2 for its wording.

## Minor (within the task)

### M1. Two absences taken out together can hide each other

- **Place:** `tests/sim/carried-reading.mjs`, `carriesWithoutEach` / `oneOfEachHolder`.
- **What is wrong:** one carrying takes out one place of every holder of the same depth, so the same field of several characters goes at once. A place that was looked at is then done with, although the reader may have taken another branch because the other place was missing too. "Looked at" does not show "would not throw alone".
- **Evidence:** `reports/review-probe.mjs`, `one-of-two-missing`: version 33 throws where exactly one of the characters after the first lacks its `generation`. Before: DETECTED (2 s). After: NOT DETECTED (11 s).
- **Grade:** Minor, since the fault is contrived, and the task names this weak point of groups and accepts groups. Measured against the hard condition it is still a loss, so either close it or name it in the request.
- **Cost of a fix, measured:** never taking two places of one field in one carrying (`nameOf` checked in `oneOfEachHolder`), together with the fix of I1, passes in 17.8 s here against 10.6 s and detects both breakages. Every later place alone, 7278 of them, takes 33.8 s here.

### M2. The new sentence of `AGENTS.md` forbids more than D-77 does

- **Place:** `AGENTS.md`, "on your own computer run only single test files".
- D-77 says that no full run on one's own computer is *required*; the sentence forbids it, and one part (`npm test -- --part 1`) with it. The section on the merge further down still says "Before a merge, run every test of this repository with its one command". The two can be read together only through the added sentence. "no full run on your own computer is needed" would match the decision and `README.md`.

### M3. The comment on what one document's walk rests on claims more than the code asserts

- **Place:** `tests/sim/carried-fields-fixture.mjs`, comment "One place that changes the outcome settles its field; the others can only make it throw", and the doc of `carriesWithoutEach`, "a place the reader still looked at is done with".
- Neither says that dropped places (I1) and masked ones (M1) are not checked. State the limit that remains after the fix.

## Out of scope

None.

## Declined to judge

- `skipped-read-beside-38`, a breakage detected neither before nor after: an existing gap, which the author names.
- The time of the load's own sweep in `tests/sim/saved-game.test.mjs`: the task does not name it.

## What I checked and found right

- **Skipping places never looked at.** Sound for a reader that is a function of its document; the full walk asserts the premise at every place of the current version, and `watchedCarrying` checks that the watched document is carried as the plain one. Fields listed as skipped are still taken out singly wherever they are looked at, until one changes the outcome.
- **The sweep.** The four shares deal every place by its index, with the same documents, filters and values as before; a missing file of a share fails a test.
- **`PARTS`.** The 20 shares stand in the four parts, each once.
- **Item 4.** `wearOf` follows `carriedSkills`; crafted keys (a key with no former name, an unreadable count, a value that is no plain object) give no throw by reading the code, and the sweep covers the place. A renamed weapon on an outing goes through the same reader with the same source. The test of D-549 detects each of four hand-made faults.
- **Item 5.** Both commands print the reason and go on serving; the function never rejects, so the calls that do not wait for it are safe. The address is the program's own, so no outside input reaches the command line. The access rules of the two servers are unchanged.
- **Item 6.** The guard stands in every command, and the test takes commands by itself.
- **Item 7.** The remaining quotes match what the tests check.
- **D-77.** Its changed sentence has the wording of the task. The dropped `tests:` clause is no form of the template, and the tests it described hold their parts by lines `decision: D-77` in `test_test_gate.py`, `test_gate_parts.py` and `test_node_test_selection.py`.
- **Changed test of an invariant:** `tests/invariants/test_node_script_rules.py` (`node-script-rules`), stricter.
- **Reserved choices, screenshots, irreversible operations:** none in the range. No code made to pass a test.
- **The author's walk and own-work check:** the walk fits the change. The own-work check of item 1 rests on the 22 breakages and does not test the dropped places (I1).

## Parts neither checked nor named

None. The new sentence of D-549 is held by the test in `carried-team.test.mjs`; the changed part of D-77 stands in *Verification* as unchecked.

## Checks the product gives this review

- StrykerJS on changed rules of the game (D-94): not run. The changed code of `simulation` is the reader of saved games, no rule of the game. In its place four hand-made faults of `heldKey` and `wearOf`, all detected (`reports/review-mutants-wear.mjs`).
- Trust boundaries by review: `scripts/kitchen-sink.mjs` (`preview-server-access`) read; its boundary is unchanged, so D-76 asks for no refusal test yet.
- Conditions of return of the deliberate exclusions (D-89): checked, none is reached.

## Checks

| Command or method | Result |
|---|---|
| `node review-probe.mjs <copy>` on the code after and before (test files of the base, reader of the head) | after: 0 of 3 detected; before: 2 of 3. `death-reads-missing-uses` is detected in neither, so it shows nothing |
| the same on three variants of the fixture, plus their clean runs | figures in I1 and M1 |
| `node review-mutants-wear.mjs <copy>` | 4 of 4 detected |
| `node --test --test-concurrency=2` on carried-team, archetypes, cooking-tree, open-in-browser, carried-fields-versions, carried-fields-33, drawings-server | 61 pass, 0 fail |
| `tests/invariants/test_node_script_rules.py` (unittest, through the queue) | OK, 4 tests, 40 s |
| `tests/quality/test_gate_parts.py` (the same) | OK, 7 tests, 39 s |
| `tests/quality/test_function_and_file_size.py` (the same) | OK, 2 tests: nothing over a threshold, so no run on the base |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py` | largest growths: `carried-reading.mjs` +156 (new), `carried-sweep-fixture.mjs` +98 (new), `carried-fields-fixture.mjs` 396 to 439, `carried-team.ts` 694 to 713 |

The tests above ran in the reviewed worktree, whose tracked files stayed clean, and not in a worktree of the head; the breakages ran in copies.

Unverified: the times on GitHub (500 s together, 15 s a version, about 90 s the longest share, even parts), since no run exists; the full gate and the browser and container tests, by the handoff; the author's 22 breakages, not repeated. No check ran over 15 minutes.

## Reaches beyond the dispatch

None beyond my own selection.

## Working copies

`.runs/review-whole/` of the worktree: `after`, `before`, `nofilter`, `single`, `samefield` (`package.json`, `dist/`, `tests/sim/`), the index of decisions and a probe script. All removed. Kept in `reports/`: `review-probe.mjs`, `review-mutants-wear.mjs`.

## Unread material

Decisions of the index opened whole: 2 (D-549, D-413). D-94 was read in part, from its Scope to its end, beside its binding sentences in the index. D-77 was read as its diff. D-206, D-213, D-27, D-479, D-537, D-950 and D-1026 were read as their binding sentences alone. D-546 and D-386 bear on the reader and were read by heading only. Of the invariants I read `saved-game-reader`, `node-script-rules`, `gate-parts` and `focused-test-execution`; the part map and the glossary I did not read whole. Guideline files not read: `coding-python-script.md` (it concerns `scripts/test.py`) and `coding-simulation-module.md`; `styleguide-browser-view.md` concerns no changed file.

## Searches not found or unclear

- The human's "yes" for `AGENTS.md`: not found in the material I may read (I2).
- Other places that state the old rule of the full run before a request: none found outside the changed ones, apart from the section on the merge in `AGENTS.md`.
