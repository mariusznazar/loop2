# Findings — the Minor findings of the review of the whole change, in the reviewer's words

### Minor 1 — D-1300 names too little as unprotected (in the task)

Place: `foundations/decisions.md`, D-1300, *Verification*; `src/browser/view/stage.ts`, the call of `addStars`; `src/browser/view/stage-finish.ts`, `starred()`.

The entry says that no test checks only that the stars on the canvas do not change while the scene goes on. More is unchecked. The tests hold the value of the look (`scene-look.test.mjs`) and the mesh `addStars` builds (`scene-stage-stars.test.mjs`). No test holds that the stage calls `addStars`, nor that the finish puts the star's colour where the picture stayed clear, after the blur. With either removed, no star would be seen, and nothing found in the tests would say so.

Evidence: a search of `tests/` for `starred`, `uniform vec3 star` and `stage-stars` finds only the import in `scene-stage-stars.test.mjs`. This is from reading; no code was broken to prove it. Not blocking: D-554 accepts that a fault in the drawing alone passes the tests and is found in the browser, and the author looked at it there and says so in the header of the test. A wording such as "nor that the stage puts them on the canvas, sharp and behind the landscape" would close it.

### Minor 2 — helpers of the weather now serve the stars (in the task)

Place: `src/browser/view/stage-weather.ts`, `shareOf` and `boxesMesh`; `src/browser/view/stage-stars.ts`, their import.

The module of the stars depends on the module of the weather only for two general helpers. The comment inside `boxesMesh` that its corners move at every instant is no longer true of every mesh it makes. No effect on what the player sees; the function sets no wrong value for a still mesh.
