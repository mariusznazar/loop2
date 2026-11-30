# Report - executor of Slice 18 (the fox, with its pictures in the scene)

**Status:** done with concerns (the concerns are listed under "Concerns"; none stops the slice)

**Commit:** `ac5a4000` on `task/kamien-i-tluk` (base `8747c3a73589a735ae904c5670cd49c277c0faaf`). Nothing pushed.

## Files changed (added / removed lines)

| File | Change |
|---|---|
| `src/browser/sim/data/creatures.ts` | +11: the entry `fox` after the bear |
| `src/browser/sim/data/scene.ts` | +11 -2: the row `fox` of `SCENE_CREATURES`, `fox: 16` in `SCENE_FIGHT.sink`, two doc comments name the fox |
| `assets/sprites/fox-idle.png` `fox-run.png` `fox-bite.png` `fox-death.png` | new, 4 files (64 x 64 frames; 1, 4, 4 and 4 frames) |
| `README.md` | +1 / -1 line: the fourth pack's sentence names each fox file with its pack and its method |
| `guidelines/styleguide-browser-view.md` | +6 / -3: the rule "The scene of a map run" names the fox beside the wolf and the bear, its sink and the method of its bite and death |
| `tests/sim/fox.test.mjs` | new, 5 cases |
| `stryker.config.json` | +1: the new file joins `tap.testFiles` |
| `tests/view/scene-picture.test.mjs` | 1 line (outside the slice's *Change*, see "Reach beyond the dispatch") |

## The fox data

`CREATURES.fox`: name „lis”, nameWith „lisem”, icon `fox-head`, iconTitle „Fox head icon”, `revealedBy` an attack of `fox`, health 36, strikeDamage 8, one rule `always -> strike`. Scene: idle 1 frame, run 4, bite 4, death 4, all 64 x 64, `sink.fox` 16.

## Where the pictures come from, and the method (for the request and for the human)

Source: `the old game's repository, assets/lpc-animals/individual creature spritesheets/fox, woods.png`, 256 x 256 px = 4 x 4 frames of 64 x 64, the same directory as `bear, grizzly.png` (the bear's source). Checked that it is the pack's sheet: the fact `lpc-bears-deer-lions-licence` quotes the pack's page - "Fox sprites (64x64). Red fox, arctic fox. Each row is a walk animation." - and this sheet is 64 x 64 frames with one walk row per direction (front, right, left, back; looked at with `preview.mjs`, `.runs/executor-18/look-fox.png`). The red fox is "woods". I could not open the pack's page now (`WebFetch` of opengameart.org answered 403, not retried), so the match rests on the fact, the sheet's size and layout and the directory; the file's bytes are not compared with the pack's download.

The pack has walk rows only. The row where the fox faces left is the third (y = 128), which is the facing of the wolf's and the bear's frames (the scene mirrors it on the left of the mage). Every pixel of every file is a pixel of that row; none is drawn.

- `fox-idle.png`: the first frame of the row, `sheet-frames.mjs cut --at 0,128 --frame 64x64 --count 1`; `compare` says `differing pixels: 0 of 4096`.
- `fox-run.png`: the four frames of the row, `cut --at 0,128 --frame 64x64 --count 4`; `compare` says `differing pixels: 0 of 16384`.
- `fox-bite.png` (derived, `compare` not run on it): frames 1, 3, 1, 3 of the row, each unchanged, put in that order (the sheet starts on the frame the idle sheet is). The fox in the fight alternates its settled posture and its stretched, head-up one.
- `fox-death.png` (derived, `compare` not run on it): frame 1 of the row, frame 3 of the row, then frame 3 turned upside down (rows reversed, no other change), then frame 1 turned upside down and moved one row down so that its back rests on the same row as the other. The fox leaps and falls on its back with its legs up. The tipping of the whole figure by a quarter turn (a "rearing" frame) does not fit a 64 x 64 frame with the feet on the ground row (the figure would be 55 high from row 47: it needs row -7), so only the half turn of the vertical mirror is used. A half turn about both axes (head to the right) was tried and looked the same except that the head turns away from the mage; the vertical mirror keeps the nose to the mage.

I verified each derived frame against the sheet with a script (`.runs/executor-18/verify-fox.mjs`, run on the committed files): bite frames 0..3 equal walk frames 0, 2, 0, 2; death frame 0 = walk 0, frame 1 = walk 2, frame 2 = mirror of walk 2 moved 0 rows, frame 3 = mirror of walk 0 moved 1 row (all `true`, the other shifts `false`). The method is written into `README.md` (line of the fourth pack) and the style guide.

The frames are the whole 64 x 64 cells, not a crop: the figure stands on row 47 (the last row of its feet is 48 exclusive, measured with `sheet-frames.mjs measure`), so `SCENE_FIGHT.sink.fox` is 64 - 48 = 16 - a test of `scene-picture.test.mjs` derives the same number from the pixels of the idle file and passes. The frame's bottom edge then stands on the scene's bottom edge (136 + 16 = 152), inside the scene.

## First check of the skill: the fox's scale against the wolf's and the mage's (D-415, for the request)

`node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprites/wolf-idle.png#64 assets/sprites/fox-idle.png#64`, in pixels of the scene's picture (the screen shows twice that in the computer layout):

| Frame | Figure | Against |
|---|---|---|
| `fox-idle.png` frame 0 | 55 wide, 31 high (x 8-63, y 17-48 of 64 x 64) | wolf-idle: height 1.00 times, width 0.87 times |
| `fox-run.png` frames 0..3 | 55/55/54/55 wide, 31/31/32/29 high | wolf-run frame 0: height 1.03 times, width 0.87 times |
| `fox-idle.png` frame 0 | | mage-idle frame 0 (25 wide, 32 high): height 0.97 times, width 2.20 times |
| `fox-bite.png`, `fox-death.png` | 54-55 wide, 31-32 high in every frame | - |

So the fox stands as high as the wolf and about as high as the mage (a long fox: 55 against the wolf's 63 px). Outputs: `.runs/executor-18/measure-*.txt`. The decision of whether that is right is the human's (D-415); no threshold is set.

Preview for the request (looked at in a real browser; not pushed to the screenshots repository, which the dispatch did not ask me to do): `.runs/task-cycles/kamien-i-tluk/reports/executor-18-fox-in-scene-contact.png` (every 6th shot of a 150-shot stream: the fox runs in, stands by the mage with the cloud of the scuffle, lies on its back at the end of a fight, and the next fox runs in) and `.../executor-18-fox-fight-contact.png` (24 consecutive shots of the fight). In both the fox's feet stand on the same line as the mage's.

## Own-work check (section 3)

- **Requirement most likely not met:** "the fox reads as a fox in the scene" with a bite and a death drawn from walk rows (the plan review's addition), and its feet on the ground line.
- **Check:** a real browser (Playwright CLI, `npm run local`, Chromium 1280 x 720). To get a fox into a map run with no map holding it, I changed two things in the working tree only for the check and restored both before the commit (`git checkout -- src/browser/sim/data/maps.ts`; `scene.ts` copied back from `.runs/executor-18/scene.ts.mine`; the commit's diff of those files holds only the fox row and comments): the map „Las — głębiej" attacker `wolf` to chance 1 and cooldown 4, and the scene row `wolf` to the fox's four sheets with `sink.wolf` 16. A composed saved document (a character with a program `Zawsze -> Kopnij`, everything in the Understanding, the maps „Skraj lasu" and „Las" solved) was sent as `loop2-play` gives it. The fight was played live: run-in, scuffle, death effect, run-in again.
- **What it showed:** the fox reads as a fox in all four states. Run-in: the four walk frames at the wolf's 300 ms. Standing and fight: it alternates its two postures beside the mage with the dust cloud between them; its feet are on the mage's ground line. Death: the fox lies on its back with its legs up, on the ground line, where the wolf's death frame stands; reads as dead. Nothing needed correction. What the check could not show: the data stayed the wolf's during the check (health 24, a blow of 7), the fox's numbers are tested in `fox.test.mjs`. I did not check the phone layout (the scene's frames and sink do not depend on it: the picture's pixels are scaled by one number), the pause and the reduced-motion states (the CSS is the bear's and the wolf's, unchanged), nor any other map's attack, since no map holds the fox yet.
- Every process I started is ended: `npm run local:stop` ("Local starts stopped: 1" twice), `playwright-cli close`, `.playwright-cli/` removed. The two temporary changes above are reverted.

## Checks run (command, exit code)

Tests written first:

- `npm test -- tests/sim/fox.test.mjs` before the data: exit 1. The first case failed on its assertion (`actual: undefined`, expected the fox's entry); the other four stopped on `Cannot read properties of null/undefined` (the fox is not in the data yet, `discover` returns null, `resolveCombat` and `nowRows` read a missing entry), so they had not failed on an assertion yet; I did not stub the data first. Output `.runs/executor-18/fox-red.txt`.
- after the data and the pictures: exit 0, 5 of 5 pass (`.runs/executor-18/fox-green.txt`). The hand arithmetic held on the first run: 36 / 3 = 12 kicks, 12 x 8 = 96, 4 health left; 13 bites kill.
- Breaks the cases catch (named before the code): a wrong number or rule in the fox's entry (case 1, a bug against the task's To do 11); the fox revealed by a wolf's attack, or not by its own, or again once known (case 2, D-121); a fox that dodges or strikes for another number or has other health (cases 3 and 4); the nominative or a rule of the view in place of `nameWith` (case 5). A change of a constant of the task would be a deliberate change.

Invariant's test seen failing, then passing:

- `npm test -- tests/invariants/test_icon_credits.py` on the base state: exit 1 (`fox-head.svg: the section shows no credit with its page on game-icons.net`, `.runs/executor-18/icon-credits-before.txt`); after the data: exit 0.

The slice's *Checks*:

- `npm test -- tests/sim/fox.test.mjs`: 0
- `npm test -- tests/invariants/test_icon_credits.py`: 0
- `npm test -- tests/view/scene-picture.test.mjs`: 1 at first (the line of `SCENE_FIGHT.sink` expected `{ wolf: 0, bear: 4 }`), 0 after that line takes `fox: 16` (see "Reach")
- `npm test -- tests/sim/encounters.test.mjs`: 0
- `sheet-frames.mjs compare` on `fox-idle.png` (differing pixels 0 of 4096) and `fox-run.png` (0 of 16384): 0 each; not run on the two derived files, by the slice
- `npm test -- tests/quality/test_mutation_test_selection.py`: 0
- `npm run typecheck`: 0
- `npx eslint` on `creatures.ts`, `scene.ts`, `fox.test.mjs`: 0; `npx prettier --check` on them and `stryker.config.json`, `scene-picture.test.mjs`: 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 ("0 errors")

Other focused runs: `tests/sim/rules.test.mjs` 0; `tests/sim/data.test.mjs` 0; `saved-game.test.mjs` 0; `discovery.test.mjs` 0; `rule-signs.test.mjs` 0; `judging.test.mjs` 0; `team.test.mjs` 0; `tests/view/catalog-lines.test.mjs` 0; `knowledge-lines.test.mjs` 0; `now-lines.test.mjs` 0; `scene.test.mjs` 0; `body-blow.test.mjs` 0; `status-row.test.mjs` 0; `map-catalog.test.mjs` 0; `tests/invariants/test_icon_file_content.py` 0; `tests/quality/test_node_test_selection.py` and `tests/invariants/test_loop2_container_sprites.py`, `test_loop2_container_icons.py`: see "Container tests" below.

Failing tests that are not the slice's fault, with their result on the base (a worktree of `8747c3a7` in `.runs/executor-18/base`, removed):

- `tests/view/icons.test.mjs`: fails 13 of 45 after my change, 12 of 45 on the base. The extra failure is "each PNG file directly in assets/sprites is assigned to one of the four packs, a file with no assignment fails naming it, and README.md names for each file the pack assigned to it": the four fox files have no assignment in that test; the Goal announces that this test stays failing until Slice 19. The other 12 fail on the base (the order and number of the credit lines of the icons of the stone, the rope, the club and the fox, 27 against 32), also Slice 19's.
- `tests/view/combat-line.test.mjs`: exit 1 after my change and exit 1 on the base (`Cannot read properties of undefined (reading 'status')` in `combat-line.js:79`, an action lookup); not touched by this slice, not made to pass.

## Container tests

`tests/invariants/test_loop2_container_sprites.py` and `test_loop2_container_icons.py` need Docker and ran in a long background command; see the last section "Result of the container tests" for their result, written when they ended.

## Reach beyond the dispatch

- `tests/view/scene-picture.test.mjs:1675` (not in the slice's *Change*, but its *Checks* hold the file): the line `assert.deepEqual(SCENE_FIGHT.sink, { wolf: 0, bear: 4 })` is a list of the creatures' sinks and the task adds a creature, so it takes `fox: 16`; the loop above it already derives each sink from the pixels of the idle sheet. Cause: the requirement (the fox's row of `SCENE_FIGHT.sink`).
- Read beyond the *Read*: `src/browser/sim/understanding.ts` (`discover`, `happened`) and `src/browser/view/now-lines.ts` for the test's expectations; `src/browser/run-screen.css` (the creature's rules: all data-driven by `frames`, no change needed); `src/browser/view/credits.ts` (see Concerns); `tests/sim/actions.test.mjs`, `combat.test.mjs`, `tests/view/now-lines.test.mjs`, `tests/sim/data.test.mjs` as models; `.claude/skills/loop2-play/SKILL.md` for the browser check.
- `guidelines/styleguide-browser-view.md` was read in part (see Unread material).

## Choices made, with the way rejected and the cost if wrong

1. **Frames 64 x 64 whole cells, sink 16**, rejected: a crop of 64 x 32 at y 144 (the figure fills it exactly; sink 0 as the wolf's). The crop leaves no room for turning the figure for the death, and a figure touching the top row of every frame has no margin. Cost if wrong: the frame carries 16 transparent rows; a later change to a crop re-cuts four files and the sink.
2. **Bite = two walk frames in turn, unchanged**, rejected: the four walk frames in order (the same as the run sheet) and a lunge made by moving frames toward the mage (a transform the slice does not name for the bite). Cost if wrong: the fight looks like a fox trotting in place beside the mage; it reads as a fox, not as a bite; the dust cloud carries the fight.
3. **Death = leap and fall on its back (vertical mirror)**, rejected: the walk frames in the death's slot with the last held (a trotting fox that does not fall: reads as nothing); a quarter turn (does not fit, see above); a half turn about both axes (head turns away from the mage). Cost if wrong: a fox lying on its back is a cartoon "dead"; the human may prefer another; the files are re-made by one script.
4. The tests of the fox stand in `tests/sim` and one case imports `nowRows` of the view (the text „Walczy z lisem” is composed there); the other `tests/sim` files import no view module. Rejected: the text in `tests/view/now-lines.test.mjs` (the slice names a new file that joins `stryker.config.json`). Cost: Stryker's run builds the whole project, so it works; if a rule bans view imports in `tests/sim`, move that one case.

## Concerns

- The credit lines in the game: `src/browser/view/credits.ts` names the third pack's line „Niedźwiedź” (title, author, licence are right and cover the fox's frames; its `name` says only the bear). Not in my *Change*; Slice 19 owns the credits and the list of the packs of each file, I believe; the fox is not yet named in the credits.
- The pack's page was not reachable (403), so the pack's file list was not re-read now; the foundation's fact (read 2026-11-29) is the source for the pack having the fox.
- With the whole cells the fox's frame ends exactly on the scene's bottom edge (136 + 16 = 152 of 152). The scene's cut at the bottom is none today; if a later change adds a margin below the frame, the sink needs care.
- The first-case-fails-on-assertion rule: four of the five cases of `fox.test.mjs` failed first on a TypeError, not on an assertion (see Checks).

## Working copies

- `.runs/executor-18/` (the cuts, candidates `cand/`, previews, the working scripts `build-fox.mjs`, `compose-fox.mjs`, `verify-fox.mjs`, `sheet-of-shots.mjs`, the 150 shots `shots/`, logs): stands, ignored by git; delete it after this report is read. Kept in `reports/`: `executor-18-fox-in-scene-contact.png`, `executor-18-fox-fight-contact.png`.
- Worktrees of the base made twice in `.runs/executor-18/base` for measurements: removed (`git worktree remove --force`, `git worktree prune`; their junctions to `node_modules` and `.the-way` were removed first, `node_modules` still holds 268 entries).
- `.playwright-cli/` (the CLI's working files): removed; the local start: stopped.

## Unread material

- `guidelines/styleguide-browser-view.md` (about 2,150 lines): read lines 1-240 and 1452-1662 (the Roles table, the rules of tokens and contrast, "The scene of a map run" and the start of the next section); the rest (the rules of controls, layouts, menu bar, the screens Mapy, Wiedza, Postać, the program editor, windows, the body row, the picture band, the chronicle, the end window, the list of accounts) was not read: this slice changes none of those screens, and the rule it edits is in the part I read.
- `guidelines/testing.md`: read whole (three reads).
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md` passages: read only as the handoff carried them word for word, the file itself not opened. `foundations/decisions.md` D-271 (5230-5350) and D-148 (7234-7250), `foundations/part_map.md` (3-32, 34-65): not opened (I read D-121 and searched the decision file for the fox; the sentences of D-271 I used are the ones the skill and the styleguide quote).
- `foundations/part_map.md`, `foundations/glossary.md`: not opened.

## Searches not found or unclear

- The page of the pack on opengameart.org: not read (403).
- A decision that names the fox's 36 health and blow of 8: none found in `foundations/decisions.md` (the search for the fox gives only D-121 and its rationale); the numbers are the task's (To do 11), so the test's `decision:` lines name D-128, D-140, D-416, D-121, D-147, D-334 for the sentences they hold and none for the numbers.
- The slice's *Read* range of D-271 and D-148: read by the foundation's headings only where quoted in the skill; unclear whether D-271 names the fox's frames' facing beyond the skill's "facing as the wolf's and the bear's do".

## Result of the container tests

`tests/invariants/test_loop2_container_sprites.py`: exit 0; `tests/invariants/test_loop2_container_icons.py`: exit 0; `tests/quality/test_node_test_selection.py`: exit 0. The background run has ended; no process of mine is left running. The working tree is clean after the commit.
