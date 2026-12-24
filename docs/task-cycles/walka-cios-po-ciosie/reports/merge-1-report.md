# Report - merge 1 of `main`

- **Status:** done with concerns. The one concern is a failing invariant test that stands on our branch since Slice 3, not since this merge (section "Concern").
- **Commit:** a969e063, a merge of a5e7c46a (ours) and b6d9a9f5 (`origin/main`). Not pushed.
- **Size against our side:** 40 files, 1450 lines added, 843 removed. Nearly all of it is the gathering task as it stands on `main`; what I wrote by hand is only in the seven files below.

## How each conflict was resolved

| File | Resolution |
|---|---|
| `foundations/decisions.md`, D-317 | Our sentence (a turn of a fight; the light) with main's words "the movement of a gathering" in place of "bending through a gathering", in the rule and in *Verification*. Main's "the scuffle through a combat" and "the tint" stay out: our side had removed them. |
| `foundations/decisions.md`, D-720 | Both sides in full: our paragraph on the actions of a fight, main's on „Zbierz” and „Obchód”, main's on the beat outside a fight, our two exceptions („Załóż”, „Ucisk”). Our old sentence on the prop of each resource gave way to main's wider one. *Verification* holds the invariant, main's tests and the examples of both; *Rationale* and *Rejected* hold both. D-830 to D-835 are untouched. |
| `guidelines/styleguide-browser-view.md` | Our text (the weather) with main's `movements*.ts`. |
| `src/browser/drawings/drawings-page.tsx` | Main's list without the trial, our `drawnMaps`. |
| `src/browser/sim/data/figures.ts` | Main's form of the torso (one cell for a drawing, no posture of the legs); `CREATURE_FIGURES` stays removed. |
| `src/browser/view/scene-memory.ts`, `src/browser/view/scene-timeline.ts` | Main's round (`round`, `onRound`) beside our warmth, which replaced the tint. |
| `tests/view/scene-pictures.test.mjs` | Our sets for each kind of place; the set of a map now also holds `mage-parts.png` and `craftsman-parts.png`, since the game's plays name described movements. Cause of the changed expectation: D-711 with main's plays. No assertion dropped. |

## Checks

| Command | Exit code |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before and after the commit | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` over every `tests/view/scene-*.test.mjs` and `tests/view/drawings-*.test.mjs`, and `creature-movements`, `gathering-movements`, `gear-words`, `icons`, `icon-credits`, `camp-picture` (view), `mage-sprites`, `craftsman-sprites`, `drawings-server`, `scene-stills`, `drawing-variants`, `encounter-turns`, `encounters` (sim) | 0, 828 of 828 pass |
| `heavy.py -- npm test -- tests/invariants/test_application_build_drawings.py` | 0 |
| `heavy.py -- npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` | **1**, see "Concern" |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `heavy.py -- npm test -- tests/quality/test_quality_invariants.py` | 0 |
| Prettier `--check` and ESLint over the changed `.ts`, `.tsx`, `.mjs` files | 0 and 0 |

Not run: the full gate (forbidden by the handoff); the game or the drawings page in a browser, so nobody has looked at the merged scene.

## Concern - `simulation-isolation` fails on our branch

`tests/invariants/test_simulation_isolation.py` reports: "src/browser/sim/data/movements.ts names the host global Image". The cause is the name of the type parameter in `TimedMovement<Image extends …>`, lines 38 and 39 of `src/browser/sim/data/movements.ts` at a5e7c46a, which came with Slice 3 (072606f8); `main` has no such line. I read this from the two versions of the file and did not run the test on a5e7c46a. CI will stop on it.

Recommended fix: rename the parameter, for example to `Step`; no behaviour changes. I left it out because it is a defect of an earlier slice and not of the merge. Slice 3's checks in the plan do not name this test, so later slices that write into `src/browser/sim/` would not notice such a fault either (Slices 5, 6, 7, 8, 9, 16 and 26).

## Is the trial movement gone

Yes, whole: `trial-movement.ts`, `trial-thing.png`, everything about it in `drawings-page.tsx`, `movement-rows.ts` and `scripts/drawings.mjs`, the pattern `src/browser/drawings/*.png` in the part map, its tests and its passage in both copies of the skill. `git grep -E "trialOf|TRIAL_ID|trial-(movement|thing)"` over `src`, `scripts`, `tests`, the part map and the skills finds nothing.

## What the gathering task changed that bears on a fight

- **A second place at each resource.** Each row of `SCENE_PROPS` has `across: { mageAt, mageFaces }`. `propPlaces(target)` gives both places; `propSide(target, mageX)` now takes where the character stands.
- **`src/browser/view/scene-round.ts`.** With „Obchód” the character repeats the movement, walks across the prop in 640 ms, repeats it there and goes back. `SceneMemory` has a new field `round`; `shown` is counted from it at each instant (`onRound` in the timeline, called by `walkSettled` and `sceneAt`). So during „Obchód” `memory.shown` as kept is not where the character is; `reachedAt` on a memory passed through `walkSettled` gives that.
- **An attack may come at any point of a crossing.** By the code the round then ends and the character stands where it had got to, also between two whole pixels. Another „Obchód” after the fight begins a new round at the first place.
- **The side the character turns to.** While it gathers, the prop decides, by the place it stands at; otherwise the creature or the met archetype, then the way it walked. In a fight nothing changes unless a play of a fight sets `turnsToProp`.
- **Fields of a play.** `PlayRow` has `walksAcross`, and what `chooseMovement` returns has `walksAcross`. `gather` and `patrol` take `targets: GATHERING_TARGETS`, with `stand` for a target that has no row.
- **`THINGS` has no new field and no new row.** The gatherings hold nothing; `THINGS` is still in `figures.ts`.
- **A figure's torso** has one cell for each drawing, no list; `LegsPosture` and `TorsoCell` are gone.
- **The scene already loads the parts of both characters**, since the gatherings are described movements. The bend sheets are loaded and shown by nothing.
- **The flying icon** follows a character on its round: `flightOf(memory, character, instant)`.
- **The invariant `scene-picture-coverage`** now also asks for a movement of gathering "that no other resource and no other action names". `tests/view/gathering-movements.test.mjs` holds it, and holds every described movement in `MOVEMENTS` to whole pixels.

## Where a later slice of the plan no longer fits the code

- **Slice 6:** its condition "if the merge already brought things there" did not come true: `THINGS` moves with no row of the gathering task. The section "A thing in a hand" of the skill is at lines 245-262, not 228-246.
- **Slice 7:** the row fields of task 7 are in; the new field stands beside `walksAcross`. The skill's section "Movements" begins at line 198 and runs to 300.
- **Slice 8:** the pattern to follow exists, `movements-gathering.ts` with `...GATHERING_MOVEMENTS` in `MOVEMENTS`. No movement of a fight may be a copy of a gathering one, or the new invariant test fails. In `tests/view/scene-pictures.test.mjs` the parts of the characters are in the set already; only the held things are new there.
- **Slice 10:** falls out, by its own condition. Slice 11, which depends on it, is free of it.
- **Slice 11:** `movement-rows.ts` is smaller, with `presentCell` and `movementRows` without the trial. `scripts/drawings.mjs` refuses any picture the data name outside `/sprites/`.
- **Slice 16:** the most affected.
  - The second places exist, so its test must go over `spot.across`, and over the places in between, where an attack can catch the character.
  - By the rule of the side, a creature with a gap of 14 px stands on the right only while the character's frame begins at 213 px or less (225 px today). So the fight goes to the left at the berry bush from both places (224 and 256) and also at the far place of the mushroom (225). The plan names only the bush.
  - The test "a creature beside the mage at a prop stands whole in the frame, on the right but at the far side of the berry bush" in `tests/view/scene-props.test.mjs` and the comment of `SCENE_FIGHT` say the old thing.
  - The far place of the fibre begins at -17 px, so the lying mage has to be checked there too.
- **Slice 20:** `SceneMemory` has `round`. The kept place of the fight has to be taken from the place reached, as `mageDrawn` in `scene-memory.ts` does, not from `memory.shown.x`.
- **Slice 21:** the timeline works on the memory passed through `onRound`; the place of a fight can be a fraction of a pixel.
- **Slice 22:** a character whose „Obchód” goes on after the fight walks back to the first place and begins a new round. "Its next walk held at the start" has to hold with `round` set as well.
- **Slice 23:** `flightOf` has another signature, and the end of the flight moves with the character on a round. The change to the view comes after that.
- **Slice 27:** the invariant's sentence is longer now; the new words are added to it. `tests/view/gathering-movements.test.mjs` is one more test of it. Nothing of task 7 belongs on the temporary list, only what task 8 owes.
- **Slice 28:** task 7 is in, so only tasks 3 and 8 stay open. The sections "Flashes" and "Who judges" of the skill begin at lines 389 and 413.
- **Slice 29:** the passage about the trial is gone already; the one on `CREATURE_FIGURES` (line 286 of both copies of the skill) still waits for it and is untrue today.
- **Estimate of size:** the timeline has 572 lines of code, not 552; the memory 374; the host 604 as planned.

Slices 5, 9, 12 to 15, 17 to 19 and 24 to 26: I read them and found nothing the merge breaks, beyond line ranges that moved.

## Own-work check

The likeliest fault was a sentence of one side lost in D-317 or D-720. The foundation check compares the quotations in the tests of both sides with the entries and found none missing; I also read the joined D-720 whole.

## Other places that state what changed

- Searched: the tint (`tintShown`, `tintAfter`, `TINT_`), `LegsPosture`, `CREATURE_FIGURES`, the trial, and lines `main` added that speak of the tint. Changed: the comments in `scene-memory.ts` and `scene-timeline.ts`, which now say warmth.
- Named only: line 286 of `.claude/skills/loop2-scene-art/SKILL.md` and of its copy in `.agents/`, left to Slice 29.

## Choices

- The two paragraphs of D-720 stand one after the other, so both hold the words "a player who reads no word tells one action from another at 1×". Rejected: one joined sentence, which would break the quotation a test of `main` holds. Cost if wrong: one repeated clause.
- The isolation fault is reported, not repaired. Cost if wrong: one more short step before the next slice.

## Reaches beyond the dispatch

`.claude/skills/loop2-scene-art/SKILL.md` in part and `scripts/test.py` (first lines), to see what the merge moved and how one test file is run.

## Working copies

`.runs/merge-1/` held only my script and the outputs of the checks. I removed it.

## Unread material

- `guidelines/testing.md`: read lines 1 to 156 (long table rows cut) and 370 to 438, not the rest (trust boundaries, mutation testing, recipes, examples).
- `guidelines/coding-browser-module.md`: read to about 30 000 characters; the end of its examples not read.
- `guidelines/styleguide-browser-view.md`: only the passages in conflict.
- `foundations/decisions.md`: the changed passages and D-720, D-830 to D-835; not the other entries whole.
- `task.md` and `spec.md`: not opened; the conflicts did not need them. `plan.md` read whole.

## Searches not found or unclear

none
