# Report of the executor of slice 17 — the look of Otulina's layer

## Status

`done with concerns` (the concerns are at the end: the layer's element is not the thing that carries the look, a choice the human may overrule; the dead-mage look was checked by a forced attribute, not by a composed state; the colour numbers are low and are the human's to judge, D-415).

## Commits and files

Base `351ceb4b7b0c499019f74578147e764e497b67f3`. One commit:

- `e81af0a7` — `feat: :sparkles: the lasting layer of Otulina has its look: ...`
- the second commit, a one-word correction of the source comment of `--scene-otulina-glow` (four colours were tried, not five): `docs: :memo: the source of the glow's colour counts the four colours ...` `d674d269`

Files changed (added / removed lines):

- `src/browser/run-screen.css` — 73 / 2 (the glow's rules and comment, a sentence in the scene's comment on the layers)
- `src/browser/tokens.css` — 5 / 0 (three tokens `--scene-otulina-glow`, `--scene-otulina-glow-core-opacity`, `--scene-otulina-glow-rim-opacity`, each with its comment `Source:`)

## What was made

A warm glow around the mage while Otulina lasts, drawn by CSS, no picture, no motion:

- Two bands in an ellipse, a core (to 60 % of the radius) and a rim (60 % to 100 %), the colour `--scene-otulina-glow` (`#e8a838`, the value of `--scene-tint-warm`) at `--scene-otulina-glow-core-opacity` 0.6 and `--scene-otulina-glow-rim-opacity` 0.3, by `color-mix(... transparent)` over `radial-gradient(closest-side, ...)` with a hard edge between the bands.
- It stands in the mage's box as `.scene-mage:has(~ .scene-otulina)::before`, behind the figure (it walks with the mage by being the mage's own pseudo-element; a walk was not watched, see the walk). 52 × 56 scene pixels round the middle of the standing figure (column 32, row 48 of the 64 × 64 frame), as parts of the frame, so the same at both sizes of the scene (104 × 112 px at 672 × 304, 52 × 56 px at 336 × 152, read from the browser).
- After a death (`.scene[data-standing="dead"]`) it moves to the lying mage: 68 × 40 scene pixels round the middle of the last death frame, for a mage that falls right and (by `data-facing="left"`) for one that falls left.
- `.scene-otulina` itself is `display: none`: it is the mark only (see the first choice below).
- No `animation`, no `transition`: the pause, a discovery, a death, a completion and the system's setting for reduced motion have nothing to stop; read in the browser: `animation-name: none` on the glow with and without `prefers-reduced-motion: reduce`.

## Checks

| Check | Command | Exit |
|---|---|---|
| Token sources, first run, failing as meant (the three tokens had no comment) | `python -B scripts/test.py tests/invariants/test_design_token_sources.py` | 1 (`line 111: the declaration '--scene-otulina-glow' has no comment after its ';' on that line` and the other two) |
| Token sources, after the comments | same | 0 |
| Token values, broken for a moment (`top: 31px` in the glow's rule), failing | `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 1 (`run-screen.css: line 1298: top: the length 31px`); restored from a copy, rule back to `31.25%` |
| Token values, final | same | 0 |
| Token contrast, final | `python -B scripts/test.py tests/invariants/test_design_token_contrast.py` | 0 |
| Build | `npm run build` | 0 |
| The element and its order | `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs` | 0 (5 of 5; passed on the base too, it is slice 16's test) |
| Touched code, the frost's contrast reads `tokens.css` | `node scripts/test-node-file.mjs tests/view/scene-frost-contrast.test.mjs` | 0 |
| Touched code, the stylesheet runs in jsdom in this file (75 tests) | `node scripts/test-node-file.mjs tests/view/scene.test.mjs` | 0 (75 of 75) |
| Formatting | `npx prettier --check src/browser/run-screen.css src/browser/tokens.css` | 0 |

Base measure: the three invariant tests passed on the base before my first edit (exit 0 each), so no failing test is the base's. No test fails after the change.

Not run: the full gate (never, by the handoff); `python -B .the-way/elements/common/foundation_check.py` (not in the slice's *Checks*, and the slice writes no foundation entry or `decision:` line).

## The three checks of a new effect (`.claude/skills/loop2-scene-art/SKILL.md`), on the built game in a real browser

How: `npm run local`, Chromium by Playwright CLI (session `ex17`), a made-up account at `example.test`, a state composed with the functions of the simulation (`executor-17-compose-otulina.mjs`: a map run on Skraj lasu with `wrap: { kind: "timed", minutesLeft: 60 }`, the mage at the sticks, the berry bush, the moss, the campfire, in the clearing and in a combat with the wolf) and sent by the save request, then the scene (`.scene`) shot twice, with the glow and with the glow hidden by an injected style (`executor-17-shoot.js`, `executor-17-shoot.sh`). 672 × 304 px at a window of 1280 × 720 px; 336 × 152 px at a window 600 × 800 px. All numbers below come from those pairs of shots (pixel ratio 1; the scene's pixel `sx,sy` is the block at `2*sx,2*sy` at the larger size). The scripts and outputs: `executor-17-analyse-glow.mjs` / `executor-17-analysis.txt`, `executor-17-prop-table.mjs` / `executor-17-prop-table.txt`, `executor-17-contrast.txt`, all beside this report.

### 1. Scale (D-349, D-415)

- The mage's figure, from `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprites/mage-idle.png#64`: 25 px wide and 30 to 32 high (x 20-45, y 32-64 of its frame of 64 × 64), in pixels of the scene's picture.
- The glow: 52 × 56 scene pixels, so 13 px beyond each side of the figure and 12 px under its feet; the core is 31 × 34 (60 % of the radii). On the screen: 104 × 112 px at 672 × 304 and 52 × 56 px at 336 × 152 (computed style of the `::before`, 103.98 × 112 and 51.98 × 56). The glow's box is 2,912 px of the scene's picture, 5.7 % of its 51,072 px, and the ellipse in it about 2,287 px (on the screen at 672 × 304, 11,648 px and about 9,150 px, against the 21,824 px of the general flash threshold; it never changes with time, so it is no flash, and it appears at once as a state).
- After a death: 68 × 40 scene pixels round the lying mage (42 × 16, x 22-64, y 48-64).

Pictures (shown to the human): `otulina-glow-stick-672-glow.png` and `otulina-glow-stick-336-glow.png` (the glow beside the figure and the sticks), `otulina-glow-stick-672-bare.png` (the same without it), all in the list at the end.

### 2. Colour against the prop it stands at, not against the ground alone (D-271, D-415)

Colour: `#e8a838` (the value of `--scene-tint-warm`), over the snow under the cool tint of streak 0 it shows as the core `#c3bd8c` and the rim `#bfc6af` (the snow there is `#bacfd0`), the colours measured in the shots. Ratios are WCAG's, as `contrast.mjs` gives them; no threshold judges them (D-415).

Against the ground (snow, bare `#bacfd0`):

- core `#c3bd8c` 1.18:1, rim `#bfc6af` 1.08:1. The difference between the glow and the snow is a difference of hue (the gold-green against the blue-grey), not of brightness; the ratio of luminance is low at both sizes (336 × 152: the same, 1.18 and 1.08).
- Over the snow, across all pixels of the glow that no figure covers (`executor-17-analysis.txt`): the median of the ratio of the glow against the same pixel without it is 1.18 in the core and 1.08 in the rim at both sizes, in every standing place (the sticks, the bush, the moss, the fire, the clearing, the combat).

Against the prop: the glow lies over the prop where the mage stands at it, so the prop's own pixels change. For each colour of the prop's sprite, one pixel under the glow, the colour without the glow, with it, and the ratio between them (`executor-17-prop-table.txt`, the scene 672 × 304; the figures at 336 × 152 differ by under 0.05 in the ratios):

| Prop | Sprite colour | Band | Without glow | With glow | Ratio |
|---|---|---|---|---|---|
| sticks | `#9c794d` | rim | `#898158` | `#9d8f5a` | 1.22:1 |
| sticks | `#9c794d` | core | `#898158` | `#af9d5b` | 1.46:1 |
| sticks | `#88673f` | rim | `#766f48` | `#8e824e` | 1.32:1 |
| sticks | `#000000` (outline) | rim / core | `#000000` | `#373816` / `#766c34` | 1.74:1 / 3.96:1 |
| berry bush | `#977114` | rim | `#817730` | `#96883e` | 1.28:1 |
| berry bush | `#503f0e` | core | `#424418` | `#938542` | 2.74:1 |
| berry bush | `#281c0d` (outline) | core | `#1d220a` | `#84773c` | 3.64:1 |
| moss | `#7c601b` | rim | `#6a662e` | `#867c3c` | 1.40:1 |
| moss | `#281c0d` (outline) | core | `#1d220a` | `#84773c` | 3.64:1 |
| fire | `#9c794d` | rim | `#898158` | `#9d8f5a` | 1.22:1 |
| fire | `#de5325` (flame) | rim | `#551c0f` | `#965634` | 2.36:1 |

What it means, in words: the glow lifts the dark outlines of the props (black goes to a dark olive in the rim and to `#766c34` in the core), so a prop under the core loses the strength of its outline against its own fill (the sticks' outline against the fill `#88673f`: 4.14:1 without the glow, `#000000` against `#766f48`; 1.81:1 under the core, `#766c34` against `#a89655`; 3.13:1 under the rim, `#373816` against `#8e824e`; computed with `colour.mjs` from the pairs above). In the shots the sticks, the bush and the moss stay legible; the sticks at the mage's feet are the least distinct (their tan `#898158` against the glow's `#9d8f5a`, 1.22:1). The ranges in `executor-17-analysis.txt` that reach 8 to 12 are pixels that differ between the two shots for another reason than the glow (a frame of the wolf, of the fire or of the badge changed between the two shots, taken some 100 ms apart), so the medians are the numbers to read. `executor-17-contrast.txt` holds the run of `contrast.mjs` itself with these colours as `--effect`, the bare shots as `--ground` and `--prop`; its block "moss" took a prop sample that fell on snow (the ratios there repeat the ground's), so for the moss read `executor-17-prop-table.txt`.

The tint of the light colours the glow as it colours the mage (the glow lies in the mage's layer, under the tint): at streak 0 (cool grey-green) the gold reads yellow-green; in the shot with the tint at 1 (a completion), where the whole scene is gold, the glow stays visible and is a little darker than the gold snow (`otulina-glow-stick-672-warm-tint.png`, made by setting `--tint: 1` on the layer, not by a completion).

### 3. What covers it

From the scene's order of layers (the styleguide's rule "The scene of a map run"), and seen in the shots:

- The mage's figure covers the middle of the glow (the glow lies behind it): the core shows round the figure only.
- The badge over the head (the icon of the action on its plaque, with the bar) lies over the tint and so over the glow: in the shots at the sticks, the bush and the moss it covers a part of the upper rim, 32 × ~36 px of the screen above the head, and nothing of the figure's sides.
- The cloud of the scuffle and the flight of the icon lie over the mage's layer, so over the glow; the cloud is small and sits between the wolf and the mage (shot `otulina-glow-combat-672-glow.png`); the flight plaque, 300 ms, was not caught in a shot.
- The wolf lies under the mage, so the glow lies over the wolf: at the wolf's place beside the mage the rim lies over the front of its snout and tints it gold (shot `otulina-glow-combat-672-glow.png` and `otulina-glow-combat-336-glow.png`). This is the one place where the glow is over another figure.
- The tint lies over the glow and the frost at the edges lies over it: the mage at the right edge of the frame (column 275) has the glow ending 2 px from the frame's edge (columns 281.5 to 333.5 of 336), so a frost thicker than 2.5 px of the scene would lie over its edge; no frost was composed.
- The pause: the filter `grayscale(1) brightness(0.5)` is on the whole scene, so the glow goes grey with it and stays as a faint grey disc (`otulina-glow-stick-672-paused.png`).

## Own-work check (section 3)

The requirement of the slice I judge weakest: "a warm glow around the mage ... no flash of the whole scene ... with no motion, or a motion that stands still ... in the pause" read together with the plan's "around the mage" for an element that has no place. Slice 16's element `<div class="scene-otulina">` is a sibling with no place and no style, while the mage's place is in the inline style of the mage and the badge carrier only, so a rule on `.scene-otulina` cannot say where the mage is.

The check: first drew the glow on `.scene-otulina` itself in thought, found no way to place it from CSS alone (an anchor of CSS would follow the layout of the mage and not its walk, and is not in every browser), then drew it on the mage's box and looked at it in the built game at both sizes, in six places and in the pause, with the glow hidden and shown. What it showed: the glow stands round the mage at every place and size, greys in the pause, goes with the element (no element: `content: none` in the computed style, read in the browser), and at a forced death it first hung in the air over the lying mage, which I corrected (rules for `data-standing="dead"`, below) and looked at in both facings.

A second check, of the "no motion" part: the computed `animation-name` of the glow is `none` with and without `prefers-reduced-motion: reduce`; the pseudo-element is not matched by the stop of animations at the pause (`*:not(...)`, which does not match pseudo-elements), which is harmless for a glow that has no animation and would not be for one that pulses; this is why it does not pulse.

## Walk (`walkthrough.md`)

The slice alters what a user sees in the running game (the scene while Otulina lasts), so the walk was made. No one approved the cases before the walk.

Where: Windows 11, Chromium by Playwright CLI 0.1.22, `https://127.0.0.1:<port>` of `npm run local` (stopped after), windows of 1280 × 720 px and 600 × 800 px.

| Case | By what | Verdict |
|---|---|---|
| The glow stands round the mage while Otulina lasts, at the sticks, the bush, the moss, the fire, in the clearing and in a combat, at 672 × 304 | screen in the browser, the scene shot with and without the glow | right: stands at all six places, 104 × 112 px |
| The same at 336 × 152 | screen at a window 600 px wide, computed style `51.98 × 56 px` | right |
| The glow goes where there is no Otulina | state with `wrap: null`; computed style of the `::before` `content: none`, `.scene-otulina` absent | right |
| The glow does not move or change with time, also under the setting for reduced motion | computed style `animation-name: none`, `emulateMedia({ reducedMotion: "reduce" })` | right |
| The glow stands in the pause, grey with the scene | screen, paused state | right (faint grey disc) |
| The glow under the tint of a completion | `--tint: 1` set on the layer in the page (not a completion) | right as to colour; a forced value, not the real moment |
| The glow after a death round the lying mage | `data-standing="dead"` and `data-facing` set in the page (a composed dead state is refused by `loadSavedGame`, "shape", for a cause of cold I tried) | wrong first (it hung where the standing mage was), corrected, now round the lying mage in both facings; checked by a forced attribute only |
| The glow of the real moments of a discovery and a completion | not made: a composed state of each is refused or is not made by this slice's tools, and slice 16's test holds that the element stands there (D-317) | unchecked |
| Side observation | - | the glow is over the wolf's snout in combat; the badge covers a part of the upper rim; the pause makes the glow nearly invisible (grey on grey) |

Corrected: the glow hanging over a lying mage (a visible fault at a state the glow stands in); fixed in the CSS by the rules for the dead standing; no test at the lowest level can see it (jsdom has no layout), so it has none; the check is the shots `otulina-glow-stick-672-dead-right.png` and the forced left-facing one that was looked at and not kept.

What I did not check: the glow during the mage's walk (it is a pseudo-element of the walking element, so it should walk with it; I did not watch a walk in the browser); a real discovery, a real completion and a real death (forced attributes stand in for the last, none for the first two); the pace 16× and long runs; a streak that moves the tint over the glow (only the extreme values 0 and 1 and 0.8 were set by hand); the phone layout with touch; Firefox and Safari (the stylesheet already uses `:has`, but a pseudo-element chosen by `:has(~ ...)` was seen in Chromium alone); the flight plaque over the glow (300 ms, not caught); a frost over the glow (no frost composed).

## Screenshots shown to the human

Pushed to `github.com/mariusznazar/screenshots`, branch `loop2/czary-maga`, directory `loop2/czary-maga`, commit `9711677891f81f0051a34b3d52f37e918fa3180f` (the scene only; the made-up account never appears in a shot). Links for the request:

- ![The glow of Otulina at the sticks, scene 672 × 304](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-672-glow.png?raw=true)
- ![The same scene without the glow](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-672-bare.png?raw=true)
- ![The glow at the berry bush, 672 × 304](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-berry-672-glow.png?raw=true)
- ![The glow at the moss, 672 × 304](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-moss-672-glow.png?raw=true)
- ![The glow at the campfire, 672 × 304](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-fire-672-glow.png?raw=true)
- ![The glow in a combat with the wolf, 672 × 304](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-combat-672-glow.png?raw=true)
- ![The glow at the sticks, scene 336 × 152](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-336-glow.png?raw=true)
- ![The glow in a combat, scene 336 × 152](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-combat-336-glow.png?raw=true)
- ![The glow in the player's pause](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-672-paused.png?raw=true)
- ![The glow under the full gold tint (value set by hand)](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-672-warm-tint.png?raw=true)
- ![The glow round a lying mage (standing forced by hand)](https://github.com/mariusznazar/screenshots/blob/9711677891f81f0051a34b3d52f37e918fa3180f/loop2/czary-maga/otulina-glow-stick-672-dead-right.png?raw=true)

Motion is described in words: nothing in the glow moves; it appears and goes with the element, at once.

## Reaches beyond the handoff

- Read `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` (named); read `D-316` lines 12393-12472 beyond the handoff's 12333-12472 start (the handoff gave it whole, I read it whole).
- Read `src/browser/view/scene.tsx` (lines 690-838), `scene-otulina.tsx`, `src/browser/view/scene-picture.ts` (lines 205-246 and 424-450), `src/browser/sim/data/scene.ts` (the mage, props, fire; to place the glow and to compose states), `tests/view/scene-otulina.test.mjs` and `tests/view/scene.test.mjs` (lines 2420-2452; to compose a combat state), `src/browser/sim/saved-game.ts` (lines 930-945, 1060-1135, 1395-1415, 1455-1480, to make the composed states load), `.claude/skills/loop2-scene-art/image.mjs`, `colour.mjs`, `contrast.mjs`, `preview.mjs` heads, and the `guidelines/styleguide-browser-view.md` rules "The scene of a map run", "Every value with its source", "No value in place of a design token", the Roles table and "Mockups"; to find where the mage's place lives and how a state is composed. Reason: the slice's Change names two CSS files, and the look needed the mage's place and states to look at.
- `grep` for `Otulin` across the worktree (to learn what the layer has in code and decisions).
- Used the test helpers `tests/sim/understanding-fixture.mjs` and `tests/sim/program-fixture.mjs` (not named) in the composing script, as slice 16's test does.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part: lines 1-600 (Roles, rules to "The kitchen-sink page" and the start of "Two layouts"), 1497-1705 (the scene), 2192-2213 (Mockups, Plan, Where in code). Not read: 601-1496 (the layout of the phone, the screens Mapy, Wiedza, Postać, the editor and the windows) and 1706-2191 (the body row, Siedziba, the chronicle, the end window, the list of accounts), which hold nothing of the scene or the tokens by their headings.
- `guidelines/coding.md`: read whole. `src/browser/AGENTS.md`: read whole.
- `src/browser/run-screen.css`: read whole before the change (lines 1-1882, in three reads); `src/browser/tokens.css`: whole.
- `foundations/decisions.md`: D-271, D-316, D-317 and D-415 read whole. The plan's *Foundation entries* D-316 and D-317 are the decisions as they now stand; I did not read `.runs/task-cycles/czary-maga/plan.md` or the spec (not named for reading by the handoff beyond the section it carried); I read two lines of `spec.md` that mention the glow by grep (line 311).
- `foundations/invariants.md:478-517`: read whole. `.runs/task-cycles/czary-maga/task.md:38` and `:90-95`: as carried in the handoff.
- `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md`: read whole. Slice 8's walk (the handoff says "see slice 8's walk"): not read; I composed my own states.

## Searches not found or unclear

- The slice's Goal says the layer is "around the mage", while slice 16's element has no place. The plan does not say how the look finds the mage; I found no way to do it on the element itself (see the first choice). Unclear in the plan, not missing in the code.
- `D-271` has no sentence on a glow: its list "complies" names a tint layer, a cold layer, a frost and specks; its Rationale rejects "any shape CSS draws in the scene in a colour of a token — smooth shapes of CSS beside pixels break the one pixel style". I did not find a sentence that says a CSS halo is allowed or barred (see the concern).
- No place in the foundation names the glow's tokens; the styleguide's rule "Every value with its source" lists the kinds of source and has no sentence for this one (it lists "the agent's choice", which the task leaves to the agent; I wrote the comments by that kind).
- A composed state of a real death, discovery and completion: not found a way in this slice (the loader refuses the death I tried).

## Choices, with the way rejected and its cost if wrong

1. **The glow is a pseudo-element of the mage's box (`.scene-mage:has(~ .scene-otulina)::before`) and `.scene-otulina` is `display: none`, the mark.** Rejected: (a) drawing on `.scene-otulina` itself — it has no place and CSS cannot read the mage's inline `left`/`top`; (b) CSS anchor positioning (`anchor-name` on the mage, `position-anchor` on the layer) — in Chromium it follows the layout and not the mage's compositor walk, so for the 640 ms of a walk the glow would stand at the end and not walk with the mage, and it is not in every browser; (c) changing `scene.tsx` to give the layer the mage's style — outside this slice's *Change* (two CSS files) and slice 16's. Cost if wrong: the layer's order in the stack (over the mage, under the tint, in slice 16's test) is not the order of the look (the glow is in the mage's layer, behind its figure, over the wolf, under the tint, the cloud, the flight and the badge); if the human wants the glow over the figure or a place in the stack of its own, `scene-otulina.tsx` needs the mage's style and a later slice makes the change; the CSS then moves to `.scene-otulina`. The jsdom tests stay as they are.
2. **The colour `#e8a838`, the value of `--scene-tint-warm`.** Rejected: the flame orange `#de5325` (pixel (13, 15) of `assets/sprites/fire.png`, a colour of the pack, as the specks' colours are) — the cool tint turned it to a pink in the browser (trial a); `#ffd230` (the role `discovery`) — pale and nearly lost on the snow (trial b); `#ff8904` (the value of `satiety-fill`) — reads warm but takes a colour that has a role. Cost if wrong: one token's value to change; D-271 names the pack's palettes only for the frost and the specks, so a colour that is the human's own choice (the tint's gold) is the safest source, and the source comment says that the value is the tint's, not a new pick from the pack.
3. **Two hard-edged bands, no soft gradient, static.** Rejected: a soft radial gradient (a smooth halo beside pixels, which D-271's Rationale gives as the reason to refuse smooth shapes of CSS in the scene); a pulse (a pseudo-element is not stopped by the pause's rule `*:not(...)`, and a pulse would need its own stop rules and a check of the flashes; the plan allows "no motion"). Cost if wrong: the edge is an ellipse drawn by the browser and not a staircase of the scene's pixels, so it is not strictly the one pixel style; a staircase would need the scene's pixel as a custom property from TypeScript, as the frost has, and so a change of `scene-otulina.tsx` (see concern 1).
4. **The glow stays after a death and moves to the lying mage.** Rejected: hiding it at a death — slice 16's test and D-317 keep the layer standing at the three moments, and the human may want it hidden: the cost of the choice made is one rule; the cost of hiding it is a rule too. Left standing and moved because a glow in the air over a lying mage was a visible fault.
5. **Values of the bands in the stylesheet, not tokens:** 60 % (core to rim), the ellipse's size and the death positions are parts of the mage's frame (percentages), the geometry of the scene that D-43 leaves out, with their reckoning in the comment; only the colour and the two opacities are tokens, as the slice's Goal asks.
6. **A second token comment says the opacities were "chosen by viewing the built game"**: true of the trial (four colours at the opacities 0.5/0.25 and 0.6/0.3 seen in the browser; a variant at 0.7/0.4 was set but its picture was not looked at); the figures 0.6 and 0.3 were picked from the trials and not derived from a threshold.

## Problems as observed

- The glow in the player's pause is nearly invisible (grey on grey): a consequence of the pause's filter on the whole scene (D-322); looked at, not changed.
- The glow lies over the wolf's snout in a fight (the wolf is under the mage's layer by the scene's order): the rim tints a few pixels of the wolf's face gold; looked at in the combat shots.
- `loadSavedGame` refuses my composed state of a death of cold (`shape`); I did not find which field, and did not need to (a guess: the death's other fields, such as the settlement of the death).
- `contrast.txt` for the moss took a sample of snow as the prop (my mistake of a coordinate); the table of prop colours gives the moss's numbers.

## Working copies

- `.runs/executor-17/` (scripts, shots, the clone of `github.com/mariusznazar/screenshots` at `.runs/executor-17/screenshots`, copies of the run files, logs) — stood at `.runs/executor-17/`; removed with `rm -rf` by that full path. Kept beside this report in `reports/`: `executor-17-compose-otulina.mjs`, `executor-17-shoot.js`, `executor-17-shoot.sh`, `executor-17-analyse-glow.mjs`, `executor-17-prop-table.mjs`, `executor-17-analysis.txt`, `executor-17-prop-table.txt`, `executor-17-contrast.txt`.
- `.playwright-cli/` (the CLI's own working files, session `ex17`) — removed by its full path; the session closed with `playwright-cli -s=ex17 close`; the local game stopped with `npm run local:stop` ("Local starts stopped: 1"). The screenshots reside only in the public repository, commit `9711677891f81f0051a34b3d52f37e918fa3180f`.
- The database of the start under `.runs/local-start/` stays as the skill says (no leftover to clean).

## Concerns for the orchestrator and the human

1. `scene-otulina.tsx` gives the layer no place, so the layer's element carries nothing and the look rides on the mage's box. If the plan wants the layer in the stack of its own (over the mage), a small change of slice 16's element (the mage's style on it) is needed; I report it as a mismatch between the plan's "around the mage" and the element, and made the look with the two CSS files as the slice asks.
2. D-271's Rationale rejects smooth CSS shapes beside pixels; the glow is a layer of colour with hard bands, which I take to be inside the decision, but an ellipse's edge is not a staircase of pixels: the human judges it (D-415).
3. The colour numbers against the snow are low (1.08 to 1.18:1 in luminance; the difference is of hue) and the glow reduces the contrast of a prop's outline against its fill under the core (the sticks' outline against their fill 4.14:1 to 1.81:1 under the core). By D-415 no threshold decides; the numbers and the pictures are for the human.
