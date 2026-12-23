# Report: executor of slice 29 — the stage draws figures, creatures, fire, props and effects

- **Status:** done with concerns (one file outside the *Change* was touched, see "Adaptation"; the foundation check has an error that was there before)
- **Commit:** 92ffb59b on `task/scena-na-three-js`, base f349cc7d

## Files

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/stage-things.ts` (new) | 229 | 0 |
| `src/browser/view/stage.ts` | 6 | 1 |
| `src/browser/view/stage-landscape.ts` (outside *Change*) | 11 | 10 |
| `guidelines/coding-browser-module.md` | 1 | 0 |

**Adaptation.** `stage-things.ts` needs the texture of a picture and the small shift that settles an edge, and both were private in `stage-landscape.ts`. I exported `textureOf` and `EDGE_SETTLED` there instead of writing a second copy. `textureOf` now takes the `href` of a sprite, since a thing of the timeline carries no `ScenePicture`; its two callers were changed with it, and the comment of `EDGE_SETTLED` was widened. The forest is drawn as before.

## Checks

Run on the final code, one at a time:

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view` | 0 |
| `npx prettier --check` over the four files | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/view/scene-timeline.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| beyond the section: `tests/invariants/test_browser_view_framework.py`, `tests/view/scene-host.test.mjs`, `tests/view/scene-host-failures.test.mjs`, `tests/invariants/test_cross_part_imports.py`, `tests/invariants/test_application_build_output.py` | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |

The one error of the foundation check is `tests/view/scene-frost-contrast.test.mjs:41: the quotation stands in no binding sentence of D-271`. The report of slice 27 measured the same error on its base; I did not measure it again on mine. This slice touches neither file.

Not run: the full gate and `progression`, which the handoff forbids. No test was written: the drawing side has no automatic test (D-554). No check ran over 15 minutes.

## Own-work check

The requirement most likely to fail was equal pixels at today's place. The check: the same saved state played in this build and in a build of 32172129, both at a held clock and under reduced motion, compared pixel for pixel wherever the old game draws a thing and not the forest. The tint and the frost of the old game were hidden, since the new scene does not draw them yet, and the badge was hidden in both.

| Size of the scene, density | Moments | Result |
| --- | --- | --- |
| 672 × 304, 1 | 25 | every opaque pixel of every thing equal, but 288 pixels of a stick under the glow, off by 1 of 255 |
| 336 × 152, 1 (phone layout, 360 × 740, touch) | 12 | the same: all equal, 72 pixels under the glow off by 1 |
| 672 × 304, 2 | 5 | all equal |
| 672 × 304, 1.25 | 5 | places and sizes agree by eye; single pixels are uneven in both games and not the same ones. The spec leaves this open |
| 672 × 304, 1, far scale *equal* (tried, then restored) | 7 | all equal, no tree over a thing |

- **Grey** of a dead character and of an extinguished fire: equal to what CSS gave, no pixel off.
- **Glow of Otulina:** the rows of both bands, for the standing and the lying box, counted against the list in the old stylesheet, are the same widths and heights. Every pixel of the glow in the picture is the ground mixed with the token's colour at 0.6 or 0.3.
- **In motion:** in 22 pictures of a walk, at 1× and 16×, the mage's run frame was found with each of its pixels exactly 2 × 2 pixels of the canvas, at a whole pixel, also at odd ones such as 407 and 421.

## The walk

Windows 11, Chrome through playwright-cli 0.1.22, local starts on `https://127.0.0.1`, made-up accounts at `example.test`. The states were made by playing the simulation in Node and sent by the ordinary save request.

- **Renderer**, from the game's own canvas, with the still picture absent, at both sizes: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Case | Verdict | What was seen |
| --- | --- | --- |
| Standing, mage and craftsman | right | equal to the old game |
| Walks both ways, both archetypes | right | run sheet, mirrored to the left, the glow goes along |
| A turn on the way (pace 16×, feeding the fire, then the bush) | right | turns between 950 and 1000 ms from the place it has reached |
| Bending at the sticks, the bush, the moss, and at fibre | right | faces the prop, equal to the old game; the craftsman at sticks and moss |
| „Wytwórz” | right | the character stays where it stood |
| Crafting the campfire | right | walks to the place of the fire |
| An action the scene does not know | not separately checked | „Wytwórz” and „Otul” go through the same default branch; no action unknown to the game can be saved |
| Fire: full, small, extinguished, going out in the picture | right | equal to the old game; the flame moves, the grey one stands |
| Flight of the icon and the dust of a miss | right | the plaque flies above the canvas; the dust stands at the sticks |
| Wolf, bear and fox running in and scuffling | right | from the right edge, then the cloud over the gap |
| Wolf and bear on the left of a mage at the right edge | right | mirrored; they pass behind the mage |
| Wolf falling, wolf running off | right | falls where it stood and is gone; runs to the right edge |
| Met craftsman | right | beside the mage, the two facing each other, runs off after „Wznów” |
| Death of the mage and of the craftsman, with the bear left standing | right | grey from the first frame, falls, lies |
| Glow at a walk, at the right edge, round a dead mage | right | under the character, over the bear's and the prop's layer |
| Player's pause | right | the whole scene grey, the figures with it |
| Loss of the context with things on the scene, then regain | right | the still picture while lost, then the same picture byte for byte |
| Held clock, two pictures 700 ms apart | right | equal byte for byte |
| Small size, 336 × 152 | right | the acts above except the pause, crafting, the turn and the wolf's end, which were seen at the large size only |
| Side observation | outside the slice | a gathering's icon lands where the mage stood, though the mage may walk away in the 300 ms; the place comes from the timeline, untouched here |

Nothing fell wrong, so nothing was corrected after the first run.

### What I did not check

- Another browser, card, system or a real phone.
- The fox on the left of the mage, and a met figure together with a creature.
- A completion: its things are the standing ones, and its specks belong to a later slice.
- Shimmer of a walking figure at a fractional density.
- Whether the first drawing of a picture causes a hitch: textures go to the card at first use. Not measured.
- Left to later slices: light, shadows, fog, tint, cold layer, frost, specks.

### Screenshots, looked at before the push

![One moment of a fight: the game at 32172129, the new scene, and one laid over the other](https://github.com/mariusznazar/screenshots/blob/92280fc868acfa18acb484509dd4a863e867cfea/loop2/scena-na-three-js/slice-29-overlay.png?raw=true)

![Gathering, an extinguished fire, a wolf at the right edge, the glow of Otulina](https://github.com/mariusznazar/screenshots/blob/92280fc868acfa18acb484509dd4a863e867cfea/loop2/scena-na-three-js/slice-29-acts.png?raw=true)

The badge is hidden in both, and the light is not drawn yet.

The saved console: `.runs/checks/slice-29-console.txt` and `slice-29-console-files.txt` (ignored by git). Its only line of the game is the `context-lost` I caused. The chronicle was not saved: no error of the game was seen.

The scripts of the comparison: `reports/executor-29-probe/`. `compose.mjs <root> <dir>` makes the states, `shoot.mjs` and `shootm.mjs` take the pictures, `cmp.py`, `glow.py` and `walk.py` compare. Their paths point at my removed directory.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| The glow is placed under the last thing drawn from a character's sheet | a mark in the timeline of which thing is the character, which is outside the *Change* | a later thing drawn from such a sheet after the character would take the glow |
| What reaches below line 136 (bear, fox, dust) stands in the plane of the characters | its own nearer line | none in the picture; it matters for the light of Slice 30, where feet and not the sheet's edge should count |
| One shader with a value for grey | a second shader for grey | a second one would compile at the moment of a death |
| The glow as a small picture made from the tokens | two cards of solid colour | opacity is kept in 255 steps |
| Textures and materials made at first use | all at the opening | a possible hitch, see above |

**For Slices 30 and 31:** partly transparent pixels, which are the glow alone, are mixed in the canvas's own colour values, as CSS did. If the scene is first drawn into a buffer of linear light, the glow will look different unless that is handled. This follows from how the library mixes; I did not try it.

## Reaches beyond the dispatch

- `reports/executor-27-report.md`: named by the orchestrator's message.
- `scene-timeline.ts`, `scene-picture.ts`, `scene-sprite.ts`, `scene-look.ts`, `scene-depth.ts`, `scene-fight.ts`, `scene-moments.ts`, `scene-pictures.ts`, `scene-view.tsx`, `scene-actions.ts`, parts of `scene-memory.ts` and `scene-archetype.ts`, `src/browser/sim/data/scene.ts`: the description the stage draws from.
- `src/browser/run-screen.css` at 32172129 beyond the range given: the layers, the mirroring and the lying glow.
- Simulation files and test fixtures, in passages: to compose the states.
- Shader sources of three.js in `node_modules`: where the grey goes in.

## Working copies

- `.runs/executor-29/` with scripts and pictures: removed.
- `.runs/executor-29/base`, a worktree of 32172129 with a link to `node_modules`: the link removed first, then the worktree with `git worktree remove --force` and `git worktree prune`.
- `.runs/screenshots/` and `.playwright-cli/`: removed. Both starts and both browsers: ended. The trial was only read.
- `src/browser/view/scene-depth.ts` was changed for the trial of *equal* and restored; it has no difference from the base.

## Other places that state what changed

Searched the files git tracks, outside the submodule, for `stage-landscape`, `textureOf`, `scene-otulina` and the glow as `::before`. The table of `guidelines/coding-browser-module.md` got the new file. Named and not changed, outside my *Change*:

- `guidelines/styleguide-browser-view.md:1718`: says the glow is `::before` of the mage; it is now a card of the stage.
- `guidelines/styleguide-browser-view.md:1721`: gives its colour as `--scene-tint-warm`; the token read is `--scene-otulina-glow`, of the same value.
- `guidelines/styleguide-browser-view.md:1709`, `:152`, `:1725`: name `scene.tsx` and CSS animations of the scene, which no longer exist.

My change took no code over: the two shared parts are imported.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 105–181 and 1702–1743 and the headings, not the whole.
- The trial's `stage.ts`: only its first lines; nothing was taken from it.

## Searches not found or unclear

none
