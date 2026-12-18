done

# Slice 25 report — a darker layer under the conditions of the padlocks on the strips of Mapy

Base: `b6501443b5aff68be497458dee64a539ef954a71`. Commit: `f42ec25e` on `task/ekran-wyprawy`, no push of the branch. Tree clean.

## Files changed

- `src/browser/tokens.css` (+2 lines): `--realm-strip-shade` (`rgba(0, 0, 0, 0.6)`) and `--realm-strip-shade-height` (`70%`), each with a `Source:` of the agent's choice kind (task ekran-wyprawy To do 23 / Q17 answer a, 2026-12-18, no D-42 threshold, read from no place, chosen by looking at the built game, with the screenshots named by repository, branch, commit and files).
- `src/browser/maps-screen.css` (+16 lines): the rule `.region-picture::after` (absolute, bottom 0, height from the token, `linear-gradient(transparent, var(--realm-strip-shade) 50%)`) and a paragraph in the comment above the picture rules.
- `tests/view/region-strip-layer.test.mjs` (new, 3 cases, written first).

Choice: the layer is the `::after` of `.region-picture`, not of `.region-track`. The picture's background image is set inline by the view, so a second background on the picture was not possible; a pseudo-element of the track would stand over the circles or under the picture by the order of painting. The `::after` of the picture is inside its filter (brightness multiplies, so the order of the two darkenings does not matter) and is painted under the circles, which follow the picture in the track. Rejected: a new element in `region-strips.tsx` (file outside the slice's Change). Cost if wrong: the values 0.6 and 70 % are to be changed in two tokens; no other file.

## Checks (command and exit code)

Test written first, failing for the expected reason, on the stylesheet without the rule:
- `npm test -- tests/view/region-strip-layer.test.mjs` exit 1: "no rule .region-picture::after" (case 1) and "a share of the strip's height ... got null" (case 2, token missing); case 3 passed already (structure of the strip: the picture first, no label inside it; it guards the order).
- Same command after the code: exit 0, 3 pass (also run after the last edit).
- `npm test -- tests/view/region-strips.test.mjs` exit 0, 26 pass.
- `npm test -- tests/invariants/test_design_token_sources.py` exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0.
- `npx eslint tests/view/region-strip-layer.test.mjs` exit 0.
- `npx prettier --check src/browser/tokens.css src/browser/maps-screen.css tests/view/region-strip-layer.test.mjs` exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 (`region-strip-layer.test.mjs:79: the quotation stands in no binding sentence of D-272` — I had quoted a sentence of D-272's Verification); I changed the quotation to the binding sentence; second run exit 0, 0 errors. No test failed on the base; none to measure.
- Full gate not run (held back).

## Own-work check (WAY-164)

Requirement most likely unmet: the layer must darken the lower part under the conditions of the padlocks AND under the names of the maps, without a pill and without changing the layout. Checks: case 2 holds that the layer (70 % of 200 px = 140 px from the foot) begins above the centre of the highest circle (72 px), so the label under any circle stands on it; case 3 holds that the picture comes first in the track and no label lies inside it; the walk measured computed style of the `::after` in Chrome (`140px`, gradient with the token's colour, absolute, bottom 0) and that the phone measure shows no new sideways scroll. Mutations thought of: rule removed (case 1 fails, seen), height token lowered below 64 % (case 2), picture moved after the circles (case 3), colour written into the rule instead of the token (case 1). A mutation no test catches: the colour value 0.6 and the 50 % stop (decisions of the eye, D-42 — by design).

## Walk (walkthrough.md)

The change alters what a user sees (strips of the regions on Mapy). Run: `npm run local` (`https://127.0.0.1:63528`), Playwright CLI 0.1.22 in Chromium, Windows 11; account made through the login card (`agent@example.test`), state composed with a script of mine (3 solved maps of Las, so Zbocze and Pustkowie are open, padlocks remain) sent by the save request. Computer layout 1280 × 720 px without touch; phone layout 360 × 740 px with touch (`.playwright/cli.phone.config.json`).

| Case | By what | Verdict |
|---|---|---|
| The lower part of each strip lies under a darker layer, in both layouts, names and conditions alike | screenshots of the three strips at 1280 and at 360 px; computed style of `::after` | Layer present in both layouts; conditions "? · po: …" and "?" read clearly better than before on the lightest strip (before and after shot of Zbocze). The eye of the human judges the rest (D-42). |
| The lightest strip among them is shown | pixel mean of the lower 70 % of the three pictures (read in Python): Las 156, Zbocze 178, Pustkowie 157 | Zbocze is the lightest; shown with an open map (not all-locked, which would be darker by the token 0.3) in both layouts, plus a before shot |
| Layout of Mapy unchanged, nothing scrolls to the side in the phone layout | measurement of `loop2-play` at 360 px | `scrollsToTheSide` false; the lists hold only the known entries (strip scroll boxes, 348 > 344 of the tab bar), no control smaller than 48 px |
| A strip of padlocks only (class `locked-all`) with the layer | class added on the open page, screenshot (not a real state) | Looks as expected, darker; checked only by adding the class, not by a real all-locked state |
| Side observation | — | The console showed 1 error at the first load of the login page (not read; not related); not examined |

What I did not check: a real all-locked strip in the game (class added by hand instead); Firefox, Edge, a real phone; a strip with the circle label wrapped in several lines.

Screenshots (pushed to `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `a020cc426f29e45d461e521e5c4301624715249f`, shown with no real address: only the made-up account). Link form: `https://github.com/mariusznazar/screenshots/blob/a020cc426f29e45d461e521e5c4301624715249f/loop2/ekran-wyprawy/<file>?raw=true`, files:
- `s25-layer-desk-las.png`, `s25-layer-desk-zbocze.png` (the lightest strip), `s25-layer-desk-pustkowie.png`, `s25-layer-before-zbocze.png` (the same strip with the layer switched off, for comparison)
- `s25-layer-phone-las.png`, `s25-layer-phone-zbocze.png` (the lightest strip), `s25-layer-phone-pustkowie.png`

Requirements left to a later slice: none.

## Other places that state what changed

Searched (rg, `\s+` between words, over tracked files outside `.the-way`) for: dark layer, darker layer, `realm-picture-brightness`, przyciemnieni. Found, and only named (outside my Change):
- `guidelines/styleguide-browser-view.md:1562` — rule of the screen Mapy: "Przyciemnienie pasa samych kłódek i obrazu kafelka postaci, której nie da się wybrać, ocenia się okiem." Not contradicted, but it speaks only of the strip of padlocks and the tile and does not mention the new layer under every strip; the orchestrator may want a line there.
- `foundations/decisions.md` D-272 (5464) and D-149 (6282): no change needed (Q17, a); D-149's "darker layer" is the locked-all filter, unchanged.
- `tests/view/region-strips.test.mjs:298-312, 665-690`: untouched and green; their wording "the dark layer of its token" refers to the picture's filter.
Changed: the comment in `src/browser/maps-screen.css` (in my Change). No code taken over from other code (the `mount` and stylesheet-reading helpers in the new test repeat in miniature those of `region-strips.test.mjs`, which are not exported; not merged, since that file is outside my Change — named here).

## Unread material

- `.runs/task-cycles/ekran-wyprawy/cycle.md` and others: not named, not read.
- `guidelines/styleguide-browser-view.md`, `coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, D-42, D-272, `tokens.css` and `maps-screen.css`: read whole. `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` (first 80 lines, all of it): read; `loop2-play/SKILL.md`: read the sections for start, CLI, phone, compose state, screenshot, end; not read: console, saving the console, motion sections (not needed).
- `tests/view/region-strips.test.mjs` read by ranges (1-175, 540-700), not whole (not in my Change).

## Searches not found or unclear

- The handoff's plan says `src/browser/tokens.css:220-240` and the decisions ranges 5463-5526 / 5203-5222; current ranges in the handoff (5204-5224, 5464-5528) were used; no problem.
- The circle positions in the test are written as the px of the view (72 and 124), not as 36 % and 62 %: the style of a circle holds pixels (percent of 200 px of the computer layout), found by running the first case. The case therefore reads the strip height `--realm-strip-height: 200px` from the token file.
- Not found: a settled rule on whether a token of a share (`70%`) should be named differently; none needed.

## Working copies

`.runs/slice-25/` (compose script, state, local log, screenshots), `.runs/screenshots/` (clone of the screenshots repository) and `.playwright-cli/` stood in the worktree's ignored `.runs/` and its root; all removed. `npm run local:stop` ended the start; the browser was closed.
