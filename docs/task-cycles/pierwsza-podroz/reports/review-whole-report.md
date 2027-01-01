FAIL 300cfd0d3e327907ee8db275e0f5f135b8f7b862

Review of the whole change, range cfd1bea36..300cfd0d3. One blocking finding (Important), 15 Minor, 1 out of scope. The items of *To do*, the acceptance criteria and the settlements are met by the commits; the blocker is a test of the gate that fails on this head. Settlement 12 has one departure, already settled, listed under *Declined to judge*.

## Blocking

### Important 1 — the two copies of the skill `loop2-play` differ, so the one command fails

- **Slice:** 25, commit 2708cc08c (in the head through the merge eceb3ef7e).
- **Place:** `.claude/skills/loop2-play/SKILL.md:116-140` against `.agents/skills/loop2-play/SKILL.md:116`.
- **What is wrong:** the commit added the section "Send a character on a journey" to the `.claude` copy alone. The product keeps the two copies byte for byte the same.
- **Why it blocks:** `tests/agent_workflow/test_loop2_play_skill.py`, `test_both_copies_are_byte_identical`, fails on this head, so `npm test` and the required CI run fail. An agent that reads the `.agents` copy gets no steps for a journey.
- **Evidence:** `npm test -- tests/agent_workflow/test_loop2_play_skill.py`: exit 1, 1 of 8 failed. `cmp` of the files: differ at char 7504, line 116. The slice's report does not name this test as run.
- **Fix:** commit 28dc81711 on `task/pierwsza-podroz-s25` brings the copies in line and also corrects Minor 1. It is not in the reviewed head. I read only its message and file list, so it still needs the review of a fix.

## Minor

Each lies within the task unless it says otherwise.

1. **The skill still describes the old drawing.** `.claude/skills/loop2-play/SKILL.md:138-139` (slice 25, overtaken by slice 32): "the drawing shows only the revealed tiles with one ring around them". Since D-1476 it also holds the tile of the character. 28dc81711 changes this line.
2. **D-519, *Verification*, is untrue** (`foundations/decisions.md`, slice 26). It says that no test checks which map run the window and the steps of the first map run stand on after a reload. `tests/view/tutorial-paths.test.mjs:391` and `:416` carry `decision: D-519` with that sentence and pass.
3. **D-325, *Verification*, is untrue** (`foundations/decisions.md:13184`). It says that no test checks the pick under `#/mapy/podroz`. The case at `tests/view/journey-page.test.mjs:267`, with a `decision: D-325` line, reads the pick under that address.
4. **Tests hold parts of decisions without a `decision:` line**, so those entries still read as unchecked. By the-way's template the entries are formally right; the missing lines are the gap:
   - D-1475: `tests/sim/journey-faults.test.mjs`
   - D-53, button „Otwarte: podróż →”: `tests/view/journey-screen.test.mjs`
   - D-368: `tests/view/journey-end-window.test.mjs`
   - D-343: `tests/view/journey-chronicle.test.mjs`
   - D-1015: `tests/view/journey-page.test.mjs:252`
   - D-172 and D-166: `tests/view/journey-program.test.mjs`
   - D-1144 and D-990: `tests/sim/outing.test.mjs`
   - D-550 and D-551: `tests/view/journey-scene.test.mjs`, `tests/view/journey-scene-host.test.mjs`
5. **A comment gives a wrong reason** (`src/browser/sim/carried-save.ts:649`, slice 7; finding of review 7, still there): "A version before the journeys holds no pace of theirs". Version 50 held journeys and no pace. It should say "a version before 51".
6. **The widened check of old versions rests on a premise no test holds** (`tests/sim/carried-fields-fixture.mjs`, `checkFieldsOfVersion`; finding of review 7, still there). It is sound only while the reader compares no version where it reads a journey. `checkGroupIsReadAlike` carries no document with a journey, so nothing would notice that change.
7. **`guidelines/coding-saved-game.md`, "Podróż po wczytaniu"** (finding of review 6, partly done). The list of agreements now names the farthest tile, but the section on the journey still says nothing of the refusals at the marks: the two reasons alone, and a null `outing`.
8. **One comment line far longer than its neighbours** (`src/browser/sim/saved-game.ts:2306`, over `journeyOf`; finding of review 6, still there). Polish alone.
9. **A test does not hold the redraw it names** (`tests/view/journey-links.test.mjs:217-234`; finding of review 10, still there). `show()` passes a new `screen` object each time, so `a.journeyEntry === b.journeyEntry` in `sameBarProps` (`src/browser/view/page-places.ts:149`) could go with the test green. The bar would then keep an old minute. One `screen` object across the calls closes it.
10. **The comment of `fitsOnOneLine` no longer holds for a bar with a way back** (`src/browser/view/menu-bar.tsx:369-373`; finding of review 10, still there). On a phone such a link is as wide as its row, and that width changes when the bar wraps. The behaviour is right, because such a bar is stacked anyway.
11. **Places that still name the map run or the map alone, where a journey counts too** (slice 26 left them):
    - `src/browser/view/scene-view.tsx:5` and `:41` ("the map's kind")
    - `src/browser/styles.css:306-307`
    - D-552 (`foundations/decisions.md:15619`)
    - `guidelines/styleguide-browser-view.md:1347` („rodzaju miejsca mapy”)
    - `.claude/skills/loop2-play/SKILL.md:300`, `:504`
12. **Repeated code in the view** (slice 20):
    - `JourneyPhoneBar` in `src/browser/view/journey-card.tsx` repeats the markup of `MapsPhoneBar`.
    - `.journey-lands-labels` and `.journey-land-picture` in `src/browser/journey-strip.css` repeat rules of `src/browser/maps-screen.css`.
    - The page of a journey takes its look from classes of `maps-screen.css`. The styleguide, "A stylesheet of its own for each screen and each shared part", gives a part two screens use a file of its own.
13. **Repeated loader in a test** (slice 25): `tests/browser/journey.test.mjs` repeats `MEASURE` and `measure` of `tests/browser/screen-layout.test.mjs`. Exporting them from `tests/browser/screens.mjs` would merge them.
14. **`resourcesOfRun` redraws every revealed tile at each call** (`src/browser/view/program-editor.ts:236`, slices 15 and 28), and `targetNote` in `src/browser/view/rule-picks.ts` calls it once for every thing of the pick of „Wyczuj”. Measured on the built code: 0.75 ms a call at 200 tiles, 2.3 ms at 1000, 5.9 ms at 3000. With some twenty things a long journey pays about a tenth of a second per draw of that pick. Reading the set once for the pick, or keeping it by `world.revealed`, removes it.
15. **The walk of slice 25 leaves requirements unchecked with no reason.** Its report names these under "What I did not check":
    - the sentences of the tabs „Wyposażenie” and „Umiejętności”
    - „wygaszone w tej krainie” and „w odkrytym świecie”
    - the marks of rules
    - hints and the ribbon of a discovery
    - the header button „Koniec podróży”
    - a click on „Otwarte: podróż →”
    - the line of an ended journey on a tile of the card

    Only the recount of marks at a border has a reason. WAY-406 asks for a verdict or a reason at each. Tests on jsdom or in the simulation cover all of them, and I ran those, so what stays open is their look in the real browser.

## Out of scope

1. On the phone, the headers of the table of tiles overlapped for maps with six resources before this task too. Slice 31 mended it; nothing is left to do.

## Slices without a review of their own

Slices 1 to 5, 8 and 11 to 32 were judged on their diffs as section 2 gives.

- **Own-work checks:** each executor of these slices names the requirement most at risk and a check that fits it. I found no claim that the code contradicts. Slice 25 did not find or name the failing test of the skill's copies.
- **Changed tests:** each changed expectation follows from a requirement (version 51, the pace of journeys, the marks, the texts of the reset). I found no weakened assertion and no branch in the product code that serves a test alone.
- **Gaps one slice left for another** are closed at the head: the three edges of the hints (slice 23, closed by 22), „Wyczuj” (15, by 28), the switch of Mapy (20, by 30), `deleteRefusal` in the function list (2, by 16), the restart's repeated rule (18, by 24), the stubs of slice 9 (by 20 and 22), the character beyond the ring (by 32).
- **Walks taken over:** slice 25 for slices 9 to 23, with the gap of Minor 15. Slices 31 and 32 walked what they took over, each with a verdict.

## Structure the change leaves

- No function or file is over a threshold.
- The largest growth in lines: `src/browser/view/tile-list.ts` 140 to 282, `terrain-picture.ts` 212 to 324, `tutorial-tracker.ts` 814 to 904, `state-store.ts` 387 to 458, `run-entry.ts` 354 to 423, `src/browser/styles.css` 2542 to 2603. New files stay at 164 lines or fewer.
- I found no code left without a user. `shownRun` now only returns `state.run`; it is kept with a stated reason (slice 24).

## Declined to judge

- **The colour of Las.** The task and its settlement 12 say `#3f6e54`; the token and D-41 hold `#3f6f54`, since the first stands at 2.9995:1. The day's advisor settled it in Mariusz's name and he has not confirmed it. The request should put it before him, together with the other three answers of the advisor: „Wyczuj” in a journey, the switch of Mapy on the page of a journey, and the drawing with the character beyond the ring.
- **The target of a step beyond the ring is not drawn** (slice 32's concern). D-1476 names all the tiles the drawing holds and that one is not among them.
- **Small tiles at 20 tiles from the camp** on a phone: D-1476 accepts it.
- **A moment that begins in the same reading as a step into a land whose pictures have not loaded is not played** (slice 13). D-322 gives an effect that cannot play its end at once.
- **The saved game at version 51**, 52 after the join with main: the plan's choice.
- **The look of the screens:** no browser in this review.

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- **Mutation testing (D-94, `guidelines/testing.md`): run**, on the changed statements of the rules in nine files of `src/browser/sim/`, at 2 processes, because the handoff allows no more.
  - Run 1, ten test files: exit 0, 304 mutants, 261 detected (256 killed, 5 timeouts), 31 survived, 12 without coverage; 2 min 23 s.
  - Run 2, `fault-marks.ts` and `function-acts.ts` with `fault-marks-kept`: exit 0, 50 mutants, 37 killed, 13 survived; 38 s.
  - Run 3, `deleteFunction` with `function-copy` and `saved-game-functions`: exit 0. It killed the two mutants that drop the map run, which had survived runs 1 and 2.
  - The survivors:
    - Same behaviour: the early returns of `letGo` and `faultsAtRunEnd`, the shortcut in `outing.ts:90`, and the camp in `measuredAtCamp`, which is forest in every world.
    - Texts and empty lists of events.
    - Statements held by tests outside the runs: `journeyRestartShortage` by `tests/view/journey-end-window.test.mjs`, and `reachOf` without a run by the view tests.
    - Lines the task did not write, or whose added part is only the null guard (`fault-marks.ts:98-102`): no test there tells the skills of a run from those of its character in the team. It existed before the task, so it is no finding here.
  - No survivor shows a wrong behaviour of this change.
- **Deliberate exclusions from tests (D-89): checked by reading.** The change adds one scenario in a real browser for the new screens, and its phone layout is measured there. I found no exclusion whose condition of return it meets.
- **The pair of save version and saved document: checked.** The constant, the document of 51 and the frozen document and field file of 50 stand together; their tests pass.

## Checks run

In a detached worktree of the head unless said, `LOOP2_INVARIANT_PROCESSES=2`, 54 GB free before the tests.

| Command | Exit |
| --- | --- |
| `git rev-parse HEAD` | 0, the head given |
| `.the-way` against the pinned gitlink | same commit |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0; 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0; 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py cfd1bea36 300cfd0d3` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | **1**, 1 of 8 failed |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `npm test -- tests/sim/<file>.test.mjs`: outing, journey-faults, journey-opening, journey-pace, journey-run, journey-beside, saved-game-journey, carried-journey, carried-fields-50, reset-scope, fault-marks | 0 each |
| `npm test -- tests/view/<file>.test.mjs`: every `journey-*` file, rule-picks, maps-screen, send-card, run-screen, tutorial-tracker, tutorial-paths, screen-address, menu-bar | 0 each |
| `heavy.py -- python -B -m unittest tests.quality.test_function_and_file_size` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 1433 files |
| `tsc -p tsconfig.browser.json --noEmit` | 0 |
| `prettier --check` on the 173 changed files of code, `eslint` on those of TypeScript and JavaScript | 0 |
| StrykerJS, three runs, above | 0 each |
| Timing of `resourcesOfRun` on the built code | 0, Minor 14 |

**Not run:**

- The whole `npm test`, whole `tests/sim`, `tests/view` and `tests/quality`: the handoff leaves them to CI.
- `tests/browser/*` and a walk: the handoff allows no browser.
- A base worktree for the rule of size: the head names nothing.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- The list of files and the message of 28dc81711, to see whether a fix of Important 1 exists.
- The executor reports of slices 27 to 30, which the plan's first list does not hold.

## Working copies

`.runs/review-whole/` held a detached worktree `head` with a `node_modules` junction, scripts and logs. The junction was removed first, as a link alone (the target still holds its 274 entries), then the worktree, the files and the directory. My files `ci.txt`, `fc.txt` and `sz.txt` in `.runs/` are removed too. Nothing remains.

**Unread material:**

- **Decisions read whole: 52** — the 37 the change writes or alters and the other 15 of the section "Journeys".
- **The index:** the one I wrote listed 161 decisions in full. I read whole only those 52, and of the rest the sentences that name a journey, found by search, not every binding sentence. The questions of the decisions of `simulation` and `browser-view` outside the section were run through.
- **Decisions that bear on the change and were not read whole:** D-96, D-120, D-200, D-206, D-208, D-212, D-213, D-305, D-311, D-402, D-447, D-546, D-552, D-1010. Their sentences on a journey were read.
- **`guidelines/styleguide-browser-view.md`** (161 KB): read the sections on stylesheets, the two layouts, sideways scrolling, the menu bar, the hints, the screen Mapy, most of the screen of a map run, and every changed line; the rest unread.
- **The guideline files of the kinds this change does not touch** (account policy, browser API client, database, HTTP, mail, password, Python and Node scripts, session store, balance instrument): unread.
- **Large tests:** the existing test files were read in their changed passages, not whole. The tail of the diffs of `tests/view/screen-address.test.mjs`, `screen-registry.test.mjs` and `tutorial-paths.test.mjs` was not read; I ran the first and the last.
- **The mock-ups** the task names were not opened.

**Searches not found or unclear:** none
