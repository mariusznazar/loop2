# Report of executor 1 — slices 1, 2, 3 and 4 (pictures and scene)

Each slice has its section. Links of screenshots: `https://github.com/mariusznazar/screenshots/blob/<commit>/loop2/zbiorcze-poprawki/<file>?raw=true`.

How every walk was made: Windows 11, headless Chromium of the repository's `playwright-core`, drawing with the graphics
card (`ANGLE (NVIDIA GeForce RTX 3070 Ti …) Direct3D11`, no still picture in place of the scene), against
`scripts/local-start.mjs` on `https://127.0.0.1:<port>`, a made-up account at `example.test`, states composed by the
simulation's own functions and sent by the ordinary save request, the clock of the page held. "Before" is a build of
86b80c0d in a worktree of its own, "after" the build of the slice; the same state and the same milliseconds in both. Page areas
1280 × 720 without touch and 360 × 740 with touch.

## Slice 1 — fibre and herb drawings, the place at a prop

- **Status:** done. **Commit:** 03bdecfd (14 files, +59 −22, 6 variant files removed).
- **Cause of 4:** nothing held and no crop. At −17 the character's gathering touches column 0, under the frost, and as it
  runs across, its cloak and boots reach column −1. New `mageAt` −12: 5 px clear while gathering, 4 while running. −12 is the
  farthest right at which the test still leaves a third of the clump seen (65 % covered at worst). With every worn
  thing on, at most 87 % is covered in one image of the movement; the test counts the starting clothes, as before. Moss: at −5 the
  character stands 13 px clear, no change.
- **Checks:** test first — `node --test tests/view/scene-props.test.mjs` before the change: exit 1, "elementalMage, fiber
  from -17, frame 0: out on the left"; after: exit 0. `npm run build` 0 · the slice's `node --test …` with
  `scene-landscape`, `scene-round`, `scene-described-movement`, `icons` and `drawing-variants` added: 392 pass, exit 0 ·
  all `tests/view/scene-*`, `standing-figure`, `fight-*`, `gathering-movements`, `weapon-hand`, `scene-stills`, `map-landscapes`: 831 pass, one
  fail corrected after it (`scene-landscape`, below), its file 27 pass · `test_sprite_file_content.py` 0 · `test_application_build_drawings.py` 0 · typecheck 0 ·
  eslint 0 · prettier 0 · foundation check 1: the 3 announced errors on D-481 only.
- **Changed outside *Change*:** `tests/view/scene-picture.test.mjs`, `tests/view/scene-timeline-effects.test.mjs` (the height 24 of the
  fibre, its middle 114), `tests/view/layout-rules.mjs` and `tests/view/scene-landscape.test.mjs` (`filledAt` reads sheets of
  several lines; the leftmost figure of the scene now starts at column 6, not 2, so the made-up walls that check the rule
  are 6 and 7 px wide). The cause of each lies in the new place and size.

| Case | By what | Verdict |
|---|---|---|
| „Obchód” at the fibre, both places and the run between, whole in the frame, part of the clump seen | screen, both sizes, 8 and 3 instants | right |
| The same at the moss | screen, both sizes, 4 instants | right, as before |
| New fibre and herb drawings on Las — wataha | screen, both sizes | right |
| Side observation | screen | the badge touches the left edge — slice 3 |

- **Not checked:** the craftsman in the browser (held by the tests).
- **Screenshots** (commit 2224870b56971fad51f91eec46da10c4b9b00d77): `1-fiber-across-computer-before.png`, `1-fiber-across-computer-after.png`,
  `1-fiber-across-phone-before.png`, `1-fiber-across-phone-after.png`, `1-herb-computer-before.png`, `1-herb-computer-after.png`,
  `1-herb-phone-before.png`, `1-herb-phone-after.png`.
- **Other places that state what changed:** searched `dry-grass`, `herb.png`, `sprite-variants/things`, the old sizes and `-17` in the
  repository: none beyond the tests above.

## Slice 2 — login picture and dust

- **Status:** done with concerns (the foundation text, below). **Commit:** f42c5599 (4 files).
- **Login picture:** the old fire, its stones and sparks are taken off and the snow under them is filled from the glow and the streaks of
  the snow around; the second frame of `fire.png` stands there, its foot on the old one's. 793 pixels changed, all in columns 84–115
  and rows 124–169; the rest is equal pixel for pixel; 480 × 270. The fire is dimmed to 0.75.
  **Choice:** dimmed as the rest of the picture; rejected: full brightness — its stones are lighter than the mage's beard beside the
  fire. Cost if wrong: one run with another number.
- **Dust:** drawn after the character. **Checks:** test first — `node --test tests/view/scene-timeline-effects.test.mjs`: exit 1 (the order
  of the things), after: 0. The picture had no test first (its look has none). `npm run build` 0 · the slice's tests with
  `scene-timeline-fight`, `scene-described-movement`, `scene-marks`, `scene-stage*`, `account*`, `credits*`: 289 pass, exit 0 ·
  `test_sprite_file_content.py` 0 · typecheck 0 · eslint 0 · prettier 0 · foundation check 1: the 3 announced errors only.

| Case | By what | Verdict |
|---|---|---|
| The new fire behind the login card, no old stone or spark | screen 1280 × 720 | right |
| The same on a phone | screen 360 × 740 | right; the card covers the fire there, as before |
| Dust before the character after a missed „Zbierz” at the bush, the sticks and the herb | screen, both sizes, 4 instants each | right: at the bush the cloud lies over the hands |
| Side observation | screen | none |

- **Not checked:** the dust under reduced motion in the browser (the tests hold it).
- **Screenshots** (commit 55e752e3d757c695be3f35cfcb96578d62be5b1d): `2-login-{computer,phone}-{before,after}.png`, `2-dust-{computer,phone}-{before,after}.png`.
- **Other places that state what changed** (outside *Change*, named only):
  - `foundations/decisions.md` D-271, binding sentence: "the picture behind the login card stay as they are, composed of the pictures of Pixel
    Crawler"; its *Rationale*: "Pixel Crawler holds … the fire of the picture behind the login card" and "the other fire in the picture behind the
    login card". All three are out of date.
  - `guidelines/styleguide-browser-view.md:1899`, the order of the layers: "rekwizyty, ognisko, kurz, stworzenie, …, poświata Otuliny i mag" — the
    dust now comes after the mage.

## Slice 3 — badge gap and the sign at the fox's paw

- **Status:** done. **Commit:** 11786d52 (7 files).
- **Badge:** `inwardShift` leaves the step `--space-xs`, read from the computed style of the badge, to both edges; also a badge that lies inside
  but nearer than 4 px moves. **For the request's description: the clipping of the „Eksploruj” badge was not reproduced** — before the change its right
  edge stood 0.09 px inside the frame in both sizes, whole.
- **Fox:** `CREATURE_SIGN_SHIFTS` in `creature-movements.ts` gives, for a frame whose drawing carries the paws away, how far the sign goes with
  them: the fox, the leap of the bite, 10 px ahead and 6 up, measured on `fox-bite.png`. Wolf and bear have no row.
- **Checks:** tests first, on the code of f42c5599 — `node --test tests/view/scene-badge-words.test.mjs tests/view/scene-timeline-fight.test.mjs`: exit 1,
  the three new or changed cases; after: 0. `npm run build` 0 · the slice's tests with every `scene-fight-*`, `scene-timeline*`,
  `scene-marks`, `scene-turn-looks`: 289 pass, exit 0 · typecheck 0 · eslint 0 · prettier 0 · foundation check 1: the 3 announced errors only.
- **Changed outside *Change*:** `src/browser/view/scene-fight-frame.ts` (hands the row of the frame to the place of the sign),
  `tests/view/scene-timeline-fight.test.mjs` (there the places of the signs are tested, not in `scene-fight-frame.test.mjs`) and
  `tests/view/creature-movements.test.mjs` (the row agrees with the pixels).

| Case | By what | Verdict |
|---|---|---|
| Badge „Eksploruj” at the right edge: 0.09 px before, 4.09 after | measured on screen, both sizes | right |
| Badge „Obchód · włókno” at the left edge: −0.13 px on a phone before, 3.88 after | measured on screen, both sizes | right (the badge itself is rounded by the browser) |
| Badge away from the edges, „Obchód · mech” 1280 × 720 | measured | as before |
| Fox: the sign at the fore paws in the leap of the bite and in the other images | screen, both sizes, every 50 ms of 4.4 s | right |
| Wolf: the fight pixel for pixel as before | compared, 88 instants | right |
| Side observation: in the leap of its dodge the fox lifts the fore paws too and the sign stays on the ground (pose 5) | from the drawing | not asked; one more row would mend it |

- **Not checked:** the sign on the bear in the browser (the instants came before its kick); the test holds it.
- **Screenshots** (commit 01a0c49ac99b1d2f9f429a7b3d4438561189bcde): `3-badge-right-…`, `3-badge-left-…`, `3-fox-sign-{computer,phone}-{before,after}.png`.

## Slice 4 — fog in the ravine and the flinch at the hit

- **Status:** done. **Commits:** 086f7539 (fog, 4 files), 435e3561 (flinch, 7 files).
- **Fog:** a layout may bound the haze, `mostFootHaze`; `ravine1` and `ravine3` have 0.65, no other layout has one, and a test says so. With the bound
  the foot of the far wall, the ground under it and the walls and slides that stand before it keep a third of their own colour.
  **Choice:** the two middle walls of the ravine had to be bound too, and are now seen in the mist, where they were wholly hidden. Rejected: the far wall and the
  ground alone (tried at 0.35, 0.5, 0.65) — the hidden walls cut a hole with sharp edges, of plain sky, in the ground. Rejected values: 0.5, hardly
  any mist; 0.8, the foot is nearly lost again. Cost if wrong: one number, or one cover in `stage-landscape.ts`.
- **Flinch:** the plan gets for each step the time of the hit and the length of the answer. The step grows by what the answer needs past the movement (blow 150 ms,
  kick 100, throw 300), at the cost of the threat or, in a turn the creature loses, of its free time; the turn's beginning and end do not
  move. Before the hit the animal stands. The hit is where the image begins in which the character reaches farthest ahead (blow 150 ms as before, kick 100, before 0), at a throw
  350 ms. A shorter flinch plays all its images, faster.
- **For the request's description — what stays as before, the flinch beginning with the movement:** where less than 100 ms of real time, one image of the flinch,
  would be left after the hit. In a turn of a bite (400 ms) and an answer:
  - „Rzuć” (450 ms) in every turn shorter than 850 ms: from 6 turns up at 1×, from 3 up at 2×, always at 4× and faster unless the fight has one turn at 4×;
  - „Uderz” in a turn shorter than 320 ms and „Kopnij” in one shorter than 267 ms: the blow from 8 turns up at 2×, from 4 up at 4× and from 2 up at 8×;
    the kick from 9, 5 and 3. Counted for a fight of the usual five game minutes, which runs in first.
  „Kopnij w łapę” deals no damage, so the animal does not flinch at it, as before. Spells are as before.
  **Choice:** the 100 ms are mine; the decision gives no number. Cost if wrong: the constant `SHORTEST_ANSWER_MS`.
- **Checks:** tests first, on the build of 86b80c0d — the three `scene-fight-{plan,plan-changes,frame}` files: 8 fail, exit 1; `scene-stage-landscape`: 1 fails; after: 0.
  `npm run build` 0 · every `tests/view/scene-*`, `creature-movements`, `drawings-*`, `map-landscape*`, `fight-*`, `standing-figure*` and
  `tests/scene-stills`: 929 pass, exit 0 · typecheck 0 · eslint 0 · prettier 0 · foundation check 1: the 3 announced errors only.
- **Changed outside *Change*:** `tests/view/scene-memory-fight.test.mjs` and `tests/view/scene-timeline-fight.test.mjs` (the kick's step is 500 ms long, the blow's 550).
  In `scene-fight-frame.test.mjs` the times of the cases of a weapon's power moved 150 ms earlier, for the same cause.

| Case | By what | Verdict |
|---|---|---|
| „Las — jar” and „Las — jar III”: the far wall stands on the ground, no scrap in the sky, mist still seen | screen, both sizes | right |
| „Las — jar II” | compared 1280 × 720 above row 200, and seen on both sizes | as before; only the badge of slice 3 differs |
| Wolf: „Uderz”, „Kopnij”, „Rzuć”, each the last turn, with the fall | screen, 360 × 740, every 50 ms of 3.4 s; „Rzuć” also 1280 × 720 | right: stands to the hit, flinches from it, falls after it; the fight ends at the same moment |
| Side observation | screen | none |

- **Not checked in the browser:** the flinch of the fox and the bear (one table and one code for all three; the bear's instants held only its threat), „Uderz” and
  „Kopnij” in the large scene, a turn too short for the flinch, a pace changed in a blow, a weapon with a power. The tests hold the last three.
- **Screenshots** (commit 5e966a69287facf1d15d574070a61600d9dc6a89): `4-ravine-{1,2,3}-{computer,phone}-{before,after}.png`,
  `4-throw-arm-back-{computer,phone}-{before,after}.png`, `4-flinch-{strike,kick,throw}-{before,after}.png` (a row of instants each).
- **Other places that state what changed:** searched „flinch”, „wzdryg”, „far strip”, „mgł” in `foundations/`, `guidelines/` and the skills: none to change beyond
  D-831, already written.

## For all four slices

- **Concerns for the orchestrator:** three sentences of D-271 and one of the style guide (slice 2) say what is no longer so.
- **Problems on the way:** a first test quotation of D-831 began in the middle of a sentence, which the foundation check refused; corrected before the commit.
- **Reaches beyond the dispatch:** the files named under *Changed outside*, each for the cause given there; D-418, D-419 read as `ui_check.md` asks.
- **Unread:** nothing of the lists by intent; `guidelines/coding-browser-module.md` was finished only at the end, and nothing in it bears on the change.
- **Never run:** `npm test`, as ordered.
- **Working copies:** all stood in `.runs/executor-1/`: the worktree `base` of 86b80c0d with its own `.the-way` and a junction to `node_modules`, the clone
  `screenshots`, a Python environment, scripts, states and pictures. The junction was taken off first, the worktree with `git worktree remove --force` and `git worktree prune`, then the whole directory
  was removed. No browser or server is left running.

## After slice 2 — the two places that stated what it altered

- **Commit:** 81451777. **Changed outside my *Change*, by the orchestrator's message:** `foundations/decisions.md` and
  `guidelines/styleguide-browser-view.md`. It closes the concern of slice 2 and the first concern of "For all four slices".
- **D-271**, written by the pinned `record-decision`, marked `the cycle's` (no row of *Settlements to record* and no projected entry carries it; the meaning is
  To do 2 of the task):
  - meaning in English: the picture behind the login card is composed of Pixel Crawler's pictures except its campfire, which is the one the scene draws in full flame, dimmed with the
    rest of the picture;
  - po polsku: obraz za kartą logowania składa się z grafik paczki Pixel Crawler poza ogniskiem, które jest tym, co scena rysuje jako duże, przyciemnionym razem z resztą obrazu;
  - the binding sentence changes only after the part that `tests/view/camp-picture.test.mjs` and `tests/view/icons.test.mjs` quote, which stays word for word; the two sentences of *Rationale*
    follow it; in the present example "composed from the pack's trees and fire" the fire is now snow, so it stays true; *Rejected* gains "for the campfire behind the login
    card: unknown", as the task keeps no way not chosen. No pair of examples added.
  - *Verification* already names as unchecked where the pixels of a picture come from, which covers the new part.
- **Style guide:** in the order of the layers the dust now comes after the mage, with its reason.
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`: exit 1, the 3 announced errors of D-481 only · `npx prettier --check guidelines/styleguide-browser-view.md`: right.
  No test was run, as ordered; the quotations of D-271 in the tests are compared by the foundation check.
