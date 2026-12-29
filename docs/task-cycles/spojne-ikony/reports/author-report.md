# Author's report — spojne-ikony

**Status:** done with concerns (the concerns stand under "Concerns").

**Commits** on `task/spojne-ikony`, base 5bf7a58e5, not pushed:

- `d6e983fda` feat: replace the game's icons with its own coloured pixel drawings (the whole change)
- `f7a6c301d` test: drop a removed icon from an example of the identifier test

339 files, +2510 -3348. No uncommitted change.

## What was done

- To do 1: 91 own drawings in `assets/icons/`; plate of the kind in each action's data (`plate` in `src/browser/sim/data/actions.ts`); one component draws every icon and plate, `src/browser/view/controls/react-game-icon.tsx`, fed by `actionLook` of `src/browser/view/icon-look.ts`; sizes, outline, greying, plaque sizes and tokens as the task gives.
- To do 2 and 4: skill `loop2-scene-art`, section "Icons", and `reserved_icons.md` (three signs reserved without a drawing, four text grids), in both copies of the skill.
- To do 3: `tests/view/icons.test.mjs` stops one picture with two meanings; the invariant `icon-credits` and its test follow.
- To do 5: all in one change. To do 6: „Ugotuj w garnku” everywhere. To do 7: the fight task is not on `origin/main` (fetched again at the end, `origin/main` equals the base), so `kickPaw` has its drawing on the combat plate and the three signs are reserved.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/view/*.test.mjs` and the 32 changed files of `tests/sim/`, on the final view code | 0 | 5299 pass, 0 fail |
| the same batch, first run | 1 | 95 fail of 5295: old names, sizes and D- quotes in tests; adapted |
| those affected files, second and third run | 1 | 2 fail, then 1 fail (own new test); mended |
| `node --test tests/balance/overlay.test.mjs` | 0 | 7 pass |
| `node --test tests/sim/content-identifiers.test.mjs` with the three icon tests | 0 | 58 pass |
| `npm test -- <file>` for every `tests/quality/test_*.py` | 0 | all files pass |
| `npm test -- <file>` for `test_loop2_scene_art_skill`, `test_icon_file_content`, `test_browser_view_token_values`, `test_design_token_contrast`, `test_design_token_sources`, `test_application_build_kitchen_sink`, `test_application_build_output`, `test_browser_view_focus_outline`, `test_browser_view_framework`, `test_cross_part_imports` | 0 | all pass |
| `node scripts/build.mjs --check` | 0 | |
| `npx tsc -p tsconfig.kitchen-sink.json --noEmit`, `npx tsc -p tsconfig.drawings.json --noEmit` | 0, 0 | |
| `npx eslint` on the changed .ts, .tsx and .mjs files | 0 | one unused import found and removed before |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

A first batch of all of `tests/sim`, `tests/view` and the root tests was stopped as too slow, at 837 passed and 0 failed.

**Seen failing on purpose, each with only its own test, each restored:**

- invariant `icon-credits`: an extra uncredited file in `assets/icons/`: `tests/view/icon-credits.test.mjs` exit 1.
- `wolf.svg` given the drawing of `bear.svg`: "one picture has one meaning…" fails, 1 of 45.
- the `plate` of „Eksploruj” removed from the data: the build stops with exit 1.

**Not run:** the full `npm test` (the human's rule: CI on the request does it), so also the rest of `tests/sim` and `tests/invariants`, `loop2-container-icons`, which needs Docker, and `tests/browser/`; for the last the measure of the skill ran by hand, below. No command ran longer than 15 minutes by itself; the batch of single `npm test -- <file>` runs took longer than the others and its time was not measured.

## Check of my own work

The requirement most likely unmet: "take the drawings as they are". I wrote `reports/drawing_check.py`, which reads each icon file back into a grid and compares it with the accepted drawings square by square: 91 files compared, 0 differ; the 4 drawings without a file are the reserved ones. Second: an action's icon with no plate. A search for the icon of an action read past `actionLook` in `src/browser/view` finds none.

## Walk

**What I did not check:** a tile of a depleted resource, a gathered thing in flight, a map with a bear in the circle looked at only by its styles and not on a screenshot, the greyed icon of a thing in a disabled button in a real browser (the test holds it), Firefox and Safari, a device with a pixel ratio above 1, a real phone.

System: Windows 11. Browser: Chromium through Playwright CLI 0.1.22, headless. Address: `npm run local`, `https://127.0.0.1:61324`. Layouts 1280 × 720 with a mouse and 360 × 740 with touch. Two composed states: a character that knows everything, and a new game. Accounts at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| Every action in the pick stands on the plate of its kind | open the pick, groups Ruch, Ogień, Walka | passes, both layouts |
| An unavailable action is grey, drawing and plate | pixels of „Rzuć”: plate (42,37,32) = `#2a2520`; drawing in greys of the form (l+5, l, l−6) | passes |
| Rule row and rule panel show the plate | program and editing of a rule | passes |
| „Teraz”, „Potem”, badge over the head | a run going and a run paused | passes; the plate is not cut off |
| Plaques of a discovery: 36 px and 20 px, plate fills the inside | measured 36/32 and 20/16 px | passes |
| Circle of a map: 24 px, outline, dims together | styles and a magnified screenshot; opacity 0.8 | passes |
| Chest, details of a thing, Wiedza | looked at; the square of the details is 40 px | passes |
| Drawing of the map with two resources on a tile | looked at in the computer layout | passes; the icons there are smaller than 16 px, as the task allows |
| Phone measure (`phone-measure.js`) on Mapy, Wiedza, Skrzynka and the open pick | run | passes: no text over a frame, no control below 48 px, only the bars that may scroll do |
| Side observation | the known state of `tests/browser/known-game.mjs`, sent to the local game with an archetype that has no craftsman's trees, loads with „Zapis był uszkodzony” | made by my composed state, not by this change |

On the phone the text at „Teraz” („reguła 1.1 · zostało 17 z 20 min”) breaks into two lines. I did not compare it with the base; the plate takes 4 px more of the row than the old icon.

## Screenshots

Commit `c844a110a4a74dd7ab7b334f033df24f8b76ad24` of `mariusznazar/screenshots`, branch `loop2/spojne-ikony`; I looked at each.

![Wybór czynności walki, układ komputerowy: „Rzuć”, „Kopnij w łapę” i „Zawierucha” niedostępne, rysunek i pole szare](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-pick-unavailable.png?raw=true)

![Wybór czynności ognia, układ komputerowy: pola wytwarzania i ognia, cztery czynności niedostępne](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-pick-fire.png?raw=true)

![Przejście, układ komputerowy: „Teraz”, „Potem” i plakietka nad głową z polem czynności](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-now-next-badge.png?raw=true)

![Reguły programu, układ komputerowy: ikony czynności na polach](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-program-rules.png?raw=true)

![Plakietki odkrycia 36 px, układ komputerowy: pole czynności wypełnia wnętrze](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-discovery-plaques.png?raw=true)

![Kółko mapy z wilkiem, układ komputerowy](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-map-circles.png?raw=true)

![Kółko mapy z wilkiem przygaszone przez wyszukanie „ruda”, układ komputerowy](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-map-circles-dimmed.png?raw=true)

![Wiedza, czynności, układ komputerowy](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-knowledge.png?raw=true)

![Skrzynka i okno szczegółów jagody, układ komputerowy](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/computer-chest.png?raw=true)

![Wybór czynności walki, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-pick-unavailable.png?raw=true)

![Przejście, układ telefonu: „Teraz”, „Potem” i plakietka nad głową](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-now-next-badge.png?raw=true)

![Plakietki odkrycia 20 px, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-discovery-plaques.png?raw=true)

![Kółko mapy z wilkiem, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-map-circles.png?raw=true)

![Kółko mapy z wilkiem przygaszone, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-map-circles-dimmed.png?raw=true)

![Wiedza, czynności, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-knowledge.png?raw=true)

![Skrzynka, układ telefonu](https://github.com/mariusznazar/screenshots/blob/c844a110a4a74dd7ab7b334f033df24f8b76ad24/loop2/spojne-ikony/phone-chest.png?raw=true)

## Foundation entries

| Entry | Mark | Meaning | Znaczenie |
|---|---|---|---|
| D-27 | row 1 | An icon of a thing, creature, archetype, building or action is the product's own coloured 16 × 16 drawing; three signs of the interface stay from game-icons.net. | Ikona rzeczy, stworzenia, archetypu, budowli i czynności jest własnym kolorowym rysunkiem 16 × 16; z game-icons.net zostają trzy znaki interfejsu. |
| D-43 | row 2 | A coloured icon has its own colours and does not take the colour of the text beside it. | Kolorowa ikona ma własne kolory i nie bierze koloru tekstu obok. |
| D-291 | rows 3 and 5 | An action's icon stands on a plate in the colour of its kind wherever it is shown, a thing's icon has none, and where an action is unavailable both drawing and plate are grey. | Ikona czynności stoi wszędzie na polu w kolorze jej rodzaju, ikona rzeczy pola nie ma, a przy niedostępnej czynności szarzeje rysunek i pole. |
| D-40 | row 4 | Five plate colours mean the kind of an action, the grey one an unavailable action, and none means anything else. | Pięć kolorów pól znaczy rodzaj czynności, szare pole czynność niedostępną, i nic poza tym. |
| D-1060 (new, end of section "Look of the browser view: styleguide, controls, pictures and fonts") | row 8 | One picture has one meaning, and a repeat stands on a list with its reason. | Jeden obrazek ma jedno znaczenie, a powtórka stoi na liście z powodem. |
| D-325 | row 9 | The animal in a map's circle has an outline in the colour of the frame, and that outline meets the 4.5:1 threshold. | Zwierzę w kółku mapy ma obrys w kolorze ramki i to obrys spełnia próg 4,5:1. |
| D-331 | row 9 | A waiting map's circle holds the animal with that outline, dimmed together with it. | Kółko czekającej mapy pokazuje zwierzę z tym obrysem i przygasa razem z nim. |
| D-512 | projected | The icons of the map's drawing stand in their own colours at the largest multiple of 16 px that fits, or 16 px made smaller; a depleted resource dims. | Ikony rysunku mapy stoją we własnych kolorach w największej wielokrotności 16 px, a gdy żadna się nie mieści, zmniejszone; wyczerpany zasób przygasa. |
| D-322, D-365 | projected | The icon on a plaque of a discovery or of a gathering stands in its own colours, that of an action on its plate, which fills the plaque. | Ikona na plakietce odkrycia i zebrania ma własne kolory, a przy czynności pole wypełnia plakietkę. |
| D-320 | projected | The badge over the head holds the action's icon in its own colours on its plate. | Plakietka nad głową pokazuje ikonę czynności we własnych kolorach na jej polu. |
| D-416, D-446, D-444 | projected | Wiedza, the archetype's header and a resource's item show the icon the data name, in its own colours. | Wiedza, nagłówek archetypu i przedmiot zasobu pokazują ikonę z danych we własnych kolorach. |
| D-543, D-70, D-271 | projected | Texts that rested on single-colour icons now state coloured ones: the archetype on a tile, the two campfires, the refused chest. | Teksty oparte na jednokolorowych ikonach mówią teraz o kolorowych: archetyp na kafelku, dwa ogniska, odrzucona skrzynia. |
| D-196, D-244, D-289, D-290, D-318, D-479, D-992, D-1026 | projected | Only the action's name changes to „Ugotuj w garnku”. | Zmienia się tylko nazwa czynności na „Ugotuj w garnku”. |
| Invariant icon-credits | projected | Every icon file from game-icons.net has its credit; it now rests on the licence and three titles. | Każdy plik ikony z game-icons.net ma wpis autora; opiera się na licencji i trzech tytułach. |
| Environment facts game-icons-*-title (83) | projected | Withdrawn, since the game no longer holds those pictures. | Wycofane, bo gra nie ma już tych obrazków. |

Rows 6, 7 and 10 stand in the skill `loop2-scene-art` (sections of "Icons", and `reserved_icons.md`). „Przywołaj” shows a berry and is written there as the one exception to row 7, since its accepted drawing holds it.

## Choices, each with the rejected way and its cost if wrong

- The kind of the plate stands beside each action in the data; rejected: deriving it from the action's group, since groups and kinds differ. Cost if wrong: one more word per new action.
- A missing plate stops at the type check of the build, and the test names the expected plate of every action; rejected: a default plate. Cost: a new action needs a line in the test.
- Greying is one SVG filter in `index.html` and in the page of samples, applied by the stylesheet in a disabled button; rejected: a second set of grey files. Cost: a third page that shows icons needs the filter too.
- On the drawing of the map only an icon at a whole multiple of 16 px has its place rounded; a smaller icon keeps its fraction, since rounding made two icons overlap. Cost: slightly soft edges there.
- D-325 was over its limit of words, so three wordings in it were shortened with the same meaning.

**Adaptations:** the names of icons, sizes, D- quotes and `.icon-mask` in about 60 test files follow the change; no assertion was weakened. `icons.test.mjs` and `icon-credits.test.mjs` are rewritten, since what they checked (masks and 86 credits) no longer exists. The changed invariant test is `icon-credits.test.mjs`: it now takes every file that is not in the form of an own 16 × 16 drawing as one from game-icons.net.

## Concerns

- `tests/view/icons.test.mjs` is changed far (+445 -662); a parallel cycle that edits it will meet a conflict.
- The licence test tells an own drawing by its form, so a foreign picture redrawn into the same 16 × 16 form would pass without a credit.

**Reaches beyond the dispatch:** none in files; one clone of the screenshots repository and a push to its branch, as the handoff allows.

**Working copies removed:** `.runs/author/`, `.runs/screenshots/` and `.playwright-cli/`, all in the root of the worktree. `reports/drawing_check.py` stays as the input of the check above. `.runs/local-start/` is the product's own.

**Other places that state what changed:** searched the whole repository for `game-icons`, `iconTitle`, `icon-credits`, `title of its icon`, `mask`, „Ugotuj garnek” and the old names of icons: README, both guidelines of code, the styleguide, the skill, AGENTS.md, the sample page, the decisions listed above and the example in `content-identifiers.test.mjs` were stale and are changed; what remains names the three signs, their credits or withdrawn facts.

**Unread material:** `cycle.md` and the other files of the record directory, as told.

**Searches not found or unclear:** none.

**Problems observed:** none in the product beyond the walk.

## Files changed

- `.agents/skills/loop2-scene-art/SKILL.md` +41 -2
- `.agents/skills/loop2-scene-art/reserved_icons.md` +111 -0
- `.claude/skills/loop2-scene-art/SKILL.md` +41 -2
- `.claude/skills/loop2-scene-art/reserved_icons.md` +111 -0
- `AGENTS.md` +1 -1
- `README.md` +1 -1
- `assets/icons/animal-hide.svg` +0 -1
- `assets/icons/anvil-impact.svg` +0 -1
- `assets/icons/anvil.svg` +0 -1
- `assets/icons/arm-bandage.svg` +0 -1
- `assets/icons/auto-repair.svg` +0 -1
- `assets/icons/bandage-roll.svg` +0 -1
- `assets/icons/bandage.svg` +1 -0
- `assets/icons/bear-fur.svg` +1 -0
- `assets/icons/bear-head.svg` +0 -1
- `assets/icons/bear.svg` +1 -0
- `assets/icons/berries-bowl.svg` +0 -1
- `assets/icons/berry-bush.svg` +0 -1
- `assets/icons/berry-soup.svg` +1 -0
- `assets/icons/berry.svg` +1 -0
- `assets/icons/binoculars.svg` +0 -1
- `assets/icons/bone-knife.svg` +0 -1
- `assets/icons/boot-kick.svg` +0 -1
- `assets/icons/breastplate.svg` +1 -1
- `assets/icons/broadsword.svg` +0 -1
- `assets/icons/burning-embers.svg` +0 -1
- `assets/icons/camp-cooking-pot.svg` +0 -1
- `assets/icons/campfire-extinguished.svg` +1 -0
- `assets/icons/campfire.svg` +1 -1
- `assets/icons/candle-flame.svg` +0 -1
- `assets/icons/cauldron.svg` +0 -1
- `assets/icons/chef-toque.svg` +0 -1
- `assets/icons/chip.svg` +1 -0
- `assets/icons/claw-hammer.svg` +0 -1
- `assets/icons/club.svg` +1 -0
- `assets/icons/cook-dish.svg` +1 -0
- `assets/icons/cook-pot.svg` +1 -0
- `assets/icons/cook.svg` +1 -0
- `assets/icons/craft.svg` +1 -0
- `assets/icons/craftsman.svg` +1 -0
- `assets/icons/crowbar.svg` +0 -1
- `assets/icons/cultist.svg` +0 -1
- `assets/icons/deadly-strike.svg` +0 -1
- `assets/icons/direction-sign.svg` +0 -1
- `assets/icons/dismantle-campfire.svg` +1 -0
- `assets/icons/dodge.svg` +1 -1
- `assets/icons/dried-berry.svg` +1 -0
- `assets/icons/drop.svg` +1 -0
- `assets/icons/eat.svg` +1 -0
- `assets/icons/edge-crack.svg` +0 -1
- `assets/icons/elemental-mage.svg` +1 -0
- `assets/icons/ember.svg` +1 -0
- `assets/icons/enchant-ember.svg` +1 -0
- `assets/icons/enchant-flame.svg` +1 -0
- `assets/icons/enchant-frost.svg` +1 -0
- `assets/icons/enchant-warmth.svg` +1 -0
- `assets/icons/equip.svg` +1 -0
- `assets/icons/explore.svg` +1 -0
- `assets/icons/fang-knife.svg` +1 -0
- `assets/icons/feed-campfire.svg` +1 -0
- `assets/icons/fern.svg` +0 -1
- `assets/icons/fiber-cap.svg` +1 -0
- `assets/icons/fiber-leggings.svg` +1 -0
- `assets/icons/fiber-tunic.svg` +1 -0
- `assets/icons/fiber.svg` +1 -0
- `assets/icons/firewood.svg` +1 -0
- `assets/icons/first-aid-kit.svg` +0 -1
- `assets/icons/flaming-arrow.svg` +0 -1
- `assets/icons/flax.svg` +0 -1
- `assets/icons/flint-item.svg` +1 -0
- `assets/icons/flint-spark.svg` +0 -1
- `assets/icons/flint.svg` +1 -0
- `assets/icons/foot-trip.svg` +0 -1
- `assets/icons/fox-head.svg` +0 -1
- `assets/icons/fox.svg` +1 -0
- `assets/icons/frost.svg` +1 -0
- `assets/icons/frozen-orb.svg` +0 -1
- `assets/icons/fur-shirt.svg` +0 -1
- `assets/icons/fur-tunic.svg` +1 -0
- `assets/icons/furnace.svg` +1 -1
- `assets/icons/gale.svg` +1 -0
- `assets/icons/gather.svg` +1 -0
- `assets/icons/gloves.svg` +0 -1
- `assets/icons/glowing-hands.svg` +0 -1
- `assets/icons/grab.svg` +0 -1
- `assets/icons/great-renewal.svg` +1 -0
- `assets/icons/gust.svg` +1 -0
- `assets/icons/hatchet.svg` +0 -1
- `assets/icons/heat-haze.svg` +0 -1
- `assets/icons/herb.svg` +1 -0
- `assets/icons/herbs-bundle.svg` +0 -1
- `assets/icons/hide-carrier.svg` +1 -0
- `assets/icons/hide-shield.svg` +1 -0
- `assets/icons/hiking.svg` +0 -1
- `assets/icons/ice-spear.svg` +0 -1
- `assets/icons/iron-pickaxe.svg` +1 -0
- `assets/icons/kick-paw.svg` +1 -0
- `assets/icons/kick.svg` +1 -0
- `assets/icons/knapsack.svg` +0 -1
- `assets/icons/lantern-campfire.svg` +1 -0
- `assets/icons/lantern-flame.svg` +0 -1
- `assets/icons/lantern.svg` +1 -0
- `assets/icons/leather-tunic.svg` +1 -0
- `assets/icons/leather-vest.svg` +0 -1
- `assets/icons/light-item.svg` +1 -0
- `assets/icons/log.svg` +0 -1
- `assets/icons/logging.svg` +0 -1
- `assets/icons/magnet.svg` +0 -1
- `assets/icons/match-tip.svg` +0 -1
- `assets/icons/meal.svg` +0 -1
- `assets/icons/moss-brew.svg` +1 -0
- `assets/icons/moss.svg` +1 -0
- `assets/icons/mushroom.svg` +1 -0
- `assets/icons/mushrooms.svg` +0 -1
- `assets/icons/ore.svg` +1 -1
- `assets/icons/patch.svg` +1 -0
- `assets/icons/patrol.svg` +1 -0
- `assets/icons/paw.svg` +0 -1
- `assets/icons/pickaxe.svg` +1 -1
- `assets/icons/plain-dagger.svg` +0 -1
- `assets/icons/poncho.svg` +0 -1
- `assets/icons/poultice.svg` +1 -0
- `assets/icons/pressure.svg` +1 -0
- `assets/icons/primitive-torch.svg` +0 -1
- `assets/icons/radar-sweep.svg` +0 -1
- `assets/icons/reforge.svg` +1 -0
- `assets/icons/rekindle-furnace.svg` +1 -0
- `assets/icons/renew.svg` +1 -0
- `assets/icons/repair.svg` +1 -0
- `assets/icons/rock.svg` +0 -1
- `assets/icons/rope-coil.svg` +0 -1
- `assets/icons/rope.svg` +1 -0
- `assets/icons/saber-tooth.svg` +0 -1
- `assets/icons/sense.svg` +1 -0
- `assets/icons/sewing-needle.svg` +0 -1
- `assets/icons/sharpen.svg` +1 -0
- `assets/icons/spark-spirit.svg` +0 -1
- `assets/icons/spark.svg` +1 -0
- `assets/icons/sparkles.svg` +0 -1
- `assets/icons/spear.svg` +1 -0
- `assets/icons/split-rock.svg` +0 -1
- `assets/icons/split.svg` +1 -0
- `assets/icons/stick.svg` +1 -0
- `assets/icons/stone-hatchet.svg` +1 -0
- `assets/icons/stone-knife.svg` +1 -0
- `assets/icons/stone-spear.svg` +0 -1
- `assets/icons/stone-wheel.svg` +0 -1
- `assets/icons/stone.svg` +1 -0
- `assets/icons/strike.svg` +1 -0
- `assets/icons/summon.svg` +1 -0
- `assets/icons/sun.svg` +0 -1
- `assets/icons/sword.svg` +1 -0
- `assets/icons/teapot-leaves.svg` +0 -1
- `assets/icons/tend.svg` +1 -0
- `assets/icons/throw-weapon.svg` +1 -0
- `assets/icons/thrown-knife.svg` +0 -1
- `assets/icons/torch.svg` +1 -0
- `assets/icons/trash-can.svg` +0 -1
- `assets/icons/tribal-shield.svg` +0 -1
- `assets/icons/trousers.svg` +0 -1
- `assets/icons/walk-to.svg` +1 -0
- `assets/icons/wander.svg` +1 -0
- `assets/icons/war-pick.svg` +0 -1
- `assets/icons/whetstone.svg` +1 -1
- `assets/icons/whirlwind.svg` +0 -1
- `assets/icons/wind-slap.svg` +0 -1
- `assets/icons/winter-hat.svg` +0 -1
- `assets/icons/wolf-fang.svg` +1 -0
- `assets/icons/wolf-head.svg` +0 -1
- `assets/icons/wolf-hide.svg` +1 -0
- `assets/icons/wolf.svg` +1 -0
- `assets/icons/wood-club.svg` +0 -1
- `assets/icons/wood-pile.svg` +0 -1
- `assets/icons/wood-stick.svg` +0 -1
- `assets/icons/wrap.svg` +1 -0
- `foundations/decisions.md` +129 -93
- `foundations/environment_facts.md` +83 -497
- `foundations/invariants.md` +5 -6
- `guidelines/coding-browser-module.md` +2 -2
- `guidelines/coding-content-data.md` +0 -1
- `guidelines/styleguide-browser-view.md` +31 -9
- `src/browser/character-screen.css` +2 -8
- `src/browser/index.html` +12 -0
- `src/browser/item-details.css` +4 -10
- `src/browser/kitchen-sink/control-samples.tsx` +4 -3
- `src/browser/kitchen-sink/icon-samples.tsx` +39 -0
- `src/browser/kitchen-sink/index.html` +12 -0
- `src/browser/kitchen-sink/kitchen-sink.css` +2 -8
- `src/browser/kitchen-sink/kitchen-sink.tsx` +4 -2
- `src/browser/kitchen-sink/pick-samples.tsx` +2 -1
- `src/browser/kitchen-sink/role-samples.tsx` +13 -6
- `src/browser/kitchen-sink/sample-parts.tsx` +4 -31
- `src/browser/kitchen-sink/tile-kind-samples.tsx` +3 -2
- `src/browser/kitchen-sink/tile-samples.tsx` +6 -5
- `src/browser/kitchen-sink/tutorial-samples.tsx` +4 -3
- `src/browser/maps-screen.css` +24 -9
- `src/browser/program-panel.css` +1 -5
- `src/browser/run-screen.css` +18 -20
- `src/browser/sim/camp-pick.ts` +1 -1
- `src/browser/sim/cooking.ts` +1 -1
- `src/browser/sim/data/actions.ts` +119 -108
- `src/browser/sim/data/archetypes.ts` +3 -8
- `src/browser/sim/data/branches-of-cooking.ts` +1 -1
- `src/browser/sim/data/campfire.ts` +2 -8
- `src/browser/sim/data/creatures.ts` +3 -8
- `src/browser/sim/data/furnace.ts` +0 -3
- `src/browser/sim/data/icon-credits.ts` +0 -66
- `src/browser/sim/data/item-rows-clothing.ts` +6 -13
- `src/browser/sim/data/item-rows-dishes.ts` +2 -4
- `src/browser/sim/data/items.ts` +21 -56
- `src/browser/sim/data/resources.ts` +7 -22
- `src/browser/sim/types.ts` +1 -1
- `src/browser/styles.css` +91 -52
- `src/browser/tokens.css` +16 -7
- `src/browser/view/character-gear.tsx` +2 -10
- `src/browser/view/character-screen.tsx` +3 -16
- `src/browser/view/controls/react-button.tsx` +15 -14
- `src/browser/view/controls/react-game-icon.tsx` +40 -0
- `src/browser/view/controls/react-item-badge.tsx` +4 -4
- `src/browser/view/controls/react-pick-cell.tsx` +9 -9
- `src/browser/view/credit-lines.ts` +15 -68
- `src/browser/view/credits.ts` +5 -371
- `src/browser/view/icon-look.ts` +22 -0
- `src/browser/view/item-details.tsx` +7 -6
- `src/browser/view/knowledge-card.tsx` +8 -7
- `src/browser/view/knowledge-kind-tab.tsx` +1 -1
- `src/browser/view/knowledge-lines.ts` +6 -5
- `src/browser/view/map-catalog.tsx` +4 -20
- `src/browser/view/map-page.tsx` +8 -16
- `src/browser/view/now-lines.ts` +6 -9
- `src/browser/view/now-rows.tsx` +2 -12
- `src/browser/view/pick-grid.tsx` +5 -4
- `src/browser/view/region-strips.tsx` +5 -14
- `src/browser/view/rule-pick.tsx` +5 -4
- `src/browser/view/rule-row.tsx` +3 -10
- `src/browser/view/scene-gathering.ts` +4 -3
- `src/browser/view/scene-moments.ts` +16 -18
- `src/browser/view/scene-picture.ts` +4 -3
- `src/browser/view/scene-timeline.ts` +7 -6
- `src/browser/view/scene-view.tsx` +5 -15
- `src/browser/view/team-cards.tsx` +3 -13
- `src/browser/view/terrain-drawing.tsx` +3 -10
- `src/browser/view/terrain-picture.ts` +20 -13
- `src/browser/view/tile-list.ts` +3 -3
- `src/browser/view/tile-table.tsx` +3 -7
- `src/browser/view/trip-plan.tsx` +4 -10
- `tests/agent_workflow/test_loop2_scene_art_skill.py` +1 -1
- `tests/balance/overlay.test.mjs` +1 -2
- `tests/sim/action-targets.test.mjs` +2 -4
- `tests/sim/actions.test.mjs` +3 -5
- `tests/sim/archetypes.test.mjs` +4 -6
- `tests/sim/camp-cooking-pick.test.mjs` +5 -5
- `tests/sim/camp-programs.test.mjs` +1 -1
- `tests/sim/catalog-loot-weapons.test.mjs` +6 -6
- `tests/sim/combat.test.mjs` +1 -2
- `tests/sim/content-identifiers.test.mjs` +1 -1
- `tests/sim/cooking-run.test.mjs` +1 -1
- `tests/sim/cooking-start.test.mjs` +7 -7
- `tests/sim/cooking-tree.test.mjs` +2 -2
- `tests/sim/craft-and-tend.test.mjs` +1 -2
- `tests/sim/data.test.mjs` +51 -83
- `tests/sim/discovery.test.mjs` +1 -2
- `tests/sim/dish-condition.test.mjs` +1 -1
- `tests/sim/dishes-data.test.mjs` +2 -7
- `tests/sim/flint.test.mjs` +1 -1
- `tests/sim/fox.test.mjs` +1 -2
- `tests/sim/furnace-things.test.mjs` +1 -3
- `tests/sim/gear-wear.test.mjs` +1 -2
- `tests/sim/lantern-fire.test.mjs` +1 -1
- `tests/sim/mending.test.mjs` +2 -2
- `tests/sim/pieces.test.mjs` +0 -1
- `tests/sim/pressure.test.mjs` +2 -4
- `tests/sim/rule-signs.test.mjs` +1 -2
- `tests/sim/saved-game-pieces.test.mjs` +0 -1
- `tests/sim/saved-game.test.mjs` +1 -1
- `tests/sim/skills.test.mjs` +1 -2
- `tests/sim/spells-data.test.mjs` +10 -22
- `tests/sim/sword.test.mjs` +1 -2
- `tests/sim/tending.test.mjs` +1 -2
- `tests/sim/tree-entry.test.mjs` +1 -2
- `tests/sim/waited-things.test.mjs` +3 -3
- `tests/view/archetype-choice.test.mjs` +1 -1
- `tests/view/camp-cooking-pick.test.mjs` +13 -13
- `tests/view/camp-lines.test.mjs` +1 -1
- `tests/view/camp-programs.test.mjs` +3 -3
- `tests/view/catalog-lines.test.mjs` +9 -9
- `tests/view/character-gear-pick.test.mjs` +3 -3
- `tests/view/character-gear-pieces.test.mjs` +6 -6
- `tests/view/character-gear.test.mjs` +21 -21
- `tests/view/character-screen.test.mjs` +2 -2
- `tests/view/cooking-scene.test.mjs` +3 -3
- `tests/view/drawings-list.test.mjs` +1 -1
- `tests/view/furnace-terrain.test.mjs` +1 -1
- `tests/view/game-icon.test.mjs` +154 -0
- `tests/view/gear-words.test.mjs` +1 -1
- `tests/view/gone-part-lines.test.mjs` +2 -2
- `tests/view/gone-part-trip.test.mjs` +1 -1
- `tests/view/headquarters-screen.test.mjs` +8 -8
- `tests/view/icon-credits.test.mjs` +61 -213
- `tests/view/icons.test.mjs` +445 -662
- `tests/view/item-badges.test.mjs` +41 -32
- `tests/view/item-details.test.mjs` +8 -9
- `tests/view/item-verb-panel.test.mjs` +1 -2
- `tests/view/knowledge-card.test.mjs` +5 -7
- `tests/view/knowledge-kind-tab.test.mjs` +10 -10
- `tests/view/knowledge-view.test.mjs` +2 -2
- `tests/view/map-catalog.test.mjs` +4 -4
- `tests/view/map-lines.test.mjs` +12 -12
- `tests/view/map-page-setup.mjs` +1 -1
- `tests/view/map-page.test.mjs` +3 -3
- `tests/view/maps-who.test.mjs` +3 -3
- `tests/view/now-lines.test.mjs` +7 -7
- `tests/view/order-page.test.mjs` +8 -4
- `tests/view/over-limit-lines.test.mjs` +1 -1
- `tests/view/page-screens-by-address.test.mjs` +2 -2
- `tests/view/pressure-pick.test.mjs` +2 -5
- `tests/view/program-editor.test.mjs` +4 -5
- `tests/view/region-strips.test.mjs` +25 -13
- `tests/view/rule-editor.test.mjs` +5 -4
- `tests/view/rule-picks.test.mjs` +1 -1
- `tests/view/run-controls-look.test.mjs` +4 -6
- `tests/view/run-header.test.mjs` +1 -1
- `tests/view/scene-badge-words.test.mjs` +3 -3
- `tests/view/scene-extraction.test.mjs` +3 -3
- `tests/view/scene-picture.test.mjs` +40 -36
- `tests/view/scene-timeline-effects.test.mjs` +3 -3
- `tests/view/scene-timeline-moments.test.mjs` +2 -2
- `tests/view/scene-view.test.mjs` +16 -19
- `tests/view/shared-controls.test.mjs` +23 -45
- `tests/view/spells-pick.test.mjs` +12 -12
- `tests/view/strip-lines.test.mjs` +3 -3
- `tests/view/terrain-picture.test.mjs` +13 -13
- `tests/view/tile-list.test.mjs` +4 -4
- `tests/view/trip-plan.test.mjs` +7 -7
- `tests/view/tutorial-first-run.test.mjs` +1 -1
- `tests/view/wearable-words.test.mjs` +5 -5
- `tests/view/world-area.test.mjs` +32 -34
- `tests/view/world-goods.test.mjs` +15 -9
- `tests/view/world-look.test.mjs` +1 -1
