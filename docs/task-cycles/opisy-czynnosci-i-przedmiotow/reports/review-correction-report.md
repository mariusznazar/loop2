PASS 7e924e040d53746564887455fab4fa047c3396b4

# Review of correction 1 — opisy-czynnosci-i-przedmiotow

Head `7e924e040d53746564887455fab4fa047c3396b4` (`git rev-parse HEAD` in the worktree; worktree
clean before and after). The correction has no commit; I judge the author's answer to remark 2 by my
own measurement in the running game. Counts: 0 blocking, 1 Minor (the request's description), 0 out
of scope.

## Each remark

- **Remark 1** (Chromium only, let through): nothing asked; nothing made. Made as asked.
- **Remark 2** (the scene's picture wider than its frame; fit it at every width, add a check that
  fails at 360 px without the fix): **the author's answer holds — there is no fault the remark
  means.** Details below.
- **Remark 3** (eight decisions read by binding sentences, let through): nothing asked.
- **4–9** (accepted by merging): nothing asked.

## Remark 2 — my measurements

The game ran with `npm run local` (`https://127.0.0.1:62062`), Playwright CLI 0.1.22, Chromium, a
made-up account `reviewer@example.test`, the character Ala on a map run of Skraj lasu, entered by taps
in the phone session (`.playwright/cli.phone.config.json`: 360 × 740, touch 1, phone layout true).

**At 360 × 740 with touch, running at 1× and at 16×:**

- Page 360 = `clientWidth` 360, no side scroll.
- `div.world-area` 21..339 (318); `scrollWidth` 330. Its `overflow-x` is `visible`, so it does not
  scroll; the 12 px come from the place of the scene reaching into the area's side padding by its
  negative margin (`run-screen.css`, phone block of `.scene-place`).
- Place of the scene 9..351 (342, `overflow-x: clip`); `div.scene` 12..348, 336 × 152; the forest
  picture (`.scene-background`) 12..348, 336 × 152 — crop 0 on each side against the place and against
  the scene.
- The skill's phone measurement: `scrollsToTheSide` false; `contentWiderThanItsBox`:
  `div.world-area` 330 > 318 (above) and `div.scene-sheet` 384 > 64 (a sprite sheet showing one frame
  through its box, `overflow: hidden`); `outsideTheWindow`: one `img` spanning 156..540 (the same
  sheet); `controlsSmallerThan48`: none.
- Sampling 120 readings, one every half second, at 16× (two discovery pauses resumed by a tap): no
  side scroll at any reading, the picture's crop 0 at every reading. What crossed the scene's frame:
  the mage's frame box (`scene-mage`, its sprite and badge carrier) on 2 readings, reaching scene
  column 339 of 336 — this is the „339 against 336” of the first walk; the plaques of a discovery in
  flight (`scene-discovery-item`) on 7 readings.
- The mage's sheets read through a canvas, opaque columns of a 64-px frame: idle 20..44, run 19..44,
  bend 20..46, death 17..63. The frame at the right edge spans scene columns 275..339, so the figure
  ends at most on column 321 of 336; only transparent columns are cut by the scene's
  `overflow: hidden`. The death sheet reaches column 63, but the styleguide's rule has the mage fall
  toward the middle of the frame („upada w stronę środka kadru”), so it is not taken at that edge;
  I did not catch a death at the right edge (the run died of cold away from it).

**Other widths** (`setViewportSize` in the touch session, then a session with a mouse):

| Width | Side scroll | Place | Scene | Picture | Crop left/right |
|---|---|---|---|---|---|
| 360 | no | 342 | 336 × 152 | 336 | 0/0 |
| 375 | no | 357 | 336 × 152 | 336 | 0/0 |
| 390 | no | 372 | 336 × 152 | 336 | 0/0 |
| 412 | no | 394 | 336 × 152 | 336 | 0/0 |
| 706 | no | 688 | 336 × 152 | 336 | 0/0 |
| 707 | no | 689 | 672 × 304 | 672 | 0/0 |
| 1000 | no | 982 | 672 × 304 | 672 | 0/0 |
| 1279 | no | 1261 | 672 × 304 | 672 | 0/0 |
| 1280 (mouse, computer layout) | no | 672 | 672 × 304 | 672 | 0/0 |
| 1920 (mouse) | no | — | 672 × 304 | 672 | 0/0 |

No element outside the scene stood beyond the window at any of these widths. At 1280 px
`div.world-area` has `scrollWidth` 676 against 672: the rows „Teraz” and „Potem” reach 4 px into its
padding (29..709 against 33..705), with `overflow` visible, so nothing scrolls; this is not the scene
and not what the remark names.

**The check fails without a fit.** The author's 360 px script, run as the report gives it:

- On the code as it stands → `{"window":360,"sideScroll":false,"picture":336,"place":342,"croppedLeft":0,"croppedRight":0}`.
- With `margin-inline: calc(-1 * var(--space-m))` of `.scene-place` in the phone block of
  `src/browser/run-screen.css` set to `0`, `npm run build` → 0, the page reloaded →
  `{"window":360,"sideScroll":false,"picture":336,"place":318,"croppedLeft":9,"croppedRight":9}`.
- File restored with `git checkout`; `git diff` empty (0 lines); `npm run build` → 0, reloaded → the
  first answer again (`place 342`, crop 0/0).

## Verdict on the three questions

- **A fault the remark means?** No. The forest picture is whole in its frame at every width I
  measured from 360 to 1920 px, nothing scrolls to the side, and the only things that cross the
  scene's frame are the transparent margin of the mage's sprite frame at the right edge and the
  plaques of a discovery flying in, both clipped by the scene's `overflow: hidden` with nothing a
  player sees cut. D-349 and the rule "The scene of a map run" allow a slight crop of the sides only
  where pixels are missing; at the supported widths none is missing (the place is 342 at 360 px), so
  no crop happens and the allowance is not even used.
- **Is the check adequate as "a measured width in the walk"?** Yes. `guidelines/testing.md` (the
  phone layout and real layout are the browser check's; D-88) and the styleguide's rule "Two layouts
  and one threshold between them" („Reguła układu telefonu nie jest sprawdzana testem, bo jsdom jej
  nie stosuje; sprawdza ją agent w przeglądarce”) put this check in the walk, not in a test. The
  script measures the picture against its place and reports the crop on each side; I saw it report
  9/9 when the fit is broken, so it fails where the remark wants it to. Its limits: it checks the
  picture, not a creature or the mage at an edge (D-349's Verification leaves that to the agent's
  look), and it is a measurement of a walk, kept in the report, not a permanent test — which is what
  the guidelines ask.
- **Does the request's description need correcting?** Yes — Minor, below.

## Minor finding

### R1 — Minor — the request's description still says the scene's picture is wider than its frame

- **Place:** the description of https://github.com/mariusznazar/loop2/pull/207, its lines 38
  (English) and 92 (Polish): „on a phone the picture of the scene in a map run is a few pixels wider
  than its frame (339 against 336 pixels)” / „obraz sceny w przebiegu mapy jest o kilka pikseli
  szerszy niż jego ramka (339 przy 336 pikselach)”; and line 160, which lists `div.scene` 339 against
  336 and calls the spanning sheet „the scene's picture”.
- **What:** measured, the picture is 336 px in a place of 342 px and is never cropped; 339 is the right
  edge of the mage's 64-px sprite frame, whose last 18 columns are transparent, and the 287..543 span
  is a sprite sheet clipped by its own box. The sentence tells the human there is a visible fault
  where there is none.
- **Fix:** replace the sentence with what was measured (the mage's transparent frame at the right edge
  crosses the scene's box by 3 px and is clipped; the picture fits at every width), as the author's
  correction report says.

## Declined to judge

- The rows „Teraz” and „Potem” reaching 4 px into the world area's padding at 1280 px — not the
  scene and not named by any remark; nothing scrolls or is cut.

## Checks run

- `git rev-parse HEAD` → `7e924e04…`; `git status --short` → empty before and after.
- `npm run local` (background) → address line read; `npm run local:stop` → „Local starts stopped: 1”.
- `playwright-cli open --config=.playwright/cli.phone.config.json …` and the eval of the skill →
  `width 360, height 740, touch 1, phone true`.
- The measurements above, each through `playwright-cli --raw run-code --filename <script>` (my own
  scripts for the boxes, the sampling, the widths and the sprite columns; the skill's
  `phone-measure.js`; the author's `scene-360.js` as printed in its report).
- `npm run build` → 0 with the broken margin, → 0 after the restore; `git diff` → 0 lines.
- Not run: a browser that draws a classic scrollbar (headless Chromium draws overlay scrollbars, so the
  707 px boundary with a 17 px scrollbar stays unverified by measurement; the arithmetic of the
  comment in `run-screen.css` still gives 672 there); Firefox, Edge and a real phone (remark 1);
  widths under 360 px (D-396 leaves them unfixed); the full `npm test` (no file changed).

## Unread material

D-349 read whole; the styleguide rule "The scene of a map run" read whole (in my first review of this
cycle; it did not change since); `.claude/skills/loop2-play/SKILL.md` read whole. The author's
correction report read whole, the remarks read whole. Not read: the other decisions of the sections
"Scene" and "Screen of a map run and the end-of-run window" (no decision is altered or gone against),
`.claude/skills/loop2-scene-art/SKILL.md` (no picture or effect changes).

## Searches not found or unclear

- I did not catch the mage dying at the right edge of the forest, so that the death sheet's reach to
  column 63 there stays judged by the styleguide's sentence, not by a measurement.

## Working copies

`.runs/worktrees/opisy-czynnosci-i-przedmiotow/.runs/review-correction/` (the
start's log, the measurement scripts, a copy of `run-screen.css` used to compare after the restore, a
screenshot of the world area, the request's description) and
`.runs/worktrees/opisy-czynnosci-i-przedmiotow/.playwright-cli/` (the tool's
snapshots and console logs): both removed. The browser session closed and the local start stopped;
its database under `.runs/local-start/` is the product's own tool's and stays until the next start.
`dist/` was rebuilt by `npm run build` from the unchanged files, the product's own output. Nothing kept
in `reports/` (no blocking finding needs a probe).
