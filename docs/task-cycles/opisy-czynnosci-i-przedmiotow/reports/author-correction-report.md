# Author correction report — opisy-czynnosci-i-przedmiotow, correction 1

**Status:** done — no commit. Measured in the running game, the scene already fits its frame at every width the game supports, so the remark's requirement holds with the code as it stands. The numbers in my first report that the remark quotes came from the sprites inside the scene, not from the picture.

## The remarks, as made, and what I did

- **1** — "The game looked at only in Chromium, not on a real phone, Firefox or Edge: let through, no task". Nothing to do.
- **2** — "The picture of the scene in a map run is wider than its frame on a phone (339 against 336 px): fix it in this request, though it is outside the task — the picture must fit its frame at every width the game supports, the phone width of 360 px included, with no horizontal scroll and no clipped edge that the player would notice. Add a check that fails at 360 px without the fix (a measured width in the walk or a test, whichever the guidelines ask for)."
  - Measured first (walk below). The forest picture is drawn whole in its place at every width from 360 px to 1920 px, in a session with touch and in one with a mouse. No page scrolls to the side, and no column of the picture is cropped.
  - The "339 against 336" of my first report is the mage's frame. When the mage stands at the right edge of the forest, its 64-pixel frame reaches columns 275–339 of the 336-column scene.
    - The frame is wider than the figure in it: the opaque pixels of the idle sheet end on frame column 44, the run's on 44, the bend's on 46. So the figure ends on scene column 319–321, inside the picture.
    - The scene cuts off only transparent columns of the frame (its `overflow: hidden`), so the player sees nothing cut.
  - The other lines of that measurement come from the scene's own design:
    - `div.world-area` 330 > 318: the place of the scene reaches into the area's side padding by its negative margin (`run-screen.css`, the phone block of `.scene-place`), so that the 336 px picture fits.
    - `div.scene-sheet` and the `img` spanning 287..543: a sprite sheet holds all its frames side by side and shows one through its box.
    - During a discovery, the plaques flying in from the forest are boxes of the frame's size, moved while they fly.
  - None of these is an edge a player would notice. D-349 and the styleguide's rule "The scene of a map run" already allow a slight crop of the sides only where a few pixels are missing, and at the supported widths none is missing. So no code, no foundation entry and no styleguide rule changes.
  - The check: per `guidelines/testing.md` and the styleguide ("Reguła układu telefonu nie jest sprawdzana testem, bo jsdom jej nie stosuje; sprawdza ją agent w przeglądarce"; D-88 for layout), it is a width measured in the browser during the walk, not a permanent test. Below, it measures the picture against its place, the crop on each side and side scrolling.
    - At 360 px it passes on the code as it stands.
    - To show it catches the fault the remark means, I broke the fit for a moment (the phone margin of `.scene-place` set to 0, built and reloaded). It then reported `place 318`, `croppedLeft 9`, `croppedRight 9`.
    - With the file restored (`git diff` empty) it reports `place 342`, crop 0 and 0.
- **3** — "The eight decisions the review read only by their binding sentences: let through, no task". Nothing to do.
- **4–9** — "You accept by merging 4–9: accepted". Nothing to do.

## Walk through the running game: the scene and its frame

Started with `npm run local` (`https://127.0.0.1:52078`); Playwright CLI 0.1.22, Chromium. A made-up account `agent@example.test` with the character Ala, on a map run of Skraj lasu. The phone session uses `.playwright/cli.phone.config.json` (360 × 740, touch); the computer session uses the ordinary setting (1280 × 720, mouse).

| Case | By what | Verdict |
|---|---|---|
| At 360 × 740 with touch: page 360/360 (no side scroll); world area 318 wide, place of the scene 342 (from 9 to 351), scene 336 (from 12 to 348), its picture 336; nothing inside the scene beyond its frame at that moment | measurement of the boxes on the page | fits |
| What crosses the scene's frame over time: 160 readings, one every half second, at 16× | measurement | only the mage's frame at the right edge (columns 275–339) with its badge carrier, and the plaques of a discovery in flight (boxes up to 425) |
| Whether the mage's figure is cut at the right edge | opaque columns of the mage's sheets read through a canvas: idle 20–44, run 19–44, bend 20–46, death 17–63 of 64 | the figure ends on column 319–321 of 336, so only transparent columns are cut. The death sheet falls toward the middle of the frame, as the styleguide says, so it was not taken at the edge |
| The picture against its place at 360, 375, 390, 412, 480, 600, 689, 690, 700, 706, 707, 720, 800, 1000, 1100, 1279, 1280, 1366 and 1920 px, in the touch session and in the mouse session | measurement (`scene-widths`) | no side scroll at any width; picture 336 at 360–706 px with place 342–688, picture 672 from 707 px with place 689–1261 in the phone layout and 672 in the computer layout; crop 0 and 0 everywhere |
| The 360 px check sees a crop when the fit breaks | the phone margin of `.scene-place` set to 0 for a moment, built, reloaded | `place 318`, `croppedLeft 9`, `croppedRight 9` with the break; `place 342`, crop 0 and 0 restored |
| side observation | — | Headless Chromium draws overlay scrollbars here (`clientWidth` = `innerWidth`), so a classic 17 px scrollbar was not on the page. The arithmetic in the comment of `run-screen.css` (707 = 672 + 2 × 8 + 2 × 1 + 17) still gives the larger scene a place of exactly 672 px at a 707 px window with such a scrollbar |

What I did not check:
- A browser with a classic scrollbar drawn (see the side observation).
- Widths under 360 px, which D-396 leaves unfixed.
- Firefox, Edge and a real phone (remark 1 lets that through).

The method of the measurement at 360 px (`scene-360.js`, run with `playwright-cli --raw run-code --filename`):

```js
async (page) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.waitForTimeout(250);
  return page.evaluate(() => {
    const scene = document.querySelector('.run-screen .scene');
    const place = scene.parentElement;
    const bg = scene.querySelector('.scene-background').getBoundingClientRect();
    const pb = place.getBoundingClientRect();
    const root = document.documentElement;
    return { window: innerWidth, sideScroll: root.scrollWidth > root.clientWidth, picture: Math.round(bg.width), place: Math.round(pb.width), croppedLeft: Math.max(0, Math.round(pb.left - bg.left)), croppedRight: Math.max(0, Math.round(bg.right - pb.right)) };
  });
}
```

Screenshots (place settled by D-418/D-419, branch `loop2/opisy-czynnosci-i-przedmiotow`, commit `d5a9d597077f1d006786d92c9139b6d29b780ec3`):

- ![Scena przejścia przy obszarze strony 360 px: cały obraz w swojej ramce](https://github.com/mariusznazar/screenshots/blob/d5a9d597077f1d006786d92c9139b6d29b780ec3/loop2/opisy-czynnosci-i-przedmiotow/scena-telefon-360.png?raw=true)
- ![Ekran przejścia przy 1280 × 720 px: scena 672 × 304 px](https://github.com/mariusznazar/screenshots/blob/d5a9d597077f1d006786d92c9139b6d29b780ec3/loop2/opisy-czynnosci-i-przedmiotow/scena-komputer-1280.png?raw=true)

## Checks (command → exit code)

- `npm run build` → 0 (before the walk, with the break, and after restoring the file).
- The 360 px measurement above → the numbers given, three runs (as it stands, broken, restored).
- `python -B .the-way/elements/common/foundation_check.py` → 0.
- `git status --short` and `git diff --stat` at the end: empty — the correction changed no file.
- Not run, since no file changed: the node tests of `tests/view`, `tests/sim` and `tests/balance`, typecheck, ESLint, Prettier, the size run, the instruction check and the tests of `tests/quality/` and `tests/invariants/`. No test was added, so no list of test files had to take one.

## Own-work check

The requirement this correction most likely misses: "no clipped edge that the player would notice" at a width I did not measure, or on an element other than the forest picture.
- I measured 19 widths in two sessions, so the 360–1920 range is covered.
- I read the sprite pixels of the one element that crosses the frame, the mage at the right edge, to show its figure is not cut.
- The measurement catches a real crop: 9 px on each side with the fit broken.
- Left open: a browser with a classic scrollbar drawn, which this headless Chromium does not draw.

## Defects left uncorrected

none

## Unread material

- `.claude/skills/loop2-scene-art/SKILL.md`: not read; the correction changes no picture or effect of the scene, which is when the handoff and `AGENTS.md` direct it.
- The decisions of the sections "Scene" and "Screen of a map run and the end-of-run window": the index written, but only D-349 read whole (with its environment fact `media-query-width-and-scrollbar`); the others not read, since no decision is altered or gone against.
- `guidelines/coding-browser-module.md` and `guidelines/testing.md` not read again: no code and no test written.
- The styleguide's rules on the phone layout ("Two layouts and one threshold between them", "Nothing scrolls to the side in the phone layout…") are taken from my first round's reading; the rule "The scene of a map run" read whole this round.

## Searches not found or unclear

- The remark asks for a fix of a scene "wider than its frame". The measurement shows that the number came from the mage's transparent frame at the right edge, not from the picture. The remark's requirement holds as the code stands, so there is no fix for the check to fail "without".

## Other places that state what changed

none — the correction changed no file. The misleading side observation stands in my first report, `reports/author-report.md`, which this report supersedes on that point.

## Working copies

- `.runs/author-correction/` of the worktree (the index of decisions, the scene rule extracted, logs, the measurement scripts, the good copy of `run-screen.css` used to restore after the broken run, the clone of the screenshots repository): removed before return.
- `.playwright-cli/` (the two screenshots the tool wrote): removed.
- The browser session was closed and the local start stopped (`npm run local:stop` → "Local starts stopped: 1"). Its database under `.runs/local-start/` is the product's own tool's and stays until the next start.
