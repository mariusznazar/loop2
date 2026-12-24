# Slice 25a — the drawings page speaks of warmth

**Status:** done

## Commits and files

Base 3848f76f. One commit: `33e67c5e` "feat: :sparkles: give the drawings page's streak switch the warmth of the scene". Not pushed. Tree clean.

| File | + | - |
|---|---|---|
| `src/browser/drawings/drawing-unit.ts` | 8 | 8 |
| `src/browser/drawings/drawings-page.tsx` | 6 | 7 |
| `src/browser/sim/data/scene.ts` | 0 | 10 |
| `tests/view/drawings-page.test.mjs` | 13 | 11 |
| `tests/view/drawings-unit.test.mjs` | 15 | 15 |

- "wymagana" now passes warmth 1 (was `SCENE_TINT.requiredShare`, 0.8) to `shownAtRest`. `tint` is `warmth` in `DrawingChoice`, `Instant` and the page's state. `SCENE_TINT` is gone.
- `drawing-rows.tsx` is in *Change* but says nothing of the tint; unchanged. The described movements, the trial and its comment are unchanged.

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/view/drawings-unit.test.mjs` on the base | exit 1, 24 of 26 (two cases fail at `tint`) |
| same, after | exit 0, 26 of 26 |
| `npm test -- tests/view/drawings-page.test.mjs` on the base | exit 1, 12 of 13 (`the streak starts at 0: expected 0, got undefined`) |
| same, after the rename | exit 1, 12 of 13 (second cause, below) |
| same, at the commit | exit 0, 13 of 13 |
| `git grep -n "SCENE_TINT" -- src tests` | nothing (exit 1) |
| `npm run typecheck` (heavy queue) | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` (heavy queue) | exit 0, 2 tests. A first queued run was stopped while still waiting (about 27 min, never started) and started again, as the coordinator asked; it then started after 35 s |
| `prettier --check` on `src/browser/drawings`, the two test files, `scene.ts` | exit 0 |
| `node scripts/drawings.mjs --build-only` (heavy queue) | exit 0 |

The base runs are the runs in this worktree before any edit. No check ran longer than 15 minutes of its own time; the waits were for the queue. The full gate was not run (session rule). ESLint over the changed files was not run.

The context lost during a round of backgrounds failed only for the name (`shown.strengths.tint` was `undefined`); it passes with the rename, no other cause.

## A second failure hidden behind the first in the page test

After the rename, the case "the map reaches every row but the backgrounds, and the streak reaches all of them" failed at "the first map stands at the start": it expected the landscape of `forest`, the page showed that of `forestEdge`. `drawnMaps` keeps the order of the data, where `forestEdge` comes first; it is on the list now that its kind of place is drawn (the earlier base failure stopped the case before this line). The page is right, the expectation was out of date: the test now names the opening map by identifier, `OPENING_MAP = "forestEdge"`. `FIRST_MAP` stays `forest` for the other case. This changes an existing expectation; the cause is in the data.

## Own-work check

Requirement most likely missed: "wymagana" shows the full warmth, not the weaker one. The page test asserts the literal 1 on every canvas (passes), and the browser look below.

## Walk and look

Behaviour changed: what the switch „wymagana” on the drawings page shows.

Where: Windows 11, Chrome headless through `playwright-cli` with `--use-angle=d3d11`, the built page served by `serveDrawings` on `http://127.0.0.1:<port>/rysunki/` (not `npm run drawings`, which opens the person's default browser), 1280×720, clock held with `page.clock`. 7.2 GB free; no other Playwright browser; closed after.

**Renderer, read from the WebGL context the game's stage code made on the page:** `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. The page's visible canvases are 2D copies, so the name was taken by wrapping `getContext` before the page loaded.

Mean colour of the 1× canvas, "0" → "wymagana":

| Cell | RGB at 0 | RGB at wymagana | Luma |
|---|---|---|---|
| wilk (first creature) | 173.7 156.3 151.7 | 187.2 153 133.7 | 159.7 → 158.9 |
| Skraj lasu (background) | 178.6 159.7 160.6 | 192.5 156.5 140.8 | 163.8 → 163 |
| Mag żywiołów (first character) | 175.7 157 151.6 | 188.9 153.8 134.1 | 160.6 → 159.8 |

| Case | By what | Verdict |
|---|---|---|
| the page opens at "0", "wymagana" presses | browser, `aria-pressed` true | pass |
| "wymagana" warms figures and backgrounds, brightness kept (D-620) | pixel means above and screenshots viewed (Skraj lasu at both states, wilk at wymagana) | pass |
| the value is the full warmth | page test (literal 1); the browser gives no way to read the strength | pass by test |
| no console error | browser console errors collected from after load: none | pass |
| side observation | nothing seen | — |

Not checked: the phone layout (no layout change); going back from "wymagana" to "0" in the browser; maps other than the opening one. The scripted run held the clock and did not return until the session was closed, because the script had no `clock.resume()` (the play skill says it is needed); its result came out complete then. No screenshot is shown to the human: slice 25b changes this page's look again (light and weather of the maps), so none was pushed.

Light and weather of the maps on this page: left to slice 25b.

## Other places that state what changed

Searched (multiline, outside `.the-way`, `.runs`, `dist`): `requiredShare`, `SCENE_TINT`, "przełącznik passy", "streak switch", "switch of the streak", "tint of the streak"; `git grep -niw tint` over `src`, `tests`, `README.md`, `.claude/skills`.

Named, not changed (outside my *Change*):

- `guidelines/styleguide-browser-view.md:855-857` — the drawings page's switch gives "wartość, której wymaga mapa (`SCENE_TINT.requiredShare`)"; the constant is gone and the value is now the full warmth, 1. **Needs a change in this cycle.**
- `guidelines/styleguide-browser-view.md:1863` — the finishing step described as "Odcień" with tokens `--scene-tint-*`; out of date since the warmth replaced the tint (an earlier slice's change).
- `.claude/skills/loop2-scene-art/SKILL.md:15` and `:133` — speak of "the tint" of the scene.

The other hits are unrelated or records: sources of values in `src/browser/tokens.css`, comments of `tests/view/scene-frost-contrast.test.mjs` and `tests/scene-stills.test.mjs`, the camp picture "with no tint" (`scene.ts`, D-389 in `tutorial-picture.test.mjs`).

## Reaches beyond the dispatch

- `src/browser/view/scene-timeline.ts` (`shownAtRest`, the strengths): the function the *Goal* names.
- `scripts/drawings.mjs`: how to build and serve the page without opening the default browser.
- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md`: as the method says.
- `src/browser/drawings/drawings-list.ts` (`drawnMaps`): the second failure.

## Working copies

`.runs/executor-25a/` (logs, serve script, browser script and config, screenshots) and the `.playwright-cli/` the browser tool made in the worktree: both removed. The server and the browser are stopped. `dist/drawings/` is the build's own output and stays.

## Unread material

None of the dispatch's material; `spec.md:140-147` and D-600, D-620 were read.

## Searches not found or unclear

None.
