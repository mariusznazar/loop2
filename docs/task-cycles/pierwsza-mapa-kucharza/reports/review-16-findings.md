# Findings of the review of slice 16 — to fix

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

