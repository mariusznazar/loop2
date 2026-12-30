# Report — executor of slice 18

**Status:** done with concerns

Concerns: the foundation check fails with 2 errors that the slice's base has too; the skill `loop2-scene-art` still lists the walks without „Idź — wędrowcy” (outside my *Change*).

## Commit

- `5cb5896e3cec12a4a1dc51397085b9ad998b357b` feat: hand a portion to the wanderers in the scene and walk to them

## Files (added / removed lines before the last comment rewrap)

`git show --stat 5cb5896e3` gives the final counts. Changed:

- `src/browser/sim/data/movements-doings.ts` (+3): plays of `feed` and `walkToWanderers`
- `src/browser/view/scene-actions.ts` (+1): `walkToWanderers` among the walks
- `src/browser/view/scene-gathering.ts`: `feed` in `USES_BACKPACK` and its comment
- `src/browser/view/stage-things.ts`: header names those fed (the Goal asks it)
- `guidelines/styleguide-browser-view.md` (1 line): the list of what stands names „pień z wędrowcami” (the Goal asks it)
- `tests/view/doing-movements.test.mjs`, `tests/view/scene-picture.test.mjs`: both actions in the hand-written lists
- `tests/view/layout-rules.mjs`: rule 9, the place of those fed with the character beside them
- `tests/view/scene-props.test.mjs` (outside *Change*): the made-up layout that shows rule 9 refuses, beside the same case of the furnace, whose helper it shares
- `tests/view/drawings-list.test.mjs` (outside *Change*): the label „Nakarm” in its hand-written list of rows; the test failed without it

`tests/view/action-coverage.test.mjs` needed no edit: it reads the data and holds no list. It failed first and passes now.

## The movement, chosen on the page of drawings

`feed` plays `feedFire`, the stoop of „Zasil”, with `berryBite` in the near hand, for every food.

- Looked at on `npm run drawings -- --build-only`, row „Nakarm”, all three figures, moving and under reduced motion: the portion is held in front, the character stoops and reaches, then comes up with an empty hand. The still image shows the portion on all three.
- Rejected: the bowl `bowl` in the same movement. The pose turns it a quarter and it did not show in any frame of the page.
- Rejected on reading the data, not looked at: `eat` (the character sits), `emptySack` (shakes a thing out above its head), `layHearth` (the far hand would keep the hearth ring), `ringBell` (walks on the spot).
- One prop for every food: D-720 lets only „Opatrz” and „Naostrz” differ by item.
- Cost if wrong: one line in `DOING_PLAYS` and one expected value in `doing-movements.test.mjs`. A berry cluster stands for soup and mushrooms too.

## Checks

- `npm run build`: exit 0
- Written first, run before the code: `node --test --test-concurrency=2 tests/view/doing-movements.test.mjs tests/view/action-coverage.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-props.test.mjs`: 105 pass, 8 fail, each on an assertion for `walkToWanderers`, `feed` or the place of those fed. After the code: 113 pass, 0 fail.
- `node --test --test-concurrency=2 tests/view/doing-movements.test.mjs tests/view/action-coverage.test.mjs`: exit 0, 11 pass
- Heavy queue, `scene-picture`, `cooking-scene`, `gathering-movements`, `scene-described-movement`, `scene-landscape`, `scene-furnace`, `scene-props`, `scene-fed`, `forest-variants`, `drawings-list`, `weapon-hand`, `scene-pictures` (all `tests/view/*.test.mjs`): 244 pass, 1 fail (`drawings-list`, „the names of the present data label the groups and their motions”, the missing label)
- After the label, heavy queue, `drawings-list`, `drawings-motion`, `drawings-page`, `drawings-unit`, `scene-movement`: 121 pass, 0 fail
- `python -B -m unittest tests.quality.test_function_and_file_size`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83` quote no binding sentence of D-466. Same 2 errors on the base `2ae1a741d`; not the slice's.
- `npx eslint src/browser tests/view` and `npx prettier --check` of the changed `.ts`/`.mjs`: clean (before the comment rewrap, after which only the build was run)
- Not run: `npm test` (forbidden here).

## Own-work check

Requirement most likely unmet: „Idź — wędrowcy” ends in place beside them. A walk goes to the right edge (D-318), so the arrival beside them depends on the next activity. A one-off script on a laid map walked from a tile without them, then arrived on their tile waiting, and again feeding: the character was at x 275 while walking and ended at x 144 facing right both times. No standing test was added; `scene-fed.test.mjs` holds the same return after „Eksploruj”.

I read the Goal's „ends in place beside them” with D-318 and D-720 („shown as „Idź — ognisko””): right edge during the walk, beside them once there. If it meant that the walk action itself leads to x 144, this is wrong.

## Walk

Left to slice 26, as the Goal gives it: the handing over, the walk to the wanderers, the bag at a feeding, reduced motion in the running game. No screenshot of the running game: no map holds those fed before slice 19. The looks above come from the drawings page only and none was kept for the human.

## Choices

- Both plays stand in `movements-doings.ts`: the size check passes, so `movements-cooking.ts` was not needed.
- Rule 9 takes the character as columns 16 to 47 of its frame (the widest standing figure, the cook's) and 34 rows, up to the right edge of those fed; far strips are left out, as for the furnace. `furnaceFaults` became `placeFaults`, shared by both rules.
- `walkToWanderers` uses the run sheet on the way and at the place, as the other walks.

## Other places that state what changed

Searched with `\s+` between words: „Idź — piec”, „Idź — ognisko” go, place of the furnace, out of the backpack, the furnace, the campfire, „piec, ognisko”.

- Changed: the styleguide list of what stands, the header of `stage-things.ts`, the comment of `USES_BACKPACK`.
- Named only, outside my *Change*: `.claude/skills/loop2-scene-art/SKILL.md:301-302` and its copy `.agents/skills/loop2-scene-art/SKILL.md:301-302` say „„Idź”, „Idź — ognisko” and „Idź — piec” go in the ordinary step”; „Idź — wędrowcy” belongs there.
- `guidelines/styleguide-browser-view.md:1321` already names „Idź — wędrowcy”; it holds now.
- Repeats taken over: none left apart.

## Reaches beyond the dispatch

- D-318 and D-1097 in `foundations/decisions.md`: where a walk and a feeding lead the character.
- `tests/view/scene-fed.test.mjs`, `scene-props.test.mjs`, `drawings-list.test.mjs`, `movements.ts`, `movements-branches.ts`, `held-things.ts`, `things-doings.ts`, `scene-movement.ts`, `stage-things.ts`: the poses, the held things and the tests of the changed behaviour.

## Working copies

- `.runs/executor-18/` held scripts, screenshots of the drawings page and logs: removed.
- `.runs/executor-18/base/`, a worktree of the base for the foundation check: removed with `git worktree remove --force`, then pruned.
- `dist/drawings/` is the product's own build output and stays.

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/task.md:58-64`: read as copied in the handoff.
- `guidelines/styleguide-browser-view.md`: only lines 1280-1330 and searches, not whole.
- `tests/view/scene-picture.test.mjs`: lines 1-140 and 470-640, the rest by search.
- `tests/view/cooking-scene.test.mjs`: first 80 lines.
- `.claude/skills/loop2-scene-art/SKILL.md`: lines 230-379.

## Searches not found or unclear

- „the bag shows as at „Zjedz”” in the Goal: found no bag of its own in the scene; I took it as `feed` counting among the actions that take from the backpack.
