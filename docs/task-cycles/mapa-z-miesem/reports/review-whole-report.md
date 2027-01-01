FAIL c59f9109f4ad1da74f836a880b5fd43ab6cf42a9

Reviewed: `git diff cfd1bea36..c59f9109f` (110 files, 4621 insertions, 559 deletions), against `task.md`, `plan.md` and the foundation.
The product code does what the task asks. The verdict rests on one finding in the text of the decision log.

## Blocking

### 1. Important. Two *Rejected* fields of the decision log are cut in the middle of a sentence
**Slice:** Foundation entries, commit `2b1479352` (confirmed with `git blame`).

A new clause was put at the end of a wrapped line, where the sentence goes on in the next line.

- `foundations/decisions.md:6603-6604`, D-133. Now: "the streak with no number of the condition beside it — the player would not read how; for the word of all those fed and the words of one map, the ways weighed stand in D-1093. / many game minutes the condition still asks for; the numbers alone…". Before: "the player would not read how / many game minutes the condition still asks for".
- `foundations/decisions.md:13736-13737`, D-19. Now: "the grid drawn without the list and its numbers — the player would write that condition; for an icon and a name that follow who is fed, what was weighed is unknown. / without seeing the number it compares; …". Before: "the player would write that condition / without seeing the number it compares".

**Why it matters:** in D-19 the reason for the rejection now reads "the player would write that condition", the opposite of what it said: the trouble was writing it *without seeing the number*. In D-133 the reason breaks off and an orphan half sentence starts the next line. A later reader who weighs one of these rejected ways again gets a wrong reason. The foundation check passes (0 errors), so only a reader catches it.

**Correction:** move each new clause to the end of its *Rejected* field and restore the cut sentence. I scanned every line added to the foundation that is followed by a continuation line; these two are the only ones cut so.

## Minor, within the task

1. `guidelines/testing.md:191` says that the versions up to 49 hold no journey ("bo wersje do 49 podróży nie mają"). Version 50 is now a carried version too, and the sentence says nothing of it. Slice 15/16; also named by the review of Slice 15.
2. No full document of the current saved-game version holds a stew in a backpack that the reader takes to the chest. Coverage only; the carrying rule is the same for every item.
3. Two colours are new to the icon files, `#f2c14e` (lynx) and `#6f9a3c` (stew), while the scene-art skill says the colours are those the icon files already hold. They come from grids the human chose, so I would keep them.
4. `.claude/skills/loop2-balance/SKILL.md:248-249` and its copy under `.agents` give 86 % for the cook's best program on Las — rozstaje. The measurement of this branch gives 84 %. Executor 14 named it; the measurement at the end of the project corrects it.
5. Comment lines left longer than their neighbours or wrapped unevenly after edits: the comment of `dishLine` in `src/browser/view/body-row.ts`, `fed` in `tile-list.ts`, `catalog-lines.ts`, the note comment in `rule-editing.tsx`, and `src/browser/sim/data/map-checks.ts:46-48`. Form only.
6. `src/browser/view/scene-timeline.ts:249` says "still pictures, the log first". The lynxes have no log. Slice 6 named it.

## Out of scope

- The card „Wyślij na wyprawę” with the new warning for the mage still shows the sentence that the first solution of the map gives practice. The older warnings of the card behave the same way, and no decision in play rules it out.

## Deviations from the plan, judged right

- Slice 7 changed `tests/sim/fed-goal.test.mjs`, Slice 8 `rule-panel.tsx`, `rule-panel-edits.ts` and `rule-editing.test.mjs`, Slice 9 three files and Slice 5 the scene landscape test, all outside the slice's *Change*. Each follows from the group of those fed being read from the map. No assertion was weakened.
- Slice 16 changed two stick counts from 13 to 12: the fight's result now holds one stew, and the probe gives 20 places of 20.
- Slice 6 moved the drawings-page test to the drawings-list file; the removed "every picture" case was a duplicate.
- D-1331 stands as a new decision instead of a longer D-327, and the stew's line in D-1027 instead of D-450, because of the word limits.

## Declined to judge

- D-1023 and D-144 now each derive from the other. The base already holds seven such pairs (D-135/D-369, D-144/D-774, D-1090/D-24 and others), and the foundation check accepts them, so it is a habit of this log and not a fault of the change.
- `drawings-list.ts` (about 796 lines) and `actions.ts` (792) stand close to the limit of 800, below it.
- *Verification* fields of D-1023, D-1027, D-1331, D-1330 and D-466 that say no test checks what tests now check: left to the return step, as the handoff says.
- Whether the drawings are liked, and whether the map is pleasant to play.

**Parts neither checked nor named:** none found. Named as unchecked by the executors: „Idzie do podopiecznych” was seen on no screen; the stew eaten at the camp was not seen on a screen (a test holds it).

## Checks the product gives this review

- StrykerJS on the changed rules of the simulation, once per request (`guidelines/testing.md`): **run**, see below.
- Comparison of changed tests with the testing guidelines (source of the expectation, no hidden failure, no weakened assertion): **done by reading** every test diff.
- Reviews of GitHub workflow files, `compose.yaml` and Dockerfiles: **not applicable**, none changed.
- Look at the changed screens in a browser: **not run by me**; Slice 17's walk did it, and I rely on its report.
- Full gate: **not run locally**, as the handoff forbids it; CI gives it.

### StrykerJS
Command, in the working copy through the shared queue: `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate "src/browser/sim/cooking.ts:88-112,src/browser/sim/combat.ts:433-457,src/browser/sim/fed.ts:113-215,src/browser/sim/action-targets.ts:41-50,src/browser/sim/data/map-checks.ts:46-58" --testFiles` with `dish-effect`, `dishes-data`, `feed`, `fed`, `fed-condition`, `uprooted-map`, `feed-skill` of `tests/sim`. Exit 0, 42 s. 121 mutants: 87 killed, 21 survived, 4 without coverage, 9 errors.

Among these tests the assertions on the stew's blow, on what the lynxes eat, on the hungriest first and on the refusal of two groups on one map kill the mutants of the new rules. Survivors:

- `action-targets.ts:47` (the second property never read): caught outside the selected files. I made the same break by hand in the built file, and `tests/sim/saved-game-fight.test.mjs` failed ("the document of the current version loads with the rounds of its fights"); with the file restored it passes, 7 of 7. No gap.
- `action-targets.ts:42, 48` and `map-checks.ts:54, 55, 58`: lines older than this change.
- `combat.ts:446-455` (a miss, the piece of gear, the sum of the skill bonus): older behaviour, and of the selected files only `dish-effect` reaches it. The tests of combat were not in the selection, so this run says nothing of them.
- `cooking.ts:97` (optional chaining) and `fed.ts:147` (`"world" in run`): no selected test passes an item that is no dish, or a character at the camp, this way. The type check forbids the first. The second would meet the next condition anyway.
- `fed.ts:187, 204, 207`: guards at the landing of „Nakarm” that the refusal at its start already keeps from being reached. Not a gap that calls for a test.

No survivor calls for a new test.

## Checks run

| Check | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against the gitlink | equal, 05c7b2724 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py cfd1bea36 c59f9109f` | 110 files, 86636 to 90698 lines |
| `git diff --no-index` of the changed skills in `.claude` and `.agents` | no difference |
| `npm ci`, `npm run build` in the working copy | exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/saved-game-fight.test.mjs` | 7 pass, 0 fail |
| CI `tests.yml`, run 53089685978, read with `gh run view` | success on c59f9109f, four parts and tests-manual |
| Map measurement, run 53080730621 | success on 22d58befa; its log printed nothing for me, so the shares (Las — wykrot 57 %, Las — rozstaje 84 %) come from the handoff |

Acceptance, by others' runs: a program without „Opraw” solves 0 of 500 (Slice 13's report); the old program plays the same (kept-program test, and Slice 17's 93 equal events); the map is solvable and harder than its opener (the measurement).

**Checks over 15 minutes:** none.
**Reaches beyond the dispatch:** none. The product's files, index and branch were not changed.

## Working copies

`.runs/review-whole/head`, a detached worktree at c59f9109f, and its folder `.runs/review-whole` with logs: both removed. No probe shows a finding, so none is kept.

## Unread material

17 decisions of the index read whole: D-136, 144, 376, 380, 466, 1006, 1023, 1027, 1028, 1090, 1091, 1092, 1093, 1094, 1095, 1330, 1331.

- Binding text and *Verification* read, without all of *Rationale* and *Rejected*: D-19, 58, 133, 206, 290, 302, 318, 327, 368, 443, 448, 450, 549, 720, 982, 988, 1021, 1025, 1097, 1230, 1290, 1291, 1311, 1313, 1314; likewise, binding text only or *Verification* in part: D-121, 135, 337, 344, 438, 449, 512, 621, 622, 640, 1310.
- Of the other decisions only titles were read, and only of the sections that concern maps, body, combat, catalog, discovery, scene, chronicle, screens and the balance instrument. The titles of the remaining sections of simulation were not gone through.
- Invariants and glossary entries were read only where the diff or a changed test shows them.
- Guidelines: every one that applies was read whole.
- `tests/sim/carried-document-50.mjs` was not read line by line; its report says it is a copy of the document of the base.
- Of the executors' reports some sections on checks and commits were skipped.

**Searches not found or unclear:** no remaining reader of `FED_GROUP`, no other reader that the second property of `itemTargets` breaks, no code made only for a test. Nothing unclear.
