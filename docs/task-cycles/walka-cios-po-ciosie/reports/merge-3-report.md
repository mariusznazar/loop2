# Report - merge 3 of `main` (the landscapes, PR 258)

- **Status:** done.
- **Commit:** 58b52c62, a merge of 9acbd393 (ours) and 7f8cd661 (`origin/main`). Not pushed.
- **Numbers:** no decision number was taken twice; D-830 to D-835 are untouched.

## Conflicts and their resolution

| File | Resolution |
|---|---|
| `README.md`, point 2 on the graphics | Ours (the fight's pictures; dust "of a miss" only), with main's colours of the dust and its closing sentences on the landscapes. |
| `foundations/decisions.md`, D-271 | Main's light beige dust in a dark brown rim, without "which the cloud of a scuffle is too"; main's shorter *violates*. |
| `foundations/decisions.md`, D-317, binding sentence | Ours: "a turn of a fight", no scuffle. |
| `foundations/decisions.md`, D-317, *Verification* | Both: our run of a creature and flashes; main's weather under reduced motion, now held by a test, so its pairs of examples went. |
| `src/browser/drawings/drawing-unit.ts` | Main's `Instant = MapScene & ...`, our "or a clip" in the comment. |
| `src/browser/drawings/drawings-list.ts` | Our type with main's `time` and `weather` of a map. |
| `src/browser/sim/data/scene.ts`, comment on the dust | Main's colours, our "missed gathering" alone. |
| `src/browser/view/scene-memory.ts`, `scene-timeline.ts` | Ours (imports; the types live in `scene-thing.ts`). |
| `src/browser/view/stage-things.ts` | Our comment, with main's "ground" for "snow". |
| `tests/view/icons.test.mjs` | Ours: main's list and `held-weapons.png`. |
| `tests/view/layout-rules.mjs` | Main's new measure of the leftmost figure, with our `SCENE_FIGHT.metGap`: it is about a met archetype, and our `gap` is that of a fight. |
| `tests/view/scene-pictures.test.mjs` | Our comment on the common set, main's on the game's set. |

Outside the conflicts, two corrections of what git joined by itself:

- `src/browser/view/scene-thing.ts`: a flame lights "the ground", as main changed it in the file we had moved it from.
- `tests/view/scene-pictures.test.mjs`: git had put `...MARSH_OWN` twice into `GAME_SET`; once now, as on both sides.

**Dropped:** only main's words about the cloud of the scuffle (README, D-271, D-317, `scene.ts`). The cloud stays removed.

## Walk

Headless Chromium of Playwright CLI on ANGLE (NVIDIA GeForce RTX 3070 Ti, Direct3D11), `npm run local`, 1280 x 720 and 360 x 740 with touch, 13 GB free before it. The clock was held, a frame every 120 ms, pace 1x, the mage against a wolf in composed states. No error in the console.

| Map | Light | Verdict, computer and 360 px |
|---|---|---|
| „Las — wataha III” | night, clear | readable |
| „Las — wyręb” | noon, light snow | readable |
| „Zbocze — grań III” (added: night with a blizzard) | night, blizzard | readable; the flakes cover no figure or spell |

Four fights on each: ember, spark, kick; frost, spark, kick; gale, spark, gust; stick and bandage. Seen: the bite, the hurt, lost turns, the dodge, the fall, fire on the back, ice at the feet, the stars of the stun, the creature running off after the gust, and the camera coming closer and going back.

- **Weakest, not changed:** on „wataha III” the lilac stars of the stun stand in front of the pale bones, and at 360 px they are faint there. The sitting wolf still says it has lost its turn. The stick is a thin line at 360 px on every map, by day too; the swing tells the blow.
- **Not looked at:** the bear and the fox, the craftsman, the other weapons, live motion, reduced motion, the new dust of a failed gathering in the game, the drawings page.
- Pictures: `reports/merge-3-walk/` (`ph-*` at 360 px; `s1`, `c-*`, `day`, `bliz` on the computer). Not pushed to the screenshots repository. Console: `.runs/checks/walka-merge-3-console*.txt`.

## Slice 29

- `README.md` is done: it says "a miss" only, and names the fight's pictures.
- In both copies of `loop2-scene-art` the untrue passage on `CREATURE_FIGURES` now stands at line 314. Main added the section "Landscapes, light and weather" and speaks of "the ground"; keep both.
- In the styleguide `scene-timeline.ts` stands at lines 178 and 1861, the layers of the scene at 1870, the met archetype at 1872. Main changed only the passage on the drawings page.
- Nothing else of its *Goal* changes.

## Checks

| Command | Exit code |
|---|---|
| `npm run typecheck`, `npm run build` | 0, 0 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | 0, 6363 pass |
| `heavy.py -- npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| prettier `--check` and eslint on every `.ts`, `.tsx` and `.mjs` file the merge changes | 0, 0 |

The big run read the files as committed. `node --test tests/scene-stills.test.mjs`, which main changed and the listed patterns leave out: 0, 12 pass. Not run: the full gate (forbidden).

## Working copies

`.runs/merge-3/` and `.playwright-cli/` removed; the game and the browser are stopped.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 868 to 1600 and 1697 to 1848 not read.
- `guidelines/coding-*.md`, `task.md`, `spec.md`: not opened. `plan.md`: slice 29 whole, of the others the beginnings of some goals.
- `foundations/decisions.md`: the conflicts and main's changes, long lines cut.

## Searches not found or unclear

none
