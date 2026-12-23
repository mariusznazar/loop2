# Executor report — slice 15 "tests hold the page"

**Status:** done

**Worktree:** `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`.

## Files changed and commits

- Commit `327ffc94` — `test: :white_check_mark: hold the drawings page on jsdom` (author `the address of the branch history`, the address the branch history uses).
- `tests/view/drawings-page.test.mjs` — new, 488 lines added, 0 removed. Eleven cases.
- No product file changed: `src/browser/drawings/drawings-page.tsx`, `drawing-rows.tsx`, `drawings-foot.tsx` are as the base had them. The page held every case, so no fault was found to mend.
- `drawing-unit.ts`, `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts`, `scene-landscape.ts` — not changed (no commit of `krajobrazy-map` touched).

## What the test holds

The file runs the page on jsdom through `tests/view/page-document.mjs` (imported first, `assert` taken from it), compiles the page with `tests/view/drawings-modules.mjs`, and uses a stand-in stage, a stand-in canvas pen and a sight that reports every canvas in sight at once.

1. Groups and rows of the data with their labels, the four section headings, two sizes per cell (`data-scale` 1 and 2). An invented character (`baker`) and an invented thing (`anvil`) added to the data are found on the page.
2. Two variants of the mage in the "postój" row after "obecny", in that order, each cell drawn.
3. A variant without the `run` part: the gap in the "bieg" row has the words `Brakuje: run.png` at both sizes and no canvas.
4. Map and streak: at start every copy has tint 0 and the first map; after the map switch every figure or thing draws with the chosen map, every background keeps the map it had; after the "wymagana" click every canvas has `SCENE_TINT.requiredShare` and keeps its map.
5. Foot: one line per `PACK_CREDITS` entry in the game's form (`name: „title”, author, site, licence, changes`), the source and licence links, and the link `three-LICENSE.txt` in `.drawings-licence`.
6. One sentence `Rysunków nie da się teraz pokazać.` with every section hidden and the foot kept, for: no WebGL 2 context, a stage that cannot open, a stage that fails, a lost context; the drawings return after the context is regained; a picture that does not load. Plus the list-unreadable page (`Nie udało się wczytać listy rysunków.` with the foot).

The page's console lines (`drawings-not-drawn kind=… code=… place=…`) are captured inside each case and asserted by their code; the harness would otherwise fail the case on them. No line of another kind is accepted.

## Checks (exit codes)

- `npm test -- tests/view/drawings-page.test.mjs` — exit 0, 11 of 11 pass (run on the first version, and again after prettier formatted the file, before commit: both exit 0 on the committed file, the second run is `check-drawings-page.log`).
- `npm test -- tests/view/drawings-list.test.mjs` — exit 0, 15 of 15.
- `npm test -- tests/view/page-document.test.mjs` — exit 0, 59 of 59.
- `npx eslint src/browser tests/view/drawings-page.test.mjs` — exit 0.
- `npx prettier --check tests/view/drawings-page.test.mjs src/browser/drawings/` — exit 0 (the test file was written through `npx prettier --write` first; that is the only formatting run).
- Not run: full `npm test` (the handoff forbids it; CI runs it on the request). `foundation_check.py` and `check_instructions.py` were not named by the slice's *Checks* and were not run.

## Each case seen failing once

No case failed when first run: the page already held each behaviour, so the test-first method did not apply. Each case was seen failing by breaking the page on purpose in the worktree, running `node --test tests/view/drawings-page.test.mjs`, and restoring the file with `git checkout --` (the files were clean committed files; `git status` returned to only the new test file after each restore). The run output is in the console only; the failing test name is:

| Case | Mutation (file) | Failing test |
|---|---|---|
| 1 groups and rows, invented character and thing | `["things", "Rzeczy"]` removed from `KINDS` (`drawings-page.tsx`) | case 1 |
| 2 two variants in one row | cells of a row reversed (`drawing-rows.tsx`) | case 2 |
| 3 gap | gap text drops the first missing part (`drawing-rows.tsx`) | case 3 |
| 4 map | map switch ignored, always the first map (`drawings-page.tsx`) | case 4 |
| 4 streak on backgrounds | background tint 0 (`drawing-unit.ts`) | case 4 |
| 4 background map | backgrounds take the chosen map (`drawing-unit.ts`) | case 4 |
| 5 credits | licence file name changed (`drawings-foot.tsx`) | case 5 |
| 6 no context, stage cannot open, stage fails, picture fails | failed news does not hide drawings; picture failure does not hide drawings (`drawings-page.tsx`) | the four matching cases |
| 6 lost context regained | regained news does not show drawings (`drawings-page.tsx`) | the lost-context case |
| 6 list unreadable | foot removed from `createNoVariantsPage` (`drawings-foot.tsx`) | the list-unreadable case |

Each of the eleven cases therefore failed at least once on its own mutation.

## Reaches beyond the dispatch

- `.runs/…` — none beyond the dispatch's own reads.
- Read the user's vault rule `a note in the author's private backlog` before the commit, as the rules on demand asked (the first commit call was blocked by that hook until I read it).
- Read the `tests/view/scene-view-fixture.mjs` (whole, 73 lines), `drawings-list.test.mjs` and `drawings-unit.test.mjs` heads, the `react-select-list.tsx` and `react-joined-switch.tsx` components, `view/credits.ts`, `drawing-unit.ts` (in full from line 120 onward), `drawings-list.ts` (types and `variantsOf`, `propGroup`, `figureGroup`, `drawingsList`), `view/stage.ts` (exports and types), `drawings.tsx`, and `drawings.css` (grep only, for `.drawings-section[hidden]`).

## Unread material (the dispatch named these; not read)

- `guidelines/coding-browser-module.md` — not read. The page and its files were not changed, so the module rules bear on nothing this slice wrote; the test file follows the testing guidelines I did read.
- `foundations/decisions.md:1491-1552` (D-264) and `:6061-6079` (D-600) — not read. The test's `page-document.mjs` import order and the `document-test-memory-limit` rule are taken from the testing guideline's "Tests on a document imitation" passage, which I read whole.
- `.runs/task-cycles/strona-przegladu-rysunkow/spec.md` and `task.md` — not opened; the handoff quotes their named passages word for word, and those are what I worked from.

## Other places that state what changed

- Search: none. The slice adds one test file and changes no statement a file makes (no count, name, list or path); the search of section 1 found no other place to change.
- Code taken over or repeated: none. The test's helpers (`variantOf`, `fakeBrowser`, `mount`) are new and used only here.

## Defects left uncorrected

- none found in the page.

## Choices and caveats

- Choice: the lost context is driven through the stage's own `onLost` / `onRegained` (what a standing stage tells the unit), not by a `webglcontextlost` event on a canvas. The canvas-level path, a loss with no stage standing, is in `drawing-unit.ts` (`openSurface`) and is not one of the eleven cases; it stays unchecked by this slice. Cost if wrong: a regression on that path would show only in a browser.
- Choice: "a picture does not load" is tested by a loader that rejects every address, not one address. Cost: a page that copes with one missing picture but not with others would pass; the test holds the sentence, not which picture.
- Layout is not checked: the two sizes side by side on the computer layout (from 1280 px, D-396), the sideways scroll inside a row and the keyboard reach of it are CSS and need a browser; jsdom does not compute them. The spec's "one time alone below it" is in the same case.
- The sizes of canvases and the drawings themselves are not seen (stand-in stage, no pixels); the drawings are seen in a browser alone, as the unit test's own header says.
- No walkthrough (`walkthrough.md`) or `ui_check.md` was needed: the slice alters no behaviour a user sees and no screen's look (the handoff left the styleguide out on purpose).

## Working copies

- None made. The run logs are in `.runs/executor-15/` (`run1.log`, `checks.log`, `check-drawings-page.log`, `check-drawings-list.log`, `check-page-document.log`). Their directory is the agent's own, under the ignored `.runs/`; it stays for the cycle to read.
- Temporary compile directories `.runs/drawings-modules-*` made by `drawings-modules.mjs` are removed on process exit by that module.
