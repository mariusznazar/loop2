# Author report, znak-na-mapie

Status: DONE_WITH_CONCERNS (the concerns are in "Concerns"). Branch `task/znak-na-mapie`, base `0e9d3ced`, not pushed.

## Commits

- `4139884d` feat: the chosen drawing of the pickaxe, its poses, the variants out of the repository
- `0040daa6` feat: the marks of a map where someone is, the icons, the credits, the foundation, the tests

53 files, +965 -271 against the base. Per file: `git diff --numstat 0e9d3ced HEAD`.

## Checks

| Command | Result |
| --- | --- |
| `npm ci` (heavy queue) | exit 0 |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=6` on `tests/view/*`, `tests/sim/*`, `drawing-variants`, `ready-hands`, `scene-stills`, `drawings-server`, `mage-sprites`, `craftsman-sprites` | 7431 pass, 0 fail, exit 0 |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` | 2 tests OK |
| the same, `-p test_quality_invariants.py` | 8 tests OK |
| `npx eslint` on the changed ts, tsx, mjs files; `npx prettier` on changed sources | no finding |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |

Unchecked: `npm test` as a whole (the handoff leaves it to CI), so the account, server and browser tests (`tests/browser/`), the other quality tests, the mutation run.

Own-work check: the `icon-credits` invariant test was altered and seen failing once (`SOMEBODY_ICON` taken out of the built `INTERFACE_ICONS`: "character.svg: the section shows no credit with its page on game-icons.net", exit 1). `tests/ready-hands.test.mjs` and `tests/view/weapon-hand.test.mjs` failed with the chosen drawing before the new poses and pass after.

## Walk (headless, local start, made-up account)

| Case | Verdict |
| --- | --- |
| Badge on the circle of „Zbocze”, computer (22 px) and phone (20 px); accessible name „Czeka, ktoś tu jest Zbocze” | pass |
| Page of „Zbocze” holds „Ktoś tu jest”, computer and phone | pass |
| Pill at the left edge, computer by keyboard and phone by tap: scrolls back to the opening place, focus on the circle; phone touch area 48 px; `phone-measure.js` finds nothing but the strips that scroll | pass |
| Pill at the right edge | not walked: with today's data the only figure map stands first in its strip; unit tests hold it |
| Meeting the craftsman in a running map run: badge, pill, sentence and aria text go | pass |
| Return after „Zacznij od nowa” | not walked; the signs read the discoveries alone, held by the tests of `unmetFigure` and `stripLines` |
| „Odłup” and „Rozłup” on „Zbocze — żleb”, drawn by the graphics card (RTX 3070 Ti, D3D11): head of the pickaxe in the raised and in the hit frames | pass: a light arc with a dark outline before the rock; pose and place of the two actions unchanged |
| Icons of „Rozłup” in the rule list and of the pickaxe on the gear; the credits list | pass: pickaxe, edge-crack, character listed, no whetstone or split-rock |
| `whetstone.svg` and the icon of „Odłup” looked at in a list of their own | „Odłup” seen in the run and its badge; whetstone not seen in the game |

Console saved to `.runs/checks/walk-console.txt` and `walk-console-files.txt`; no `uncaught`, `saved-game-load` or `scene-not-drawn` line. No chronicle was saved.

Screenshots:

![Badge on Zbocze, computer](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/maps.png?raw=true)
![Pill at the edge, computer](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/pill.png?raw=true)
![Page of Zbocze, computer](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/page.png?raw=true)
![Badge, phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-maps.png?raw=true)
![Pill, phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-pill.png?raw=true)
![Page of Zbocze, phone](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/phone-page.png?raw=true)
![Chipping, raised and struck frames](https://github.com/mariusznazar/screenshots/blob/c3331de200d4678d9fb75c2786b5b1b69f3432f6/loop2/znak-na-mapie/grid-chip.png?raw=true)

## Concerns

1. The chosen drawing has a wide two-pointed head. With the shared poses it reached the face or the ground in ready frames and in movements (gathering a mushroom, wander, the frost cast, a hit taken, the bell, the paw kick). It now has poses of its own there (`own` in `ready-hands.ts`, and a new `own` on a movement image). The mushroom gathering holds it pointing back, and in two dying frames of the craftsman it stands upright by his head. These were looked at only in composed frames (ready frames), and the movement ones not at all.
2. In the hit frame of „Odłup” and „Rozłup” the handle crosses the mouth and beard, as before this change.

## Reaches beyond the dispatch

- `MovementImage.own` and its use in `scene-figure.ts`, one sentence in `.claude/skills/loop2-scene-art/SKILL.md`. Rejected: shifting the shared poses (moves every weapon), moving the grip of the pickaxe (12 faults stay at the best grip), redrawing (D-415).
- A new kind `edge-sign` of the shared `ReactButton` with kitchen-sink samples (D-44). D-44 itself is unchanged.
- A new decision D-986 where the task named D-327 for row 3: D-327 stands at 599 of its 600 words. D-327 is unchanged.
- `tokens.css` gains the measures of the badge and the pill.

## Foundation entries

| Mark | Entry | English | Polish |
| --- | --- | --- | --- |
| row 1 | D-331, badge | The circle of an open map with an unmet figure carries a light badge with a bust, and a screen reader reads that someone is there. | Kółko otwartej mapy z niepoznaną postacią ma jasną plakietkę z popiersiem, a czytnik ekranu czyta, że ktoś tu jest. |
| row 2 | D-331, edge sign | When such a circle is out of view, a pill at that edge of the strip scrolls to it; the strip opens as before; on a phone the touch field is 48 px. | Gdy takie kółko jest poza widokiem, pastylka przy tej krawędzi pasa przewija do niego; pas otwiera się jak dotąd; na telefonie pole dotyku ma 48 px. |
| row 3 | D-986 (new) | The page of such a map says „Ktoś tu jest” by the state tag and names neither the figure nor the archetype. | Strona takiej mapy mówi „Ktoś tu jest” przy znaczniku stanu i nie podaje ani postaci, ani archetypu. |
| row 3 | D-272 | The labels allowed on a picture include „Ktoś tu jest”. | Wśród napisów dozwolonych na obrazie jest „Ktoś tu jest”. |
| row 3 | D-328 | The page shows all the map holds, save an unmet figure, of which it says only that somebody is there. | Strona pokazuje wszystko, co ma mapa, poza niepoznaną postacią, o której mówi tylko, że ktoś tu jest. |
| row 4 | D-27 | Icons come from game-icons.net or are own drawings a human chose, and only the former are credited. | Ikony pochodzą z game-icons.net albo są własnymi rysunkami wybranymi przez człowieka, i tylko te pierwsze mają wpis w autorach. |
| row 4 | invariant `icon-credits` | Every icon file but `split-rock.svg` and `whetstone.svg` has a credit. | Każdy plik ikony poza `split-rock.svg` i `whetstone.svg` ma wpis w autorach. |
| projected | env fact `game-icons-edge-crack-title` | The page of the icon names it "Edge crack icon". | Strona ikony nazywa ją „Edge crack icon”. |
| projected | env fact `game-icons-character-title` | The page of the icon names it "Character icon". | Strona ikony nazywa ją „Character icon”. |
| projected | three env facts withdrawn (`stone-block`, `chisel`, `hammer-break`) | Their icon files are gone, so their titles are withdrawn. | Ich plików ikon już nie ma, więc fakty o tytułach są wycofane. |

Verification lines of D-272, D-328 and D-331 lose their prose description of tests; the tests now quote the sentences.

## Changed tests

- `strip-lines`, `region-strips`, `region-strip-layer`, `map-catalog`, `map-page`, `archetype-meeting`: the new behaviour and its new inputs (known archetypes).
- `icons`, `icon-credits`: the new icon files, the own drawings without a credit, `pickaxe.svg` taken from the page stem `mining`.
- Quotes of D-27, D-272, D-328, D-331 moved to the new sentences (also in `credits-window`, `sim/archetypes`, `headquarters-screen`, `login-card`, `page-around-card`).

## Choices

- An own drawing has `iconTitle: null` in the content rows and the credits skip it. Rejected: a separate list of own files in the view (the view would name content, against `content-identifiers`).
- The pickaxe icon is a new file `pickaxe.svg` credited as „Mining icon” with the note that the rock is gone. `character.svg` and `edge-crack.svg` have the same path data as the files at `ICON_SOURCE_COMMIT`.

## Other places that state what changed

- Updated: `README.md` (own drawings), the comment on button looks in `styles.css`, the header of `credits.ts`, the scene-art skill.
- Not changed, noticed: the styleguide of the screen „Mapy” says a reader reads „Otwarta” while the code says „Czeka” (older than this change).
- Search for `mining.svg`, `stone-block`, `chisel`, `hammer-break` and the removed variants outside `.the-way`: only the withdrawn-identifiers table and a made-up address in `tests/drawing-variants.test.mjs`.

## Not read

The decisions list file the handoff names (`.runs/decisions-list/...`) and `guidelines/coding-content-data.md`.

## Working copies

In `.runs/author/` (scripts, logs, composed frames), `.playwright-cli/` (browser files) and `.runs/screenshots/` (clone for the push), all under the worktree and all removed. `.runs/checks/` keeps the console of the walk.

## Round 2: content-data guideline and the pickaxe poses

Status: DONE_WITH_CONCERNS. No file of the repository changed, so there is no new commit; HEAD stays `0040daa6`.

Checks: `node --test tests/ready-hands.test.mjs tests/view/weapon-hand.test.mjs`, 11 pass, 0 fail. The code is the one the checks of the first round ran on.

**`guidelines/coding-content-data.md`** read whole and the changes under `src/browser/sim/data/` checked against it: no departure. The new imports stay within the simulation and read no clock or environment; the changes add, remove and rename no identifier of a data catalog, so `former-names.ts` and its register take no row; no new data file, so the table of files stands. It moves off "Not read" above.

**Poses.** Every movement image and ready frame where the pickaxe has a pose of its own (44 frames, the older own poses included) looked at in composed frames, the doubtful ones at 8 times the size.

![Every frame with a pose of its own for the pickaxe; the last two cells are variants not in the game](https://github.com/mariusznazar/screenshots/blob/9587d3ac9ac98376296a275ce3cfceb499f0304d/loop2/znak-na-mapie/kilof-pozy.png?raw=true)

- Looks right: the movements (mushroom gathering with the pickaxe behind the back, wander, frost cast, hit taken, bell, paw kick), the standing and going frames, the mage's dying frames, the craftsman's dying frames 12, 13 and 16. The hand lies on the handle, nothing is under the ground, the face is free. In the paw kick's third image the head is mostly behind beard and arm.
- Looks wrong, not fixed: the craftsman's dying frames 14 and 15. The hand holds the pickaxe by the tip of its head, and the handle stands upright beside him.

**Why 14 and 15 stay.** Searched all eight directions with shifts from -16 to 16 across and -10 to 16 up: the only poses with the face free and nothing under the ground are those with the handle standing upright. A pose that holds it by the handle either goes 3 to 4 pixels under the ground, or covers 1 pixel of the face, which D-832 and the test forbid.

**Question for the orchestrator.** Frames 14 and 15 of the craftsman's dying:
a) as now: the rules hold; for a moment of the death the pickaxe reads as dropped head down beside him, not held;
b) the variant of the last two cells (`UP_BEHIND`, shift -4,1 and -1,-2): held by the handle and natural to the eye, at the price of 1 face pixel, which needs an exception in D-832 or in the test.
I recommend a: it breaks no decision, and the fault shows only while the craftsman falls with a pickaxe in hand.

Working copies: `.runs/author/`, `.playwright-cli/`, `.runs/screenshots/` under the worktree, removed. The sheet was drawn in the headless browser on an empty page; the game was not started.

## Round 3: the fix of the review's findings, and the attempt on dying frames 14 and 15

Status: DONE. Fix range from `0040daa6`.

- `83e3fc5a` fix: the findings I1, I2 and M1 to M5
- `87b85348` fix: the attempt on frames 14 and 15

### Findings

All fixed, none contested.

| Finding | How | Shown by |
| --- | --- | --- |
| I1 | A new case in `region-strips.test.mjs` gives Las — głębiej II a figure for the case: a sign on each side, the scroll to 430 px, the bust in the sign, the top corner of the sign and the upper right of the badge. *Verification* of D-331 stands: what it names as unchecked is still so | with `scrollLeft = 0` in the built strip the case fails ("expected 430, got 0") |
| I2 | A departure of `edge-sign` in the styleguide, the kind in the list of `coding-browser-module.md`, a case in `shared-controls.test.mjs` | the case passes; test of guideline tables passes |
| M1 | Standing frame 1 of the mage takes the pose of frame 2 | hand tests pass; the frame is on the new sheet |
| M2 | `elementalMage` in the six test files the finding names | tests pass |
| M3 | The sentence on the own drawings moved behind "Their sources lie in ..." | read |
| M4 | The comment cites D-986 | read |
| M5 | D-541 and D-986 in the *Decision* line of "The screen Mapy", D-331 in the row `text-strong` | foundation check 0 errors |

### Frames 14 and 15 of the craftsman's dying

The attempt worked, so it is taken. The pickaxe takes the shifts of variant b (`UP_BEHIND`, -4,1 and -1,-2, not moved further) and lies under the head: a pose of a ready frame may carry `behindHead`, which puts the weapon one depth below the near arm, under the layers there. It covers no face, stays above the ground and stays at the back from frame 13 to 16. D-832 and the faults test are unchanged. A new test in `ready-hands.test.mjs` holds that `behindHead` stands only where the head is right under the near arm; the scene-art skill names the field. Looked at in composed frames, not in the running game. It replaces concern 1's and round 2's "stands upright by his head".

![Every frame with a pose of its own for the pickaxe; frames 13 to 16 of the craftsman's dying in the first row](https://github.com/mariusznazar/screenshots/blob/81ef8151120437c847299cbe69d1902d208a8aab/loop2/znak-na-mapie/kilof-pozy-2.png?raw=true)

This sheet replaces the one of round 2 in the request.

### Checks

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=6` on the view, sim, drawing and sprite tests (as in round 1), on `87b85348`'s tree | 7434 pass, 0 fail |
| `unittest` on `tests/quality/test_[fqgs]*.py` | 37 tests OK |
| `npx eslint` on the changed files; prettier | no finding |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |

Unchecked: `npm test` as a whole, left to CI.

### Defects left uncorrected

- `tests/sim/completed-understanding.test.mjs` passes `"mage"` as an archetype, which the game calls `elementalMage` (the review's M2 names it as older).
- `guidelines/styleguide-browser-view.md`, "The screen Mapy": says a reader reads „Otwarta” where the code says „Czeka” (older).
- `tests/view/shared-controls.test.mjs` has no case for the kinds `tile`, `item-tile`, `explain`, `thing-tile` and `collapser` (named by the review, older).

Working copies `.runs/author/`, `.playwright-cli/` and `.runs/screenshots/` under the worktree removed.

## Round 4: finding F1 of the review of the fix

One fix past the limit of rounds, allowed by the requester's day advisor, not confirmed by the requester. `bc1af3da` copies `.claude/skills/loop2-scene-art/SKILL.md` over the copy in `.agents/`, byte for byte. `python -B -m unittest discover -s tests/agent_workflow`: 89 tests OK. F2 (the comment over `readyFrame` in `worn-layers.ts`) stays, as told. A defect of the earlier rounds: `tests/agent_workflow` was not run and the copy was not looked for after the skill was changed.

## Return step

Status: DONE. Commit `3de1610f`, on the tree at `bc1af3da`.

**Compared with the code:** the entries the change writes (D-27, D-272, D-328, D-331, D-986, `icon-credits`, the two new environment facts and the three withdrawn), the decisions the task names (D-327, D-541, D-134, D-149, D-396, D-601, D-415, D-720), those a search of the foundation by the names and words the code adds found (D-43, D-44, D-280, D-291, D-325, D-416, D-446, D-539, D-540, D-543, D-711, the glossary's "page of a map" and "badge of an item"), the part map (no file of a touched part is new to it), and the comments, test names and guidelines that state what changed. The statements of D-327, D-540, D-601 and D-720 still hold.

**Written:**

| Place | What | Mark |
| --- | --- | --- |
| D-44 | A new sentence: "The screens build from the shared controls as well the sign at an edge of a strip (D-331), a light pill with an icon and an arrow toward that edge." In Polish: ekrany budują ze wspólnych kontrolek także znak przy krawędzi pasa, jasną pigułkę z ikoną i strzałką w stronę tej krawędzi. The entry also drops its `tests:` clause, and its pair of examples keeps the unchecked parts alone. | the cycle's |
| D-134, D-149, D-291 | The `tests:` clause removed, since the change altered what a test of theirs checks; unchecked parts named; the pair of D-134 removed, both its parts being held. | none |
| tests | New `decision:` lines for D-44, D-134 and D-291; the line of the `unmetFigure` test now quotes D-331, the sentence it holds, not D-541. | |
| `src/browser/view/worn-layers.ts` | The comment over `readyFrame` now says where a weapon whose pose lies behind the head stands (F2 of the review of the fix). | |

No settlement of *Settlements to record* was missed. No new glossary term, environment fact or source. The two choices that bind after the merge already stand where they belong: a weapon's own pose and one behind the head in the skill `loop2-scene-art`, and the `null` title of an own drawing in the comment of the field in `sim/data/actions.ts` and `items.ts`.

**Parts and their checks:**

- D-27, icons from game-icons.net or own drawings, kept in `assets/icons/`: `tests/view/icons.test.mjs`. That a human chose an own drawing: unchecked. A credit for each icon from game-icons.net and none for an own drawing: `icon-credits` and `tests/view/icons.test.mjs`.
- `icon-credits`: its test.
- D-272, „Ktoś tu jest” among the labels on the picture: `tests/view/map-page.test.mjs`; its colour and shadow there: unchecked.
- D-328, the unmet figure left untold: `tests/view/map-page.test.mjs`. What the program editor offers after the page: unchecked.
- D-331, the badge on the circle and whom it follows, its reading, the sign at each edge, where it scrolls and the focus: `tests/view/region-strips.test.mjs`, `tests/view/strip-lines.test.mjs`, `tests/view/shared-controls.test.mjs`, `tests/sim/archetype-meeting.test.mjs`. Measures and colours of the badge and the sign, and the field of the touch: unchecked.
- D-986, the sentence after the tag and no name or archetype: `tests/view/map-page.test.mjs`. Wrapping and colour: unchecked.
- D-44, the sign at an edge built from the shared controls: `tests/view/shared-controls.test.mjs`.

**Checks:** `npm run build` passes; the eight test files touched by this step or nearest to it (`archetype-meeting`, `knowledge-card`, `map-catalog`, `run-header`, `shared-controls`, `icons`, `weapon-hand`, `ready-hands`) exit 0; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors, 0 warnings. `npm test` whole is left to CI.

Working files of this step stood directly in `.runs/` of the worktree (two scripts, two logs, two copies of `decisions.md`), not in a directory under it as the rule asks; all six are removed.

## Fix of the review of the return step

Status: DONE. Commit `4fb6f380`; it changes `tests/view/shared-controls.test.mjs` alone.

- **F1, fixed** with tests that carry a line `decision:` for D-44, over the computer layout and the blocks of the narrow window: a new one for the text of the button in `positive` at rest and under the pointer, a new one for the sentence under a form in `warning`, and the test of the destructive button's frame and text now reads every layout.
- **F2, fixed** with a new test: the sign at an edge has its ground in `text-strong` and the radius of a pill, at rest and under the pointer, in every layout.
- **Check that shows it:** with `styles.css` changed for a moment (the `positive` text neutral under the pointer; in the phone layout the destructive text and the form sentence neutral and the sign square), these four tests fail; with the file restored all tests of `shared-controls.test.mjs` pass. eslint and Prettier clean, `foundation_check.py` 0 errors.
- **F3** (Minor) stays for the request's list.

D-44's *Verification* is unchanged: its two unchecked parts stay the only ones. Working files stood in `.runs/author/` under the worktree and are removed.
