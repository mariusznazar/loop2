# Report of the author — ruchy-pozostalych-czynnosci

- **Status:** done
- **Base:** b6d9a9f5. `origin/main` was fetched during the work and held nothing newer.
- **Commits:**
  - c1ed0ee2 feat: movements, held things, the side at a place, tests, guidelines, skill, README
  - b257bbc3 docs: foundation entries
  - 55a4320d fix: raised things below the badge, the log into the fire
  - d2b6bc1b docs: D-720 named in the styleguide's section of the map run screen

## Files (added/removed against the base)

- New: 27 files `assets/sprites/held-*.png`; `src/browser/sim/data/movements-doings.ts` 821/0, `things-doings.ts` 165/0, `movement-legs.ts` 50/0; `tests/view/doing-movements.test.mjs` 112/0.
- Changed code: `figures.ts` 2/1, `movements.ts` 3/0, `movements-gathering.ts` 1/23 (the stances moved to `movement-legs.ts`), `scene.ts` 8/2, `src/browser/view/scene-actions.ts` 20/7, `scene-memory.ts` 16/3, `scene-timeline.ts` 11/3.
- Changed tests: `drawings-list` 22/0, `icons` 27/0, `scene-picture` 6/3, `scene-pictures` 7/1, `scene-timeline` 54/11.
- Changed texts: `foundations/decisions.md` 13/7, `foundations/invariants.md` 1/1, `.claude/skills/loop2-scene-art/SKILL.md` 23/2, `guidelines/coding-content-data.md` 3/0, `guidelines/styleguide-browser-view.md` 2/1, `README.md` 1/1.

## Checks

| Command | Exit | State it ran on |
|---|---|---|
| `npm ci` through the queue | 0 | base |
| `npm run build` | 0 | d2b6bc1b |
| `node --test --test-concurrency=2` on `tests/view/*`, `tests/sim/*` and `tests/{forest-scene,drawings-server,mage-sprites,craftsman-sprites,png-check}` through the queue, 714 s: 6102 passed | 0 | b257bbc3 |
| `python -B .the-way/gate/run_tests.py tests/quality` through the queue, 347 s: 113 tests OK | 0 | b257bbc3 |
| `python -B scripts/test.py tests/invariants/test_<x>.py` for sprite_file_content, cross_part_imports, simulation_isolation, simulation_type_check, node_script_rules, application_build_drawings, application_build_output, loop2_container_sprites | 0 each | b257bbc3 |
| `node --test --test-concurrency=2` on scene-*, gathering-movements, doing-movements, drawings-*, icon*, drawings-server: 612 passed | 0 | content of 55a4320d, before the removal of one unused constant |
| `test_sprite_file_content.py` | 0 | same |
| `node --test` on scene-*, gathering-movements, doing-movements: 477 passed | 0 | d2b6bc1b |
| `npx eslint` on `src/browser/sim/data`, `src/browser/view` and the tests of the scene | first 1 (unused constant `UP`), then 0 on `src/browser/sim/data` after its removal | 55a4320d |
| `npx prettier --check` on the changed code, tests and README | 0 | 55a4320d |
| `python -B .the-way/elements/common/foundation_check.py` | first 3 errors (quotations of D-720 that did not begin a sentence, corrected), then 0 errors | d2b6bc1b |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings | d2b6bc1b |

Not run: the full gate (forbidden here, CI runs it), `tests/browser/` (CI), the other files of `tests/invariants` and `tests/balance`. `tests/sim` and `tests/quality` were not repeated after 55a4320d, which changed data of two movements, two grips and a text.

No check ran longer than 15 minutes.

**Own-work check, tests seen failing.** The code of the side was written before its tests, so each test was seen failing on a broken copy in `dist/` and passing after it was put back. Script and output: `reports/author-evidence/red.py`, `red.txt`. All broken runs exited 1:

- an action with no play: „the action sense has no movement in the scene; the section "Movements" of the skill loop2-scene-art says how to add one”, and the same for the held thing;
- an action with the movement of another; with the thing of another; a still image without a held thing; „Wyrzuć” over a second; a shift of half a pixel;
- no side at the campfire; the place turning nobody; the wrong side at the edge.

Runs before the first commit had 18 failing tests, which assumed „Eksploruj” stands with no movement, or the old lists of pictures and labels. Each was changed because the task changes that behaviour.

## Walk in the running game

System: Windows 11, headless Chromium through Playwright CLI, drawing by ANGLE NVIDIA GeForce RTX 3070 Ti, D3D11. Game: `npm run local` at `https://127.0.0.1:<port>`, composed states sent by the save request, clock held and moved by steps. Page: `npm run drawings`. The states of the walk held 52 cases: 22 (21 actions, „Opatrz” twice) for each character, and 4 cases of a walk to the edge for each.

| Case | Verdict |
|---|---|
| Every movement, mage and craftsman, 336 × 152, frames each 100 ms | captured for all; as rows of 7–8 frames I looked at all of the mage and 12 of the craftsman, his others in single frames and on the drawings page; right after the two corrections below |
| Every movement, both, 672 × 304, computer layout, frames each 350 ms | captured for all; I looked at 7 of the movements in this size, right |
| Every movement, both, reduced motion | the named image stands, with the thing in the hand; two frames 200 ms apart equal |
| Every movement, both, both sizes, facing both ways, on the drawings page | right, no gap of a missing drawing |
| „Zasil” reached from the berry bush on the right | runs left, then turns to the fire |
| Walk from the sticks to the edge, then on in place: „Wędruj”, „Idź”, „Idź — ognisko” | right, no jump at the arrival |
| Return to the edge after a fight | by the test alone, not in the browser |
| Console | no line `uncaught` or `scene-not-drawn`; expected 401 before signing in, one 409 of my own save request |

Fell wrong and corrected (55a4320d):

- The badge over the head hides on the phone all that is higher than the hat: the flame of the raised branch and the hammer over the head. The branch is held at the height of the head and the hammer at the brow. The skill now states it. No test holds it.
- At „Zasil” the log went down before the fire. It now goes level into it.

Night: the landscapes are not on `main`, so whether the seemingly glowing things are recognised at night falls to task 3, as the task gives.

**Walking in place, my judgment:** it does not look strange enough to stop. The step is clear, the character faces off the frame, and standing would hide that it walks. It stays, and D-720 says so. The question stays for the human, below.

**Faces:** in no movement does a hand or thing cover the face throughout, the spyglass aside.

## For the request

Mag:

![Każda z czynności w ruchu, mag](https://github.com/mariusznazar/screenshots/blob/0922da820c6d1c7823fca55e90e3ce457f46efed/loop2/ruchy-pozostalych-czynnosci/mag-czynnosci.png?raw=true)

Rzemieślnik:

![Każda z czynności w ruchu, rzemieślnik](https://github.com/mariusznazar/screenshots/blob/0922da820c6d1c7823fca55e90e3ce457f46efed/loop2/ruchy-pozostalych-czynnosci/rzemieslnik-czynnosci.png?raw=true)

Czy chodzenie w miejscu przy prawym brzegu nie wygląda dziwnie? Kolejno: „Wędruj”, „Idź”, „Idź — ognisko”.

![Droga do prawego brzegu i chodzenie w miejscu](https://github.com/mariusznazar/screenshots/blob/0922da820c6d1c7823fca55e90e3ce457f46efed/loop2/ruchy-pozostalych-czynnosci/chodzenie-przy-brzegu.png?raw=true)

The files are animated PNG, not GIF, because a palette of 256 colours changed the colours of the things. „Załóż” plays once in 2 s there.

## Frames for the blind look

`.runs/author-frames/a/` shows the mage, `.runs/author-frames/b/` the craftsman, each with its own order. `<label>-strip.png` holds 13 consecutive frames 200 ms apart, left to right and top to bottom, at 336 × 152 px each; `<label>/` holds the same frames one by one. The badge stands in its place with its words, icon and bar hidden. For actions at the campfire the campfire is in the picture, as in the game. „Eksploruj” lasts 5 s, so its strip shows its first half only.

Key (do not give it to the reviewer of the frames):

- a: a01 sense, a02 flintItem, a03 equip, a04 tend, a05 patch, a06 eat, a07 wrap, a08 walkTo, a09 sharpen, a10 feedCampfire, a11 repair, a12 flintCampfire, a13 lightItem, a14 craft, a15 explore, a16 walkToCampfire, a17 lightCampfire, a18 renew, a19 craftCampfire, a20 drop, a21 wander
- b: b01 craft, b02 eat, b03 repair, b04 lightItem, b05 craftCampfire, b06 wander, b07 walkToCampfire, b08 patch, b09 flintCampfire, b10 lightCampfire, b11 explore, b12 tend, b13 sense, b14 walkTo, b15 wrap, b16 feedCampfire, b17 equip, b18 drop, b19 sharpen, b20 renew, b21 flintItem

## Foundation entries

- **D-720** — row 1, row 2, row 3, projected.
  EN: The scene shows every action outside a fight and gathering by its own movement and held thing, faces the character to the campfire or right at the edge, and lets it walk on in place at the three actions of walking.
  PL: Scena pokazuje każdą czynność poza walką i zbieraniem własnym ruchem i rzeczą w ręce, zwraca postać do ogniska albo w prawo przy brzegu, a przy trzech czynnościach drogi postać idzie dalej w miejscu.
  The paragraph on the beat was already on `main` with the wording of Q4.
- **scene-picture-coverage** — projected.
  EN: Every action outside a fight and gathering names a movement no other action names and a held thing no other of them names.
  PL: Każda czynność poza walką i zbieraniem ma w danych ruch, którego nie ma żadna inna, i rzecz, której nie ma żadna inna z tej grupy.
  Written as a second sentence beside the one on resources, since one joined sentence would drop the movement of gathering.
- **D-318** — projected; the two passages of *Rationale* and *Rejected* alone.
  EN: The reasons no longer say that the scene holds no picture of making and dressing. PL: Uzasadnienie nie mówi już, że scena nie ma obrazu wytwarzania i opatrywania.
- **D-373** — projected.
  EN: The smaller flame is made from the frames of the full flame in its colours. PL: Mniejszy płomień jest zrobiony z klatek pełnego płomienia, w jego kolorach.
- **D-317** — not changed: `main` already says „the movements of the actions stand still as pictures”, which covers these actions.
- No new decision number was used.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| One file for each held thing | one sheet | 27 more small pictures to load; joining later is a change of data |
| `things-doings.ts` and `movement-legs.ts` beside the file the task names | rows in `figures.ts`, stances written twice | two more files; the conflict of tasks 6 and 9 is one line |
| The side is `mageFaces` of `SCENE_FIRE` and `rightEdgeFaces` of `SCENE`, carried by the goal | a list of actions in the scene's code | small |
| A creature that attacks turns the character before the place does | the place first | the character would turn its back to the wolf |
| Whole pixels of these movements held by the test in `gathering-movements.test.mjs`, which reads every described movement | the same test again in the new file, as To do 6 says | if tasks remove that file, the hold goes with it |
| `lightItem`, `patch` and `wrap` within the height of the hat | higher gestures | less wide a gesture |

## Reaches beyond the dispatch

None in files outside the task's subject. `movements-gathering.ts` lost its stances to the shared `movement-legs.ts`; its movements are unchanged.

## Working copies

All stood under `.runs/author/` in the worktree, the clone of the screenshots repository included, and `.playwright-cli/`; both removed. The local game, the drawings page and the browser are stopped. Left: `.runs/author-frames/` (for the blind look), `reports/author-evidence/` (scripts), `.runs/checks/author-console.txt`, `.runs/local-start/` (the skill leaves it), `.runs/quality-venv/`.

- **Other places that state what changed:** searched `src`, `tests`, `guidelines`, `.claude`, `README.md` and `foundations`, across line breaks, for actions with no movement, empty things, a trial movement, „every other action”, „cut down by hand”, „holds no picture”, „no source asks”, D-364, D-720. Changed: the entries and texts above. Named only: `src/browser/sim/data/scene.ts` and the *Rationale* of D-373 still say the smaller flame is cut down by hand, which stays true; D-445 says nobody checked walking in place, on another screen. The trial movement (To do 7) was already gone.
- **Unread material:** `guidelines/styleguide-browser-view.md` read in part (roles, drawings page, check in both layouts, style of the figures, map run); `guidelines/testing.md` without the rows of its table of trust boundaries; the ends of the *Rationale* of D-317 and of D-445.
- **Searches not found or unclear:** none
