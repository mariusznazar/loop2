# Executor report — slice 11 of task `mapy` („the strips of the regions, as a part of the screen”)

**Status:** `done with concerns` (the concerns are the label readability on the lit strips, the values the token file lacks, the duplicated search rule and the walk on a probe page; each is under *Questions and concerns*).

## Commits (branch `task/mapy`, after base `2597045f`)

- `fdc49394` — `test:` the 17-case file `tests/view/region-strips.test.mjs` (16 at this commit) and a stub of the part (`src/browser/view/region-strips.tsx` returning an empty root), so the cases reach their assertions and fail there.
- `b75e759f` — `feat:` the part `src/browser/view/region-strips.tsx` and its rules in `src/browser/maps-screen.css`; it also holds the one case added after the walk (see *Own-work check*) and two corrections of my own test file (see *Choices*).

## Files changed (`git diff --stat 2597045f..HEAD`)

- `src/browser/view/region-strips.tsx` — new, 190 lines.
- `src/browser/maps-screen.css` — +261 / −2 (the strips' rules appended, and the head comment changed by two lines).
- `tests/view/region-strips.test.mjs` — new, 854 lines, 17 cases.

No file of the foundation, the guidelines, the styleguide or the token file changed.

## Checks (command → exit code)

- Test first, on the stub: `npm test -- tests/view/region-strips.test.mjs` → exit 1; 15 of 16 cases failing, each on an assertion on a value (`expected [...], got []`, `no region Las`), none on a missing module; the 16th (the PNG header sizes of the three region pictures) does not touch the part and passed. Kept: `.runs/task-cycles/mapy/reports/executor-11-red-run.txt`.
- After `b75e759f`: `npm test -- tests/view/region-strips.test.mjs` → exit 0, 17 of 17.
- `npm test -- tests/invariants/test_browser_view_token_values.py` → exit 0 (4 tests).
- `npm run typecheck` → exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` → exit 0 (2 tests).
- `node node_modules/prettier/bin/prettier.cjs --check` on the three files → exit 0 (the first run of the test file and the part after my edits was `--write`, which only reflowed lines).
- `node node_modules/eslint/bin/eslint.js` on `src/browser/view/region-strips.tsx` and `tests/view/region-strips.test.mjs` → exit 0.
- Also run, not in the slice's *Checks*: `npm test -- tests/invariants/test_content_identifiers.py`, `tests/view/map-catalog.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/strip-lines.test.mjs` → each exit 0 (the new rules in the shared sheet break none).
- `python -B .the-way/elements/common/foundation_check.py` → exit 1 with 185 errors, none naming `region-strips` (`grep -c region-strips` → 0). The first run named ten of my `decision:` lines as quotations that do not begin a sentence of the entry; I rewrote each to begin at the start of a sentence (or removed two lines whose test holds a styleguide row, no decision sentence), and the second run names none. The 185 sit in test files this slice does not touch (`team-lines`, `account-screen`, `maps-screen` and others); I did not measure them on the base.
- Not run: the full `npm test` and the CI run (held back by the handoff); ruff and shfmt (no Python or shell file changed).
- No command ran longer than a few minutes.

## Own-work check (section 3)

- **Requirement most likely unmet:** „The page keeps the width of the window” for a strip longer than its area (task To do 5, D-396), and „the dimmed circle takes no opacity and keeps its colour at the share of the token file” (To do 6, Settlements rows 9, 12, 13).
- **Check:** the cases of the dimmed circle and the strip of padlocks read the rules of the real stylesheets and assert no `opacity` on any element of those circles and strips; in the browser I read the computed style and the layout of the part on a probe page.
- **Showed:** the dimming and the padlock strip were right (every circle `opacity: 1`; dimmed accent computed as `color(srgb 0.7498 0.5459 0.1914)`, which is `accent` 80 % over `panel`; padlock strip `filter: brightness(0.3)` on the picture). The width was **wrong**: with the first rules, a strip of 2120 px made the area it stood in 2120 px wide and the page scrolled to the side (`scrollsToTheSide: true` at 1280 and at 360). Cause verified: a grid column of `1fr` takes its minimum from the content, which a block with `overflow-x: auto` still offers. Corrected with `contain: inline-size` on the frame of the strip (`.region-frame`), after which `scrollsToTheSide` is `false` in both layouts and the strip scrolls in its own box (2120 > 1204 at 1280, 1456 > 312 at 360). A case for it was added (`a strip longer than its area scrolls inside its own frame in divider and takes no width from its content`); with the line `contain: inline-size` deleted it fails (`the frame is no part of the width its area asks for: expected "inline-size", got null`) and passes again with the line back (run: 16 pass / 1 fail, then 17 pass).
- Mutations I thought of, each caught by a case: the share of the dimmed circle written as another number or taken from `opacity`; solved and waiting roles swapped; a padlock drawn as a link; a padlock counted by the search; `locked-all` set on a strip with one waiting map; the two layouts' sizes swapped; the picture file taken from the region's name instead of the data; a bar missing in the phone layout; the counter's words in the phone layout; the `contain` line; the path through the circle's left edge instead of its centre.

## Walk (`walkthrough.md`) — what it covers and where it was made

**What the change alters, in the user's words:** nothing yet in the running game: the part is not mounted on the screen (the *Goal* says Slice 12 mounts it and walks it). The handoff nevertheless asks for a walk in the browser at both sizes. The way to a part that no screen mounts is a probe page, so I walked **that**, not the game: a page of my own (in `.runs/executor-11/`, removed) that bundles `dist/browser/view/region-strips.js` with esbuild, links the game's built `tokens.css`, `styles.css` and `maps-screen.css` and serves `dist/public` for the sprites and icons; Chromium of Playwright CLI 0.1.22 on Windows 11, address `http://127.0.0.1:8137/`, a window 1280 × 720 and, with the phone config of `loop2-play`, 360 × 740 with touch. It stood in a `.screen-area.card` inside `.screen` as the screen's area does. The product's own start (`npm run local`) was not used, since it would not show the part.

| Case | By what | Verdict |
|---|---|---|
| Three regions in the order of the data, each with its heading (belt in `accent`), counter and bar, at 1280 | probe page, screenshot read and DOM | right |
| Counter „3 z 15 rozwiązanych” at 1280 and „3 z 15” at 360 | DOM text and screenshots | right |
| Bar 140 × 6 px, fill 20 % in `positive` on `highlight`, shown at 360 too | computed layout, both sizes | right |
| Picture at 1344 × 200, repeat-x, centred in height, in the 200 px strip and the 180 px strip | computed `background-size`, `-position`, `-repeat`, rect | right (at 360 the 200 px picture is cut 10 px at top and bottom, as the styleguide says) |
| Centres of the first circles: 80/72, 220/124, 360/72 at 1280; 56/64.8, 152/111.6, 248/64.8 at 360; discs 48 and 40 px, frame 3 px | computed layout | right |
| Solved ✓ in `positive`, waiting wolf icon and „●” in `accent`, padlock `divider` frame with the padlock icon in `text-label` | computed border colours, screenshots | right |
| The padlock condition under it and no name | screenshot, DOM | right (readability: see concerns) |
| Tap on a padlock opens nothing; tap on a (dimmed) solved circle opens `#/mapy/forestEdge` | `page.tap` at 360 with touch, reading `location.hash` | right |
| First `Tab` lands on a circle link with a solid 2 px outline; padlocks stand outside the keys' order | keyboard, computed outline | right for the first `Tab`; I did not tab through the whole strip |
| Strip of padlocks (Zbocze, Pustkowie with nothing solved): darker layer on the picture alone, circles and conditions in full colour, no opacity | computed `filter` 0.3 vs 0.5, `opacity` of every circle, screenshot | right |
| Dimmed circles for the text „wataha”: every open circle but „Las — wataha” dimmed, padlocks not, still links, label dimmer | screenshots, computed colours, tap | right |
| Page keeps the window's width with a 2120 px strip | `scrollWidth` vs `clientWidth` of the page | **wrong at first**, corrected (see own-work check), right after |
| No control under the 48 px touch target at 360 | the measuring script of `loop2-play` | right (the circle's link is 84 × 57 px); the only content wider than its box is the three strips' own scroll boxes |
| Side observation | — | the probe server's own `favicon.ico` 404; nothing else in the console |

**What I did not check:** the part on the real screen, in the real tab, with the real search field and the vertical place (Slice 12 and 13); the arrows, the fades, the counter „jeszcze {n} →”, the opening place of a strip and a drag (Slice 13); the tile of a character and its darkening of 0.5 (Slice 10's, not in this part; I did not open the kitchen-sink page, so I did not see the 0.5 darkening and say nothing of it); `Tab` through the whole strip; a real hover; the two layouts under the game's own `@media` (the probe sets the layout by the prop, as the screen will).
**Requirements left to a later slice:** To do 2–4 and 6 *on the screen* (the part on the strips of the screen) are Slice 12's walk, as its *Goal* says; the scrolling of To do 5 is Slice 13's.
**Errors outside the task's scope:** none seen.

The screenshots stayed in my directory and were removed with it (none is shown to the human). What the report needs is kept beside it: `executor-11-geometry-computer.json`, `executor-11-geometry-phone.json`, `executor-11-geometry-probe.js` (the probe that read the layout) and `executor-11-contrast-probe.txt` (the contrast probe, input and result).

## Measured against the mockup (mockup M, the ranges named)

Read from M:151–170, 181–209, 267–303 and compared with the computed style of the probe page: circle 48 px (40 px phone), frame 3 px, label width 120 px (84 phone), label 12 px (11 px phone), strip 200 px (180 phone), bar 140 × 6 px, path 2 px dashed `6 5`, positions `pad + i·step` at 36 % and 62 % of the height — all equal. The label's centre differs from the mockup: in M the node's centre (circle plus name) sits on the point, here the **circle's** centre does, as the styleguide says („środek każdego na 36 % wysokości pasa”), so the path passes through the circles' centres. Not equal to M, each by a missing token (see *Choices*): the glyph size (18 px / 15 px against M's 20 / 16), the label colour (`text-strong` against M's `#fff`), no drop shadow under a circle and no glow ring round a waiting one.

## Choices (way rejected; cost if wrong)

- **The search rule is written again in the part** (`foundBySearch`): fragment of the map's name or of one of its resources, case folded, spaces trimmed, no Polish folding — the same rule as the private `matches` in `src/browser/view/catalog-lines.ts`. Rejected: exporting `matches` from `catalog-lines.ts` (outside my *Change*, and its `Context` is private). Cost if wrong: two places state the rule; „Co daje” and „Postęp” keep `catalog-lines.ts` after Slice 12 drops „Dokąd”, so the duplicate stays unless someone exports the one.
- **Props `{ solvedMaps, layout, query }`**, the layout by the prop (a class `phone` on the root), not by `@media`: the geometry of the circles is computed for a layout in TypeScript, so the rules must follow the same switch. Rejected: a block of `@media`, which would let the two disagree. Cost: Slice 12 must read the layout and pass it (it reads it from the page area as `over-screen.tsx` does).
- **Values the token file does not hold, which I did not add** (the styleguide's rule „Every value with its source” lets an agent choose a value only where the task leaves it): the label colour and its dark shadow, the glyph size in the circle, the circle's drop shadow and the glow ring round a waiting circle. I used the nearest existing tokens: the label in `text-strong`; the shadow built from `--page`, `--frame-width`, `--space-xs`, `--space-2xs`; the glyph in `--font-size-section` (18 px) and `--font-size-body` (15 px); the icon 24 px as `--space-xl`; the bar's radius `--radius-chest-bar`, the frame's `--radius-block`. The drop shadow and the glow ring are not drawn (D-331 and D-499 name neither). Cost if wrong: Slice 8's list of tokens is short of these values; if the human wants M's exact ones they enter the token file with their source and the rules read them.
- **Two corrections of my own test file made in the feature commit**, since they are errors of the test commit, not changes of a requirement: a slice of 40 characters that cut „440,” out of a 41-character expectation, and a reader of the stylesheet that takes the line breaks and the spaces inside brackets out of a value (Prettier broke the `color-mix(...)` declarations over lines, which a one-line expectation then missed). No expectation about the look was changed.
- **`overflow-x: auto` on the strip's scroll box** is already in this slice (the mockup has it) so that a long strip is not cut; the arrows, the fades and the counter are Slice 13's.
- **The frame's border as three longhands** (`border-width`, `-style`, `-color`) instead of the shorthand, so that a case can read the colour of the frame (jsdom drops a shorthand that holds `var()`).
- **`REGION_PICTURE = 672 × 100`** is a constant of the part, with a case that reads the header of the three PNG files and compares; the pixel is `PICTURE_PIXEL` of the data. Rejected: reading the size at run time.

## Questions and concerns

1. **Readability of the label under a padlock on the lit strips (by eye, D-42).** On the open strips (picture at `--realm-picture-brightness` 0.5) the condition „? · po: …” in `text-label` is faint, most on Zbocze. Measured against the *mean colour* of each picture, not a pixel under a letter, so a rough figure: `text-label` 2.92 : 1 on Las, 2.29 : 1 on Zbocze, 2.75 : 1 on Pustkowie at 0.5, and 4.57, 4.00, 4.43 at 0.3; the names in `text-strong` 8.13, 6.38, 7.68 at 0.5. The dark shadow helps by an amount I cannot measure. I did not change the values (0.5 is Mariusz's, from M; 0.3 is Slice 8's choice, now seen). My recommendation: the human looks at the screenshots of the request and decides whether the open strips need a darker layer or the condition a lighter role; today the padlock strips (0.3) read well and the open ones do not.
2. **The 0.3 of the strip of padlocks, seen in the walk:** visibly darker than the open strips, the padlocks and their conditions legible; I would keep it. The tile's 0.5 was not seen (not in this part).
3. **The walk is of a probe page, not of the game** (see Walk). Slice 12's walk is the first of the real screen.
4. **Two sources of the strip's height:** the CSS reads `--realm-strip-height` and `--realm-strip-height-phone` (200 and 180 px), and `strip-lines.ts` holds the same numbers in its geometry for the circles' `y`. If one changes alone, the circles stand off the path's centre line. Not changed (outside my *Change*).
5. No test reads the first-`Tab` behaviour; jsdom proves no focus (D-88), so it rests on the walk.

## Reaches beyond the dispatch (section 1)

- `.runs/task-cycles/mapy/plan.md`, the *Goal* and *Change* of Slices 12 and 13 (lines 551–652): to see where the arrows, the fades, the scrolling and the mounting belong, so as not to take them into this slice.
- `src/browser/view/catalog-lines.ts` 240–262 and 436–460: the search rule, to write the same one.
- `src/browser/styles.css`, the rules `.icon-mask`, `.section-heading`, `.screen`, `.screen-area` and the focus rule, and `src/browser/tokens.css` (values of the existing tokens, which Slice 8's report lists): to build on existing tokens.
- `tests/view/shared-controls.test.mjs` 685–730 and 1330–1400 and the diff of `3279d49a`: the reader of declared values that I wrote again in a smaller form.
- `src/browser/sim/data/scene.ts` (`PICTURE_PIXEL`), `src/browser/sim/data/maps.ts` (`REGION_PICTURES`, `REGIONS`) and a run of `stripLines` on node: the data the cases write out.
- `.claude/skills/loop2-play/SKILL.md` (start, phone layout, measuring script): to walk.

## Unread material

- `foundations/decisions.md`: D-325 and D-331 read whole; D-149, D-134, D-499 and D-272 read to the end of *Verification* and most of *Rationale*; D-39, D-40, D-42 read from the title through *Verification* and part of *Rationale* (I cut long lines at 3,500–6,000 characters), so the end of their *Rationale* and their *Rejected* are not read. D-504 and D-505 not read (not needed by this slice).
- `guidelines/styleguide-browser-view.md:1441-1558`: read with each line cut at 1,800 characters, so the longest bullets of the card „Wyślij na wyprawę” are read in part (they are not this slice's); 12–52, 100–168, 633–672, 1309–1440 whole.
- `guidelines/testing.md`: read whole (the first 30 lines in a preview, 30–510 in parts).
- `tests/view/page-document.mjs`: the first 150 lines only (the harness's functions I use: `withPage`, `inAct`, `fire`, `press`, `assert`); `tests/view/map-catalog.test.mjs`: lines 1–200 (the range 1–76 and the cases after it).
- `.runs/task-cycles/mapy/task.md`: only the ranges named (30–38, 614, 620, 623–624). The plan's *Foundation entries* rows 1–51 read as printed (cut at 2,500 characters per line).
- Mockup M: the three ranges whole; nothing else of it.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md`: whole.

## Searches not found or unclear

- The *Goal* says the walk of what the part draws is Slice 12's, which mounts it, and the handoff says the walk of this slice runs the product in the browser at both sizes. The part is mounted nowhere, so the walk could only be of a probe page; which of the two was meant is unclear.
- The measuring script of `loop2-play` is written to `.playwright-cli/phone-measure.js` by a heredoc the skill gives, but that file did not exist; I wrote the same script in my directory and ran it from there.
- No token for the label's colour and dark shadow, the glyph size in a circle, the circle's drop shadow or the waiting circle's glow ring (Slice 8's report names the page's text colours as a gap, not these).
- No exported function that says whether the search finds a map (the rule is private to `catalog-lines.ts`); the *Goal* says the screen gives the text, which fixes the prop, not the rule.
- The handoff's ranges of `foundations/decisions.md` for D-325, D-331, D-149, D-134, D-39, D-499, D-40, D-42 and D-272 matched the entries.

## Other places that state what changed (section 1 search)

- Searched the tracked files (outside `.the-way`) for `strip-lines`, `map-catalog.tsx`, `maps-screen.css`, `region-strips`, `RegionStrips` and the new class names `.region-…`, `locked-all`: hits are only this slice's three files, `src/browser/view/strip-lines.ts` and its test, `src/browser/view/maps-screen.tsx`, `src/browser/index.html` (links `/maps-screen.css`, which now holds the strips' rules), `guidelines/styleguide-browser-view.md:693` (names `src/browser/maps-screen.css` as the sheet of the screen Mapy — still true) and no other use of the class names.
- `foundations/part_map.md` claims the new files by its globs `src/browser/view/**`, `src/browser/*.css` and `tests/view/**`: nothing to change.
- `guidelines/coding-browser-module.md`, its table „Files of this kind”: has no row for `region-strips.tsx`, as it has none for any module added after its last audit (its own text says so); named, not changed (outside my *Change*).
- Result: my change altered nothing a file states; nothing else changed.

## Working copies

- `.runs/executor-11/` (the probe page, its bundle and server, the measuring and tap scripts, the screenshots, the run logs, a backup of the stylesheet used for one mutation check): stood at `.runs/executor-11`, removed by its full path before I returned (`ls` of `.runs/` then lists only `task-cycles/`).
- The probe server (port 8137) was stopped. The browser sessions `exec11` and `exec11p` were closed (`playwright-cli list` → no browsers). The files the CLI wrote to `.playwright-cli/` in this worktree (`console-*.log`, `page-*.yml` of my session) were deleted; the directory is empty.
- No worktree or clone was made. Kept in `reports/`: `executor-11-red-run.txt`, `executor-11-geometry-computer.json`, `executor-11-geometry-phone.json`, `executor-11-geometry-probe.js`, `executor-11-contrast-probe.txt`.
