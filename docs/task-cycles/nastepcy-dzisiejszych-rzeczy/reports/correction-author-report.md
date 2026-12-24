# Author report: correction 1

**Status:** done

The five chosen drawings are in the game, movements may repeat, the fibre and the herb have three new variants each, and the pack Smoke & Fire is gone. The branch was not pushed and the request was not edited. This report ranks no variant and recommends none.

## Commits

- `c28022c9` three variants each of the fibre and the herb (6 PNG)
- `d82299d2` the chosen drawings, the movements, the credits, the tests, the foundation and the documents (60 files, +248/-577)

Files with lines (+/-): both copies of `loop2-scene-art/SKILL.md` 26/24 each; `README.md` 1/1; `assets/sprite-variants/README.md` 3/0; `foundations/decisions.md` 34/44, `environment_facts.md` 1/6, `invariants.md` 2/2, `part_map.md` 0/1; `guidelines/styleguide-browser-view.md` 4/4; `src/browser/drawings/drawings-foot.tsx` 3/21, `drawings.css` 0/14; `src/browser/sim/data/movements-doings.ts` 8/102, `scene.ts` 11/11, `things-doings.ts` 0/10; `src/browser/view/credit-lines.ts` 5/21, `credits-section.tsx` 3/3, `credits.ts` 0/34; `tests/view/`: `action-coverage` 6/3, `doing-movements` 26/77, `drawings-list` 0/2, `drawings-page` 1/17, `gathering-movements` 1/27, `icons` 35/77, `scene-landscape` 4/4, `scene-picture` 40/34, `scene-timeline-effects` 5/5, `scene-timeline-view` 2/2, `scene-timeline` 1/1. Pictures: 6 changed in `assets/sprites/`, 2 removed there, the 15 variants of the five things removed.

## Each remark

| Remark | What was done |
|---|---|
| sticks 1, bush 1, moss 3, dust 3, campfire 1 | They stand under the file names of the pictures they replace. All fifteen variants of these things left the repository. Sizes in `scene.ts`: sticks 22 x 14, moss 14 x 12 around the same centre, dust 7 frames. Bush and campfire keep theirs. |
| 6. new campfire everywhere, Siedziba and the tutorial window too | One picture serves all three; looked at in each. |
| 8. movements may repeat | D-720, the invariant `scene-picture-coverage` and the tests of PR 252 and PR 257 no longer ask for a movement or a thing of its own outside a fight. Kept: each resource its own prop, the character goes to that prop, every action has a movement, and the rules of fight and creatures. Finished movements stay. |
| 8. ordinary step for „Idź” and „Idź — ognisko” | Both play the run sheet that every other walk uses, with empty hands. The basket and the brushwood left the data and the files. |
| 9. three new variants of the fibre and of the herb | `assets/sprite-variants/things/fiber` and `herb`, labels `1`, `2`, `3`, beside „obecny” on the page of drawings. The merge does not wait for the choice. |
| forests a, b, c stay | Untouched. The exception stands in D-601, the README of the variants and both skill copies. |
| part two of the task (items 6 to 11) | Credits, README, picture table, comments, skill, small-flame test and foundation follow the new pictures. The light was not changed: no night map needed it. |

### The new variants

Each was drawn as a grid of letters from nothing (`correction-author-probe/plants.mjs`), traced from no pack and from no present picture. Today's: fibre 18 x 22, herb 16 x 19.

| Thing | Label | What is drawn | Size |
|---|---|---|---|
| fibre | 1 | a tussock of thin blades arching to both sides | 20 x 19 |
| fibre | 2 | upright stalks with small seed heads, one snapped | 18 x 24 |
| fibre | 3 | a tuft laid over to the right by the wind | 20 x 16 |
| herb | 1 | flat heads of small dull white flowers on thin stalks | 18 x 19 |
| herb | 2 | a low rosette of long leaves with brown spikes on bare stalks | 20 x 18 |
| herb | 3 | a leafy sprig of paired grey-green leaves, no flower | 16 x 21 |

## Checks

| Command | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node scripts/build.mjs --check` | 0 | |
| `node --test --test-concurrency=2` over `tests/view`, `tests/drawing*`, `tests/scene-stills`, `tests/*sprites`, `tests/invariants` | 0 | 4096 pass, 0 fail, 180 s |
| `python -B -m unittest discover -s tests/quality -p "test_*.py"` through the queue | 0 | 123 tests, 212 s |
| `node --test tests/browser/credits-window.test.mjs tests/browser/screen-layout.test.mjs` | 0 | 30 pass |
| `npx eslint tests/view src/browser` | 0 | |
| `npx prettier --check` on the changed `ts`, `tsx`, `mjs` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors |

Earlier runs that failed:
- 929 tests, 5 failed: they held the old sizes, the old middle of the sticks, and the two labels of „Idź” on the page of drawings.
- The whole of `tests/view`, 2 failed: `action-coverage` asked for a described movement, which the ordinary step is not; `scene-timeline-effects` held one height of the icon's arc for the old middle of the sticks (116.26, now 116.1: 125 less 13 x 0.6846, the half of CSS `ease-out`).
- The foundation check, 1 error: a test quoted the old sentence of D-720.

Invariant tests seen failing once (`correction-author-probe/break.py` changes the built game and puts it back):

| Break | Exit | Test that failed |
|---|---|---|
| „Eksploruj” plays the standing sheet | 1 | `action-coverage` and `doing-movements`, `scene-picture-coverage` |
| two resources name one prop | 1 | `scene-props`, `scene-picture-coverage` |
| „Idź” plays the movement of „Wędruj” | 1 | `doing-movements`, the ordinary step (no invariant) |
| Pixel Crawler marked in the test as asking for a credit | 1 | `icons`, `sprite-credits` |

All pass again after the break was undone.

Changed invariant tests: in `action-coverage`, `doing-movements` and `gathering-movements` (uniqueness gone, a movement still asked for), and `icons` (no pack in use asks for a credit, so a made pack shows that a missing line is named).

Not run: `npm test` whole (the handoff leaves it to CI), and with it `tests/sim`, the server's tests, `tests/deploy`, `tests/balance`, `tests/agent_workflow`, and `lost-answer` and `screen-acts` of `tests/browser`. No measurement of balance: no curve, price or healing changed. No check took over 15 minutes.

## Walk

The built game in headless Chromium with the graphics card switched on, phone width 360 px unless said. Saved states were written by the probes, so each action was put under way and not reached by play.

| Case | By what | Verdict |
|---|---|---|
| Things on every kind of place | 16 maps, one or more of each of the 12 kinds, full and low flame | readable on each; none touches its neighbour |
| Night: `forestPack3`, `wastelandDen2`, `slopeRidge3` | the same, enlarged | sticks, bush and both flames read; light left as it was |
| „Zbierz” of sticks, moss, berries, fibre | still image and 6 frames each | the hand meets the thing; none is covered whole |
| „Wytwórz”, „Zapal”, „Zasil” at the campfire, „Zjedz” | the same | the hands reach the ring; the low flame stays small and in place |
| „Idź” and „Idź — ognisko” | the same | ordinary step at the right edge, hands empty |
| Dust of a miss | a real miss on 5 pairs of map and resource, two of them at night | shows at the prop and is gone; see below for the bush |
| Siedziba | phone and computer | the new campfire on the clearing |
| Tutorial window „Umiejętności” | phone | the new campfire |
| „Autorzy grafiki” | Siedziba in both layouts, login card | no line of the smoke pack |
| Page of drawings | wide and phone; fibre and herb on 5 maps | four cells each, no gap, no sideways scroll, no console message |
| side observation | dust at the bush | the mage walks right in front of the bush after a miss, so for about half of its time the cloud is mostly behind him. The bush stands where it did before. |

Dust by numbers (D-415), from the files before the light. Rim `#4c3b32`: 6.4:1 on forest snow, 3.0:1 on the wasteland, 1.4:1 at the sticks, 5.1:1 at the moss, 1.9:1 at the bush. Lightest colour `#eee4d3`: 1.3:1, 2.8:1, 6.3:1, 1.7:1, 4.4:1. My judgement: seen on every ground and at every prop, since one of the two always stands out.

What I did not check:
- the 13 other maps, which share their kinds of place with those seen but differ in time of day or weather;
- the things on the computer layout, apart from Siedziba and its credits;
- „Obchód”, „Skrzesaj — ognisko” and the craftsman beside the chosen things;
- the movements of gathering beside the new variants of the fibre and the herb, which are not in the game;
- a dust cloud under reduced motion in the browser (a test holds it);
- a real phone.

## Screenshots

`https://github.com/mariusznazar/screenshots/blob/de980a9f3e12a6cb595183299e8db9be727b5993/loop2/nastepcy-dzisiejszych-rzeczy/<name>.png?raw=true`

Names: `c1-landscapes-phone`, `c1-night-campfire`, `c1-actions-phone`, `c1-movements-close`, `c1-movements-frames`, `c1-dust-miss`, `c1-siedziba-phone`, `c1-siedziba-computer`, `c1-tutorial-window`, `c1-credits-login`, `c1-fibre-herb-page`, `c1-fibre-herb-forest`, `c1-fibre-herb-wasteland`, `c1-fibre-herb-lair`, `c1-fibre-herb-dead-zone`. On the last four, from the left: today's fibre, 1, 2, 3, today's herb, 1, 2, 3, moss, bush, sticks.

## Foundation entries

| Entry | Mark | Meaning in English | Znaczenie po polsku |
|---|---|---|---|
| D-271 | the cycle's | One pack is left in the game, Pixel Crawler; the five chosen things are the game's own, the campfire also in Siedziba and the tutorial. | W grze zostaje jedna paczka, Pixel Crawler; pięć wybranych rzeczy to własne rysunki, a ognisko stoi też w Siedzibie i samouczku. |
| D-373 | the cycle's | The small flame is the full one with only its flame changed, on the new colours. | Mały płomień to pełny ze zmienionym samym ogniem, na nowych kolorach. |
| D-364 | the cycle's | Its rationale says that resources may share a movement. | Uzasadnienie mówi, że zasoby mogą dzielić ruch. |
| D-601 | the cycle's, in the human's words | The forests a, b and c stay for future maps, though Las keeps its present forest. | Lasy a, b i c zostają na przyszłe mapy, choć Las zachowuje obecny las. |
| D-720 | the cycle's, from point 8 of the remarks | Outside a fight movements and held things may repeat; „Idź” goes in the ordinary step with empty hands. | Poza walką ruchy i rzeczy w ręce mogą się powtarzać; „Idź” to zwykły krok z pustymi rękami. |
| invariant `scene-picture-coverage` | the cycle's | Every resource has its own picture and a movement; every action has a movement; fight rules unchanged. | Każdy zasób ma własny obrazek i ruch, każda czynność ma ruch; reguły walki bez zmian. |
| invariant `sprite-credits` | the cycle's | It no longer rests on the licence of the smoke pack. | Nie opiera się już na licencji paczki dymu. |
| fact `smoke-fire-particle-licence` | the cycle's | Withdrawn: nothing rests on it. | Wycofany: nic się na nim nie opiera. |
| part map, external context | the cycle's | The row of the smoke pack is gone. | Znika wiersz paczki dymu. |

No new decision number was used.

## Choices

- **The ordinary step is the run sheet.** Rejected: the described walk without its basket, whose arms stay in the pose of carrying.
- **File names stay.** Rejected: new names, which change more places for no gain.
- **The code for credits of packs is gone**, not kept as an empty list. Cost: a later pack that asks for a credit brings it back; D-271 allows no further pack.
- **The movements of the basket and the brushwood are gone** as unused. Cost: they are found only in the history of git.
- **`action-coverage` accepts the run sheet** and refuses the standing and the bending one. Cost: an action that only runs passes, which D-720 now allows.

## Own-work check

I read the diff against the remarks and the handoff, and searched the tracked files outside `.the-way` in English and Polish for the smoke pack and its author, two packs, the credit code, the basket and brushwood, uniqueness of movements, old sizes and the black pit. No old statement was left. Mended on the way: a brown spike of herb 2 that was lost on the wasteland, and the quotation of D-720 in a test.

Reaches beyond the dispatch: read `scene-movement.ts`, `scene-timeline.ts`, `gathering.ts`, `saved-game.ts`, `hints.ts`, D-27, D-318, D-366, D-389, D-415. Changed D-364's rationale, not named in the handoff.

## Other places that state what changed:

The title and description of the request on GitHub, which the orchestrator edits.

## Defects left uncorrected:

- The picture behind the login card, `login-backdrop.png`, still shows the campfire of Pixel Crawler. It is one composed picture. The human's answer named Siedziba and the tutorial window, and Q3 a) lists the scene, the band and that window, so I left it. D-271 and the README say so. If „wszędzie” was meant to take it in, that is new work.
- Dust at the bush is mostly behind the mage for part of its time (side observation above).

## Unread material:

`guidelines/coding-browser-module.md` beyond its file table, most of `guidelines/testing.md` from line 155, and `guidelines/styleguide-browser-view.md` outside lines 850-897 and 1868-1937. Of `loop2-play` I read lines 1-170. The styleguide was edited by hand, without the method of `the-way-maintain-styleguide`. Of the skills for foundation entries I read the main file for decisions; for facts, only its later half; for invariants and the part map, only a search through them.

## Searches not found or unclear:

None.

## Working copies

All stood in `.runs/correction-author/`, among them a clone of the screenshots repository. The directory was removed. Three probes stood for their runs in `tests/browser/`, and `tests/browser/local-game.mjs` was changed there to switch the graphics card on; the probes were deleted and the file restored, neither committed. The probes are kept in `reports/correction-author-probe/`; `plants.mjs`, `sheet.mjs` and `pg.mjs` write to the removed directory, so its path has to exist for a new run.
