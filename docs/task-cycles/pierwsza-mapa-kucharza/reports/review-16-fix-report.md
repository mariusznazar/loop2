PASS 62685f781330a93490f0ef9ad99b0302f2bdf39e

# Review of the fix of slice 16's findings (d8b0add03..62685f781)

Both blocking findings are fixed, and the fix breaks nothing that blocks.

## Findings

1. **The place of those fed lies over the herb and mushroom props, against D-1097: fixed**, by the second of the two options. D-1097 now asks only that the campfire and the props of the resources their map holds may stand with those fed, and the place meets that: columns 192..241 overlap the herb and the mushroom alone, and „Las — rozstaje” holds neither. The comment of `SCENE_FED` and the test's name and quotation say the same. The second test walks every map with `fed` and fails one whose resource's prop takes their columns, so the restriction is checked once the map lands (no map holds `fed` today, so that list is empty now). `the-way` check of the quotation passes.
2. **D-1097's Verification says no test checks any part: fixed.** It names the two unchecked parts (only on their tile, each by its own satiety), in the template's form, and the pair of examples covers both.

## New in the fix diff (Minor, blocks nothing)

- **The third test asserts the overlap itself.** `tests/view/fed-pictures.test.mjs`, "a map of those fed that holds a resource ... is found out", expects exactly `forest herb` and `forest mushroom`. It tests the test's own helper against today's columns: a later move of the place off the herb, which meets D-1097 better, would fail it (`guidelines/testing.md`, "Behaviour, not implementation").
- **A comment that will be false soon.** Same file, second test: "The resources of the first map of those fed, which the data do not hold yet". The slice that adds the map leaves it stale.

The Minor finding of the first review (the integration test list of `guidelines/testing.md` does not name the file) is not part of the fix and stays.

## A note for the orchestrator

The dispatch gives as the reason for keeping the place that it is that of the sketch the human chose. The sketch does not set a column of the frame: `wedrowcy_wybrani.py` draws the group at x 38 on a crop of the forest still that starts at x 90, and `task.md` names the sketch for the figures, not for a place in the frame. Do not give the human's choice of the sketch as the ground for column 192 in the request. The verdict does not rest on it: narrowing D-1097 was one of the two fixes the finding offered, and the narrowed sentence is the cycle's, for the human to accept at the merge. Its cost is that a later map with those fed and herbs or mushrooms needs the place moved.

## Declined to judge

- D-622's "in the way of the place of a furnace" left as it is: it says what a layout keeps clear; its words on props belong to the furnace. Unchanged by the fix.

## Checks

- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs tests/view/scene-pictures.test.mjs tests/view/icons.test.mjs`: 63 of 63 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, the 2 announced D-466 errors alone.
- `npx eslint` and `npx prettier --check` on `scene.ts` and `fed-pictures.test.mjs`: exit 0.
- `PYTHONPATH=tests/invariants python <the shared queue's script> -- python -B -m unittest tests.quality.test_function_and_file_size`: exit 0, 2 tests.
- Searched `foundations`, `src`, `tests`, `guidelines`, `.claude` and `README.md` for the old wording and its distinctive words: no place left that states it.
- `npm test`: not run (rule of this computer).

## Reaches, copies, unread

- Reaches: `.the-way/elements/decisions/skill/SKILL.md` (how a changed decision is written), `tests/sim/laid-map.mjs` (the new import), `task.md` searched for the sketch and the place.
- Working copies: none in this review.
- Unread material: none of `fix.md`, the findings file and the fix report.

## Searches not found or unclear

- `task.md` gives no column of the frame for those fed.
