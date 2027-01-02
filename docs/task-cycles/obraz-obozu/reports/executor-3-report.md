# executor-3 report — obraz-obozu, Slice 3

- **Status:** done with concerns
- **Commit:** `98815f93c` "feat: :sparkles: hold the numbers of the camp picture and its sitting pose in data" (base `d4e417c52`), not pushed.
- **Files:** `src/browser/sim/data/camp-scene.ts` (+157, new), `tests/sim/camp-scene-data.test.mjs` (+153, new).

## What the module gives
- `CAMP_PICTURE`: size, ground, fire (`full`, `low`, `lowMinutes`), chest, log, 16 places, `furtherRound`, `atChest`, `takesFromChest`, `closeUp`, `signs` (cell 0 = exclamation mark `stopped`, cell 1 = arrow `chosen`). A thing stands by the middle of its picture and its bottom line.
- `CAMP_SITTING`: a `DescribedMovement` of one image, outside `MOVEMENTS` and `PLAYS`.
- Types `CampPlace`, `TakesFromChest`.

## Concerns
- The sitting figure is only a little lower than the standing one. Measured top row of the filled pixels, no dress, standing/sitting: mage 35/38, cook 31/34, craftsman 35/40. It may read as a squat; for the reading of the pictures in Slice 9. Picture: `a picture of the check (not kept in the record), executor 3 sitting` (all three, both facings; sword, spear, club, pickaxe, iron pickaxe; in cap, leather tunic and leggings).
- The seated mage ends one row above the ground in that outfit (lowest filled row 62, not 63). The box of the mage's upright torso reaches row 38 of its cell, which only the starting robe (`mage-start-torso-parts.png`) fills; the bare body ends at 31. It is existing figure geometry, not changed here.

## Checks
- Test written first, against an empty stub of the module: `node scripts/build.mjs && node --test tests/sim/camp-scene-data.test.mjs` → exit 1, 5 of 6 failed (four on assertions; the weapon test stopped on a TypeError, the stub having no image). The test "every action of a camp program has a movement that repeats" passed at once: the movements already repeat, and it holds that for later.
- The weapon test was also seen failing on an assertion with the module filled and the weapon ahead of the hand (pickaxe below the ground for all three, over the mage's face); passes with the pickaxe's own pose.
- Same command on the final code → exit 0, 6 of 6.
- `python -B tests/invariants/test_simulation_isolation.py` → exit 0.
- `npm run typecheck` → exit 0.
- `npx prettier --write` on the two files → unchanged; `npx eslint` on them → exit 0.
- `node --test tests/sim/import-cycles.test.mjs` → exit 0 (not in *Checks*).
- `python -B .the-way/elements/common/foundation_check.py` → exit 1, 27 errors, all "the quotation stands in no binding sentence" in `tests/view/*.test.mjs` (camp-picture, character-screen, headquarters-screen, scene-picture, tutorial-picture, tutorial-skills-window, waiting-character). This slice changes none of those files and no foundation file, so they are on its base too; none names a file of the slice.
- No directory of tests and no full run.

## Own-work check
- Requirement most likely unmet: "the numbers as the plan gives them" for the 16 places and their facing. Check: a one-off script compared the 16 `(x, y, faces)` of the handoff with the module → 16 and 16, equal.
- Second: "cross neither the face nor the ground", "the seat on the ground". Checked by the weapon test (every weapon and both pickaxes, four outfits, three figures) and by looking at a rendering; findings under Concerns.
- Not held by a test, on purpose: positions of fire, chest and log, `lowMinutes` 60, the walk's times, close-up and sign numbers. The behaviour that depends on them is in the view of a later slice; D-1690's "a small one through the last 60 minutes" should be held there.

## Walk
The change alters no behaviour a user sees: nothing imports the module yet.

## Choices (way rejected; cost if wrong)
- Name `CAMP_PICTURE` (rejected: `CAMP`, which both `data/scene.ts` and `data/camp.ts` export); a rename.
- `takesFromChest.lightCampfire: "bySkills"` (rejected: `true`, which is false for a character with „Czysty płomień”; leaving the key out, against "every action"). The view asks `campfireSticks` for it. `flintCampfire` and `lanternCampfire` are `true`; one word each to change.
- The log's picture is read from `SCENE_FED.backgrounds.wanderers[0].picture` (rejected: exporting `FED_LOG`, as `scene.ts` is outside *Change*).
- The ground picture is written as a new literal, since `scene-landscape.ts` holds only the file name.
- `closeUp` is the name for "the closer view"; signs hold `above` and `overMark` as the plan words them (arrow 8, or 8 + 13 over the mark). If the plan meant 13 as the total height, `overMark` is read wrongly by Slice 5 or later: the module's comment says "higher", i.e. added.
- Sitting weapon: `AT_SIDE`, sword `AHEAD`, pickaxe `UP_BEHIND` (iron one shifted 2 back). Rejected: hanging straight down or ahead, which reaches into the ground.
- `CAMP_SITTING` has `beatMs: 1000`, `repeats: true`; one image, so neither shows.
- The test imports `tests/view/figure-pixels.mjs` and `png-pixels.mjs` and the view's `scene-figure.js` from `tests/sim/`, the place *Change* gives.

## Reaches beyond the dispatch
- `tests/view/weapon-hand.test.mjs`, `figure-pixels.mjs`, `png-pixels.mjs`, `tests/view/doing-movements.test.mjs` (start): how a pose is checked.
- `src/browser/view/scene-figure.ts`, `scene-movement.ts`, `data/figures.ts` (parts): how a figure is placed and what is lacking.
- `data/movements-doings.ts` (parts), `movements-cooking.ts` (by search): the plays of the camp's actions.
- `data/scene-landscape.ts` (the forest's still), `data/scene.ts:325-425` (`SCENE_FED`).
- `src/browser/AGENTS.md`, since the work is in `src/browser/`.
- I printed the whole of `task.md`, beyond the passages *Read* names, before I had read `slice.md`, which says not to.

## Working copies
`.runs/executor-3/` held four scripts (`search.mjs`, `render.mjs`, `height.mjs`, `box.mjs`), one log and one picture; the directory is removed. The picture is kept as `a picture of the check (not kept in the record), executor 3 sitting`.

## Other places that state what changed
Searched the whole repository without `.the-way` for `16\s+places`, `camp-scene`, `sitting\s+pose`. Found only D-1690's sentence on the 16 places (true) and this slice's test. Named, not changed, all outside *Change*:
- `foundations/decisions.md`, D-1690, *Verification*: "No invariant and no test checks what the picture shows, where it stands, its sizes, its campfire, its characters and their movements and places". `tests/sim/camp-scene-data.test.mjs` now carries `decision: D-1690 "The picture has 16 places."` and checks the places of the data.
- `guidelines/coding-content-data.md`, table "Files of this kind": no row for `camp-scene.ts` (the table already lacks some data files, e.g. `item-groups.ts`).
- `.claude/skills/loop2-scene-art/SKILL.md` (both copies), section "Movements": does not say that the sitting pose is a described movement in `camp-scene.ts` outside `MOVEMENTS`.

## Unread material
`task.md` and the other *Read* files: none unread. `.claude/skills/loop2-scene-art/SKILL.md` read at lines 200-400, which holds the range given.

## Searches not found or unclear
- `FED_LOG`, which the plan names, is not exported by `data/scene.ts`; reached through `SCENE_FED`.
