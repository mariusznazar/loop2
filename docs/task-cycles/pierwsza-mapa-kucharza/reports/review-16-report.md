FAIL d8b0add035f360c258acad80b5ae5c77b1c28e62

# Review of slice 16 (93fa6694f..d8b0add03)

The pictures, the loading, the README line and the trust boundary are right. Two findings block: the place of those fed lies over two props, and D-1097's Verification is now false.

## Important

### 1. The place of those fed lies over the herb and mushroom props, against D-1097

- **Where:** `src/browser/sim/data/scene.ts`, `SCENE_FED` (log x 192, old man x 196, girl x 220) and its doc comment; `tests/view/fed-pictures.test.mjs`, the second test.
- **What:** those fed take columns 192..241. `SCENE_PROPS.herb` takes 192..210 and `SCENE_PROPS.mushroom` 233..249, on the same lines. With the shipped pictures at these places, those fed share 149 opaque pixels with the herb and 72 with the mushroom when fed, 119 and 58 when hungry (`reports/review-16-compare.py`).
- **Against:** D-1097, written by this task (449ea741d): they stand "at a place of their own, so that a campfire and the props may stand there with them". D-622 keeps their place clear "in the way of the place of a furnace", and the furnace's place "lies over no prop and not over the campfire". The comment on `SCENE_PROPS` says every prop has a place no other takes, "also of resources no map holds together today, so that a new map is a change of data alone (D-18)".
- **Why it matters:** no user sees it today, since „Las — rozstaje” holds berries, sticks and moss only. A later map with those fed and herbs or mushrooms (both grow on maps of the region Las) would draw them through each other and need a change of code. The next slices lay `forest4` and draw those fed on these columns, so moving them is cheapest now.
- **The test hides it:** it is named "no campfire and no prop of the forest takes" but checks only stick, berry and moss, exactly three that pass. The code comment says they "take columns of their own (D-1097)".
- **The executor's claim is incomplete:** "no free stretch among the eight prop places is 49 columns wide" holds, but columns 282..336 are free of every prop and of the campfire. Only the furnace stands there (283..317), which D-1097 does not name. x 283, 287, 311 would end at 332. That has costs: it collides with a furnace on a map that had both, `mageAt` would move to about 236 and the character would cover much of the berry bush, and `forest4` must keep those columns clear.
- **Fix, one of two:** move the place so that it meets D-1097 and D-622 and have the test check every entry of `SCENE_PROPS`; or, where the place at 192 is to stay (the costs above), narrow D-1097 to the props of the resources their map holds, through `the-way-record-decision`, with the comment and the test name saying the same and a check that a map with those fed holds neither herb nor mushroom.

### 2. D-1097's Verification says no test checks any part, and this slice adds two

- **Where:** `foundations/decisions.md:15271-15285`; `tests/view/fed-pictures.test.mjs`, both lines `decision: D-1097`.
- **What:** "No invariant and no test checks any part of this decision" is now false. The template wants the unchecked part named (`.the-way/elements/decisions/template.md`, section Verification), and the method keeps an entry that disagrees with the code at Important.
- **The unchecked part to name:** that they are shown only while the character stands on their tile, and that each shows the picture its own satiety gives. The second `decision:` line quotes the sentence that starts with "only while the character stands on their tile", of which the test checks the columns alone.
- The executor reported it (concern 1); the file is outside the slice's Change, but the finding is within the task.

## Minor

### 3. The testing guideline's list of integration tests does not name the new file

`guidelines/testing.md`, recipe "integration test", field Files, lists the `tests/view/` files that read picture files of the game. `tests/view/fed-pictures.test.mjs` reads three and is not on it, so by the field "unit test / Files" it counts as a unit test.

## Checked and found right

- The three PNGs, laid at the places of `SCENE_FED`, differ by 0 pixels from `chosen(False)` and `chosen(True)` of the sketch script.
- Trust boundary `assets/sprites/**`: each file holds IHDR, IDAT and IEND alone with nothing after. `checkPng` takes `fed-old-man.png` and refuses it with a tEXt chunk or with bytes after IEND, naming it (`reports/review-16-crafted.mjs`). The boundary's rule and its test are unchanged, and `sprite-file-content` passes.
- The new test fails when it should, on a copy of the built files: the load lines removed (third test), the log moved over the fire (second), the frame numbers swapped (first).
- The addition to `tests/view/scene-pictures.test.mjs` follows from the Goal (common set) and weakens nothing.
- README point 2 and `PACK_OF_SPRITE` name the three files; the four icons are already in the icon lists and the icon tests pass.
- No reserved choice, no code made for a test's input. No user-visible behaviour changes, so the missing walk is right.
- The handoff gave the words of row 34; no row was missing.

## Declined to judge

- `tests/view/scene-picture.test.mjs`, "the badge shows the icon of the action ... for each action" fails at the head (`TypeError ... reading 'name'` in `badgeWords`). Out of scope of this slice, which touches nothing it reads; the handoff does not announce it, so a later slice or a fix has to take it. From reading the test, `feed` has no entry in its `TARGETS`, so it is probably a gap of the test's data from an earlier slice; I did not confirm that, nor rerun it on the base (the executor says it fails there).
- The two failures of `tests/view/drawings-list.test.mjs`: announced by the plan, until slice 23.
- The two `D-466` quotations of `foundation_check.py`: announced, until slices 21 and 22.
- The drawing of those fed, the layout `forest4` and the drawings page: later slices.

## Checks

- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs tests/view/icons.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-furnace.test.mjs`: 67 of 67 pass.
- `node --test --test-concurrency=2 tests/view/drawings-list.test.mjs tests/view/scene-picture.test.mjs`: 120 of 123; the 3 failures are the ones under Declined to judge.
- `PYTHONPATH=tests/invariants python <the shared queue's script> -- python -B -m unittest tests.invariants.test_sprite_file_content tests.quality.test_function_and_file_size`: exit 0, 8 tests, 66 s.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, the 2 announced errors alone.
- `npx eslint` and `npx prettier --check` on the five changed source and test files: exit 0.
- Pixel, overlap and chunk probe, crafted input probe, three trial breaks: as above.
- `npm test`: not run (rule of this computer). No browser run: nothing on screen changes. No check ran over 15 minutes.

## Reaches beyond the dispatch

- D-622, D-1090: what the place must keep clear and who those fed are (searched by identifier).
- D-552, D-600, D-550, D-273: the common set, the drawings page, the picture check.
- `.the-way/elements/decisions/template.md`, Verification: to grade finding 2.
- `task.md:20-75` and `maps.ts` (resources of the maps): to judge who can meet finding 1.
- `SCENE_PROPS`, `scripts/png-check.mjs`, `scripts/build.mjs`, `tests/invariants/test_sprite_file_content.py`, `tests/view/png-pixels.mjs`, `scene-picture.ts`: callers and checks of the change.
- The sketch scripts outside the worktree: read and imported with no bytecode written, not changed.

## Working copies

`.runs/review-16/` of the task's worktree (the two probes and a copy of the built files, two tests and three pictures for the trial breaks): removed. The two probes are kept as `reports/review-16-compare.py` and `reports/review-16-crafted.mjs`; the second imports by paths relative to a directory two levels under the worktree. The build wrote the ignored `dist/` of the worktree.

## Unread material

none. The guideline files `coding.md`, `coding-browser-module.md`, `testing.md` and `styleguide-browser-view.md` were read whole; the other passages of the dispatch in their ranges.

## Searches not found or unclear

- D-622's "in the way of the place of a furnace" does not say in words whether "lies over no prop and not over the campfire" carries over; finding 1 also stands on D-1097 alone.
