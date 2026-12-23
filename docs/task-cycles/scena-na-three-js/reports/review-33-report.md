PASS 4bfaa389bf1a7a91ecbb72a6d47d2d78ccabf42d

# Review of slice 33 (range 79ad381d..4bfaa389)

Blocking: 0. Minor: 1. Out of scope: 0.

The range changes `src/browser/tokens.css` (one token) and `tests/view/scene-frost-contrast.test.mjs`. Nothing under `assets/` changes (`git diff --stat`), so the still picture is unchanged and no new input crosses the trust boundary the slice is marked with.

## Findings

### Critical
none

### Important
none

### Minor

**1. The test does not say that a margin of one screenshot pixel around the trees was left out.**
Place: `tests/view/scene-frost-contrast.test.mjs`, the comment above `colours` ("every pixel of snow and of sky within the outer 16 pixels ... Trees are left out").
What: the measurement also left out each pixel within one screenshot pixel of a tree. Some of those pixels near the top of the right pine are grey-blue mixes of the blurred crown and the sky (`#8a8e89`, `#828881`, `#6f796e`, at about scene 305 to 314, 12 to 16). The outline has less than 3:1 against them, and they are darker than the sky literal `#8f938e` that the test holds as the darkest.
Why it matters: an author who measures again, as the comment asks after a change of the light, finds darker values than the literals and cannot tell why. The player loses nothing: none of these pixels is at depth 0, where the outline stands alone, and deeper in the frost the fill stands beside the outline.
Evidence: `reports/review-33-probe/beside.mjs` and `beside.log`; `own.mjs` and `own.log`.

## What was checked against the claims

- Measurement repeated independently (own local start, the built head, the same composed states, my own screenshots): all darkest and lightest literals of the ten states came out the same, and so did the three luminances at both sizes (0.59201, 0.59230, 0.59083 at 672 x 304; ratios 1.0025 and 1.0022).
- Own pass over every non-tree pixel of the outer 16 in the eight edge states, without the executor's mask: no pixel more than one screenshot pixel from a tree has less than 3:1 against the outline (least 3.19 at 672 x 304, 3.57 at 336 x 152).
- Renderer: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU ...)` read from the game's canvas, `.scene-still` count 0, in my runs and in the executor's log.
- The rectangle left out after a death: what is dark in it is the fallen mage and the props. The lightest colour `#e7eaef` at (138, 131) is snow lit by the fire, not a pixel of the fire as the executor's report supposes, so the literal is right.
- Cold states composed at streak 0, 270 and 540 give identical colours, as the executor says.
- D-271: the quotation in `// decision:` passes the foundation check. The first test asks the outline alone, which is stricter than D-271 and is what the spec asks at one pixel of thickness.
- Changed test: the old snow samples are replaced for a cause in the requirement (To do 10); the hand check of the helper stays. With the old `#3c7289` the outline has 1.89 against `#869eab`, so the new test does fail on the old token.
- Note, no finding: with the present fill (luminance about 0.96) and outline (0.055), the second test's "outline or fill" holds for any ground colour, since their mutual contrast is above 9. This is the aim the spec states. The test still guards the two tokens, not the literals.
- Token source comment: names the choice, task, date, D-271 and screenshots; the named screenshot files exist at commit 541b94cb.

## Declined to judge

- Contrast of the frost under the player's pause (`.scene-picture[data-paused]`, `grayscale(1) brightness(0.5)`): older than this slice and not among the states of the spec.
- The frost over the cold layer part way through the fall: not among the states of the spec.
- Maps and moments other than the composed ones (walking mage, a creature near the edge, other props): not among the states of the spec.
- `guidelines/styleguide-browser-view.md`, rule "The screen of a map run", names only the tint tokens as needing a new measurement: the file is outside this slice's *Change*; the executor gives it to slice 34.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | exit 0 |
| `npm test -- tests/view/scene-look.test.mjs` | exit 0 |
| `npm test -- tests/forest-scene.test.mjs` | exit 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | exit 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| `npm run build`, local start, Playwright CLI screenshots at density 1, pixel analysis | reproduced, see above |

Not run: the full gate and `progression` (handoff). No check ran over 15 minutes. No invariant test changed.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md:1-39`: how to start the game.
- `src/browser/run-screen.css`, `view/scene-picture.ts`, `view/stage-overlay.ts`, `sim/run.ts`: pause filter, tint at a death, shape of the frost.
- `reports/executor-33-probe/`: the measurement's scripts and results.
- The screenshots repository through `gh api`: that the files the token comment names exist.

## Working copies

- `.runs/review-33/` (copies of the probe scripts, composed states, screenshots, logs): removed.
- `.playwright-cli/` (console log and page snapshot of my session): removed.
- Browser session `r33` closed; my local start stopped, its port no longer listens. Its database stays under `.runs/local-start/`, the tool's own file.
- Kept: `reports/review-33-probe/` (`own.mjs`, `beside.mjs` and their logs). The scripts read screenshots under `.runs/review-33/`, made again with `reports/executor-33-probe/` (`compose.mjs`, `register.js`, `shoot.mjs`, `analyze.mjs`, the paths changed to that directory).

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 105-140, 708-790 and 1710-1735 and searched for the frost; not the whole.
- `guidelines/testing.md`: lines 1-154; not the rest.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

none
