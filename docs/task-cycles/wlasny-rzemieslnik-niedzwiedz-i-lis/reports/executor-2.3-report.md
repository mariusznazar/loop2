# Report: executor-2.3, slice 2.3 (the chosen bear and fox stand in the game)

## Status

done with concerns. The concerns:

- To do 9 of the task says a beaten creature lies on the last image of a discovery or of a solved
  map. The game does not do that: after the fall the creature is gone, for the unchanged wolf as
  for the bear. No code or data changed here.
- The bear's running off was not seen in the running game.

## Files and commit

Commit `1716f864` "feat: :sparkles: put the chosen bear and fox into the game" (author address
the author's address), on `task/wlasny-rzemieslnik-niedzwiedz-i-lis`, not pushed. 39 files, 8 lines
added, 58 removed.

- `assets/sprites/bear-{idle,run,bite,death}.png`, `fox-{idle,run,bite,death}.png`: bytes of
  variants bear 2 and fox 1 (binary).
- `assets/sprite-variants/creatures/**`: 30 files removed (both `bear/` and `fox/`, whole).
  `assets/sprite-variants/README.md` stays.
- `guidelines/styleguide-browser-view.md`: +8 -4. Row 9 and the craftsman, bear and fox of the game
  in the section on the style of the mage and of the wolf; the bending point; the creature point
  without "no pixel is drawn in".

## Checks

| Command | Result |
|---|---|
| the slice's `for m in idle run bite death; do test ... && echo same $m; done` | four lines `same idle/run/bite/death` |
| `git ls-files assets/sprite-variants` | `assets/sprite-variants/README.md` alone |
| `node --test --test-concurrency=3 tests/view/scene-picture.test.mjs` | exit 0, 83 pass |
| same, `tests/view/scene-timeline-effects.test.mjs` | exit 0, 33 pass |
| same, `tests/view/drawings-list.test.mjs` | exit 0, 15 pass |
| `python -B test_sprite_file_content.py` in `tests/invariants` | OK, 4 tests |
| `node scripts/drawings.mjs --build-only` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 (after the styleguide edit) |

Also run (tests near the files touched): `tests/view/icons.test.mjs` 51 pass,
`tests/view/scene-pictures.test.mjs` 8 pass, `tests/drawing-variants.test.mjs` 18 pass,
`tests/craftsman-sprites.test.mjs` 7 pass, `tests/mage-sprites.test.mjs` 33 pass,
`tests/invariants/test_application_build_drawings.py` OK, 9 tests. All exit 0.

The product's gate (`npm test` with no file) was not run, as the handoff says. No new test: the
slice changes pictures and prose.

No check command ran longer than 15 minutes.

## Own-work check

Requirement judged most likely unmet: To do 9, "leżą pokonani na ostatnim obrazie odkrycia albo
rozwiązania mapy". Check: a bear and a wolf beaten in a fight that yields a loot discovery, the
scene left standing at the discovery, shot 9 s after the start at both scene sizes. It showed the
character and the plaques, no creature, for both. `tests/view/scene-timeline-effects.test.mjs:469`
expects no creature either after a defeat in a solved map. So the code and that test say "gone",
D-316 says "falls where it stood and is gone", and the task's sentence says "lies". This is not
caused by this slice. I did not check it on the base in a working copy; the scene's code and data
are not in this diff.

## Walk

The change alters behaviour a player sees: the bear and the fox in the scene.

Where: Windows 11, Playwright CLI headless Chromium, `npm run local` over HTTPS at
`https://127.0.0.1:60508` (second start `:61832`). Page 1280 x 720 (scene 672 x 304) and page
360 x 740 (scene 336 x 152). The 360 px page was made by resizing, with no touch and not with the
phone config. States were composed (`reports/executor-2.3-compose.mjs`: solved maps, craftsman
made known, spear or hide shield, a program rule, discoveries and hints carried from after the
fight) and sent by the ordinary save request. Maps: Las — matecznik (bear), Las — jar (fox),
Las — głębiej (wolf).

| Case | By what | Verdict |
|---|---|---|
| bear 2 and fox 1 run in, at both sizes | screen, shots of the scene | passed |
| they bite in a loop, feet on the ground line, gap to the character, nothing cut | screen, shots | passed |
| bear falls in its death sheet and lies, then is gone | screen, continuous shots at 1280, timed shots at 360 | passed |
| fox falls and lies, then is gone | the same | passed |
| fox runs off to the right edge | screen, shots at both sizes | passed |
| bear runs off to the right edge | screen | unchecked: no composed fight let the character outlive the bear without beating it |
| they stand idle beside the character after its death | screen, shots | passed |
| wolf: run in, bite, fall, run off, idle | screen, shots at both sizes | passed, stands as expected |
| beaten creature lies on the last image of a discovery | screen | fell wrong against To do 9 (above), not corrected: outside the slice |
| beaten creature lies on the last image of a solved map | screen | unchecked: not composed; the unit test expects it gone |
| creature standing where a map is solved in the minutes of a combat | screen | unchecked: not composed |
| scene drawn by the graphics card | renderer name from the canvas | passed: NVIDIA RTX 3070 Ti through D3D11, no still picture (bear and fox, 1280 px) |
| side observation | screen | nothing else |

What I did not check: the cases marked above; a mage beside the bear and fox (the craftsman stood in
every state); reduced motion; a creature standing on the character's left at the right edge; the
timed shot series were taken without the card setting, only the two card shots with it; the
chronicle was not saved. Console: no error line (the walk scripts collected none; the card run
reported 0 errors).

Night: no map with night has reached this branch (no night in `src/browser/sim/data/`), so nothing
was checked at night.

Left to later slices: README, credits and their tests (slice 4); comments of
`src/browser/sim/data/scene.ts` (slice 5).

## Screenshots

Pushed to `mariusznazar/screenshots`, branch `loop2/wlasny-rzemieslnik-niedzwiedz-i-lis`, commit
`fe740a0e1bb359a4eebe4985c2c1f7f3b24c0b11`. They show only game content.

- ![Bear biting the craftsman, 1280 px](https://github.com/mariusznazar/screenshots/blob/fe740a0e1bb359a4eebe4985c2c1f7f3b24c0b11/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.3-bear-1280.png?raw=true)
- ![Fox biting the craftsman, 1280 px](https://github.com/mariusznazar/screenshots/blob/fe740a0e1bb359a4eebe4985c2c1f7f3b24c0b11/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.3-fox-1280.png?raw=true)
- ![Bear, 360 px](https://github.com/mariusznazar/screenshots/blob/fe740a0e1bb359a4eebe4985c2c1f7f3b24c0b11/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.3-bear-360.png?raw=true)
- ![Fox, 360 px](https://github.com/mariusznazar/screenshots/blob/fe740a0e1bb359a4eebe4985c2c1f7f3b24c0b11/loop2/wlasny-rzemieslnik-niedzwiedz-i-lis/slice-2.3-fox-360.png?raw=true)

## Reaches beyond the dispatch

- `task.md` lines 70-200 (wider than the named ranges), to read them in one go.
- `src/browser/view/scene-timeline.ts`, `scene-fight.ts`, `tests/view/scene-timeline-effects.test.mjs:455-495`,
  D-322: why a beaten creature was not on the discovery image.
- `src/browser/sim/` (game, combat, types, maps, creatures, items): to compose the walk's states.
- `assets/sprites/craftsman-bend.png` and `mage-bend.png`, looked at: the bending point says both
  first frames are a full bend, and they are.

## Working copies

- `.runs/executor-2.3/` under the task's worktree (walk scripts, composed states, shots, and the
  clone of the screenshots repository): removed, twice (walk and card check).
- `.playwright-cli/` in the worktree's root: removed.
- Both local starts stopped with `npm run local:stop`, browsers closed.
- Kept: `reports/executor-2.3-compose.mjs` (run from the root after `npm run build`; writes into
  `.runs/executor-2.3/`, which has to exist; a third argument keeps the discoveries).

## Other places that state what changed

Searched: `sprite-variants/creatures`, `creatures/(bear|fox)`, "no pixel is drawn" and its Polish
wording, the bending point's wording, "wzorem są", "w stylu maga/wilka".

- Changed: the three places in `guidelines/styleguide-browser-view.md`.
- Only named, outside this slice: the comments of `src/browser/sim/data/scene.ts` (`SceneCreatureSheets`
  and `SCENE_FIGHT`: the bear's and fox's frames are of their pack, the fox's death turned upside
  down; the craftsman's bend sheet is of the pack's base character) — slice 5; README, the in-game
  credits and `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` — slice 4.
- `tests/drawing-variants.test.mjs` uses `creatures/bear/b-1` as a made-up fixture; nothing to change.

No code was taken over.

## Choices

- The bending point names "the gathering character" with "the mage and the craftsman", in place of
  the mage alone. Rejected: a second sentence for the craftsman. Cost if wrong: one line of prose.
- Row 9 is written as two sentences in the style section, with `Decision: none` left as it was.

## Unread material

`.the-way/product-guidelines/styleguide/SKILL.md` and `orchestrated_mode.md` read whole.
`guidelines/styleguide-browser-view.md`: lines 1-881, 1615-1693 and 1838-1881 read, the rest not.
`foundations/decisions.md`: D-273, D-601, D-316 read whole; D-322 in part (a reach).
Foundation entries rows 1, 3 and 4: read as the handoff quotes them; the entries D-271, D-640 and
D-415 themselves were not opened.

## Searches not found or unclear

- The handoff gives the same path twice as "else" for the method file.
- `loop2-play` does not say how to reach a fight with a given creature; its composing script covers
  one map with no creature.
