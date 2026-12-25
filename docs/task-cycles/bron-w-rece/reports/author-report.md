# Author's report — bron-w-rece

## Status

`done`

Commit `366b6b90` on `task/bron-w-rece`, base `f8dab978`. No file of `assets/` changed. The saved game, the rules and the numbers of the game did not change.

## Files changed

- `.agents/skills/loop2-scene-art/SKILL.md` +32 −5
- `.claude/skills/loop2-scene-art/SKILL.md` +32 −5
- `foundations/decisions.md` +39 −22
- `foundations/invariants.md` +1 −1
- `foundations/part_map.md` +1 −0
- `guidelines/coding-content-data.md` +1 −0
- `guidelines/styleguide-browser-view.md` +4 −3
- `src/browser/drawings/drawing-unit.ts` +1 −1
- `src/browser/drawings/drawings-list.ts` +34 −8
- `src/browser/drawings/drawings-page.tsx` +27 −10
- `src/browser/drawings/movement-rows.ts` +14 −7
- `src/browser/sim/data/gear.ts` +12 −13
- `src/browser/sim/data/held-things.ts` +4 −2
- `src/browser/sim/data/movements-branches.ts` +15 −2
- `src/browser/sim/data/movements-doings.ts` +63 −15
- `src/browser/sim/data/movements-fight.ts` +76 −15
- `src/browser/sim/data/movements-gathering.ts` +25 −4
- `src/browser/sim/data/movements.ts` +30 −4
- `src/browser/sim/data/ready-hands.ts` +141 −0
- `src/browser/sim/data/scene.ts` +7 −7
- `src/browser/view/gear-lines.ts` +22 −9
- `src/browser/view/scene-fight-frame.ts` +7 −7
- `src/browser/view/scene-figure.ts` +101 −42
- `src/browser/view/scene-pictures.ts` +12 −5
- `src/browser/view/scene-turn-looks.ts` +19 −9
- `src/browser/view/standing-figure.tsx` +10 −7
- `src/browser/view/standing-strip.ts` +48 −13
- `src/browser/view/worn-layers.ts` +64 −24
- `tests/ready-hands.test.mjs` +92 −0
- `tests/view/branch-fight-movements.test.mjs` +1 −1
- `tests/view/character-screen.test.mjs` +1 −1
- `tests/view/doing-movements.test.mjs` +2 −2
- `tests/view/drawings-list.test.mjs` +6 −2
- `tests/view/drawings-page.test.mjs` +26 −10
- `tests/view/fight-movements.test.mjs` +3 −28
- `tests/view/figure-pixels.mjs` +121 −0
- `tests/view/hand-piece-words.test.mjs` +1 −1
- `tests/view/item-badges.test.mjs` +49 −9
- `tests/view/page-document.mjs` +8 −1
- `tests/view/scene-fight-clothes.test.mjs` +76 −0
- `tests/view/scene-fight-frame.test.mjs` +1 −1
- `tests/view/scene-figure.test.mjs` +33 −1
- `tests/view/scene-picture.test.mjs` +2 −2
- `tests/view/scene-pictures.test.mjs` +7 −5
- `tests/view/scene-turn-looks.test.mjs` +19 −4
- `tests/view/standing-figure.test.mjs` +60 −8
- `tests/view/weapon-hand.test.mjs` +146 −0
- `tests/view/world-goods.test.mjs` +9 −9
- `tests/view/worn-layers.test.mjs` +35 −2

## Checks

Commands ran from the root of the worktree. "queue" means through `python .runs/heavy/heavy.py --`.

- `node scripts/build.mjs --check` — exit 0; `node scripts/build.mjs` — exit 0.
- queue `node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs tests/browser/screen-acts.test.mjs tests/browser/end-window.test.mjs tests/scene-stills.test.mjs tests/drawing-variants.test.mjs tests/drawings-server.test.mjs "tests/view/*.test.mjs"` — exit 0, 4184 of 4184 pass. The later change moved two checks from `tests/view/weapon-hand.test.mjs` to `tests/ready-hands.test.mjs`; those two files ran again with `node --test` — exit 0, 10 of 10.
- queue `node --test --test-concurrency=2 "tests/view/*.test.mjs" tests/mage-sprites.test.mjs tests/craftsman-sprites.test.mjs "tests/sim/gear*.test.mjs"` — exit 0.
- queue, files of `unittest` loaded each from its own directory, as `scripts/test.py` does:
  - first run — exit 2: `tests/invariants/test_cross_part_imports.py` failed, since the new test in `tests/view` imported `scripts/mage-materials.mjs` and `scripts/mage-sprites.mjs`, which the part browser-view may not; corrected by moving these checks to the part build-tools. `tests/invariants/test_sprite_file_content.py` failed on a time limit: `npm run drawings -- --build-only` in a copy did not end within 300 s.
  - second run, after the correction — exit 0: `test_cross_part_imports`, `test_quality_invariants`, `test_function_and_file_size`, `test_node_test_selection`, `test_loop2_scene_art_skill`, `test_tracked_file_private_paths`, `test_node_script_rules`, `test_sprite_file_content`. The code that the timed-out test runs did not change between the two runs.
  - from the first run, exit 0 of the file: `test_browser_view_focus_outline`, `test_browser_view_framework`, `test_browser_view_token_values`, `test_simulation_isolation`, `test_simulation_type_check`, `test_application_build_drawings`, `test_application_build_output`.
- `node node_modules/eslint/bin/eslint.js src/browser tests/view` — exit 0; `node tests/quality/eslint-size-rules.mjs` — 0 over a threshold; Prettier `--check` on `src/browser`, `tests/view`, `tests/ready-hands.test.mjs` — clean.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors; `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- Seen failing, by breaking the built data one way at a time: a movement without `weaponHand`; an image of a free movement without `weapon` (two ways); a hand of a ready frame moved by 5 px; the hanging pose shifted by 12 px, which the tests name as "covers … pixels of the face" and "lies off the hand". Each made the test of that rule fail; the clean data passed.
- Characters without a weapon against the base: the layers of every image of every movement and of all 22 ready frames, both characters, six outfits, both directions, from a build of `f8dab978` and from this one — 4416 the same, 0 different. The numbers of the still image differ in two movements only: `putOn` 2→1 and `kick` 1→0.

**Not run:** the full gate `npm test` — the handoff forbids it here, and the CI run of the request is the gate. Its other parts (`tests/sim` outside `gear*`, `tests/balance`, `tests/deploy`, the account server, the containers) did not run. No balance measurement, since no rule or number changed.

**Long checks:** none ran longer than 15 minutes.

## Own-work check

The requirement and what shows it:

1. Weapon in the scene, in Siedziba, on Postać, in its header and on the tile of sending — the browser, below; it comes and goes with „Zdejmij” and with putting it back.
2. In every movement that leaves the near hand free — `weapon-hand.test.mjs`, the drawings page. „Szron” keeps the weapon too, so D-832 names no exception.
3. The fight — four new tests in `scene-fight-clothes.test.mjs`, the browser.
4. Never on the face or the beard, never below the ground, at least half seen in the still image, at the depth of its arm — `weapon-hand.test.mjs` and `ready-hands.test.mjs`, five weapons, four outfits, both characters. The task's exception, the last two frames of the dying craftsman, is the only one in the tests of the free movements and the ready frames. „Uderz” is not held to the half, since its still may not change.
5. The card — `item-badges.test.mjs`, the browser at both widths.
6. Five stills — see the choices.
7. The tests of point 7 — seen failing, above.
8. The drawings page — „Broń” beside „Ubranie”; both copies of the skill are byte for byte the same.
9. The foundation — below.

## Walk through the running product

Windows 11, Chromium of `playwright-cli`, headless, on the graphics card (WebGL renderer "ANGLE (NVIDIA GeForce RTX 3070 Ti …, D3D11)"), `npm run local` at `https://127.0.0.1:65014`, a made-up account at `example.test`, saved games composed by the game's own functions and sent by `PUT /api/saved-game`.

| # | Case | Verdict |
|---|---|---|
| 1 | Siedziba with four characters, four weapons: band and cards | right; weapon named in the state of each picture |
| 2 | Postać: the weapon taken off and put back | right; portrait, figure and band lost and regained the weapon at once, the other characters unchanged |
| 3 | Tile of „Wyślij na wyprawę” | right |
| 4 | Scene, exploring: the hand holds the spyglass, no weapon | right |
| 5 | Scene, running and standing, turned to the left | right, mirrored with the figure |
| 6 | Fight: kick, hits, readiness, with a weapon | right |
| 7 | Fight: the weapon breaks, no other | right; the hand empty in every later turn |
| 8 | Fight: the weapon breaks, two others in the backpack | right; empty until the next blow, which brings the next, and it stays |
| 9 | Fight: a spear thrown | right; it flies whole, then the hand is empty |
| 10 | Fight: spells between hits | right; the weapon stays |
| 11 | Death of the mage in a full dress and of the craftsman | right; the weapon falls with the figure, greyed |
| 12 | Reduced motion: the break and the death in a fight | right; one still image a turn, weapon as the turn says. The end window comes at once, without the frames of falling |
| 13 | „Wyposażenie” with weapon, 3 different pocket items, 5 worn things, 1280 px and 360 px | right; 9 badges in the right order, page 360 px wide with no side scroll, no badge over its column |
| 14 | The window of the tutorial | right; its mage has no weapon |
| 15 | Drawings page, five weapons, the starting clothes and two full outfits | right |
| 16 | A saved game of the version before the change | right as far as it goes: the format did not change, so each sent game is such a save, and its weapon was seen at once |
| 17 | Side observation: messages of the browser's console | 0 errors, 0 warnings in both layouts |

No case fell wrong. **What I did not check:** other browsers and a real phone; a scene without WebGL; the met archetype in the browser (the figure without gear is held by a test); „Załóż” of a weapon in a fight in the browser (held by a test); the third full outfit, with the fiber tunic, in the browser's pictures (held by the tests of all four outfits).

Errors outside the task's scope: none met beside the cut badge „Eksploruj” the task names.

## Choices

- **Carried question, the hand of the ready frames:** written into the data, `src/browser/sim/data/ready-hands.ts` — hand, depth and pose of each of the 22 frames of each character. `tests/ready-hands.test.mjs` compares each hand and depth with the materials the frames are made of. Rejected: written by the scripts that join the frames — no hand copying, but a generated file and changed scripts for 44 rows. Cost if wrong: moving the rows into a generated file.
- **Carried question, the form of the free hand:** each movement must say `weaponHand: "free" | "busy"` (the compiler and a test ask for it), and each image of a free movement gives `weapon`, how the weapon lies. Rejected: derived from the turn of the arm — the same arm hangs, holds and works, and the weapon then covers the face or misses the half in some images. Cost if wrong: poses to be written for each new image.
- **Weapon at „Szron” stays**, as the task's own rule prefers.
- **Stills:** „Kopnij” 1→0 and „Załóż” 2→1 show the shield better and still tell the action. „Kopnij w łapę”, „Szron” and „Załataj” stay: their other images do not show the action, or show the leggings no better. Picture `five-stills`.
- **Throw:** in the image of „Rzuć” that is its still, the thrown weapon now points down and back instead of up and back, so that at least half of it is seen. Its body pose and the drawing are the same. Rejected: another still — the others show no weapon drawn back.
- **D-930 is new.** The task puts row 2 into D-311, but with it D-311 is over the 600 words of an entry. The sentences about the gear moved out of D-311 whole, and D-311 points at D-930. Rejected: cutting other sentences of D-311, which this task does not own. Cost if wrong: one entry to join back.
- **Paragraphs of D-540 and D-832 split**, since the longer ones passed three sentences; the words are those of the task.
- **The checks of the ready frames stand in `build-tools`** and the part map lists the new file, since they read the materials with that part's scripts. Rejected: a dependency of browser-view on build-tools. No *Depends on* changed.
- **The weapon in `data-dress`** of a standing figure is told by its identifier, since the weapons share one file; without it a change of weapon would not redraw the figure.

## Foundation entries

- **D-540** (`projected`) — EN: the figure wears and wields what the character has on, and the weapon is in the hand in every movement that leaves the hand free. PL: postać nosi i trzyma to, co ma w wyposażeniu, a broń jest w ręce w każdym ruchu, który zostawia tę rękę wolną.
- **D-720** (`projected`) — EN: the wielded weapon is no prop of an action, and going has no prop. PL: noszona broń nie jest rekwizytem czynności, a „Idź” nie ma rekwizytu.
- **D-445** (`projected`) — EN: the figure on Postać shows all the scene shows, the weapon too. PL: postać na ekranie Postać pokazuje wszystko, co scena, także broń.
- **scene-picture-coverage** (`projected`) — EN: every weapon has a picture in the hand of its own. PL: każda broń ma w ręce własny obrazek.
- **D-832, spells** (`row 1`) — EN: a casting hand counts as free, so the weapon stays. PL: ręka rzucająca czar liczy się jako wolna, więc broń w niej zostaje.
- **D-832, break and throw** (`row 3`) — EN: the hand stays empty until another weapon comes into it. PL: ręka jest pusta, dopóki nie trafi do niej następna broń.
- **D-930, new** (`row 2`; that it is an entry of its own: `the cycle's`) — EN: the card of the gear names the weapon, the pockets and then what is worn, the worn things by name and place alone. PL: karta wyposażenia wymienia broń, kieszenie, a potem rzeczy noszone, te ostatnie samą nazwą i miejscem.
- **D-311** (`the cycle's`) — EN: the layout points at D-930 for the gear. PL: układ ekranu odsyła po wyposażenie do D-930.
- **D-711** (`the cycle's`, words of the task) — EN: the pictures of the weapons load with the layers of the figure. PL: obrazki broni ładują się razem z warstwami postaci.
- **D-457** (`the cycle's`, words of the task) — EN: before the first strike the card names no weapon, and says „nic” only with nothing else on. PL: do pierwszego ciosu karta nie wymienia broni, a „nic” pisze tylko wtedy, gdy postać nie ma na sobie nic innego.
- **Part map, build-tools** (`the cycle's`) — EN: the part holds the new test file. PL: część obejmuje nowy plik testów.
- **Row 4** went to the doc of `WeaponHand` in `src/browser/sim/data/movements.ts`, as the task says — EN: a hand that supports or works at a thing is busy, one that only rests is free. PL: ręka, która podtrzymuje rzecz albo przy niej pracuje, jest zajęta, a taka, która tylko spoczywa, jest wolna.

## Reaches beyond the dispatch

- `foundations/part_map.md`, one line, for the reason above.
- The first run of `npm run drawings` opened the page in the default browser of the computer, for that is what the script does; the checks themselves were headless.

## Working copies

All removed: `.runs/author/` of the worktree (scripts, composed saves, pictures, a copy of the base commit in `.runs/author/base/`), `.runs/screenshots/` (clone of the repository for screenshots) and `.playwright-cli/`. The local start and the server of the drawings page are stopped.

## Other places that state what changed

Searched: "nothing in its hands", "empty hands", "to the end of the turn", "main hand first", "holds nothing", "with „nic”", "D-311" beside the gear, the list of five places, "wears" beside the scene, in all tracked files but `.the-way`.

- Changed: the entries above; `guidelines/styleguide-browser-view.md` (drawings page, layers of the scene, „Idź”); `guidelines/coding-content-data.md` (row of `ready-hands.ts`); both copies of `loop2-scene-art/SKILL.md`; comments of `gear.ts`, `gear-lines.ts`, `scene.ts`, `scene-fight-frame.ts`, `drawing-unit.ts`; the title of a test in `branch-fight-movements.test.mjs`.
- Named and left, still true: `src/browser/view/scene-fight-frame.ts` "at the end of the blow the hand is empty"; `src/browser/sim/data/movements-branches.ts` on the empty hand after a throw; D-389, D-446 and D-550, which point at D-540.
- Code taken over: `tests/view/figure-pixels.mjs` took the reading of a layer's pixels from `fight-movements.test.mjs`, which now imports it. One near repeat stays: that test tells the face by its colours, while `faceOf` tells it by its place, for the mage's dark beard has the colours of its hair. The two are named here and not merged.

## Unread material

none

## Searches not found or unclear

none

## Problems

- I ran Prettier with `--write` over Markdown (`guidelines`, `foundations`, both directories of skills), which the repository does not format. It reformatted files out of scope. I checked that they held only that reformatting, restored them by path and made my edits again; none of it is in the commit.
- `tests/invariants/test_sprite_file_content.py` once met its limit of 300 s in `npm run drawings -- --build-only` and passed when run again. Cause not found; load of the computer is a guess.
- `Rzuć` without a weapon in the name on the drawings page is the movement with an empty hand, as before this change.

## Screenshots

Commit `f43d50d0aa691e81747ffe6262fbd77b874b17ca` of `mariusznazar/screenshots`, branch `loop2/bron-w-rece`. The words that embed them:

![Siedziba, computer layout: the band and the cards of four characters, each with its weapon](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/siedziba-computer.png?raw=true)

![Siedziba and Postać at 360 px](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/siedziba-i-postac-phone.png?raw=true)

![Postać, computer layout: the header portrait and the figure of the mage with the spear](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/postac-computer.png?raw=true)

![The tiles of „Wyślij na wyprawę”](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/wyslij-na-wyprawe.png?raw=true)

![The card „Wyposażenie” with a weapon, three pockets and five worn things](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/wyposazenie-computer.png?raw=true)

![The same card at 360 px](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/wyposazenie-phone.png?raw=true)

![The mage with the spear runs and stands in the scene](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/run-mage.png?raw=true)

![The craftsman in a full dress with the club runs and stands in the scene](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/run-craftsman.png?raw=true)

![The stick of the mage breaks; the hand stays empty through the next turns](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/fight-weapon-breaks-mage.png?raw=true)

![The stick of the craftsman breaks; the next comes in with the next blow and stays](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/fight-weapon-breaks-spare-craftsman.png?raw=true)

![The craftsman throws the spear; the hand stays empty](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/fight-spear-thrown-craftsman.png?raw=true)

![The mage casts with the knife of a fang in the hand](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/fight-spells-mage.png?raw=true)

![The mage dies with the spear](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/death-mage.png?raw=true)

![The craftsman dies with the club](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/death-craftsman.png?raw=true)

![Drawings page, reduced motion: every weapon on both characters in the starting clothes, one still image of each free movement, with „Załóż”, „Rzuć” and running and dying](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/every-weapon-start-dress.png?raw=true)

![The same in a full dress with the leather tunic](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/every-weapon-full-dress.png?raw=true)

![The five stills of point 6 in a full dress: „Kopnij” and „Załóż” with another image than before, „Kopnij w łapę”, „Szron” and „Załataj” left as they were](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/five-stills.png?raw=true)

![The window of the tutorial: its mage holds no weapon](https://github.com/mariusznazar/screenshots/blob/f43d50d0aa691e81747ffe6262fbd77b874b17ca/loop2/bron-w-rece/tutorial-window.png?raw=true)
