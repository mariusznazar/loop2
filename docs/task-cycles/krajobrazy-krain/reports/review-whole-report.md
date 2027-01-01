FAIL 9629b24a598a078cc04b78a28b9a193f31e95d54

One finding blocks, and it concerns the words of a foundation entry. I found no fault in the behaviour of the code. The range has no plan, so no finding has a slice.

## Critical

None.

## Important

### I1. D-532: the new part of the binding sentence is neither held by a test of its own nor named as unchecked, and the old `tests:` description stayed

- Place: `foundations/decisions.md`, D-532, second paragraph and *Verification* (commit `013ef7737`).
- What is wrong: the change adds to the binding sentence "from which land of a journey its picture passes and how far that passage has gone". No invariant names it. The only tests with a line `decision: D-532` (`tests/view/descriptions-setting.test.mjs:53`, `tests/view/judging-cache-page.test.mjs:325` and `:353`) quote the first paragraph and check the browser's lasting storage. *Verification* did not change: its general words "the part no test holds" do not name the new part, and its examples list the other memories of the scene one by one (a walk, a missing picture, the turns) without this one.
- The template of a decision at the pinned commit (`.the-way/elements/decisions/template.md`, "Verification") also says that a change touching an entry's binding sentences removes the `tests:` description, after comparing it with the tests. D-532 still opens with `tests:`. The author's report lists that section as unread from its start on.
- Why it matters: a later reader of D-532 cannot tell that nothing checks the rule for the passage, for example that it is never written into the game state or the save. WAY-419 grades this Important, and it is within the task (row 3 of *Settlements to record*).
- Evidence: `grep -rnE "decision: D-532" tests`; `git diff 62b15e56e..9629b24a5 -- foundations/decisions.md`.
- In mitigation: the code keeps the rule (`scene-readings.ts` holds the passage in a local variable), and the host tests of the passage draw it from a state that holds nothing of it. They only carry no line for D-532.
- Ways to close it: a line `decision: D-532 "The scene also draws from …"` at the "Pauza" test of `tests/view/journey-scene-host.test.mjs`, or the part named as unchecked in *Verification*. In both cases the `tests:` description goes, as the template gives.

## Minor

All within the task unless a finding says otherwise.

- **M1. D-1490, first sentence, has no test line.** Place: `foundations/decisions.md`, D-1490; `tests/view/journey-scene.test.mjs:54-64`. The sentence "On a journey the scene shows the landscape of the land the character stands in, each land with one landscape, one time of day and one weather" is not named as unchecked, and no test carries a line for it. The test that holds it exists, but cites D-551 and D-622 alone. By the template a part whose test has no line reads as unchecked. Graded Minor because that test fails when the part breaks: with another map for Las in the built data, 3 tests failed. One more `decision:` line closes it.
- **M2. "After a load" is quoted but not exercised.** Place: `tests/view/journey-scene-host.test.mjs:321`. The test quotes "After a load, after a return to the screen and under reduced motion …". Its cases are reduced motion, a start, a left screen, a hidden tab, a scrolled-out scene and the setting changed midway; none loads another game through `newGame()`. The first reading of each case does resemble a load of the page. The behaviour is right: my probe of `newGame()` followed by a journey in another land, and of `newGame()` in the middle of a passage, passes (`reports/review-whole-probe.mjs.txt`).
- **M3. "„Wznów” … cuts the effect" is quoted but not asserted.** Place: `tests/view/journey-scene-host.test.mjs:306`. The test checks only that the passage runs on. It would pass if the effect of the discovery went on too. An assertion on `bench.last().momentEnds` after „Wznów” would hold the quoted half.
- **M4. `landOfMap` has no user in the product any more.** Place: `src/browser/sim/data/lands.ts:128`, with the comment of `maps` at line 23. Only `tests/sim/land-bounds.test.mjs` calls it. It still has a purpose there: it holds D-1161. The author left it because another session edits the file. It is code without a user after the change, for a later clean-up or a word in the comment that only the tests read it.
- **M5. The cost of the first picture of a journey was not measured.** Place: `src/browser/view/stage.ts`, `draw`, the block under `allDrawn`. The first picture draws all three lands, and a journey then holds three scenes, each with its own textures of the things, shadow map and finish pictures. The author names the cost and did not measure it. The phone case ran in a phone-sized window on a desktop graphics card, so a real phone is unverified. The task asks for fluency while borders are crossed, which was measured, so this is no missed requirement.

## Out of scope

None.

## The task, item by item

- To do 1 (view of each land): met. `shownAs` names `forest`, `wasteland`, `deadZone`. The task's words "first map of the land" and its naming of „Las” disagree in the data, where „Skraj lasu” comes first; the author followed the map and the hour the task names, and D-622 says so.
- To do 2 (1.5 s, same at every pace, from the new tile, no jump): met in code and tests.
- To do 3 (discovery, death, „Wznów”, „Pauza”): met.
- To do 4 (at once): met for every case listed.
- To do 5 (pictures of all lands at the start, still picture): met. The still picture's code did not change and follows the tile.
- To do 6 (skill `loop2-play`): met.
- Settlements 1, 3, 4, 5 and the projected sentence of D-1490: recorded; the projected sentence is word for word. Row 2 stands in a new D-1491 that narrows D-322, since D-322 holds 595 of 600 words (I counted 595). The entry says what the row says. It differs from the place the task names, and the author puts it before the human at the merge.
- Foundation entries against the code: the content of D-532, D-551, D-552, D-622, D-1490 and D-1491 agrees with the code.
- No reserved choice, no trust boundary, no screenshot among the commits, no private note path in the diff or the commit messages.
- No code made for a test's input was found. No invariant test changed.
- The replaced test "a step into another land loads its landscape at once …" is contradicted by the task, so its removal has a source.
- The author's walk: its cases follow from the task and each unchecked case gives a reason or is named. All 12 crossings were measured frame by frame, but looked at by eye in two only. I looked at two of its screenshots, one of a passage on each layout: both landscapes show through each other and the character is sharp.

## Structure

- Sizes of the changed product files, before and after: `scene-host.ts` 708 to 736, `stage.ts` 181 to 251, `scene-readings.ts` 127 to 187, `stage-finish.ts` 326 to 338, `scene-closer-view.ts` 131 to 114, `map-landscape.ts` 49 to 54, `lands.ts` 179 to 184, `journey-strip.tsx` 82 to 79; new `scene-passage.ts` 86 and `scene-going.ts` 36. `tests/view/journey-scene-host.test.mjs` 212 to 432.
- Nothing stands over a threshold of the rule of size.
- The shared timing of the camera and the passage was moved into one file and not copied. The two searches for a land's map became one field.
- `stage.ts` has no test of how it lays the places over one another: with the built code drawing the first place alone, the 81 tests of the host and stage files I ran passed. D-1490 names the look as unchecked and D-554 accepts that a fault in drawing is found in the browser, so this is no finding.

## Declined to judge

- The dashed frame round the scene that shifted by two pixels once, which the author saw: outside the canvas and not traced to this change.

## Parts neither checked nor named

- D-532: "from which land of a journey its picture passes and how far that passage has gone" (I1).
- D-1490, first sentence: a test holds it, without its line (M1).

## Checks the product gives this review

- Mutation testing by the reviewer of the whole change (`guidelines/testing.md`, "Mutation testing"): not run and not due, since the change touches no rule of the game in `simulation`, only data and the view.
- The return condition of a deliberate exclusion ("Not tested on purpose"): looked at. The change touches the look of the scene, which stays checked in the browser; no condition to return is met.
- The review of boundary files (workflows, containers): not due, none changed.

## Checks run

In a worktree of the head with `npm ci` (through `heavy.py`, about 1 minute) and `npm run build`:

- `node --test --test-concurrency=2` on `journey-scene-host`, `journey-scene`, `scene-passage`, `scene-stage-weather`, `scene-host`, `scene-host-failures`, `scene-closer-view`, `journey-strip` (all `tests/view/`) and `tests/sim/land-bounds`: 164 tests, 164 pass. The exit code was not kept, as the output was filtered.
- Before `npm ci` the same kind of run failed for lack of `node_modules`; that was my setup and not the change.
- My probe, 3 cases: 3 pass.
- The built code broken on purpose in 8 places, one at a time. Seven were caught: the end of a passage when runs are cut, the end of the effect, the length, reduced motion, the hidden tab, a start, the map of Las. The eighth, the laying over in `stage.js`, was not (see "Structure").
- `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold in 1442 files; its exit code was not kept. I ran this script, which the invariant's test starts, and not the Python test around it.
- `python -B .the-way/task-cycle/change_file_sizes.py 62b15e56e 9629b24a5`: sizes above.
- `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree: 0 error, 0 warn.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors, in my worktree; 0 errors in the reviewed one.
- `git rev-parse HEAD` is the head of the handoff, and `.the-way` stands on the pinned commit.

Not run:

- The whole test set, all of `tests/sim` and `tests/view`, and the full gate: held back by the handoff; CI on the request runs them.
- The game in a browser: I ran none. The look of the passage rests on the author's walk and the two screenshots.
- A lost graphics context during a passage in a real browser: unverified, also by the author. By the code the passage ends when the stage cannot draw.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `WAY-419` in `.the-way/foundations/decisions.md`, for the grade of I1.
- `.the-way/elements/decisions/template.md`, the section "Verification" and the word limit, for I1, M1 and D-1491.
- Four of the author's screenshots, downloaded from the repository for screenshots; two of them opened.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/` with the index of decisions and the downloaded screenshots: removed.
- Kept: `reports/review-whole-probe.mjs.txt`.

## Unread material

- Decisions read whole: 12 of the 62 the index lists in full or by heading that bear on the change (D-314, D-316, D-317, D-322, D-551, D-552, D-555, D-622, D-1161, D-1490, D-1491 and, from the headings, D-554). The index of the selection was read whole. D-532 and D-620 were read but for the end of their rationale and *Rejected*. D-04, D-349, D-550, D-553, D-835, D-1012 and D-1473 were read as binding sentences in the index, or by heading for D-550, and not whole.
- `guidelines/styleguide-browser-view.md`: only the section "The screen of a map run", whole but for its list of decisions. The rest was not read.
- `guidelines/coding-browser-module.md`: the rules and examples; of the table of files only the two new rows and the end.
- `guidelines/coding-content-data.md`: all but most rows of its table of files.
- `guidelines/coding-simulation-module.md`: not read; the only simulation file changed is game data.
- `guidelines/testing.md` and `guidelines/coding.md`: read whole.
- Invariants: read only `browser-view-framework`, `content-identifiers`, `simulation-isolation` and the start of `function-and-file-size`, of 87 lines of *Part* that name the two touched parts.
- The glossary ("journey", "land") and the part map's entries: not read whole.

## Searches not found or unclear

- The handoff file was missing at my first read and there at the second, about 20 seconds later.
- Whether D-532's general words "the part no test holds" count as a mention under WAY-419 is open to reading. I took them as none, since they name no part and the examples beside them leave the passage out.
