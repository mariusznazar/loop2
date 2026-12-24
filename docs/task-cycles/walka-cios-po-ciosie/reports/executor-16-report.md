# Report of the executor of slice 16: fourteen pixels between the two sides

**Status:** done with concerns

## Concerns for the orchestrator

1. **The fox's muzzle still meets the mushroom at places between the two places of the herb.** With the gap at 14 and the side rule kept, the muzzle (the 10 front columns of the fox) meets the mushroom when the character's frame begins at 158 to 180 (idle) or 156 to 181 (bite). These places lie between the herb's two places (187 and 150), where an attack can catch a walking character. At 187 and at 150 the muzzle is clear. No single gap meets this while the side rule stays and neither fighters nor prop move (D-318). To do 5 says the muzzle does not reach the mushroom when a fight starts at gathering the herb, so this is a remainder of that sentence that the choice 6 of the spec does not cover: the spec was written for one place of the herb.
2. **At the herb's second place (150) the body of the fox stands over the mushroom.** Only the muzzle is clear there. The plan's sentence "nor do those of the fox and the mushroom" holds only at 187, so my test asserts the muzzle at both places and the whole fox at the first one only. This narrows the plan's wording.
3. **A character lying dead at the far place of the fibre (-17) is cut by 2 columns (16 pixels), both archetypes.** The gap does not cause it, and moving the character is ruled out. My test asserts that the creature's frame lies inside the scene, not the character's.
4. **D-316 says the old side rule.** `foundations/decisions.md:13799` ("or on its left where the character stands at the right edge") and `:13815` ("or on its left at the right edge", in Verification). The creature now also stands on the left at both places of the berry bush (224, 256) and at the far place of the mushroom (225). Outside my *Change*; not edited.
5. **I ran `tests/view/*.test.mjs` outside the shared queue**, against the handoff's rule on larger batches. It ran about 3 minutes at concurrency 2, and I stopped it with TaskStop unfinished; it counts as no check. I then ran the scene and fight batch through the queue (below). No node process of this worktree was left running.

Probe for 1 to 3: `reports/executor-16-probe.mjs` (command in its head). Its output:

```
idle muzzle [[158,180],[237,260]] whole [[115,180],[237,275]]
bite muzzle [[156,181],[236,262]] whole [[114,181],[236,275]]
elementalMage lying at -17, leftmost column -2 pixels out 16
craftsman lying at -17, leftmost column -2 pixels out 16
```

The second range of each line (236 to 275) is away from the herb.

## Commits and files

- `94189e40` fix: keep fourteen pixels between the character and the creature in a fight
- `6a6b852f` test: expect the creature of a crossing fourteen pixels from the character

| File | + | - |
|---|---|---|
| `src/browser/sim/data/scene.ts` | 10 | 6 |
| `src/browser/view/scene-archetype.ts` | 8 | 8 |
| `tests/view/layout-rules.mjs` | 20 | 1 |
| `tests/view/scene-archetype.test.mjs` | 4 | 4 |
| `tests/view/scene-fight-places.test.mjs` (new) | 138 | 0 |
| `tests/view/scene-picture.test.mjs` | 23 | 14 |
| `tests/view/scene-props.test.mjs` | 6 | 29 |
| `tests/view/scene-round.test.mjs` | 3 | 3 |
| `tests/view/scene-timeline-effects.test.mjs` | 20 | 20 |

`scene-fight.ts` is in the plan's *Change* and needed no edit: `creaturePlace` reads the number from the data.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/scene-fight-places.test.mjs` (before the code) | 1 | 2 fail for the expected reason (wolf meets the lying mage at -17; fox muzzle on the mushroom at 187), 1 pass (met figure, which already held on the old code) |
| `npm run build` | 0 | outside the queue |
| `npm run typecheck` | 0 | outside the queue |
| `node --test --test-concurrency=2` on the slice's seven files (fight-places, props, archetype, timeline-effects, picture, timeline, depth) | 0 | 182 pass |
| `heavy.py -- node --test --test-concurrency=2 tests/view/scene-*.test.mjs tests/view/fight-*.test.mjs tests/view/creature-movements.test.mjs` | 0 | 654 pass, after the second commit |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx prettier --check` and `npx eslint` on changed files | first Prettier run warned on the new test file | formatted with `--write`; the test passed again |

- `scene-round.test.mjs` is outside the slice's *Checks* and *Change*. Two of its cases failed after the first commit (136 against 124, 118.5 against 106.5, the 12 px of the new gap), so I updated its literals.
- Not run: the full gate `npm test` (ruled out by the handoff), the other view, sim and browser tests, Stryker (the change in `sim` is data only).
- Expected values changed because the requirement changed (gap 14): the wolf's place (191 to 203 on the right, 228 to 216 on the left), the cloud, the run-in midpoints, the met figure behind the wolf (181 to 169, 94 to 106), and the side at the berry bush.
- No check ran longer than 15 minutes.

## Own-work check

The requirement most likely to fail was "the muzzle of the fox does not reach the mushroom in a fight at the herb". The probe over every column showed it fails between the two places of the herb (concern 1).

## Walk through the running product

The change alters what the player sees in a fight and after a death.

- **Where:** Windows 11, local game of `tests/browser/local-game.mjs` (HTTPS on 127.0.0.1), headless Chrome with `ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)`, read from the game's canvas. Computer layout 1280×720 and phone layout 360×740, scene 672×304 and 336×152, pace 1×, no scrolling to the side.
- **How the states were made:** the game's own simulation functions, the body's temperature and satiety held up to reach an attack, health set to 0.01 for the death cases, saved by the ordinary save request. The fight then started live after "Wznów".

| Case | By what | Verdict |
|---|---|---|
| Fight at the berry bush: creature on the left, gap to the character | screenshot of the scene, both layouts (wolf, paused, grey) | passes |
| Fight at the herb: fox muzzle clear of the mushroom | screenshot, both layouts (fox at 187, paused) | passes |
| Attack while gathering the mushroom | screenshot, both layouts | passes |
| After a death at the herb: hat and muzzle apart, fox clear of the mushroom | screenshot after closing the end window, both layouts | passes |
| After a death at the berry bush: lying mage clear of the wolf | the same | passes |
| Side observation | the same | the lying mage lies over the herb prop (it did before, the place does not change) |

**Not checked in the browser:** the bear, the craftsman as the character, a met archetype, the second places and the places between them (held by the tests and the probe only), the leap of a blow in motion, reduced motion. No requirement is left to a later slice. No error outside the task's scope beside concern 3.

**Screenshots** (public repository of D-418, branch `loop2/walka-cios-po-ciosie`, commit `be563cf4`, made-up account only, scene element only):

- `https://github.com/mariusznazar/screenshots/blob/be563cf478f8bf295da08becaaf467dc88aa2521/loop2/walka-cios-po-ciosie/slice16-herb-after-death-1280.png?raw=true`
- `https://github.com/mariusznazar/screenshots/blob/be563cf478f8bf295da08becaaf467dc88aa2521/loop2/walka-cios-po-ciosie/slice16-berry-after-death-1280.png?raw=true`
- `https://github.com/mariusznazar/screenshots/blob/be563cf478f8bf295da08becaaf467dc88aa2521/loop2/walka-cios-po-ciosie/slice16-berry-after-death-360.png?raw=true`

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| `SCENE_FIGHT.metGap: 2` for the met figure, also when it stands behind the creature | the creature's 14 px behind the creature | one expression; the figure would stand 12 px farther |
| `filledAt` moved from `scene-props.test.mjs` to `layout-rules.mjs` and shared with the new test | a second copy; `png-pixels.mjs`, which is outside *Change* | a move of one function |
| "Muzzle" in the test is the 10 front columns of the fox | the whole figure at both places, which cannot pass | the test's reach at 150 |
| The places the new test walks are every column from -17 to 275 | the named places only | test time about 2 s |

## Reaches beyond the dispatch

- `tests/view/scene-round.test.mjs`: failed after the change.
- `.claude/skills/loop2-play/SKILL.md:505-520, 645-670`: the graphics card check and the screenshot place.
- `foundations/decisions.md` D-418 (its first paragraph): where screenshots lie. D-1295's lines on the look of the scene, found by search.
- `tests/browser/known-game.mjs`, `tests/browser/local-game.mjs`, `tests/view/scene-timeline-fixture.mjs`, `src/browser/sim/types.ts` (body and combat types), `src/browser/sim/data/maps.ts` (attackers): to build the states of the walk.

## Working copies

`.runs/executor-16/` (probe, edit scripts, walk script, screenshots, clone of the screenshots repository) was removed whole. The databases of the local starts went with the test runs. No git worktree was made.

## Other places that state what changed

Searched with `rg -U` over tracked files for "on its left", "at the right edge the wolf/creature", "ten pixels", "creature's gap", "two pixels", "2 clear columns", and by `SCENE_FIGHT|creaturePlace|mageFigure|metFigure` in `src`, `tests`, `scripts`, `balance`.

- Changed: the comment of `SCENE_FIGHT`, the header and comments of `scene-archetype.ts`, the test names and comments in `scene-props.test.mjs`, `scene-picture.test.mjs`, `scene-archetype.test.mjs`, `scene-round.test.mjs` (outside *Change*), `scene-timeline-effects.test.mjs`.
- Only named, outside *Change*: D-316 at `foundations/decisions.md:13799` and `:13815`.
- Read and still true: `guidelines/styleguide-browser-view.md:1867`, D-835's "a fight at the berry bush seen with the part of the frame at its right edge", the Rationale of D-316.
- Repeat taken over: `filledAt`, merged as above.

## Unread material

- `guidelines/testing.md`: read lines 1-200 and 284-607; the table of trust boundaries (196-283) only up to its first rows.
- `guidelines/styleguide-browser-view.md` (not named by the dispatch, named by AGENTS.md for `browser-view`): searched only, not read.
- `.claude/skills/loop2-scene-art/SKILL.md`: not read; no picture, effect or movement changed.

## Searches not found or unclear

- The plan's "both frames lie inside the scene" does not say which frames; the character's frame at -17 cannot lie inside, so I read it as the creature's.
- The plan's fox-and-mushroom check does not say whether it covers the second place of the herb or the places between (concerns 1 and 2).
