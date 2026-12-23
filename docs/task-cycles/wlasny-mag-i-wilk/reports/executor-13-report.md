# Report — executor of slice 5 of plan-2.md (the view's numbers and credits fit the new drawings)

**Commit: `a41535c3`** (`a41535c3844c2be0d46a8a00e8daf5f8fde672d1`), `fix: :bug: fit the glow of Otulina and the credits to the new drawings`, on `task/wlasny-mag-i-wilk`, base `5761feb9`. The task's branch was not pushed.

- **Status:** done with concerns: the overlap of the lying dead mage and the standing wolf stays (below).

## Files changed (added / removed lines)

- `src/browser/sim/data/scene.ts` 62 / 29: new `SCENE_GLOWS` with the types `SceneGlowBox` and `SceneGlowBoxes`; comments
- `src/browser/view/scene-timeline.ts` 3 / 13: the one `GLOW` constant is gone, `glowOf` takes the drawing
- `src/browser/view/scene-picture.ts` 5 / 1: `drawing.mage.glow`
- `src/browser/view/credits.ts` 4 / 15: the wolf pack's entry and its mention in the comment
- `tests/view/scene-picture.test.mjs` 5 / 5, `tests/view/scene-archetype.test.mjs` 2 / 2: comments only

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-timeline-moments.test.mjs` on the base | 1 | 24 pass, 2 fail (the mage's two glow tests), as announced |
| `npm test -- tests/view/icons.test.mjs` on the base | 1 | 47 pass, 4 fail (the credits), as announced |
| `npm test -- tests/view/scene-timeline-moments.test.mjs` | 0 | 26 / 26 |
| `npm test -- tests/view/icons.test.mjs` | 0 | 51 / 51 |
| `npm test -- tests/view/scene-timeline.test.mjs` | 0 | 31 / 31 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 / 83 |
| `npm test -- tests/view/scene-timeline-effects.test.mjs` | 0 | 33 / 33 |
| `npm test -- tests/view/scene-archetype.test.mjs` | 0 | 8 / 8 |
| `npm run typecheck` | 0 | clean |
| `npx --no-install eslint` on the four source files; `prettier --write` on all six | 0 | clean, nothing rewritten |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 | 2 / 2 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| the slice's `rg` for `Wolf Animation`, `LPC Wolf`, `mage of Pixel Crawler` | — | no match outside `.the-way` and `foundations` |

The `eslint`, size and `rg` runs came before a last edit of one comment in `scene.ts`; the tests and the typecheck ran after the edit script but also before that one comment. The walk built the game from the committed text. Not run: the full suite (handoff).

## Own-work check

Requirement most likely unmet: the glow stands around the character that is drawn, each character with its own box. Check 1: the opaque box of every frame of the mage's and craftsman's sheets against the boxes. Mage idle columns 21–42, rows 30–63; last death frame columns 15–54; its boxes leave 13 px at each side. Check 2: in the browser, the same instant of a death with and without Otulina, pixel difference (mage): at the sticks the changed pixels span scene columns 44–109 (box from 42 + 2, width 66), at the right edge 271–335.

**One number of the plan read against the drawing:** the craftsman's boxes, unchanged by order, do not fit its own figure the way the mage's do: standing 7–57 round a figure in columns 25–39, lying 9–76 round 27–57, about 18 px at each side where the mage has 13. They are centred, so nothing looks wrong. The comment in `scene.ts` says what holds.

## The two things earlier work left

1. **Glow of the dead mage at the right edge passes the frame by one column:** judged harmless, nothing changed. The box is columns 271–336 of 0–335; the lost column is the outer end of the rim's ellipse, a few pixels of the faint rim, and no edge or cut shows in the scene at either size. The plan's numbers and the test fix it.
2. **The lying dead mage's hat covers the tip of the wolf's muzzle:** left, no number of the mage's data cures it. The death sheet spans columns 13–55, mirrored at the right edge 8–50. The wolf's place comes from `SCENE_FIGHT.mageFigure` and `gap`, which also place the wolf beside the living mage and the craftsman, and the met character. A box of the figure per archetype would still move the wolf beside the living mage. Moving the fallen figure needs a new offset in code and would move the glow from the expected columns. What would cure it: a place for the wolf that applies only beside a dead character (view code and new data), or another death drawing. Seen again here with the wolf on either side, at 1280 and 360 px. The lying craftsman's head also lies over the muzzle; its data did not change.

## Walk

Windows 11, Chromium of Playwright CLI (headless, no scrollbars), `npm run local` at `https://127.0.0.1:61266`, renderer `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, 1280×720 and 360×740. Free memory 12.8 and 14.3 GB at the checks before the first start; the later reopenings of the browser were not preceded by a new reading. States composed with `reports/executor-13-compose.mjs`, scenes captured under a held clock with `reports/executor-13-walk.py` (both were run from `.runs/executor-13/`, so their relative paths are written for that place). Verdicts of looks rest on my reading of contact sheets; the box columns of the dead mage rest on the pixel difference above.

| Case | By what | Verdict |
|---|---|---|
| Login card, „Autorzy grafiki”: no line of the wolf's pack, dust and bear lines stay, icon „wilk” stays | page text | pass |
| The same section logged in, both sizes | page text | pass |
| Glow, mage and craftsman, standing at the right edge and walking left to the sticks | scene, both sizes | pass: round the character |
| Glow, both, walking right | scene, 1280 | pass |
| Glow, both, in a fight at the right edge (facing left) | scene, both sizes | pass |
| Glow, both, in a fight at the sticks (facing right) | scene, 1280 | pass |
| Glow, both, falling and lying dead on either side | scene, both sizes | pass |
| Craftsman: place, line of feet, badge | scene | pass: same line as the mage, badge above the head |
| Craftsman and mage: camp band, cards in Siedziba; craftsman on Postać (header and equipment) | pages, 1280; band and cards also 360 | pass |
| Side observation | all | the overlap above; a tutorial or discovery window dims many captured frames, an effect of the composed state |

What I did not check: the glow of a character bending at the moss or the bush, or standing at the fire; walking right and a fight at the sticks at 360 px; Postać of the craftsman at 360 px (a discovery window covered it); the small picture on the tile of „Wyślij na wyprawę”; reduced motion; the night; the console of the per-case browser contexts.

To *Do* 6 (glow) and To do 8 (credits), taken over from earlier slices, are walked above. No requirement is left to a later slice.

## Screenshot

`![Mag (u góry) i rzemieślnik (u dołu) leżą martwi przy patykach i przy prawej krawędzi, z poświatą Otuliny wokół postaci; obok stoi wilk](https://github.com/mariusznazar/screenshots/blob/1d7b18ca6b6aa92cafb5ce228aba2dbae822261c/loop2/wlasny-mag-i-wilk/slice5-glow.png?raw=true)`

Four captures of the scene side by side; no account, address or name on them. Pushed to branch `loop2/wlasny-mag-i-wilk` of the screenshots repository (D-418, D-419).

## Choices

- The boxes stand in `SCENE_GLOWS`, a record by archetype beside `SCENE_MAGES`, not inside it: `scene-pictures.ts`, `stage-things.ts` and the drawings page take every value of an entry of `SCENE_MAGES` for a sheet. Cost if wrong: a second record to fill for a new archetype; `satisfies Record<ArchetypeId, …>` makes the compiler ask for it.
- `drawing.mage.glow` holds both boxes; the timeline picks by `lying`.
- `mageFigure` and the other numbers of To do 6 are untouched; the comments now call columns 20–44 the envelope that holds each character standing (the mage's run and bend frames reach columns 16–47).

## Reach beyond the dispatch

`.the-way/task-cycle/change/slice.md`; `reports/executor-12-report.md` and `executor-12-compose.mjs`; `scripts/mage-sprites.mjs` and `README.md` (how the mage's sheets are made); `scene-pictures.ts`, `stage-things.ts`, `drawings-list.ts` (who iterates `SCENE_MAGES`); the picture code of the scene-art skill (opaque boxes).

## Working copies

`.runs/executor-13/` (edit script, logs, bounds probe, states, frames), `.runs/screenshots/` and `.playwright-cli/`: removed. Kept: `reports/executor-13-compose.mjs`, `reports/executor-13-walk.py`. Browser closed, local start stopped. `.runs/local-start/` stays, as the play skill gives.

## Other places that state what changed

Searched the repository without `.the-way` for `LPC\s+Wolf`, `Wolf\s+Animation`, `Redshrike`, `Thompsonj`, `lpc-wolf`, `GLOW\.(standing|lying)`, `mage.s\s+figure`, `20\s+to\s+44`, `four\s+packs`, `czterech\s+paczek`, `white\s+beard`.

Changed: the places in `scene.ts`, `credits.ts` and the two tests' comments. `README.md` already says three packs.

Named only:
- `src/browser/view/stage-things.ts:40` (outside *Change*): the comment on the embers' light speaks of "a white beard at the fire"; the chosen mage's beard is dark (the styleguide's palette of the mage). The number it explains was not re-judged.
- `src/browser/view/scene-archetype.ts:5` and `scene-fight.ts:91` (outside *Change*): "the mage's figure" for `mageFigure`; it still holds as the envelope.
- `foundations/environment_facts.md:1344`: `lpc-wolf-licence` is already withdrawn.

## Unread material

`guidelines/styleguide-browser-view.md` (about 225 KB): read lines 1–105 (roles, first rules), 1562–1681 and 1785–1868 (the style of the mage and wolf, Siedziba, the screen of a map run); not the rest. `.claude/skills/loop2-play/SKILL.md`: the named ranges and "Show a screenshot to the human"; lines 470–500 among them. Task and plan: only the passages the handoff carries.

## Searches not found or unclear

- The cycle's browser walk with one Playwright CLI session: a second tab of the same context stalled after `page.clock.pauseAt` of the first, so each case needed its own browser context; the play skill's "Hold the clock" covers one case only.
