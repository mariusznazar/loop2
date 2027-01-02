# Report: merge of main (a42951e35) and slices 6, 14, 18 brought up to date

**Status:** done with concerns

## Commits

- `0cb028389` merge of origin/main, with the two conflicts resolved and one stale test line removed
- `4696c15fc` the refusal of a folder named like a sprite moved into `tests/invariants/test_sprite_file_content.py`
- `47f566f0a` the tabs browser test: one wheel check per tab, instant scrolls for the measurements

## Conflicts

`foundations/decisions.md`, four hunks:

- D-04, *Verification*: the branch's wording. It names the parts of the hints of the tutorial, which main only summed up. Main's binding words and *Rationale* on the camp picture (D-1690) came in by the auto-merge.
- D-532, first paragraph: the branch's condition in place of the list. Main's sentence "Among those memories of the page are also the ones D-1690 names ... D-1691 ..." is gone with the list; D-1690 and D-1691 name their memories themselves, so the condition allows them. Main's sentence on the camp picture in the second paragraph stays.
- D-532, *Rejected*: the branch's text, with main's two entries on the memories and the pictures of the camp picture.
- D-502, *Verification* and *Rejected*: both sides joined (the close-up's place and the chosen tab unchecked; main's rejected way of the camp picture and the branch's "unknown" for the tab sentence).

`guidelines/testing.md`, the *Files* list of the integration recipe: main's list (with `camp-scene` and `camp-pictures`), without `tests/png-check.test.mjs`, which stays in the unit recipe.

## Corrected after the merge

- `tests/view/headquarters-screen.test.mjs`: removed the branch's `decision: D-502` line that quoted the picture band at the top of Siedziba. The lines beside it already cite D-502 for the tabs. The foundation check reported it.
- `tests/static-files.test.mjs` removed. Its refusal is now a case of `tests/invariants/test_sprite_file_content.py`, which a part claims: a folder `loop2-probe-folder.PNG` under `assets/sprites/` stops both builds by its name. Both real builds call `checkSpriteFiles`, which calls `checkPictureFiles`. The new case was not seen failing with the refusal broken.
- Slices 6, 14 and 18 checked against the new Siedziba: nothing else in their decisions became untrue (D-276 still finds the tabs of Siedziba in D-502; D-421 took main's "picture band" and kept `.part-name`).
- Sentences the branch changed in files main changed too (the log, glossary, invariants, part map, styleguide, both skills): the ones read on the camp picture and the size of the save still hold. I read them by the diff and a search for words of Siedziba, the band, the save and KiB, not by comparing the skills with the running game again.

## The tabs test (item 4)

About 230 s before, 12 to 14 s now (about 10 s before slice 18). A trial with `html, body { overflow: hidden !important }` failed it: "headquarters, the tab 1, phone layout: the page does not scroll under the wheel" (exit 1). The trial line is removed.

## The bar of tabs on the journey screen (item 5)

The measurement, not the product. Probe in the headless test browser, journey screen, phone layout 360 x 740, tab "Teren":

- The one visible `.tab-bar` (`run-phone-tabs`) stands at document y 771 at scroll 0 and 40. At scroll 796 it stands at the top of the window (top 0), as D-276 says.
- The frame of the journey's world (`.journey-world-frame`) scrolls by itself, with 72 px of vertical room. From the bottom of the page, the first wheel turn of -100 moved no page (y stayed 796, frame at 0 of 72 afterwards); the next turns took the page down to 0.
- The old wheel loop read a turn that moved nothing as the end. My reading of the slice's numbers, not reproduced as such: its reset stopped near scroll 593, so the start read 178 px in the window, which is 771 - 593.

The test now measures the start after an instant scroll to 0, and its wheel check tries further turns.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |
| `npm run typecheck` | 0 | |
| `npm ci` (through `heavy.py`) | 0 | npm printed an audit notice, not looked into |
| `npm run build` | 0 | |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | 75 pass |
| `npm test -- tests/view/run-screen-phone.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/character-screen.test.mjs` | 0 | 49 pass |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 88 pass |
| `npm test -- tests/account-api.test.mjs` | 0 | 41 pass |
| `npm test -- tests/http.test.mjs` | 0 | 105 pass |
| `npm test -- tests/png-check.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/descriptions-setting.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/judging-cache-page.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/maps-record.test.mjs` | 0 | 10 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` (through `heavy.py`) | 0 | 7 pass |
| `npm test -- tests/browser/screen-acts.test.mjs` | 1 | first run of the rewrite: the two drag tests called the removed `wheelTo`; fixed |
| the same, after the fix | 0 | 6 pass |
| `npm test -- tests/quality/test_quality_invariants.py` (through `heavy.py`, `LOOP2_INVARIANT_PROCESSES=2`) | 0 | 8 pass |

## Unchecked

- The full gate (`npm test`), and CI on the pushed request.
- `tests/browser/screen-layout.test.mjs` and the other test files main brought in, which this merge did not touch by hand.

## Concerns left from earlier slices

- Under D-532's condition each memory needs a decision that names it. Slice 14 found no plain naming for the chronicle's tab and filter (D-383) and the previous-save privilege the page keeps (D-400, D-402). Unchanged by this merge.
- D-550 still says the scene may remember only what D-04 and D-532 name, and D-532's first paragraph now names nothing itself.

## Working directories

`.runs/merge/` held the probe, a copy of the test for the trial and the logs; removed.

## Unread material (given when asked again)

**Unread material:** decisions.md read in part (conflict hunks and the decisions of the conflicts); testing.md only the conflict hunk; test files around the stale lines; changed sentences read as diffs.
