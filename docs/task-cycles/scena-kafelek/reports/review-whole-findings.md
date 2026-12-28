# Findings of the review of the whole change (range e3bcef95..7fd82ab5), in the reviewer's words

### Important (blocking)

1. **The part "the campfire and the furnace appear and go at once" of D-1012 is written by this change and held by no test, and its *Verification* does not name it as unchecked.**
   - Place: `foundations/decisions.md`, D-1012 (new, from line 14754), the end of the first binding sentence and *Verification*. Slice: none.
   - What is wrong: *Verification* names one unchecked part only, that a prop on its way looks neither darker nor lighter on the drawn canvas. The tests of the fire and the furnace read either a first draw or a change between two burning fires (`tests/view/scene-timeline.test.mjs`, the smaller flame). None reads a state with a campfire or a furnace after one without it, or the other way round.
   - Why it matters: WAY-419 grades this Important. The part reads as checked. The props now fade right beside the fire, so a later change that lets the fire fade like a prop would pass every test of the scene.
   - Evidence: I altered the built code in a copy so that a campfire or a furnace that comes in a later reading fades in over 300 ms. The probe showed the campfire at opacity 0, 0.25 and 1 at 0, 75 and 300 ms after the reading; the unaltered build showed 1, 1 and 1. With the alteration, all 902 tests of `tests/view/scene*.test.mjs` and `tests/view/run-screen*.test.mjs` passed, exit code 0.
   - Limits of the evidence: the probe drew the campfire only, though the alteration covers the furnace too. The going of either was not altered; that no test holds it comes from reading and searching the tests. The other files of `tests/view` were not run against the alteration.
   - Input and commands: `mutate-fire.mjs` and `probe-fire.mjs` beside this report. In a built copy at `.runs/review-whole/head`, with both files in `.runs/review-whole/`: `node ../mutate-fire.mjs dist/browser/view`, `node ../probe-fire.mjs`, `node --test --test-concurrency=2 "tests/view/scene*.test.mjs" "tests/view/run-screen*.test.mjs"`.
   - The code itself does what the sentence says; only the check, or the mention that there is none, is missing.

