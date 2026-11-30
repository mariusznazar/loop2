PASS ac5a4000cff2c86bf59bdfb035e8051380b681d1

# Review of Slice 18 — the fox, with its pictures in the scene

Range `8747c3a7..ac5a4000` on `task/kamien-i-tluk`, one commit (`ac5a4000`). `git rev-parse HEAD` in the task's worktree gave `ac5a4000cff2c86bf59bdfb035e8051380b681d1`, the head of the handoff. Trust boundary: `assets/sprites/**` (reviewed for crafted input below). No operation that cannot be undone.

## Findings

### Critical

none

### Important

none

### Minor

1. **`src/browser/sim/data/scene.ts:136` — the comment says the creature's frame is filled "from its nose to its tail", which the fox's frames are not, and the fox stands farther from the mage than `SCENE_FIGHT.gap` says.** The scene places a creature's frame `gap` (2) scene pixels from the mage's figure (`src/browser/view/scene-picture.ts:282-294`), on the assumption that the sheets start at the nose. The fox's figure takes columns 8-63 of its 64-pixel frame (my measure: `fox-idle.png frame 0: figure 55 px wide ... x 8-63`). So the fox's nose is 10 scene pixels from the mage (20 screen pixels in the computer layout), and the scuffle cloud, centred on the 2-pixel gap, sits beside the mage and not midway between the two. The executor's contact image `.runs/task-cycles/kamien-i-tluk/reports/executor-18-fox-fight-contact.png` shows this: there is a clear gap, and the cloud is still between the mage and the fox, so the fight still reads. Why it is Minor: a player sees a slightly wider gap, but no meaning is lost. The comment, though, now says something about the data that is false. Fixes: correct the sentence; or, if the human wants the fox as close as the wolf, crop the frames from x 8 (a cut of 56 × 64 at `8,128`, still an unchanged cut) and let the frame width follow.
2. **`guidelines/styleguide-browser-view.md:1581` and `src/browser/sim/data/scene.ts:96` call the fox's 16 empty rows "kilka rzędów" / "a few rows".** That is a quarter of the frame, and the bear's 4 rows get the same words. The number stands right beside it (`lis 16`, `sink`), so nobody is misled about what the code does. Minor wording.
3. **`src/browser/view/credits.ts:77` and `:84` — the credit line of "[LPC] bears, deer, lions and more" still says only "Niedźwiedź" and "zmienione (wycięte klatki)".** It is outside this slice's *Change*. This slice's `README.md` now gives the four fox files to that pack. The invariant `sprite-credits` asks that the pack's line name "what the pack is for" and "how the files of the game differ from its source". The fox's bite and death sheets are reordered and turned upside down, not only cut. The licence obligation itself is met: the author, the licence with its link, the page, and a mark that the files were changed are all there (the fact also says the pack's non-Sevarihk work may be used under CC0). I grade it Minor for this slice because the credits section and its test (`tests/view/icons.test.mjs`, the case "the section's last three lines credit the packs …", already failing on the base) belong to a later slice. **Concern for the orchestrator:** check that Slice 19, or whichever slice owns the credits section, also updates that line for the fox. If no slice of the plan does, this becomes a missed requirement of `sprite-credits` (Important).

## Answers to the orchestrator's notes

1. **Origin and content of the four sprite files (risk mark).**
   - Unchanged cuts: `node .claude/skills/loop2-scene-art/sheet-frames.mjs compare "<loop>/assets/lpc-animals/individual creature spritesheets/fox, woods.png" --at 0,128 --frame 64x64 --count 1 assets/sprites/fox-idle.png` gave `differing pixels: 0 of 4096` (exit 0). The same with `--count 4` on `fox-run.png` gave `differing pixels: 0 of 16384` (exit 0). As a control, `fox-run.png` compared at rows y = 0, 64 and 192 fails (exit 1), so row 128 is the only match.
   - Derived frames, checked with my own script (not the executor's mapping). The script searches every one of the sheet's 16 frames under four transforms (none, vertical mirror, horizontal mirror, half turn) and vertical shifts of -4 to 4 that drop no opaque pixel. Script: `.runs/task-cycles/kamien-i-tluk/reports/review-18-check-fox.mjs`. Output: `.runs/task-cycles/kamien-i-tluk/reports/review-18-check-fox.txt`.
     - `fox-bite.png`: the walk frames 0, 2, 0, 2 of row 2 (y 128), unchanged.
     - `fox-death.png`: walk 0, walk 2, walk 2 mirrored vertically, and walk 0 mirrored vertically and moved down one row, with no opaque pixel lost.
     - None of the four files holds a colour the sheet lacks (0 pixels in each).
     - The pack's row 1 is the horizontal mirror of row 2, so "facing left" is row 2.
   - Facing: looking at the sheet confirms row 2 (y 128) faces left, as the wolf's and the bear's frames do. `fox, woods.png` is the red fox (`fox, arctic.png` is the white one).
   - File content (`sprite-file-content`, crafted input): each file is a PNG with the signature `89504e470d0a1a0a`. The chunks are only `IHDR`, `IDAT` and `IEND`, RGBA at 8 bits, not interlaced, with 0 bytes after `IEND`. Sizes are 64 × 64 for idle and 256 × 64 for the others, 543 to 1418 bytes. There are no text, metadata, colour-profile or unknown chunks. `npm test -- tests/invariants/test_icon_file_content.py` exit 0 (icons; listed only as a nearby check).
   - `README.md`: I replayed the reading that `tests/view/icons.test.mjs` uses (`packOfSpriteInReadme`). It gives all four fox files to "[LPC] bears, deer, lions and more", each sentence names exactly one pack, and it names 26 files, the same as the 26 PNG files in `assets/sprites/`. So once the later slice adds the four files to `PACK_OF_SPRITE`, that test's README half will hold. The README words for the method (unchanged cuts, then order and upside-down turn, "no pixel drawn") agree with the pixels.
   - **Does the fact `lpc-bears-deer-lions-licence` carry the claim?** Yes, together with the directory.
     - The fact (`foundations/environment_facts.md:907-911`, read 2026-11-29) says the pack holds foxes, red and arctic, in 64 × 64 frames of walk rows ("Each row is a walk animation. Foxes are designed for 48x48 but were slightly too long"), under CC-BY 4.0 by tapatilorenzo.
     - The local sheet is 4 × 4 frames of 64 × 64, all walk rows. Its figure is 55 pixels long, longer than 48, as the page's note says.
     - The directory it lies in holds the bears (grizzly, black, polar) and the deer, lions, mice and foxes. Its files marked "(Sevarihk)" are the shiba dog, giant rat, mushroom walkers and shark, which is exactly the list in the fact's attribution notice.
     - What it does not carry: a byte comparison with the pack's download. I could not reach the archived page either: WebFetch refuses web.archive.org, and I did not try opengameart.org, which refused the executor. The match rests on the fact plus the directory's contents. I judge it sufficient.
2. **The styleguide rule changed in this slice.** I read the whole of `guidelines/styleguide-browser-view.md`. The new sentences of "The scene of a map run" (lines 1459, 1579-1583) name the fox beside the wolf and the bear, give its sink, and describe its frames correctly: the run and the standing frame are walk frames unchanged, the bite is two of them in turn, the death is walk frames with the last two upside down, and no pixel is drawn. They agree with D-271 ("whatever has a drawing … comes from a pack") and with the files. The rule keeps its fields. The *Decision* list already names D-271 and D-148, and the structure agrees with `.the-way/product-guidelines/styleguide/template.md`. Only Minor 2 remains.
3. **Known failures.** `npm test -- tests/view/icons.test.mjs` on the head: 13 of 45 fail. The 13th fails only because `fox-bite.png`, `fox-death.png`, `fox-idle.png` and `fox-run.png` have no entry in `PACK_OF_SPRITE` (Slice 19's). The other 12 are the credit-line cases, failing on the base as the executor measured. I did not run `combat-line.test.mjs` (Slice 23's).
4. **`tests/view/scene-picture.test.mjs:1675`.** The change is justified by the requirement, per the rule "Changing an existing test". The task makes the fox's row of `SCENE_FIGHT.sink` required. The `satisfies Record<CreatureId, number>` at `scene.ts:156` makes it required by type too. The loop just above that assertion derives each creature's sink from the pixels of its idle sheet, and it independently gives 16 for the fox (64 - 48). The deepEqual is a list of the data's values, and adding a creature extends it. No assertion was weakened, and the expectation for the wolf and the bear is unchanged. It is a reach outside the *Change* list, not a finding.
5. **D-415 scale.** My own measure, with the wolf and the bear as references: fox 55 × 31 (x 8-63, y 17-48), wolf 63 × 31, bear 59 × 51; the fox is 1.00 times the wolf in height and 0.87 times in width. The executor gives the mage as 25 × 32. The fox stands as tall as the wolf and almost as tall as the mage. That is for the human to judge (D-415); no threshold applies, and it is not a finding.

## Against the task, the foundation and the guidelines

- To do 11 / Q9 / the slice's *Goal*: `CREATURES.fox` (`src/browser/sim/data/creatures.ts:54-64`) gives "lis", "lisem", `fox-head`, the title "Fox head icon", revealed by its own attack, health 36, a blow of 8, and one rule always → strike, as the bear's entry has. `SCENE_CREATURES.fox` and `SCENE_FIGHT.sink.fox` are present. The scene draws no stone (no stone row in the scene's data). The new test file `tests/sim/fox.test.mjs` is listed in `stryker.config.json`. `test_icon_credits.py` passes.
- D-121: the fox is revealed by its first attack, tested in case 2 (also not revealed by a wolf's attack, and not revealed again once known). D-148: the creature is shown by data, with no change to the terrain drawing. D-271: the fox comes from a named pack, its pixels are all the pack's, and its files contain pixels alone. The plan's addition says D-271 stands unchanged, and the change does not edit it.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`: the data entries are typed through `satisfies`, with no clock and no environment. eslint and prettier are clean, and there is no lint suppression. Size rule: the change adds lines to two data files only.
- `guidelines/testing.md`:
  - The fox cases pick the creature and the map by identifier (`"fox"`, `"forest"`).
  - The expected numbers come from the task and are worked out by hand: 36 / 3 = 12, and 12 × 8 = 96, which leaves 4.
  - The shared constants are not modified.
  - Case 1 compares the whole entry; that is justified by the task's list of the entry's fields.
  - Each case names the fault it catches.
  - Case 5 imports `nowRows` from the view into `tests/sim`; I know of no rule against it.
  - Mutation testing: see Checks.
- Reserved choices: none taken.
- Code made to pass a test: none found. There is no branch in product code for the test's inputs. The only product changes are data rows.

## The executor's own-work check and walk

- The executor named its weakest point as whether a fox drawn from walk rows reads as a fox, with its feet on the ground. I agree; it is the riskiest claim, and the real-browser check (fox sheets put in the wolf's place) can catch it. I looked at the derived sheets myself: preview `.runs/task-cycles/kamien-i-tluk/reports/review-18-fox-death-preview.png`, and the executor's contact images. The death reads as a fox falling onto its back with its legs up. The bite reads as a fox shifting between two postures beside the cloud, not as a bite. That is what the plan allows ("the bite from the walk frames"), and the request shows it to the human.
- Every case left unchecked has a reason (phone layout, pause, reduced motion, no map holds the fox yet). Its judgment that the change alters what a user sees only once a map brings the fox agrees with the diff.
- In the executor's test-first record, four of the five cases first failed on a TypeError rather than on an assertion; it reported this openly. This is no finding of the code.
- No screenshot file is among the range's commits.

## Declined to judge

- Whether the fox's scale against the wolf and the mage (31 rows high, like the wolf) is right. This is the human's call under D-415.
- Whether the bite drawn from two walk frames reads well enough as a bite. The plan settled the method, and the human judges the look on the request.
- The order and number of the icon credit lines (the 12 base failures of `icons.test.mjs`): another slice's work.

## Checks run

All checks ran in my worktree of `ac5a4000` (see Working copies), except where noted.

- `npm test -- tests/sim/fox.test.mjs`: exit 0, 5 of 5 pass.
- `npm test -- tests/view/scene-picture.test.mjs`: exit 0, 79 of 79.
- `npm test -- tests/sim/encounters.test.mjs`: exit 0, 29 of 29.
- `npm test -- tests/invariants/test_icon_credits.py`: exit 0, 3 tests OK.
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0.
- `npm test -- tests/invariants/test_icon_file_content.py`: exit 0.
- `npm test -- tests/view/icons.test.mjs`: exit 1, 13 of 45 fail (known; see note 3).
- `npm run typecheck`: exit 0.
- `npx eslint src/browser/sim/data/creatures.ts src/browser/sim/data/scene.ts tests/sim/fox.test.mjs tests/view/scene-picture.test.mjs`: exit 0.
- `npx prettier --check` on the same files and `stryker.config.json`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `sheet-frames.mjs compare` on `fox-idle.png` (0 of 4096) and `fox-run.png` (0 of 16384): exit 0 each. Control comparisons at rows 0, 64 and 192: exit 1.
- `sheet-frames.mjs measure` of wolf, bear and fox idle, and fox death: exit 0 (numbers above).
- `preview.mjs` of both fox sheets of the pack and of the fox's bite and death sheets: looked at.
- My own pixel and chunk check (`review-18-check-fox.mjs`): exit 0; result above.
- README pack-reading replay (a script replaying the test's regex): all four fox files go to the fourth pack.
- StrykerJS: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/data/creatures.ts:54-64,src/browser/sim/data/scene.ts:125-130,src/browser/sim/data/scene.ts:151"`, exit 0, "Instrumented 2 source file(s) with 0 mutant(s)". Stryker made no mutant in the fox's data rows, so the tool proves nothing here. Checking by hand instead: case 1's deepEqual of the whole entry catches any change to the fox's entry. A change to the fox's scene row is caught by the type (`Record<CreatureId, …>`) and by `scene-picture.test.mjs` (the sink derived from pixels, and the sheets the scene draws).
- Not run: `tests/invariants/test_loop2_container_sprites.py` and `test_loop2_container_icons.py`. They need Docker and a long build, and the executor reports exit 0. Unverified by me.
- Not run: `tests/view/combat-line.test.mjs` (owned by Slice 23).
- Not run: a check in a real browser. I relied on the executor's contact images and my own previews of the files.
- Not run: the full `npm test`, which is the orchestrator's run.

## Reach beyond the dispatch

- `foundations/environment_facts.md:907-911`, the fact `lpc-bears-deer-lions-licence`: to judge note 1.
- `foundations/invariants.md`, the entries `sprite-file-content` (1208-1216), `loop2-container-sprites` (1218-1226) and `sprite-credits` (1308-1316), read whole: the slice touches `assets/sprites/**` and the README list they read.
- `src/browser/view/credits.ts:77-85`: the pack's credit line (Minor 3).
- `tests/view/icons.test.mjs:540-650`: the README reading and `PACK_OF_SPRITE` (note 3).
- `src/browser/view/scene-picture.ts:263-298`: how a creature's frame is placed (Minor 1).
- `.the-way/product-guidelines/styleguide/template.md`, read whole: the change edits a guideline, so the method asks for the comparison.
- The listing of `the old game's repository, assets/lpc-animals/individual creature spritesheets/` and the sheets `fox, woods.png` and `fox, arctic.png`: the source of the frames.
- `tests/sim/data.test.mjs:599-610` (the bear's case, as the model) and a search for lists of creatures in `tests/` and `src/`, to see whether another list needed the fox. None did, beyond those the slice changed.

## Working copies

- A worktree of `ac5a4000` stood at `.runs/review-18/head`, with directory junctions to the task worktree's `node_modules` and `.the-way`. I removed the junctions first (`rmdir`; `node_modules` still holds its 268 entries), then ran `git worktree remove --force` and `git worktree prune`.
- The rest of `.runs/review-18/` (scripts, previews, test outputs, Stryker's files inside the worktree) is removed.
- Kept in `reports/`:
  - `review-18-check-fox.mjs`
  - `review-18-check-fox.txt`
  - `review-18-fox-death-preview.png`
- No process of mine is left running. The task's worktree is clean, at `ac5a4000`.

## Unread material

none. The handoff's *Read* and selection were read whole:
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md` and `guidelines/styleguide-browser-view.md`, each in several reads;
- `foundations/part_map.md:1-65`;
- D-271 (`foundations/decisions.md:5230-5350`) and D-148 (`7234-7250`);
- `.claude/skills/loop2-scene-art/SKILL.md`;
- the method `.the-way/task-cycle/review/SKILL.md`;
- the executor's report.

The task's passages I read as the handoff carries them word for word; `task-frozen.md` itself I did not open.

## Searches not found or unclear

- The pack's archived page (`web.archive.org` copy of opengameart.org/content/lpc-bears-deer-lions-and-more): not fetched; the tool refuses that site. So the local sheet's bytes are not compared with the pack's download, and the match rests on the fact and the directory's contents (note 1).
- Which slice of the plan updates the credit line of the pack "[LPC] bears, deer, lions and more" for the fox (`credits.ts:77`, `:84`): unclear from what this handoff gives me (Minor 3; question to the orchestrator).
- StrykerJS made no mutant in the fox's data rows (0 mutants); why it skips these object literals was not investigated.
