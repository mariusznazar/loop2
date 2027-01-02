FAIL e7caac02122797904ec482c8e0dc3551807794a5

Review of the whole change, range `060e67a257e53a32bf246bc86064997242bb5867..e7caac02122797904ec482c8e0dc3551807794a5`. Blocking findings: 1 (finding 5, in "Completion against the whole styleguide" at the end). Minor: 6. Out of scope: 0, with 5 lines under Declined to judge.

## Findings

### Critical

none

### Important

finding 5, in "Completion against the whole styleguide" at the end

### Minor (6 and 7 stand at the end too)

1. `guidelines/testing.md:566`, the field *Files* of the recipe of the integration test. It lists every view test that reads the game's picture files (`scene-picture`, `weapon-hand`, `worn-coverage` and others), and the change adds two more readers that it does not name: `tests/view/camp-scene.test.mjs` (slice 4) and `tests/view/camp-pictures.test.mjs` (the CI fix). It matters because the list is the record of which tests touch the disk, so a later audit would count these two as unit tests. Evidence: `grep` of the file finds neither name; both import `decodePng` and read `assets/sprites/`. The report of the CI fix names the same gap. Within the task.
2. The sitting pose, `CAMP_SITTING` in `src/browser/sim/data/camp-scene.ts` (slice 3). The task and D-1690 say that an idle or stopped character sits. The pose folds the legs forward and lowers the body by 2 to 5 pixels of the drawing. In `a picture of the check (not kept in the record), executor 3 sitting` at five times the size it reads as sitting; on the picture at once or twice the size (`a picture of the check (not kept in the record), executor 7 places 6`, `a picture of the check (not kept in the record), executor 9 tutorial scroll`) it is close to standing. The consequence is small: an idle character is told from a working one by its stillness and by its line in the close-up, and a stopped one by its mark. So the requirement is met and only the drawing is weak. The task leaves the look to its author from the screenshots. Within the task.
3. The marks over the figures in the close-up, the painter in `src/browser/view/camp-canvas.ts` with `src/browser/view/camp-scene.ts` (slices 4 and 5). The close-up paints the exclamation marks of every stopped character in the crop, not only of the chosen one, so in a crowd the mark of a neighbour can stand on the body of a chosen character that works (the walk of executor-9 saw Filip cooking with Janek's mark at his waist). A player can take the chosen character's work for stopped. The line under the crop says what it does, which is why this does not block. Painting only the chosen character's mark in the close-up would remove it. Within the task.
4. `CampOverview`, `pressAt` in `src/browser/view/camp-view.tsx` (slice 6). A press of the mouse where the boxes of two characters overlap gives the browser's focus to the button that lies on top (the later one of the team), while `pressedCharacter` chooses the nearest figure, or the one painted in front. Enter or Space then chooses the other character. Evidence: reading of the code; `pressAt` calls `choose(taken)` and moves no focus. The choice itself is right and each character stays reachable. Within the task.

## For the return step, no finding

The *Verification* of three decisions was written by slice 1, before the tests existed, and no longer matches the head: D-1690 ("No invariant and no test checks what the picture shows, where it stands, its sizes, its campfire, its characters and their movements and places, what the page keeps for it and its stillness"), D-1691 ("No invariant and no test checks any part of this decision") and D-502 ("that the camp picture with its close-up stands at the top of Siedziba"). Tests with lines `decision:` now hold most of these parts. I do not grade it: `return_step.md` gives exactly this correction to the return step, and the report of the foundation step announces it. If the return step leaves these sentences as they are, the entries contradict the tests and that is Important for its review.

What the tests hold, as I read them:

- D-1690: place on the screen, who stands on the picture, the three states of the campfire, the two sizes, the movement of each action, the two sitting states, the walk to the chest and none at an entering, the 16 places and the keeping of a place, stillness under reduced motion.
- D-1691: the choice by a press and its reach of 24 px, the order and round of the arrows, one character, nobody at the camp, the choice kept and passed on, the contents of the close-up, the controls and names for the keyboard and a reader.
- D-502: the camp picture at the top of Siedziba.

For what I saw no test, so that it stays named as unchecked: of D-1690 the full daylight with no weather, and that the picture does not flash.

## Declined to judge

- The first step of the tutorial at a page area of 1280 x 720 px scrolls the page by 154 px and takes the top of the camp picture out of sight. The task accepts that the cards stand lower and states nothing on it; the step has to show the card.
- The arrow of the choice is easy to lose in a crowd, and the box of the mark is large and floats high over some heads: a question of look that the task leaves to its author.
- A character that walks to the chest crosses the campfire on the picture: the task asks only for the walk.
- The snow on the clearing: the task asks for a clearing in a forest, and the game's forest is snowy.
- A return after an absence that lands in the middle of a later run of the same work shows no walk (the cost executor-7 names): this is what the criterion on absence asks for, nothing replayed.

## Parts neither checked nor named:

none. I compared the sentences the range alters in D-54, D-271, D-272, D-389, D-396, D-445, D-502, D-532 and D-540 and the new D-1690 and D-1691. Each part has an invariant, a test with its line `decision:` that I opened, or a mention in *Verification*. D-54 now has the *Verification* `none` in place of its old clause `tests:`, which is the form the template gives, since tests hold its sentence. For D-1690, D-1691 and D-502 the mention is at present wider than the truth, as above.

## Checks the product gives this review:

- Mutation testing with StrykerJS (`guidelines/testing.md`, "Mutation testing"): not run. It is due where game rules in `simulation` change; this change adds only data there (`src/browser/sim/data/camp-scene.ts`, one comment in `scene.ts`), and the guideline says a change of data or screens needs no run. In its place I broke four points by hand, below.
- Manual checks of workflow files, `compose.yaml` and the Dockerfiles: not due, the change touches none.

## The changed invariant test

`tests/invariants/test_loop2_container_sprites.py`: its docstring alone changed, to the new sentence of `loop2-container-sprites` ("the camp picture's drawing" added). The case beside it in `tests/view/scene-picture.test.mjs` now asks also for every file of the camp picture.

## Judgment of the slices

- Every item of *To do* and every acceptance criterion is met by the commits. Slice 2 had its review; I judged slices 3 to 9 and the CI fix as a slice each. Slice 1 compared with the task: no meaning altered or invented.
- The CI fix moves three tests unchanged to `tests/view/camp-pictures.test.mjs`; no assertion is lost (3 and 3 tests for the earlier 6).
- The test of the gear of the band's characters went with the gear of the band; that the window of the tutorial keeps the starting clothes is held by `tests/view/tutorial-picture.test.mjs`.
- Walks: the executors of slices 7, 8 and 9 give a case and a verdict, or a reason, for each requirement left to them. A character that leaves or comes while Siedziba stands open was not walked in the browser; unit tests hold it. Firefox, Edge, a real phone and a real reader were not tried.
- No screenshot file stands among the commits. I looked at three of the screenshots at the address executor-9 gives, in the repository of screenshots, and at three pictures in `reports/`.
- Trust boundary: `assets/sprites/camp-signs.png` holds only IHDR, IDAT and IEND, 136 bytes, nothing after the end. It is a file of the repository, read by the browser as any sprite. No hostile input reaches it.
- No irreversible operation, no reserved choice, no new dependency, no change of the save.

## Structure of the code

`change_file_sizes.py`: 56 files, 46854 lines before, 50198 after. The largest new file of the product is `camp-view.tsx`, 419 lines; `headquarters.tsx` grows from 574 to 624. The size test names no function and no file on the head, so no run on the base was due. No code without a user and no repeated code found: the drawing of layers was taken out to `figure-canvas.ts` and the watching of the page to `page-watch.ts`, and the scene uses both. No code was moved because of a threshold.

## Checks run

| Command | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` on the head, in the reviewed worktree | exit 0, 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 060e67a25… e7caac021…` | exit 0 |
| `python -B tests/invariants/test_cross_part_imports.py` (the test that was red in CI) | OK, 11 tests |
| `python -B tests/quality/test_function_and_file_size.py`, in my worktree of the head, through the queue | exit 0, 2 tests |
| `npm test -- tests/sim/camp-scene-data.test.mjs`, the same place | exit 0 |
| `npm test -- tests/view/camp-pictures.test.mjs`, the same place | exit 0 |
| `git diff --check` over the range | exit 0 |
| `cmp` of the `.agents` and `.claude` copies of the three changed skill files | equal |
| Breaking by hand, in my worktree: a place not kept | `camp-figures` red, as it should be |
| the same: the small flame at under 60 minutes in place of 60 | `camp-scene` red |
| the same: the reach of a press 26 px in place of 24 | `camp-choice` red |
| the same: the line of `isNewAction` on a restart of the same work removed | `camp-figures` stays green; the report of executor-7 gives a run of `headquarters-screen.test.mjs` without that line with exit 1, and I read its case of the same work started again; I did not repeat the run |

CI run 53288885783 on `277c047e7`: parts 2, 3 and 4 passed and part 1 failed by the one test above. Since then the range changes only the skill files of the measure and the two test files. I repeated none of its passed tests.

Not run: the whole test command on the head (the final gate's; GitHub lists no run of this branch on `e7caac021`); the container test with Docker, since only its docstring changed; the game in a browser, since the walk of executor-9 covers the requirements and the screenshots agree with it.

## Long checks

none over 15 minutes, none stopped.

## Reaches beyond the dispatch

- The decisions template of the-way ("Verification"), `return_step.md` and `foundation_step.md`: to settle who corrects the *Verification* of the new decisions.
- `src/browser/sim/camp-minutes.ts`, `camp-landing.ts`, `camp-pick.ts`, `activity-start.ts`: whether the entry of an action keeps its identity between minutes, on which `isNewAction` rests. It does: each minute alone makes a new entry.
- The repository of screenshots, read by `gh api`, six files at the commit executor-9 gives.

## Working copies

All stood in `.runs/review-whole/` of the reviewed worktree: the index of decisions, the screenshots, the logs and a worktree of the head, `.runs/review-whole/head`, with a junction to `node_modules`. The junction was removed first, then the worktree, then the directory. Nothing remains, and the reviewed worktree is clean at `e7caac021`.

## Unread material:

- 45 decisions of the index read whole, that is every decision the index lists in full. Of those that bear on the change I read the remaining fields whole only for D-1690, D-1691, D-502, D-389 and D-272.
- `guidelines/styleguide-browser-view.md`: read whole in the completion of this review. D-04 read whole too but for the end of its *Rationale* and its *Rejected*.
- `guidelines/coding-simulation-module.md` and `guidelines/coding-node-script.md`: not read. The change adds only data to the simulation, and `phone-measure.js` is no script of `scripts/`.
- Tests: none left; the changed tests read by their whole diff, the new ones whole.

## Searches not found or unclear:

- It is unclear in `task-cycle/review/whole_change.md` how the reviewer grades a *Verification* that slice 1 wrote before the tests and that the return step is to correct: the paragraph on WAY-263 makes it Important, while `return_step.md` gives the correction to a step that comes after this review.

## Completion against the whole styleguide

At the orchestrator's request I read `guidelines/styleguide-browser-view.md` whole, all 1467 lines, and compared the change with each rule it reaches. It adds one Important finding, which blocks, and two Minor ones. The counts of the completed review: 1 blocking, 6 Minor, 0 out of scope. The commits and the reviewed head are the same.

### Important

5. D-04 in `foundations/decisions.md:68-69`, with the line on motion in `guidelines/styleguide-browser-view.md:1390`. D-04 says that the browser view "draws the game only from" a closed list of sources, and among them "the system's setting for reduced motion for the scene (D-317)". The styleguide repeats it: "D-04 pozwala czytać to ustawienie w TypeScripcie tylko scenie." The camp picture is not the scene, and it reads the setting in TypeScript: `src/browser/view/camp-view.tsx:49-52` (`watchMotion`, `motionReduced`), handed to the painter and to `campFigures`. The band it replaces moved and stood still by CSS alone, so on the base the sentence held on Siedziba.
   - Why it matters: D-1690 requires the stillness, and D-04 as it stands forbids the way the code reaches it. D-1690 only derives from D-04 and records no precedence, and D-532 does not cover it, since it adds memories and the setting is none. An agent that follows D-04 or the styleguide would take the reading out of the camp picture or report it as a fault.
   - Why it is graded here and not left to the return step without a word: the plan decides "D-421 and D-04 do not change" and gives a reason that speaks of the animation of the band alone, so nobody has the correction on a list.
   - Required outcome: the code is right and stays as it is. D-04 names the camp picture of Siedziba (D-1690) beside the scene for this setting, and the sentence in the styleguide says the same. The same look should cover the other source the painter of the camp uses and no list names for it: whether its pictures have loaded and whether the browser can draw them, which D-532 gives to the scene alone. The task names a parallel branch that also changes D-04 and D-532; on `origin/main` both stand unchanged.
   - Within the task (*To do* 8). Slice: slice 1, `b21ac834f`, by the plan's *Foundation entries*; the code that departs came with slice 6.

### Minor

6. `guidelines/styleguide-browser-view.md:686-688` and `:1173` (slice 8). The rule "What a general rule holds" lets a general rule take only a requirement that stands in no decision, and the list of a screen opens with "Reguły, których nie mówi decyzja ani reguła ogólna". The new second exception to the touch target repeats the sentence of D-396 and D-1691, and "Obraz obozu i jego zbliżenie nie błyskają" repeats D-1690 ("The picture does not flash") for the picture. Correcting "To jedyny wyjątek" was needed, and a reference to D-396 would do. Cost: two places to keep alike. Within the task.
7. `src/browser/view/camp-view.tsx:348` (slice 6). The hand-over of the focus calls `focus()` with no `preventScroll`. The focus stays on "›" after a click, so a player who then scrolls down to the cards has the page moved back up to the picture when that arrow goes by itself, as when a waiting earning loop takes the second to last character out of the camp. The rule "Focus does not fall to the page" is kept; the jump is the cost. Evidence: reading of the code, not tried in a browser. Within the task.

Minor 3 above gains a reason: the new line `:1177` justifies the missing arrow with "zbliżenie pokazuje jedną, wybraną postać", while the close-up shows its neighbours too, with their marks.

### Rules compared, with no finding

- Roles, backgrounds and tokens: the name in `text-strong`, the archetype and the empty sentence in `text-secondary`, every length of the sheet from a token, the geometry of the picture computed in TypeScript, as the rule allows.
- Visible focus: no `outline` in the sheet or in the code. Shared controls: "‹" and "›" are the `square` variant, "✕" the `close` one and "Postać →" the look of the plain button. No new shared control, so the kitchen-sink page needs no new sample.
- Two layouts: one block `@media (width < 1280px)`, after the rules of the computer layout, with its comment on D-396. The measure at 360 px that executor-9 gives is empty in both states of the close-up.
- A name with no spaces breaks (`overflow-wrap: anywhere`). The stylesheet of the band moved to the part that now alone uses it.
- Entering a screen: a click on "Siedziba" in the bar on Siedziba itself and a change of tab are no entering, and the choice follows that.
- Sections of screens: the section keeps its short form, its *Decision* takes D-1690 and D-1691, and the line of files names the new modules.
- Cards: the picture with its close-up stands in no card. It is no section with a heading, as the band was none.
- Length: 161 143 characters, under the 170 000 of D-931 (counted by hand; the test ran in CI on `277c047e7`).

### Run of this part

- A command of mine that read only hung after its output and was stopped. I made no working copy for this part.
