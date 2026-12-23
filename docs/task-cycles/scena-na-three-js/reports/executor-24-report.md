# Executor of slice 24 — the old scene's rules and keyframes leave the stylesheets

**Status:** done with concerns

The concern: comments and foundation texts outside the slice's *Change* still state the old rules (section "Other places"), and the drawn scene could not be seen in the running game.

## Files and commit

- `c09a21b4` refactor: :fire: take the old scene's rules and keyframes out of the stylesheets
- `src/browser/run-screen.css` and `src/browser/styles.css`: 84 insertions, 1021 deletions together (`git show --stat`: 1080 and 25 changed lines).

## Checks

| Command | Exit | Result |
|---|---|---|
| search of `src/browser/view` and `src/browser/kitchen-sink` for each of the 36 class names that left `run-screen.css` (node script, whole-word match, 184 files) | 0 | no match |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests, OK |
| `npm test -- tests/view/scene-view.test.mjs` | 0 | 10 pass, 0 fail |
| `npm test -- tests/view/world-look.test.mjs` | 0 | 9 pass, 0 fail |
| `npm test -- tests/view/run-screen-phone-look.test.mjs` | 0 | 9 pass, 0 fail |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | 66 pass, 0 fail |
| `npm test -- tests/view/character-screen.test.mjs` | 0 | 47 pass, 0 fail |
| `npx prettier --check src/browser/run-screen.css src/browser/styles.css` | 0 | formatted |

Not run: the full gate and `progression` (the handoff forbids them); the foundation check (not in the slice's *Checks*, no foundation entry or test line changed). No test was written: the slice only removes rules that no element takes.

## Own-work check

Requirement: every rule and keyframe of the old scene that no element takes goes. Check: each class and `data-*` name in the selectors of `run-screen.css` looked up in the TypeScript of `src/browser`, and each `@keyframes` of the stylesheets against each `animation-name`. Result: no class or attribute without a use; no `@property` left in `run-screen.css`; no `animation-name` without its keyframes. Three keyframes have no `animation-name` longhand (`over-screen-sheet-in`, `scan-light`, `scan-mark`); they are not of the scene and not of this slice.

## Walk through the running product

The slice must change nothing a player sees. Where: Windows 11, headless Chromium 159 of Playwright CLI, the local start (`npm run local`, `https://127.0.0.1:<port>`), one account with the composed state of `compose-state.mjs`; page areas 1280 x 720 and 360 x 740 px (viewport resize, without touch, since the change is of stylesheets only). Before: the build of `7a23e7bd`. After: the build of the changed files.

Method: on each screen, the computed style of every element under `body` and of its `::before` and `::after`, compared property by property, with the animations held at time 0; and a pixel comparison of the screenshots.

| Case | By what | Verdict |
|---|---|---|
| Siedziba: the picture band and the portraits look and animate as before | computed styles and screenshot, both sizes | pass: only the port in asset addresses differs; 2 `scene-frames` animations before and after; pixels equal |
| Postać: the figure and the portrait look and animate as before | the same | pass: only the port differs; 3 `scene-frames` animations before and after; pixels equal |
| Przejście, paused at minute 0: the scene's place, frame, still picture and sentence as before | the same | pass, see the note on `animation-play-state`; pixels equal |
| Przejście, run for 2.5 s and paused | the same | pass in computed styles; screenshots equal at 360 px; at 1280 px 78 pixels differ by at most 20 of 255, guess: rasterization after a run stopped at a slightly different instant |
| Badge, its words and bar, the flight plaque and the discovery plaque as before | elements with the page's classes put into `.scene-picture` by the probe (not the game's own elements), computed styles, both sizes | pass, same note; pixels equal at 360 px, 1 pixel differs by 2 of 255 at 1280 px |
| Side observation | console and screen | the scene is not drawn in this build, see below |

Note: inside a paused `.scene`, `animation-play-state` reads `running` where it read `paused`, because the rule that held the old scene's animations went. None of those elements has an animation (the list of the page's animations is empty), so nothing on screen differs.

**Not checked:** the drawn state of the scene. The build has `openStage = () => null` (`src/browser/view/stage.ts:44`), so the run screen shows the still picture with „Nie da się teraz pokazać animacji, ale gra działa dalej.” and the console has `scene-not-drawn kind=none code=webgl-unavailable`, before and after alike, also in a browser that gives a `webgl2` context. A guess: a later slice brings the stage. The page elements over a drawn scene were therefore checked by the probe only. The window narrower than 707 px was covered at 360 px; the scene's sheets of the run screen's other states (death, discovery, completion) no longer exist as page elements.

Errors outside the task's scope: none seen.

## Choices

- `.scene-badge-carrier` and `.scene-badge` were given their final values in one rule each (`width: 100%; height: 0`, `bottom: 0`) and the two `.scene-view …` overrides went, with `bottom: 56%` of the old scene. Rejected: keeping the overrides, which would leave a value no element shows. Cost if wrong: a badge or carrier outside `.scene-view` would be placed otherwise; only `scene-view.tsx` draws them.
- `@property --tint` and `.scene-background` (both places) went: no element of the page takes them.
- The comment at the 707 px block lost the sentence on the creature at the berry bush with 2 px to spare: it measured the old scene's sprites. The arithmetic of the plaques stays; its 22 pixels of the scene apart was not re-measured.
- The rule of the frames stays in `styles.css`, as the plan gives, though its selector list now names one screen; its comment gives the keyframes Postać shares as the reason.

## Reaches beyond the dispatch

- `src/browser/view/scene-view.tsx`, `scene-sheet.tsx`, `world-area.tsx` (read): which classes the new scene draws.
- `src/browser/view/stage.ts`, `scene-host.ts` (parts): why the scene was not drawn in the walk.
- `tests/view/game-stylesheets.mjs` (head), `compose-state.mjs`: how tests and the walk load styles and state.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`, as the method names them.
- One sentence of D-421 (`foundations/decisions.md`, near line 5066), found by the search of section 1.

## Other places that state what changed

Searched: `run-screen.css`, `scene-sheet`, `scene-frames`, `::before`, „klatek obrazków sceny”, „filtrów szarości”, „Szron buduje”, „w regułach szronu”, „frames of the sprites”, „Glow of Otulina”, „rules for motion” over `guidelines/`, `foundations/`, `src/browser/*.css` and, for the phrases, every tracked file outside `.the-way`.

Changed (in *Change*): the head comment of `run-screen.css`, its comments on the scene, the badge, the plaques, the bars' motion and the body row's motion; the head comment of `styles.css` and the comment of the rule of the frames.

Named only, outside *Change*:

- `src/browser/headquarters.css:5-9` — says the rule of the frames stands "beside the frames of the scene's sprites, because one selector list holds both".
- `src/browser/character-screen.css:277` — "the beat of the frames of the scene and of the picture band".
- `guidelines/styleguide-browser-view.md:152-153` — names `scene.tsx` and the flight plaque's icon size "on the way to the mage" (the size still stands in `run-screen.css`; `scene.tsx` is gone).
- `guidelines/styleguide-browser-view.md:174-179` — the grey of the dead mage and the burnt-out fire and the periods of the frost as rules of `run-screen.css`; both are gone.
- `guidelines/styleguide-browser-view.md:875-876` — `styles.css` holds "the animation of the frames of the pictures of the scene and the camp".
- `guidelines/styleguide-browser-view.md:1709` and `1718-1725` — the files `scene.tsx`, `scene-archetype-figure.tsx`, the layers of the scene as page elements, Otulina as `::before`, the frost built by CSS, the last image of a moment as a style and `data-moment-playing`.
- `foundations/decisions.md:5066` (D-421) — the shared stylesheet holds "the animation of the frames of the sprites of the scene and of the picture band".

Repeats taken over: none, the slice adds no code.

## Unread material

- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md`: read whole. `task.md:64` and `invariants.md:477-486`: read. `styles.css:1-40` and the rule of the frames: read.

## Working copies

- `.runs/executor-24/` (probe scripts, the composed state, computed styles) and `.playwright-cli/` (screenshots, console and snapshot files of my browser) — removed. The browser is closed and my local starts are stopped.
- Kept: `.runs/checks/slice24-console-files.txt`, the browser's console of the last walk, as `loop2-play` gives. The chronicle was not saved: the walk showed no error of the game's own, and the run had an empty program.
- `.runs/local-start/` holds the database of the last start until the next one.

## Searches not found or unclear

- `walkthrough.md` asks to judge a change on the running scene, and nothing in the handoff or the slice's section says that the stage is not built yet at this base, so the drawn scene could not be walked.
- The console copy of `loop2-play` keeps only the files the tool still holds; the console files of my earlier walks had been deleted by my own probe before the save.
