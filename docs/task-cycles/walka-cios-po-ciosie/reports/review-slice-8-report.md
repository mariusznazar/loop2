FAIL 0c5e7040f8f9ccc896253f129608b6958f79fb74

Slice 8, range `ed19567d..0c5e7040`. Two blocking findings, three Minor, none out of scope. The twelve movements themselves are sound; both blocking findings are about „Załóż”, taken from task 8.

## Blocking

### 1. Important - at „Załóż” the near arm lies over the face, and the face test leaves „Załóż” out

- **Place:** `src/browser/sim/data/movements-fight.ts:346-366` (`PUTS_ON`, image 0, near arm `LEVEL`, usual order of the parts); `tests/view/fight-movements.test.mjs:18-21` and `:136-138`.
- **What is wrong:** D-832 says "Neither the hand nor the thing in it covers the face of the character", with no exception for „Załóż”, which D-832 speaks of itself. In the first image (300 of 900 ms) the level near arm is drawn over the head. On the craftsman it covers three skin pixels and the moustache; on the mage it covers 31 pixels of the head, the whole lower half of the face from under the eyes.
- **Why no test shows it:** `FIGHT` is made of the actions with `combat` and the three states. `equip` has `alsoInCombat` and no `combat`, so the test never reaches `putOn`. The executor's report says the check covers "every image of every fight movement with every held thing"; it does not.
- **Evidence:** in a copy, `equip` added to `FIGHT` and nothing else changed: the test fails at `craftsman, putOn, image 0, {"near":"belt"}`. The covered pixels are printed by `reports/review-slice-8-face-probe.mjs` (`node <path>` from the root, after a build): `!` is covered skin, `X` another covered pixel of the head.
- **A way out:** the branch of task 8 has since changed this movement and the belt (`35fbbad6`, 2026-12-24 06:17:47): near arm `LOW`, the belt in the far hand (`HANGS`), belt picture 9 x 24 with the grip at 4, 7. With that movement, row and picture put into the copy, all six tests pass with `equip` in `FIGHT`. Taking the present state of that branch also keeps "unchanged" true (finding 3). The test should take in every action a fight can hold, `alsoInCombat` too, read from the data.

Contradiction: yes - D-832

### 2. Important - the code does what D-720 says it does not

- **Place:** `foundations/decisions.md`, D-720, paragraph "Two actions of a fight depart from this…"; against `src/browser/sim/data/movements-fight.ts:464-465` and `src/browser/sim/data/held-things.ts:35-49`.
- **What is wrong:** D-720 states that at „Załóż”, "for which the data hold no movement, the character stands as it does with no action", and that „Ucisk” plays "with an empty hand, since the data hold no picture of the bandage or of the compress". After this slice the data hold the movement and both pictures: the character buckles a belt, and „Ucisk” shows the bandage or the poultice. Neither sentence is true any more, nor is the part of *Rejected* for these two.
- **Why it matters:** the entry is binding and was written by this change; later slices (the plan's temporary list, Slice 24) would build on two exceptions that do not exist.
- **Where the fix lies:** in the entry, not the code. The *Goal* orders the pictures and the movement to be taken where they exist, so the executor did as told and reported the clash. The orchestrator has D-720 corrected through `the-way-record-decision`; the words "(D-720)" in D-832 for a thing with no picture need a look at the same time. The branch of task 8 rewrites D-720 too, so the two texts will meet at the merge.

Contradiction: yes - D-720

## Minor

3. **What was taken from task 8 is no longer what task 8 holds.** Bandage and poultice are the same blobs at `35fbbad6`; the belt, its row and `PUTS_ON` are not. They were the same at `d2b6bc1b`, which the executor read; the branch moved one minute before the executor's last commit. Left so, the merge meets two different `held-belt.png` and two different movements. Resolved by the way out of finding 1.
4. **No test holds that „Załóż” has a movement of its own**, nor that it plays once within a second (`task.md`, To do 3). `tests/view/drawings-list.test.mjs` holds only that a row exists. Same cause as finding 1.
5. **`.claude/skills/loop2-scene-art/SKILL.md`** (and its copy under `.agents/`) names only the file of the gathering movements as joined to `movements.ts`, lists two states where there are three, and places `THINGS` in `figures.ts`. The first came with this slice, the others with earlier ones. The executor named all three; someone has to own them before the request.

The leg poses repeated in `movements-gathering.ts` and `movements-fight.ts` are below any threshold and have a natural home after the merge with task 8 (`movement-legs.ts`); no finding.

## What was judged and holds

- **Told apart at both characters:** every image of every fight row drawn from the built data for the mage and the craftsman and looked at. The nine actions and three states differ by the shape of the body, „Ucisk” and a blow held off among them. The two knives are small, and on the mage hidden behind the hat for one 50 ms image. No held thing reaches below the ground.
- **The spear:** the slanted drawing at the hit reads as a spear, not a dart.
- **Data:** the hand is filled from the property of the action's targets, so a sixth weapon needs no line. Every action takes 400 ms, „Załóż” 900 ms.
- **Trust boundary:** the three PNG files hold only `IHDR`, `IDAT` and `IEND`, with right checksums, nothing after `IEND`, nothing after the compressed stream, exactly the bytes their size needs, and no colour under transparent pixels.
- **Tests:** no code made for a test's input. No invariant test was changed. `scene-pictures.test.mjs` and `icons.test.mjs` changed for new data only.
- **Files outside *Change*** (`held-things.ts`, three pictures, `README.md`, `icons.test.mjs`) follow from "take them unchanged where they exist".
- **The executor's walk:** agrees that players see a change („Załóż” outside a fight). Its own-work check named the right requirement, and missed it at „Załóż” (finding 1).

## Declined to judge

- The weapon that breaks, the flashes of the spells, the signs on the animal, the game showing the fight: other slices.
- The look of `PUTS_ON` beyond the face: task 8 owns it.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` is the head given | yes |
| `npm run typecheck`, `npm run build` | 0 |
| `node --test --test-concurrency=2` on the eight files of the plan with `held-things`, `icons`, `gathering-movements`, `scene-figure` | 0, 233 pass |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `npx prettier --check` (three files), `npx eslint` (two files) | 0 |
| Broken on purpose, in a copy: „Kopnij” given the movement of „Odskocz”; the weapon rows out; a club held at „Załóż”; readiness out; the order of the parts out; the last image shifted | each fails the one test meant for it |
| Face test with `equip` added | fails (finding 1); passes with the data of `35fbbad6` |

Not run: the drawings page in a real browser and the game. I looked at pictures drawn by the same `figureLayers` from the same built data, at three times the size, as still images; the movement in time and the sight at 1x on a page rest on the executor's walk. The full gate is forbidden here. Stryker is for the reviewer of the whole change (D-94). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `task/ruchy-pozostalych-czynnosci`: `movements-doings.ts`, `things-doings.ts`, the three pictures, D-720 there: to check "unchanged".
- `src/browser/view/scene-movement.ts`, `scene-figure.ts`, `src/browser/drawings/movement-rows.ts`, `src/browser/sim/data/movements-gathering.ts`: how a play fills a hand and how a figure is laid out.
- `foundations/invariants.md`, `sprite-file-content` and `scene-picture-coverage`: the trust boundary and the invariant beside D-720.

## Working copies

`.runs/review-slice-8/` (a copy of `dist`, `tests/view` and `assets/sprites`, scripts, sheets, logs): removed. The probe of finding 1 stays in `reports/`. `dist/` was rebuilt from the head and stays as ignored build output.

## Unread material

- `guidelines/testing.md`: the table of "Trust boundaries" read by search for the rows of sprites; "Changing an existing test" to "Behaviour, not implementation" read; from "Test files in the gate" on only its start, the "unit test" level and the examples; "Where in code" not read.
- `guidelines/coding-browser-module.md`: read to the rule "Efekty"; the rest not, since no module of the view changed.
- `guidelines/coding-content-data.md`: the end of the table of files and the first lines after it not read.

## Searches not found or unclear

- `spec.md` choice 5 ("with empty hands") and `task.md` ("postać zapina pas") differ on what the hands hold at „Załóż”. The belt agrees with the task and D-832, which forbids a weapon only.
