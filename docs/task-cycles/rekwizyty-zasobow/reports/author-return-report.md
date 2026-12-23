# Author return report — rekwizyty-zasobow

- **Status:** done with concerns

The concern is the foundation check: it ends with 2 errors that this change did not bring and that will stop CI.

**Commits:** none. The comparison at head `6f1d4f39` found nothing in the product or the foundation to correct. No file of the product changed in this step.

## Foundation compared with the code

| Compared | With | Result |
|---|---|---|
| D-316, D-318, D-364, D-365, D-366 | `scene-picture.ts`, `scene-actions.ts`, `scene-gathering.ts`, `SCENE_PROPS` | match: the props come from the resources of the map of the run; „Zbierz” and „Obchód” lead to the prop; facing, icon and dust read `SCENE_PROPS` for every resource, with no other case |
| D-271, `sprite-credits` | the files in `assets/sprites/`, `README.md` point 2, the table in `tests/view/icons.test.mjs`, both copies of `loop2-scene-art/SKILL.md` | match; the two copies of the skill are the same |
| D-415 | the numbers and pictures in `author-report.md` | match |
| D-720, `scene-picture-coverage` | `SCENE_PROPS` (`satisfies Record<ResourceId, ScenePropSpot>`) and `tests/view/scene-props.test.mjs` | match |
| D-18, D-272, D-315, D-317, D-319, D-349, D-372, D-539, D-540, D-554, D-600, D-601 | the changed code | still true; none needed a change |
| `sprite-file-content`, `content-identifiers`, `loop2-container-sprites` | the new files and the view's code | still true by reading; the container was not run |

My own search, by the names and words the code adds: `SCENE_PROPS`, `mageAt`, `mageFaces`, `bendFacing`, prop, sticks, bush, moss, fibre, "feet", "own drawings", "packs", in the foundation, the guidelines, the skills, `README.md`, the comments of `src/browser/` and the names of the tests of the scene. No place states the old behaviour as what holds today. The *Rejected* of D-316, D-318 and D-365 names it as a way not taken, which stays.

Examples against tests: no test holds a part that the pairs of D-271, D-316, D-318, D-364, D-365 or D-415 name, so no pair was cut.

## By kind of entry

- **Decisions:** nothing new. D-720 is the only number used; D-721 to D-729 are free.
- **Invariants:** nothing new. `scene-picture-coverage` and the changed sentence of `sprite-credits` stand as committed.
- **Environment facts:** none. The four drawings are traced from no outside source, and the facts on the packs are unchanged.
- **Glossary:** none. "Prop" has the meaning a reader who knows games takes, and D-720 says what it is here; no other new word is used in a meaning of its own.
- **Part map:** no change. `assets/sprites/**`, `tests/view/**` and `src/browser/sim/**` cover every new file, and no part gained a dependency or a trust boundary.

## Projected entries

| Projected entry of the task | Where it went | Mark |
|---|---|---|
| D-316, the sentence on the props | D-316 | the cycle's: the sentence is the projected one; one sentence on the tint was reworded to keep the entry within 600 words |
| D-318, whole | D-318 | the cycle's: the binding text is the projected one; examples changed |
| D-364, part | D-364 | projected |
| D-365, whole | D-365 | projected |
| D-366, whole | D-366 | projected |
| D-271, part | D-271 | the cycle's: narrowed to the props of the four things; a pair of examples added |
| D-415, part | D-415 | the cycle's: the sentence is the projected one; a pair of examples added |
| (new) How does the scene show what the character does?, part | D-720 | the cycle's: the part on the prop; "the thing it is gathered from in the scene" added |
| `scene-picture-coverage`, part | `scene-picture-coverage` | projected, the part on resources |

`sprite-credits` was changed with no projected entry and is the cycle's.

The movement of each resource (task 7), the other actions, creatures and items (tasks 7 and 9) stay out, since this code does not make them true.

### Parts added, word for word

- **D-316**, in place of "it leaves the brightness of the picture as it is and has no effect in the game": "it changes neither the brightness of the picture nor the game".
- **D-318**, complies: "„Zjedz — Grzyb” leaving it where it stands". Violates: "a mage walking to a prop for „Zjedz — Grzyb”". They stand in place of the examples on „Zbierz — Grzyb” and „Zbierz — Zioło”, which the new text turns around.
- **D-271**, complies: "the mushrooms of the scene drawn from nothing for the game, in the outline and the few colours the pack's things have". Violates: "the prop of a resource traced from the picture of a pack the game does not use, with its colours changed".
- **D-415**, complies: "the prop of a new resource drawn by its maker, merged with its picture in the request and redrawn later because the human asked for it". Violates: "a new resource held back from the merge until the human picks its prop".
- **D-720**: "the thing it is gathered from in the scene".
- **`sprite-credits`**, in place of "the pack of each file being the one": "the pack of each file that comes from one being the one".

## Settlements to record

| Row | Went to |
|---|---|
| 1, every resource has a place of its own that overlaps no other | data and test, as the row says: `SCENE_PROPS` in `src/browser/sim/data/scene.ts`, held by `tests/view/scene-props.test.mjs`. No entry. All seven have places of their own, so the exemption for fibre and stone, and its test, were not needed. |

**Choices of the cycle** that stay rows of the questions table, with no entry: the exact places; the comparison of pixels in the test of a repeated picture; fibre drawn as dry grass.

## Corrections of my earlier report

`author-report.md` was wrong in two things, now corrected in the file:

1. It said the reworded sentence of D-316 was about the frost. It is about the tint of the light.
2. It marked D-316, D-318, D-271, D-415 and D-720 as projected. The parts added make them the cycle's, so the request puts each before the human.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, described below |
| `python -B .the-way/instruction-files/check_instructions.py` | not read | 0 errors, 0 warnings |
| `node --test --test-concurrency=3` on `scene-props`, `scene-picture`, `icons`, `scene-timeline` and `scene-timeline-effects` of `tests/view/` | 0 | 203 pass, 0 fail |

Did not run: the full gate and a browser, as the dispatch gives; `test_loop2_container_sprites`, which needs Docker and which I had stopped unfinished in the first stage.

## Problems as observed

- `foundations/invariants.md` lines 531 and 611: `application-build-drawings` and `drawings-server-access` read `test`, and no tracked test has an `invariant:` line for either. They came with `419f5f7a` of the drawings-page branch and stand after its merge up to `c61989b7`. `npm test` runs this check, so CI on the request will stop until that branch brings the tests. I did not write them: they belong to that task.

## Reaches beyond the dispatch

D-272, D-539 and D-601 read for the comparison; `tests/invariants/test_application_build_drawings.py` read in part for the problem above.

## Working copies

None made.

## Unread material

none

## Searches not found or unclear

none
