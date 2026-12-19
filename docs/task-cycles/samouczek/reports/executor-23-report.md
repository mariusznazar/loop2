# Executor 23 — report of slice 23 (the layer of the tutorial over the page)

**Status:** done with concerns

The concerns are four, each under "Choices" or "Problems as observed":
- the drawings of the windows (the loop, the note, the bracket example, the picture) and the acts `showSkills` and `showAgain` are not in this layer;
- the clock sends the first map run with `send`, not `sendPlayer`, so the product's first map run does not wait paused yet;
- the "Foundation entries, rows 1, 4, 43" the section names were not given to me;
- the test was written after the code, not before it.

## Commits

- `f61c592c` feat: :sparkles: the layer of the tutorial over the page … — it holds the code **and** `tests/view/tutorial-layer.test.mjs`. I had staged the test file with `git add` before the first commit, so the planned second commit of the test had nothing left to commit. The message names the code only.

Base `98db0905`. Nothing pushed.

## Files changed (`git show --numstat HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/view/tutorial-layer.tsx` (new) | 544 | 0 |
| `src/browser/view/game-view.ts` | 19 | 2 |
| `src/browser/view/page-places.ts` | 6 | 0 |
| `tests/view/tutorial-layer.test.mjs` (new) | 533 | 0 |

## What the slice does

- **`tutorial-layer.tsx`**
  - `createTutorialLayer({ game, gameElement, screen })` makes a root of React of its own (detached host) and returns `{ screenMoved(), dispose() }`.
  - It draws the one hint `hints.standing()` gives, with `ReactTutorialStep` or `ReactTutorialWindow`:
    - a step of a path gets its heading „Samouczek · {n} z {m}” from `stepCounter()`, and its title, text and buttons from the step's data;
    - a step of a later moment and the animation get `later`, the data's heading „Podpowiedź” and the element the tracker names;
    - a window gets `home` = the element that carries its mark, and its text or its points.
  - Marks of the page, named by `TUTORIAL_MARKS`: `data-tutorial` (element name), `data-tutorial-clear` (zone to keep clear), `data-tutorial-window` (window id), `data-tutorial-reach` (set by the page).
  - A hint whose element or window mark is missing or not rendered is not drawn. A hint that speaks of a character the game does not hold is not drawn.
  - `{imię}` in the title and the text parts is replaced by the name of the character of the screen the registry shows (the screen Postać or the map run, else the map run going on).
  - It watches the marks with a `MutationObserver` on the game element, and tells the tracker `report({ elements })` for every name of the data (derived from `HINTS`, not listed in code), only for the names that changed.
  - It calls `hints.stood(id)` after it drew a hint.
  - Buttons:
    - „Dalej”, „Pomiń”, „Pomiń samouczek” and „Rozumiem” go through `hints.press`;
    - „Dodaj: Zawsze → Eksploruj” first runs `writeFirstRule` through `game.act` (Slice 15), then `press`;
    - „▶ Wznów” first runs `setPaused(state, false)` through `game.act`, then `press`.
  - Reach: `outOfReach` is the list of the elements that carry `data-tutorial-reach`, read when a hint is drawn; `keepClear` is the elements with `data-tutorial-clear`.
- **`page-places.ts`** puts `data-tutorial-reach` on the menu bar host and on `main`. The row of the failure and the line of saving carry no mark, so they stay light by the stylesheet (Slice 18).
- **`game-view.ts`** makes the layer before the registry, passes it `screen: () => shown`, tells it `screenMoved()` in the registry's `onMove` after the tracker, and disposes it first in `dispose()`.

## Checks (command → exit code)

- `npm test -- tests/view/tutorial-layer.test.mjs` → 0 (12/12, 5.5 s)
- `npm test -- tests/view/account-screen.test.mjs` → 0 (135/135, 25.8 s)
- `npm test -- tests/view/state-store.test.mjs` → 0 (12/12)
- `npm test -- tests/quality/test_function_and_file_size.py` → 0 (2 tests)
- `python -B .the-way/elements/common/foundation_check.py` → 1, listing only `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` withdrawn), the two lines the handoff expects. Every `decision:` line I wrote passes. Run after `git add` of the new files.
- `npx eslint` and `npx prettier --check` on the four files → 0.
- `node node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json --noEmit` → 0 (after a first run that found `RunCharacter` has no `name`, which I fixed).
- Not run: the full gate (`npm test` with no file), as the handoff says.
- No check ran longer than 15 minutes.

**Test written after the code.** I wrote the layer first and the test second, so there is no run of the test against a stub. What stands in its place is a set of mutation probes: each break of the layer, restored after, was caught.

| Break | Result |
|---|---|
| name not written | 2 fail |
| `stood` never told | 1 fail |
| no reach given | 1 fail |
| no element report to the tracker | 2 fail |
| „▶ Wznów” does nothing | 1 fail |
| „Dodaj…” does nothing | 1 fail |
| `display: none` ignored | 2 fail |
| `screenMoved` ignored | 1 fail |
| page marks nothing | 1 fail |
| „Pomiń” drawn as a plain button beside | 5 fail |

A probe of mine ignoring the attribute `hidden` survived. The attribute check was redundant with the computed `display`, and wrong where an author rule overrides `hidden`, so I removed it.

The first runs of the test also failed for reasons of the harness, not the layer:
- the test replaced `performance` whole, and React's dev profiling calls `performance.measure`;
- the layer was disposed outside React's `act`.

Both are fixed in the harness (`performance.now` only is stubbed; `dispose` runs inside `act`).

**Failing tests on the base:** none. No test failed after my change except my own new ones while I was writing them.

## Own-work check

- **Requirement most likely unmet:** "Nothing a player sees changes" and "a hint whose element or window mark is not on the screen does not stand". The game view now builds a root of React and a `MutationObserver` in every game, and the tracker already stands steps for a real visit.
- **Check:** every test file that builds a game view or the page's places, at the final code. Each → 0:
  - `end-window-game` (27), `run-screen-phone-acts` (9), `chronicle-game` (4), `screen-focus` (2), `previous-save` (46), `end-question` (17), `descriptions-game` (4);
  - `judging-cache-page` (6), `login-card-focus` (6), `owner-panel` (4), `uncaught-failure` (19);
  - `screen-registry` (15), `tutorial-tracker` (16), `tutorial-paths` (10), `shared-controls` (177), and `account-screen` (135).
- **What it showed:** all pass. In a real game view the tracker says `headquartersSteps` stands, and with no screen marking `headquartersTeam` the test draws nothing (the case "the game view makes the layer…").

## Walk through the running product

The change alters no behaviour a user sees: no screen puts a mark yet, so the layer never finds an element or a window mark and draws nothing; the new attributes `data-tutorial-reach` on the menu bar and on `main` are invisible. The walk of the first step is Slice 24's. I did not start the product.

Requirements left to later slices, as the section says: the walk of the task's *To do* item 1 (fourth bullet: reach, cover and focus in a real browser, the Escape and scrolling rules of D-529), and of the steps, windows and moments of items 2 to 9, each at the screen that puts its mark.

## Choices, with the way rejected and its cost if wrong

1. **Marks by attributes, and the page marks its reach.** The plan names `data-tutorial`, `data-tutorial-clear` and `data-tutorial-window`; the reach needed a mark too, so I added `data-tutorial-reach`, set in `page-places.ts` on the menu bar host and on `main`, and read by the layer from the document.
   - Rejected: a new option of `createGameView` carrying the two elements; `app.ts` is outside my *Change*.
   - Cost if wrong: a later slice that changes the page's places must keep the marks.
2. **The layer is told of each screen change, by `screenMoved()`.** The tracker does not notify when the visit moves from `#/postac/1` to `#/postac/2` with the same standing hint, so the title would keep the old name. A counter store inside the layer redraws it. The game view calls it after the tracker.
   - Rejected: reading the screen only when the tracker changes.
3. **A hint that speaks of a name and finds no character is not drawn**, instead of a fallback word. A fallback word would be a word of the tutorial written in code, which D-482 lists as a violation.
4. **"Not hidden" is the computed `display`.** `hidden` gives `display: none` by the browser's own rules, and an author rule that overrides it makes the element rendered, which is what a player sees.
   - Rejected: also testing the attribute (redundant, and wrong under an override).
   - Not checked: `visibility`, `content-visibility`, an element scrolled out of its frame; none of them is a hidden element in D-525's sense.
5. **Not in this layer, left to the slices that own them:**
   - the drawings of the windows: the four lines of the loop, the note under the skills points, the example of the bracket with its ✓ and ✗, and the picture of the camp (`TutorialPicture`); the window control has the places (`drawing`, `picture`) but the section's *Goal* does not list them;
   - the acts `showSkills` (pick the tab „Umiejętności”) and `showAgain` (play the animation again) do nothing in the layer but go to `hints.press`, which closes the skills window and does nothing for `showAgain`; the screen Postać and the animation own them.
   - Cost if wrong: the window of the first map run and the skills window draw without those parts until a slice adds them, which nothing shows until a screen puts the window marks.
6. **Layer made before the registry** in `createGameView`, so `onMove` can reach it without a delay; its first scan finds no marks, and the observer finds the screens' marks as they come. Rejected: made after `registry.start()`, with a guard in `onMove`.
7. **The step's `keepClear` is every `data-tutorial-clear` element of the game element, hidden ones too.** A hidden zone has no rectangle and overlaps nothing.
8. **The test harness drives the tracker directly (`moved`, `sent`) and the real store**, not the registry; the registry's own tests are Slice 22's. The one case through `createGameView` holds the wiring.

## Problems as observed

- **D-519 is not wired in the product.** `src/browser/view/clock.ts` (`send`, line ~116) calls the simulation's `send`, not `sendPlayer`, so a first map run started by „Wejdź” does not begin paused. Nothing in `src` outside `sim/tutorial.ts` calls `sendPlayer` (`git grep sendPlayer`). Outside my *Change*. My test starts the first map run by `sendPlayer` by hand.
- **Unverified, a guess:** the tracker keeps a path's step when the visit moves from `#/postac/1` to `#/postac/2` (the path stays `begun`, so its progress stays), so the second character may begin at step 2 or 3 of the steps of Postać. I did not run it; I saw it in `tutorial-tracker.ts` `moved` and `follow`. Whether D-520 wants that, I did not decide.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for `createTutorialLayer|tutorial-layer|data-tutorial`, and for `hint\s+(layer|frame)|layer\s+of\s+the\s+tutorial|tutorial\s+layer`.

- In my *Change*: none other found; the new module and the new lines carry their own comments.
- Outside my *Change*, named only:
  - `guidelines/coding-browser-module.md:15–104`, the table *Files of this kind*, does not list `src/browser/view/tutorial-layer.tsx` (or `tutorial-tracker.ts`, `tutorial-moments.ts`, `tutorial-picture.tsx`).
  - `guidelines/coding-browser-module.md:418–421`, the paragraph on `createGameView`, says it composes the store, the state of the screen Przejście and the registry; it does not name the layer.
  - `guidelines/coding-browser-module.md:329–336` (the example of `createPagePlaces`) does not say the page marks its reach.
  - `guidelines/styleguide-browser-view.md` "Hints of the tutorial" (line 1522–1529) still names the deleted `react-hint.tsx` and `hint-moments.ts`; the task's item 13 gives that to the styleguide slice.
  - `foundations/decisions.md` D-407 *Verification* (line 4844) says the screens "draw a change of the tracker of the hints"; now the layer draws it.
- **Repeated code:** I added two more inline sets of listeners (`watchMarks` in `tutorial-layer.tsx`, `countMoves` in the same file). The same idiom stands in `listening()` of `tutorial-tracker.ts`, which slice 21 named, and inline in `descriptions-setting.ts:62`, `chronicle.ts:150`, `headquarters.tsx:130`, `page-layout.ts:38`, `program-panel.tsx:113`, `run-screen-state.ts:149` and `game-saver.ts:132`. Those files are outside my *Change*, so I merged nothing; the orchestrator can send me to merge them.

## Reaches beyond the handoff

- `tests/view/tutorial-step.test.mjs`, `tutorial-window.test.mjs`, `tutorial-tracker.test.mjs`, `tutorial-paths.test.mjs`, `screen-focus.test.mjs` and `tests/view/page-document.mjs`, read for the harnesses.
- `src/browser/view/controls/react-tutorial-step.tsx`, `react-tutorial-window.tsx`, `tutorial-reach.ts`, `tutorial-picture.tsx`, `src/browser/view/tutorial-tracker.ts`, `tutorial-moments.ts` (not edited), `state-store.ts`, `clock.ts`, `screen-registry.ts` (call of `onMove`), `app.ts`, `menu-bar.tsx`, `send-lines.ts`, `character-status.ts`, `src/browser/sim/tutorial.ts`, `first-rule.ts`, `game.ts` (`setPaused`), `src/browser/styles.css` (the step and the window, lines 2040–2220), `src/browser/tutorial.css`.
- `foundations/decisions.md`, each read whole: D-482, D-501, D-407, D-518, D-519, D-525, D-526, D-529, D-530.
- `the author's private notes: .ai/rules/scripts.md` and `git.md`, as the global instructions ask.

## Working copies

- All stood in `.runs/executor-23/`: the probe copy of the test, the mutation script with the good copies of the two sources, and the outputs. The directory is removed. No git worktree was made.
- The mutation probes changed `tutorial-layer.tsx` and `page-places.ts` in place; the script restored them from the good copies after each probe, and a crashed first run was restored by hand. The committed files are the final code (`git status` clean).

## Unread material

- **"Foundation entries, rows 1, 4, 43"** of the plan: the handoff does not copy them and I did not open the plan. I worked from the task's *To do* items 1 and 11, the settlements row 20 copied in the handoff, and D-482, D-501, D-407, D-525, D-526, D-529, D-530.
- **`.runs/task-cycles/samouczek/task-frozen.md`**: I read lines 30–75 (the named 38–40 and 66 among them); lines 1–29 and 76 on are unread.
- **Decisions named by the notes and not read**: D-520, D-521, D-522, D-523, D-524, D-527, D-528 (their results show in the tracker, which I read). I cite none of them in a `decision:` line.
- `foundations/decisions.md` D-519: read whole after my first run; D-518: read whole.
- `guidelines/styleguide-browser-view.md`: read whole, in two reads.

## Searches not found or unclear

- The plan's *Foundation entries*, rows 1, 4 and 43 are not in the handoff (above).
- The handoff says the reach is given "the menu bar and the main block of the page"; no file names where the page holds them for the game view, so the marks of Choices 1 are mine.

## Questions

none
