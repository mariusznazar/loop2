PASS f06900795f8ad36a56eaa6c1bc3f8320f444281b

**The verdict above is that of the fix, reviewed in the last section. The first review, FAIL on 49c60f1208959cad1265d0044a90732c035e1d55, follows as it was written.**

Range 382fcf4e..49c60f12, slice 23. 1 blocking finding, 1 Minor, 1 out of scope. The pixels, the tokens and the test are sound; what blocks is text that the recoloured dust makes false.

## Critical

None.

## Important

### 1. The dust is no longer in "browns", and the decision, the README and the data comment still say it is

- **Place:** `assets/sprites/dust.png` against `foundations/decisions.md:5637-5638` (D-271, *complies*) and `:5678` (D-271, rationale), `README.md:32`, `src/browser/sim/data/scene.ts:203`.
- **What is wrong:** D-271 gives as the complying cloud "a sprite file made from the smoke of Smoke & Fire Animated Particle [16x16] in browns the scene holds", and its rationale, the README and the comment of `SCENE_DUST` say "recoloured to the browns of the scene". The slice turned the two main inner browns into cream #efe7d3 (160 pixels) and pale beige #cdbd9d (51 pixels), 211 of the 354 inner pixels, so the body of the cloud reads as white or cream in the scene (the author's screenshot slice-23-dust.png shows it on every map). The colour itself is right: the slice asks for it, and D-271's rule that an effect stands out from its ground is met better than before.
- **Why it matters:** this task's own foundation commit (9142beeb) rewrites D-271, so by WAY-263 and WAY-364 content of the entry that does not agree with the files is Important. The consequence is concrete: an agent that compares `dust.png` with D-271, as the entry asks, finds a departure and recolours the cloud back to brown, which is the state in which it was lost at every bush. The README is also where the repository says what it changed in the CC BY 3.0 picture. The author's report names the README, the comment and the rationale, says the first two "should say so", and leaves all three; it does not name the *complies* example, which is the binding half. No later slice of the plan names them.
- **Evidence:** decoding both files pixel by pixel: `88673fff>efe7d3ff` 160, `7b5536ff>cdbd9dff` 51, every other colour and all transparency unchanged; `git grep -n -i "browns\? of the scene"` and `grep "in browns the scene"` give the four places.
- **What mends it:** the words of the four places (light beige in a dark brown rim, colours the scene holds), D-271 through `the-way-record-decision`. No pixel needs to change. The plan's *Change* list of the slice left these files out, so this is a gap of the plan as well.

Contradiction: yes — D-271

## Minor

### 2. The sources of the other strengths of the warmth name a judgement made with the old hue

- **Place:** `src/browser/tokens.css:210, 241, 248, 262, 269, 276` (`--scene-warmth-opacity` and those of dawn, morning, sunset, dusk and night).
- `--scene-warmth` is the hue of every hour, and it changed. The strengths kept their values but were judged again with the new hue on the screenshots of slice 23; their `Source:` still points only at slice-14-warmth-gold.png, which shows #e08a4a. A reader who opens the evidence sees another colour than the game's. The values are right, so nothing in the game is affected.

## Out of scope

- `.claude/skills/loop2-play/SKILL.md:587` and its copy, on the pictures being inside the script (reported by the author under Problems observed). I did not verify it; it is older than this slice.

## Declined to judge

- The taste of the redder warmth and of the pale dust: D-415 leaves it to the maker; I judged only whether they show and stay apart from gold.

## What I verified of the author's claims

- **Trust boundary, `assets/sprites/**`:** `dust.png` is 128 x 16, 8-bit RGBA, not interlaced, with the chunks IHDR, IDAT, IEND alone; all CRCs hold, nothing follows IEND, and the pixel data unpack to exactly 8208 bytes, the size the header asks for, so nothing is hidden behind the pixels. Same size, shape and transparency as before. Both new colours occur in all four sheets of the bear, as claimed. The refusal of crafted files (text chunk, non-PNG under .PNG, the "#" name) passes unchanged.
- **Warmth against gold:** computed anew with my own script on the author's published screenshots at phone size, for all 29 maps. The distances agree with the table within 0.004 (least streak 0 to full: wastelandDen 0.020; least full to completion: wastelandDen2 0.036, slopeRidge3 0.041), and luminance differs by 0.005 or less between the states. By eye the full streak shows on each map and none looks like a completion; the two nights are red-brown against olive gold.
- **Dust:** on the published before and after pictures the cloud is seen in all 27 cases shown; weakest is deadZone3 in a fight, small and pinkish, but visible.
- **Frost:** 26 maps by four states. The least contrast of the literals is 3.085, equal to the least of the pair over the whole range of luminance, so no ground can fail with these tokens. The table therefore adds a record and no strictness of its own, which the author says and the task asks for.
- **Test:** the literals are measured and not computed by the product; the row test compares with `MAPS` by identifier, so a new cold map fails it. The replaced states (half streak, darkest and lightest) go by the frozen task, To do 14, and the range test stays, so this is no weakening. The comment asks for a new measurement, as required.
- **Own-work check and walk:** they fit the weakest point of the slice (night), and the unchecked cases have reasons. No screenshot file is in the range.
- No reserved choice, no code made for a test, no invariant test changed.

## Checks

| Check | Result |
|---|---|
| `node --test tests/view/scene-frost-contrast.test.mjs` | pass, 4 of 4 |
| `npm test --` each of `tests/view/icons.test.mjs`, `tests/view/scene-look.test.mjs`, `tests/view/scene-picture.test.mjs`, `tests/view/scene-marks.test.mjs`, `tests/scene-stills.test.mjs`, `tests/invariants/test_design_token_sources.py` | 0 each |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0, 6 tests, 55 s |
| Decoding of both `dust.png` files and comparison pixel by pixel | as above |
| Contrast of the 104 literals and of the pair over the range of luminance | 3.085 and 3.085 |
| Distances and luminance on the published screenshots | as above |

**Not run:** the game in a browser: I judged the author's published screenshots and did not repeat the captures. So the light of a campfire on the ash-grey ground, the specks, and the worst pixels under the frost with a full fire rest on the author's report; for the frost the result over the whole range covers it. The full `npm test` is CI's. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-271 and D-620 in `foundations/decisions.md`, whole: the rules on the colour of an effect and on warmth and gold.
- `README.md:32`, `src/browser/sim/data/scene.ts:196-222`, `src/browser/view/credits.ts:40-75`, `guidelines/styleguide-browser-view.md:1862-1872`: the search for other places that state what changed.
- `tests/invariants/test_sprite_file_content.py`, and the author's scripts `executor-23-measure.py`, `-dustnum.py`, `-maketest.py`: how the numbers came about.
- Three screenshots of the private screenshots repository at the commit the author's report names.

## Working copies

`.runs/review-slice-23/` (scripts, the old picture, a Python environment, the three downloaded screenshots): removed.

**Unread material:** `guidelines/coding.md`, `guidelines/coding-browser-module.md` and the ranges of `.claude/skills/loop2-play/SKILL.md`: not read, the slice changes no module of code. `guidelines/testing.md`: from its start into the table of trust boundaries, not the rest. `.claude/skills/loop2-scene-art/SKILL.md`: lines 385-450 only. The invariants design-token-contrast and sprite-file-content, D-322, D-372 and D-415: whole.

**Searches not found or unclear:** none.

# Review of the fix, 49c60f12..f0690079

Verdict: PASS f06900795f8ad36a56eaa6c1bc3f8320f444281b. No finding remains, and the fix brings no new one.

- **Finding 1 (Important): fixed.** D-271, in its *complies* example and its rationale, `README.md:32` and the comment of `SCENE_DUST` now say a light beige body in a dark brown rim. This agrees with the file: #efe7d3 and #cdbd9d in the body, #5a3d23 and #352b28 as its outline. The third inner brown #614941 stays unnamed, which misleads nobody. "In colours the scene's pictures hold" is true of all five colours: decoding every sprite but `dust.png` found the two light ones in the four sheets of the bear, and the browns in 7 or 8 pictures each. The reason added to D-271 (rim on snow, body on dark ground and at a brown prop) agrees with the published pictures and the measured table. The rest of D-271's change in those paragraphs is the wrapping of lines.
- **Finding 2 (Minor): fixed.** The six strengths name slice-23-warmth.png and slice-23-warmth-2.png at a2e35773, which show every time of day with the present hue. No value changed.
- **Other places that state what changed:** the search for "browns of the scene" and "in browns", and for dust or "kurz" beside brown or beige in the guidelines, the skills and the other Markdown files, finds none left. `foundations/decisions.md:14219` speaks of a rejected cloud of single pixels, not of this picture.
- **The diff:** words and comments only, in four files; `dust.png`, every token value and every test are untouched.

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npm test --` each of `tests/invariants/test_design_token_sources.py`, `tests/view/icons.test.mjs`, `tests/quality/test_quality_invariants.py` | 0 each |
| `npx prettier --check` on `README.md`, `scene.ts`, `tokens.css` | clean |
| Search of the five colours of the dust in all other sprites | all found |

**Not run:** the full `npm test` (CI's). **Findings file and fix report:** none was named or found in `reports/`; I took my own findings above and the commit message in their place.

**Working copy:** `.runs/review-slice-23/` (one script, one output), made again for this review: removed.

**Unread material:** none. **Searches not found or unclear:** none.
