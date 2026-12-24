PASS ec174e92e94889313dc2b67f45a2d47f4bc38cd6

# Review of the whole change — ruchy-pozostalych-czynnosci

Range `b6d9a9f5..ec174e92`, 6 commits, 52 files. No blocking finding, 4 Minor findings within the task, none out of scope.

## Critical

None.

## Important

None.

## Minor

### M1. The new rule on sparks forbids two of the change's own movements

- **Place:** `.claude/skills/loop2-scene-art/SKILL.md:261` ("Sparks and flames in the hand change at most three times a second"), `guidelines/styleguide-browser-view.md`, the new point of "The screen of a map run" („iskry i płomienie w ręce zmieniają się najwyżej trzy razy na sekundę”); against `src/browser/sim/data/movements-doings.ts:355-375` and `:455-471`.
- **What is wrong:** the task asks that sparks and flames do not *flash* more than three times a second. The two texts say they do not *change* more than three times a second. „Skrzesaj — ognisko” swaps the picture without a spark and the one with it every 260 ms, 3.8 changes a second; „Skrzesaj” every 300 ms, 3.3 a second.
- **Why it matters:** the task itself is met, with 1.9 and 1.7 flashes a second, so the player loses nothing. The author of a later movement reads a limit that the present data break, and either slows a movement without need or takes the rule as not binding.
- **Fix:** say "flash" („błyskają”) in both texts.
- **Evidence:** the beats and images of the two movements: two images of one beat each, 2 × 260 ms and 2 × 300 ms a cycle.

### M2. The test of the held thing takes a copy under another name for a thing of its own

- **Place:** `tests/view/doing-movements.test.mjs`, "every action outside a fight and gathering has a held thing that no other of them has".
- **What is wrong:** the test compares the identifiers of the things alone. The same file compares movements by content, with the reason "a copy under another name is the same movement". An action that holds the hammer and the block of „Wytwórz” under new identifiers passes.
- **Why it matters:** the task's projected sentence of `scene-picture-coverage` speaks of "a picture for the scene that no other of them names". The game's data are right today: 30 things, 30 files. The gap is for a later action, for which this test is meant.
- **Fix:** compare the picture file of the thing, or its whole row, in place of the identifier.
- **Evidence:** `reports/review-whole-2-probe-copied-thing.mjs <built checkout of the head>`: „Napraw” holding copies of the hammer and the block, `doing-movements` and `scene-figure` pass, 34 of 34, exit 0. In this probe the old files stay unused, which `scene-pictures.test.mjs` would notice; a new action that brings no file leaves nothing unused.

### M3. At „Zapal” the branch burns before the hand comes to it

- **Place:** `src/browser/sim/data/movements-doings.ts:416-452`, `LIGHTS_BRANCH`; `burningBranch` in `things-doings.ts:65-74`.
- **What is wrong:** the task's table says the character brings the hand to the end of the branch and raises it lit. In the first image, 520 ms, the hand is still low and the branch already burns with the same flame as in the second.
- **Why it matters:** the lighting itself is not shown, only a raised torch. The action is still told: the first look without names read it as lighting a torch with high certainty, on both characters, so this does not block.
- **Fix:** an image of the branch with no flame, or leave it and name it in the request beside the author's note on „Zapal”.
- **Evidence:** my drawing of every image from the built head.

### M4. A comment names another stance than the code

- **Place:** `src/browser/sim/data/movements-doings.ts:354`, "on both knees over the hearth".
- **What is wrong:** the movement uses `KNEELING`, which `movement-legs.ts:17` describes as the far foot flat ahead and the near knee on the ground, so one knee.
- **Why it matters:** a comment that says what the code does not do. No effect in the game; the task asks only that the character kneels.

## What was judged, by the task

| Point | Result |
|---|---|
| 1. Movement and thing of 21 actions | Met; the list in the data is exactly the actions without `combat`, „Zbierz” and „Obchód” aside. Each differs from the others in stance, rhythm or thing. M3 is the one departure from the table's words. „Zapal — ognisko” holds the flame past the fingers and not over the palm, which the code explains |
| 2. File of its own, repeats, „Załóż” once in 900 ms, „Wyrzuć” 960 ms, still image | Met. In a fight the scene gets no doing, so „Załóż” there is unchanged |
| 3. Pictures | Met. 30 files, shapes differ. All that tells an action at the right edge ends at column 326 of 336; „Wyrzuć” there ends at 335, still inside |
| 4. Side | Met. The side is in the data of the place (`SCENE_FIRE.mageFaces`, `SCENE.rightEdgeFaces`), no list of names was added to the scene; a creature that attacks and a met archetype still come first |
| 5. Places and campfire | Unchanged |
| 6. Test | Met, with M2. The message names the action and the section of the skill |
| 7. Trial movement | Already gone on the base |
| 8. README, `PACK_OF_SPRITE` | Met, 30 of 30 |
| Faces | In no movement is the face covered in every image. The spyglass covers most of it in two images of five |

- **Foundation:** D-720 holds the three settlements and the projected paragraphs word for word, and the code does what they say. D-318 and D-373 changed only where the task gives. D-317 already covered these actions. `scene-picture-coverage` is written as a second sentence, so the movement of gathering is not lost. No invariant test was weakened; the invariant's new part has its two tests. D-870 to D-889 unused.
- **Changed tests:** the cases that gave up „Eksploruj” and „Zjedz” as standing actions changed because the task changes that behaviour, and the beat of standing and running is still tested, on waiting.
- **Trust boundary `assets/sprites/**`:** each new file holds `IHDR`, `IDAT`, `IEND` and no bytes after them; the test of the invariant passes.
- **Structure:** no function or file goes over the threshold on the base or on the head. The largest growth is the new `movements-doings.ts`, 850 lines of data; `movements-gathering.ts` fell from 345 to 323, its stances moved to `movement-legs.ts` rather than being repeated.
- **Reserved choice:** none.
- **Author's own-work check and walk:** the checks catch what they name; I repeated them with breaks of my own. The walk follows the task's cases and gives reasons for what it left. Its verdict on walking in place is the author's; I did not see it in motion.

## For the request

The second look without names was made on 35fbbad6. „Idź”, „Zapal — ognisko” and „Załóż” were changed after it, in ec174e92, so nobody who did not make them has read them in their final form. „Napraw” was read there as sharpening and was left. The acceptance criterion asks that a mixed-up pair be corrected or listed.

## Declined to judge

- The movements at night: the task gives them to task 3 where the landscapes are not on `main`.
- „Eksploruj”, „Idź” and „Wędruj” having close names: the names are not the change's.
- One row of pixels of the ring of stones, the shirt and, on the craftsman, the fire steel lies below the ground line: not seen as a fault at either size.
- The merge with the moved `origin/main`: comes after this review.

## Checks

All on ec174e92 unless said.

| Check | Result |
|---|---|
| `npm ci`, `npm run build` in a worktree of the head | 0, 0 |
| `node --test --test-concurrency=2` on doing-movements, gathering-movements, scene-timeline, scene-figure, scene-picture, scene-pictures, scene-memory, icons, drawings-list: 255 passed | 0 |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py`, head and base | 0, 0 |
| `python -B scripts/test.py tests/invariants/test_<x>.py`: sprite_file_content, cross_part_imports, simulation_isolation, simulation_type_check | 0 each |
| `npx eslint` on `src/browser/sim/data`, the three changed modules of the view and the new test | 0 |
| `python -B .the-way/elements/common/foundation_check.py` in the reviewed worktree | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py b6d9a9f5 ec174e92` | 0 |
| `git diff --check` on the range | 0 |
| Eight breaks of the built head, one at a time: wrong side at the edge; the place turning nobody in the drawing; the same in the memory; no row for the belt; „Naostrz” with no play; „Napraw” with the things of „Wytwórz”; „Idź” running on the way; „Załóż” repeating | the tests failed at each |
| The probe of M2 | passes where it should fail |
| Every image of the 21 movements drawn from the built data, mage and craftsman, with the reach of the figure and the seen part of the face measured | looked at all facing right, a third of them facing left; no missing part, no thing out of place |

Not run by me: the game in a browser and the drawings page, so motion, the badge over the head, the light and the reduced-motion setting in the page rest on the author's walk; `tests/browser`, `tests/balance`, `tests/sim`, the rest of `tests/quality` and the full gate, which is forbidden here and runs in CI. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/data/actions.ts`: the actions and their lengths, to compare with the test's list.
- D-319, D-320, D-540 in `foundations/decisions.md`: the walk, the badge and the figure, which the movements meet.

## Working copies

- `.runs/review-whole-2/head` and `.runs/review-whole-2/base`, worktrees of ec174e92 and b6d9a9f5: removed with `git worktree remove --force`, then `git worktree prune`.
- Remainder, since no `rm` is allowed, all in `.runs/review-whole-2/`: `index.md`, `probe.mjs`, `render.mjs`, `sheet-left-0.png`, `sheet-left-1.png`, `sheet-left-2.png`, `sheet-right-0.png`, `sheet-right-1.png`, `sheet-right-2.png`.
- `reports/review-whole-2-probe-copied-thing.mjs` is kept as the evidence of M2.

## Unread material

Of the 31 decisions the index lists in full I read 19 whole, and D-601 from those listed by heading. The index lists 441 more by heading; I read those headings.

- D-271 and D-349: the binding sentences and *Verification* whole, the end of the *Rationale* and *Rejected* not. D-445: not opened, only the sentence the task quotes. The other decisions of the section "Scene" that the index lists in full (among them D-315, D-322, D-550): not read, as the change does not alter what they hold.
- `guidelines/styleguide-browser-view.md`: read the drawings page, the style of the figures and the screen of a map run; the other sections not.
- `guidelines/testing.md`: read the rules from "Choosing the level" to the start of "Trust boundaries"; the levels, the rest of the boundaries and the recipes not.
- `guidelines/coding.md`: read but for its last examples and *Where in code*. `coding-content-data.md`, `coding-browser-module.md`, `src/browser/AGENTS.md` and the skill `loop2-scene-art`: whole.
- `foundations/part_map.md`: read `browser-view`, `simulation` and part of `build-tools`. In `foundations/invariants.md` only `scene-picture-coverage` and `sprite-credits` were read whole; the other invariants of the two parts were not.

## Searches not found or unclear

- The glossary has no entry for a described movement, a held thing or a prop; no sentence of the change is read wrongly for lack of one.
