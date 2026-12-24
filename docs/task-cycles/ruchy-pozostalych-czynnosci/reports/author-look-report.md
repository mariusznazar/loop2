# Report of the author after the look without names — ruchy-pozostalych-czynnosci

- **Status:** done
- **Commit:** 35fbbad6 on top of d2b6bc1b. Tree clean.
- **Files:** 9 changed and 3 new pictures `assets/sprites/held-*.png` (`held-hearth-ring`, `held-berry-bite`, `held-cord-ball`); `src/browser/sim/data/movements-doings.ts`, `things-doings.ts`; `tests/view/doing-movements.test.mjs`, `icons.test.mjs` (the list of pictures); `README.md` point 2 (the list of pictures). No foundation entry changed: D-720 names no single thing.

## 1. What changed, by finding

| Finding | Change |
|---|---|
| „Wytwórz” and „Napraw” swapped | „Wytwórz”: the block is a round log with bark and a cut end, the hammer falls onto it and chips fly. „Napraw”: a light cord in thick turns on a longer handle and a ball of cord in the winding hand, which goes round from the waist to over the brow, the cord running to the handle; it no longer looks like a knife on a stick |
| „Idź”: basket hides the legs | the basket is smaller (12 × 10 px instead of 15 × 12) and hangs from the bent arm at the waist, so the stepping feet show below it. The legs above the feet stay partly behind it |
| „Wytwórz — ognisko”: no stone seen | the stone is larger and lighter and is held before the chest; a second thing, the ring of stones already laid, lies at the far hand and grows when the stone is put down |
| „Załóż”: belt not recognised | the belt is larger, with a wide buckle and holes; first it hangs whole from the stretched hand, then goes round the waist, then is buckled |
| „Załóż”: ten of thirteen frames barely move | checked: it is the once-played movement standing on its last image. It lasts under a second, as the task and D-710 ask, and the frames are 200 ms apart. Left |
| „Skrzesaj” weak | the fire steel is lifted high before the stroke, the sparks are larger, the branch ends in a round wad of tinder. Still one flash in 600 ms |
| „Zjedz” too small | the character bends to the bowl, lifts a berry and tips the head back with the berry at the mouth |
| „Napraw” too small | see above; the whole arm and the head move now |
| „Odnów”: orb detached, things at the face | the palm lies on the orb and passes it from the waist to the brow and back; the handle stands further out, clear of the face; the orb is before the face in one image of four, and the character looks up at it |
| „Zapal — ognisko” read as a burning stick | the hand stays level over the hearth, the flame is larger and hangs with a gap over the empty hand, with no stick under it, and no longer lies on the face |
| „Załataj” read as a backpack | not asked for: the cloth is now a pale shirt with sleeves and a green patch |

**Left, for the request to list, with the reason:**

- „Zapal” (a thing) reads as lighting a torch without seeing that the fire comes from a spell: the task's table asks for a branch with a burning end, and that is what is seen.
- „Eksploruj”: the spyglass hides most of the craftsman's face while he looks. The task allows this for the spyglass.
- „Opatrz” and „Otul” both read as wrapping. The two were matched rightly and their movements differ; the table asks for both.
- „Eksploruj”, „Idź” and „Wędruj” have close names; their things are those of the table.
- „Idź — ognisko”: the bundle touches the brim of the mage's hat. It was read with high certainty.
- Whether the changed ones are now read rightly by someone else I cannot tell; the new frames are for that.

## 2. The look in the running game

Headless Chromium, ANGLE D3D11, NVIDIA GeForce RTX 3070 Ti; `npm run local`; composed states; clock moved in steps. I looked at rows of up to 9 frames over one pass of every movement.

| Case | Verdict |
|---|---|
| All 21 actions („Opatrz” with both dressings), mage, 336 × 152, a frame each 100 ms | right |
| The same, craftsman | right |
| The same, mage, 672 × 304, computer layout, a frame each 150 ms | right |
| The same, craftsman | right |
| Reduced motion, both, 336 × 152 | each stands on its named image with the things seen; the character does not move between two frames 200 ms apart, compared by pixels for all but the four at the campfire, whose fire burns beside |
| Drawings page, both, both sizes, both sides | right, no missing drawing |
| Console | no line `uncaught` or `scene-not-drawn` |

One movement was corrected on the way: the lower image of „Zapal — ognisko” had the flame on the mage's face. All sizes were captured after that correction, except the phone captures of the 20 other actions, which it does not touch.

## 3. The test

`doing-movements.test.mjs` now holds „every movement of an action outside a fight and gathering moves the figure by whole pixels” (D-711). Seen failing on a copy in `dist/` with half a pixel: „walkTo, image 1: up 0.5”. The test of the image under reduced motion now asks for every held thing, not every hand, since the belt goes from one hand to the other; seen failing with „Zjedz” standing on its first image: „eat: berryBite”.

## 4. Checks, all on 35fbbad6

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `tests/view/*` and forest-scene, drawings-server, mage-sprites, craftsman-sprites, png-check: 3656 passed, 379 s, through the queue | 0 |
| `tests/quality`: 113 passed, 258 s, through the queue | 0 |
| `tests/invariants`: sprite_file_content, cross_part_imports, simulation_isolation, simulation_type_check, node_script_rules, application_build_drawings, application_build_output, loop2_container_sprites | 0 each |
| eslint and prettier on the changed files | 0 |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors, 0 warnings |

Not run: the full gate (CI), `tests/browser/`, `tests/balance`, the other invariants, and `tests/sim`, which passed before this change; the change touches only movement data, pictures and tests of the view.

## 5. Recordings

Pushed to `mariusznazar/screenshots`, branch and directory `loop2/ruchy-pozostalych-czynnosci`, commit a93571b7b264f1a117a507bbc3b784df2b8a7e78. They replace those of the first report.

![Każda z czynności w ruchu, mag](https://github.com/mariusznazar/screenshots/blob/a93571b7b264f1a117a507bbc3b784df2b8a7e78/loop2/ruchy-pozostalych-czynnosci/mag-czynnosci.png?raw=true)

![Każda z czynności w ruchu, rzemieślnik](https://github.com/mariusznazar/screenshots/blob/a93571b7b264f1a117a507bbc3b784df2b8a7e78/loop2/ruchy-pozostalych-czynnosci/rzemieslnik-czynnosci.png?raw=true)

![Droga do prawego brzegu i chodzenie w miejscu](https://github.com/mariusznazar/screenshots/blob/a93571b7b264f1a117a507bbc3b784df2b8a7e78/loop2/ruchy-pozostalych-czynnosci/chodzenie-przy-brzegu.png?raw=true)

## 6. New frames without names

`.runs/author-frames-2/{a,b}/`: the ten changed actions, 13 frames each 200 ms and one strip, the same size and form as before. **Key, not for the one who looks:**

- a: a01 walkTo, a02 eat, a03 renew, a04 flintItem, a05 lightCampfire, a06 equip, a07 repair, a08 craft, a09 craftCampfire, a10 patch.
- b: b01 renew, b02 patch, b03 craftCampfire, b04 eat, b05 walkTo, b06 craft, b07 flintItem, b08 equip, b09 lightCampfire, b10 repair.

## 7. Working copies

All stood in `.runs/author/` of the worktree, the clone of the screenshots repository included, and in `.playwright-cli/`; both removed. The game, the drawings page and the browser are stopped. Left: `.runs/author-frames/`, `.runs/author-frames-2/`, `reports/author-evidence/look/` (scripts), `.runs/checks/author-console-2.txt`.

## Unread material

none

## Searches not found or unclear

none
