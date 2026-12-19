# Executor 22 — report of slice 22 (the tracker of the hints: the paths of steps and the windows' order)

**Status:** done with concerns

The concerns are three:
- one line outside the *Change*, in `src/browser/view/game-view.ts`, wires the registry to the tracker;
- the tracker keeps the slice-21 input `visit` of `report()`, which no screen of the product reports now;
- the window of a first map run left by a reload before „Pokaż mi ekran” does not stand again.

Each is under "Choices" below.

## Commits

- `3f257a4e` feat: :sparkles: the tracker of the hints leads the paths of steps: the visits of Siedziba, Postać and Mapy come from the registry of the screens, which tells each screen shown and whether it is an entry, the steps of a visit wait until they can stand, the first map run's window and steps stand on its screen with a counter of 7 or 6, and the steps of Postać stand before the window of the first skills
- `47d08e2c` test: :white_check_mark: the paths of steps of the tutorial: the visits that hold them, the first map run with its counter and after a reload, and the order of the steps of Postać and the window of the first skills

Base `63cd8e86`. Nothing pushed.

## Files changed (`git diff --numstat 63cd8e86..HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/view/tutorial-tracker.ts` | 205 | 42 |
| `src/browser/view/screen-registry.ts` | 20 | 1 |
| `src/browser/view/game-view.ts` (outside the *Change*, see Choices 1) | 2 | 0 |
| `tests/view/tutorial-paths.test.mjs` (new) | 428 | 0 |

## What the slice does

**The registry** (`screen-registry.ts`) has a new optional `onMove(screen, entering)`.
- It is told of every screen shown: the first one, and each change after it.
- `entering` is true for:
  - the first screen;
  - a screen of another entry of the table;
  - for a `while-shown` entry, a screen of another key, such as `#/postac/1` → `#/postac/2`.
- A move between two screens of one entry and key, such as `#/mapy` ↔ `#/mapy/{map}`, is no entry. This follows the styleguide's rule "A screen is entered by a change of its address".
- It is told before the instances are built. So the tracker hears of an entry before anything the entered screen reports at its build.

**The game view** passes `onMove: (screen, entering) => store.hints.moved(screen, entering)`.

**The tracker** (`tutorial-tracker.ts`):

- **`moved(screen, entering)`** keeps a `Place`: the screen, the screen the visit began on, and whether the hints were brought back during that visit.

- **When the steps of a visit can stand** (`visitLets`, D-520):
  - Never in the visit in which the hints were brought back. They return at the next visit, also where they could not stand at the bringing back and come to be able to later in that visit.
  - Siedziba: a character is at the camp (`firstPick` of `send-lines.ts`).
  - Postać: the character the screen shows is at the camp (`inCamp`).
  - Mapy:
    - only at a visit that began on the catalogue, with a character at the camp;
    - the steps begin on the catalogue, from „1 z 3”, and go on at the page of a map within that visit (D-521);
    - a visit that began on a map's page has none, also after a move to the catalogue within it.
  - Each is read again at every result, so the steps also stand during a visit once that becomes true: after „Załóż”, or when the character comes back to the camp.
  - A path whose moment ends in its middle comes back whole, through slice 21's `ended()`.

- **The first map run:**
  - Its window and steps stand only while the registry shows the screen of the map run.
  - A tracker built on a state whose map run goes on, with `firstRunWindow` shown and `firstRunSteps` not, takes that map run as the first map run. This is a reload in the middle of the steps. Its steps stand again from step 1 while that map run goes on.

- **The counter** (`stepCounter()`, new):
  - It gives „{n} z {m}” of the step that stands.
  - m is the set of steps that stood for the copy when the path began. So the first map run reads 7 (copy with no rule) or 6, and stays at 7 after the step of the first rule has written the rule.
  - Going on skips a step that no longer stands for the copy now: the step of the first rule, once the copy holds a rule (`nextPlace`).
  - This is a method of its own, not a field of `StandingHint`: the slice-21 tests compare `standing()` with `deepEqual`.

- **The skills window and the steps of Postać** (`firstOf`, D-523): where both wait, the steps go first, whichever moment began first. Together with the registry telling the tracker before the build, an entry to Postać that shows „Umiejętności” stands the steps first and the window after the last step or „Pomiń”.

- **The menu „Konto”:** a window that would stand while the menu is open waits until it closes. Slice 21 already held this; my test locks it for the window of the first bracket at a bringing back (D-528).

- **Size move:** `lasts` moved from inside `createTutorialTracker` to the module-level `momentLasts(occasion, state, memory)`, with no change of behaviour. See "Size move" below.

## Checks (command → exit code)

**Test written first.** Run against stubs: `moved` and `stepCounter` empty, `onMove` in the type and never called.
- `npm test -- tests/view/tutorial-paths.test.mjs` → 1: 8 tests, 7 fail at their assertions.
- The one that passed, "brought back with an editing with a bracket open, the window of the first bracket stands once the menu „Konto” closes", tests behaviour slice 21 already had.

**With the code:**
- `npm test -- tests/view/tutorial-paths.test.mjs`:
  - → 0, 8/8;
  - after adding two cases (see Mutations) → 0, 9/9.
- `npm test -- tests/view/tutorial-tracker.test.mjs` → 0 (16/16).
- `npm test -- tests/view/screen-address.test.mjs` → 0 (68/68).
- `npm test -- tests/quality/test_function_and_file_size.py`:
  - → 1 (`createTutorialTracker` 214 lines, over 200);
  - after the size move → 0.
- `npm test -- tests/view/screen-registry.test.mjs` → 0 (15/15).
- `npm test -- tests/view/state-store.test.mjs` → 0 (12/12).
- `npm test -- tests/view/tutorial-moments.test.mjs` → 0 (9/9).

**Game-view tests**, for the wiring line, each → 0:
- `account-screen` (135);
- `end-window-game` (27);
- `previous-save` (46);
- `run-screen-phone-acts` (9);
- `screen-focus` (2).

**Foundation and lint:**
- `python -B .the-way/elements/common/foundation_check.py` → 1, at the final HEAD too. It lists only `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` withdrawn), the two lines the handoff expects. Every `decision:` line I wrote passes.
- `npx eslint` on the four files → 0. `npx prettier --check` on them → 0.

**Mutations**, each run with `npm test -- tests/view/tutorial-paths.test.mjs` and restored after; all → 1 (caught):
1. `firstOf` returning the first by begin only.
2. `nextPlace` not dropping a step that no longer stands.
3. Mapy's "from the catalogue" condition always true.
4. `restore()` not marking the visit as brought back.
5. `leftByReload` false.
6. The run-screen gate of the first map run removed (2 fail).
7. The registry ignoring the key of a `while-shown` entry.
8. The registry telling the tracker after the build.

Mutations 1 and 2 survived the first eight cases. So I added a case for each:
- "where the window of the first skills began first at an entry and waits with the steps of Postać, the steps stand first";
- a third run in the first-map-run case, in which the copy comes to hold a rule before the step of the first rule.

**Not run:**
- The full gate (`npm test` with no file), as the handoff says; that is the cycle's run.
- No check ran longer than 15 minutes.

## Own-work check

- **Requirement most likely unmet:** the window and steps of the first map run come back "at the next map run the player starts" once the hints are brought back (task item 5, D-482). Neither slice 21's tests nor mine cover a send after a bringing back. My screen gate could also stop it.
- **Check:** a throwaway probe test, `.runs/executor-22/own.test.mjs`, run with `node --test` → 0.
  - It used the real store and the real registry with plain entries.
  - A second map run gets no window.
  - After „Zakończ” and a bringing back on the page of a map, the next „Wejdź” gets no window on the map's page, and gets `firstRunWindow` once the registry shows the screen of the map run.
- **What it showed:** it passes.
- **Lapse:** the probe loaded jsdom through `tests/view/page-document.mjs` from under `.runs/` without first calling `startMemoryLimit` from `tests/view/memory-limit.mjs`. `guidelines/testing.md`, "Tests on a document imitation", asks for that call. It ran and passed; I note the lapse.

## Walk through the running product

The change alters no behaviour a user sees: no layer draws a standing hint yet, and nothing comes to count without a press of a hint's button. So there is no walk.

Requirements left to later slices, as the section says: the walk of the task's *To do* items 2 to 5 goes to Slices 24 to 30 and 35:
- the steps of Siedziba, Postać and Mapy;
- „Dalej” of step 1 of Mapy opening the page of a map;
- the first map run's window and steps with their counter.

## Choices, with the way rejected and its cost if wrong

1. **One line outside the *Change*, in `game-view.ts`.**
   - The *Goal* says the visits come to the tracker from the registry, and `game-view.ts` is where both are made. Without the line the product's tracker never hears of a visit.
   - Rejected: leaving the wiring to a later slice. No later section I know names it, and the registry's hook would stand unused.
   - Cost if wrong: the orchestrator moves the line into a later slice.
   - The hook is optional in `ScreenRegistryOptions`. The registry's tests and the stand-in registries in `headquarters-screen.test.mjs` and `character-screen.test.mjs` pass no `onMove`.
2. **`report({ visit })` stays an input.**
   - `tests/view/tutorial-tracker.test.mjs`, outside the *Change* and in the *Checks*, reports visits that way in three tests. So `lasts` of a visit is `facts.visit === screen || visitLets(...)`.
   - No screen of the product reports `visit` now; the doc of `visit` says so.
   - Rejected: removing it, which breaks those three tests outside the *Change*.
   - Recommended later: drop the field together with those three tests' use of it.
3. **The paths of first visits stand at no element.** This was slice 21's design; I kept it. One case comes from browser back, which is outside the page's reach: a player who goes back from a map's page to the catalogue at step 2 of Mapy keeps step 2 standing. Steps of a first visit keep everything in the page out of reach, so I did not add a rule for it.
4. **The run-screen gate counts only once the registry has told a place** (`place !== null`). The tracker is built before the registry starts. The slice-21 tests build no registry and see the window right after `store.send`.
5. **Reload with the window of the first map run still standing.**
   - A reload between „Wejdź” and „Pokaż mi ekran” leaves a paused map run with neither hint shown. The tracker does not take that run as the first map run, so neither the window nor the steps stand again on it.
   - Rejected: reading "steps not shown" alone as a first map run. A bringing back during a map run followed by a reload would then stand the window and steps on a map run that had gone on, against D-528 and "the next map run the player starts".
   - The plan's choice names only the steps.
6. **The counter's total is fixed when the path begins to stand.** Where the copy comes to hold a rule before the step of the first rule, that step is skipped and n jumps from 5 to 7 of 7. In the game only that step writes a rule while the steps stand, since the map run is paused and everything is out of reach.
7. **D-523 is held twice:**
   - by the order of telling (the registry tells the tracker before the build);
   - by `firstOf` (the skills window yields to waiting steps of Postać).
   - The second covers a window whose moment began first, for example under the open menu „Konto”, while the character came back to the camp during the entry.

## Size move (WAY-365)

My additions brought `createTutorialTracker` to 214 lines (rule: 200). I moved its `lasts` to the module-level `momentLasts(occasion, state, memory)`, with a `Memory` record of what it reads, with no change of behaviour. All tests above passed after the move.
- No re-export.
- The file has 626 lines (limit 800).
- The move is within the slice, since the addition that crossed the threshold is mine.

## Reaches beyond the handoff

- `src/browser/view/game-view.ts` — changed: Choices 1.
- Read for the design:
  - `src/browser/view/state-store.ts`, how the store makes and tells the tracker;
  - `src/browser/view/screen-address.ts`;
  - `src/browser/view/character-status.ts` (`inCamp`);
  - `src/browser/view/character-entry.ts` and `maps-entry.ts`, their kinds, lives and keys;
  - `src/browser/sim/data/hints.ts`, `src/browser/sim/hints.ts`, `src/browser/sim/tutorial.ts` (`sendPlayer`, `writeFirstRule`);
  - `src/browser/view/tutorial-moments.ts`;
  - `tests/view/tutorial-tracker.test.mjs`, `tests/view/screen-registry.test.mjs`, `tests/sim/understanding-fixture.mjs`.
- `foundations/decisions.md`, each entry read whole: D-482, D-518 to D-528, D-51, D-447.
- `.the-way/task-cycle/change/slice.md`, and `walkthrough.md`, as SKILL.md section 3 asks for a slice that leaves its walk to later slices.
- `.runs/task-cycles/samouczek/task-frozen.md` lines 1–80, beyond the named 43–51.

## Working copies

- All stood in `.runs/executor-22/`: test and check outputs, and the own-work probe `own.test.mjs`.
- The directory is removed; no git worktree was made.
- The mutation probes changed the two source files in place and were undone with `git checkout --` from the index, which held the final code. The committed files are that code.

## Other places that state what changed

**Search.** `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U -i` with these patterns:
- `tutorial-tracker|screen-registry|onPlace|onMove|stepCounter|tracker\s+of\s+the\s+hints|registry\s+of\s+(the\s+)?screens|rejestr\s+ekranów|rejestru\s+ekranów`;
- separately, over the files outside `src/`, `tests/` and the decision log: `\bvisit|wizyt|\bentry\s+to\s+a\s+screen|wejściem\s+na\s+ekran|wejście\s+na\s+ekran`.

**In my *Change*:**
- the tracker's module comment and the doc of `visit` now state the registry as the source of visits;
- the registry's module comment states that it tells each screen shown and whether it is an entry.

**Outside my *Change*, named only:**
- `src/browser/view/tutorial-moments.ts:6–8`, the module comment, says the tracker takes "the moments of the visits, of the first map run, of the entry to Postać with the tab „Umiejętności” and of a bracket in an editing … from the store and from what the screens report". The visits now come from the registry. Not changed.
- `guidelines/coding-browser-module.md:418–421` lists what `createGameView` composes: store, state of Przejście, registry. It does not state the new wiring and says nothing untrue. Not changed.
- `guidelines/styleguide-browser-view.md:1494` ("A screen is entered by a change of its address"): the registry's entry rule follows it. Nothing to change.

**Repeated code:** `tests/view/tutorial-paths.test.mjs` repeats the harness and fixtures of `tests/view/tutorial-tracker.test.mjs` in its own shape. That file is outside my *Change*, so I merged nothing and name them for the orchestrator. The repeats, with their places in `tutorial-paths.test.mjs` and `tutorial-tracker.test.mjs`:

| Repeat | `tutorial-paths.test.mjs` | `tutorial-tracker.test.mjs` |
|---|---|---|
| store harness (mocked timers, `Date.now`, `performance`, `createStateStore` with an answering client) | `onGame`, l. 122 | `onTracker`, l. 78 |
| `turns()` | l. 173 | l. 69 |
| `change()` | l. 178 | l. 124 |
| `shownOf` | l. 182 | l. 136 |
| `program()` | l. 59 | l. 38 |
| `idle` / `running` | l. 47, 50 | l. 32, 35 |

Drift:
- `onGame` also starts a registry, and its clock stands still with no `pass`.
- `change()` here takes a function that returns a whole `GameResult`.

## Unread material

- **"Foundation entries, rows 1, 25, 28, 40, 41"** of the plan's section: the handoff gives the task's *Settlements to record* rows 1, 4, 17 and 18 in their place, and I did not open the plan. I worked from those rows and from D-520, D-523 and D-528, read whole.
- **`foundations/decisions.md:6550-6567` D-51:** that range holds D-466 and D-485. D-51 stands at lines 6579–6596; I read it whole there.

## Searches not found or unclear

- The handoff's range `foundations/decisions.md:6550-6567` for D-51 does not hold D-51, which stands at 6579–6596.

## Questions

none

## Return to the slice: the orchestrator's two corrections

The orchestrator sent me back for two things. Concerns 2 and 3 above are now resolved as below; Choices 2 and 5 no longer hold.

### Commits

- `3d55201c` fix: :bug: the tracker of the hints takes a first map run a reload left under its window, still paused at its first game minute, for the first map run, and takes the visits from the registry alone, the input of a reported visit removed
- `98db0905` test: :white_check_mark: a first map run left by a reload under its window gets the window and its steps, and the cases of the tracker tell the visits as the registry's moves

### Files changed (`git diff --numstat 47d08e2c..HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/view/tutorial-tracker.ts` | 21 | 18 |
| `src/browser/view/tutorial-moments.ts` (outside my *Change*, changed because the orchestrator sent me back) | 2 | 1 |
| `tests/view/tutorial-paths.test.mjs` | 23 | 0 |
| `tests/view/tutorial-tracker.test.mjs` (outside my *Change*, changed because the orchestrator sent me back) | 15 | 9 |

### (1) A first map run left by a reload

The case the message describes was already handled at `47d08e2c`, and a case tested it: the window counts as shown, the steps do not, and the steps stand from step 1 with no window. It is the test "steps of the first map run left in the middle by a reload stand again from step 1 on the screen of that map run".

The gap of my concern 3 is a reload before „Pokaż mi ekran”. There the window does not count as shown either, because slice 21 counts a window when its button closes it, not when it is drawn. So the condition "window shown, steps not" does not catch that reload.

`leftByReload` therefore now takes as the first map run a map run that goes on whose steps do not count as shown, where either:
- its window counts as shown (as before): the steps stand from step 1, with no window;
- or the map run stands paused at its first game minute, which is how D-519 begins a first map run and keeps it until „Wznów”: the window stands, then the steps from step 1.

"While it has not ended" holds as before, because `mapRunGoesOn` gates the moment.

Rejected: reading "steps not shown" alone. A bringing back during a map run that has gone on, followed by a reload, would then put the window and steps on that map run, against "the next map run the player starts" (D-482).

What is left: a map run that the player paused at its first minute and during which the hints were brought back would, after a reload, get the window and steps. Everything on the page is out of reach while the window stands (D-529), so this can only be a map run other than the first, paused at once.

New case in `tests/view/tutorial-paths.test.mjs`: "a first map run left by a reload under its window, still paused at its first minute, gets the window and then the steps from step 1".
- It also checks that a map run that is not paused gets nothing.
- Against the committed tracker of `47d08e2c`, `npm test -- tests/view/tutorial-paths.test.mjs` → 1 (10 tests, this one failing).
- With the change → 0.

### (2) The reported visit removed

- `visit` is gone from `TutorialFacts`, from `NO_FACTS` and from `momentLasts`. The steps of a visit now rest on `visitLets`, which reads the registry's place, alone.
- The three cases of `tests/view/tutorial-tracker.test.mjs` that reported a visit each test something no other case covers, so they stay. They now tell the tracker of the visits through `hints.moved(screen, true)`, the call the registry's `onMove` makes, in place of `report({ visit })`. They are, by name:
  - "the steps of a visit go one after another, a visit left halfway brings them back whole, and they count together after the last" (counting after the last step and its save);
  - "at one entry the steps of Postać stand first, and the window of the first skills after „Pomiń”";
  - "brought back, the steps of a visit that goes on wait for the next visit, and those of a first map run that goes on for the next map run".
- The file's header comment now says the case tells the tracker what the registry would tell it.
- `git grep` for `visit:` and `report({ visit` under `src` and `tests` finds nothing.
- `src/browser/view/tutorial-moments.ts:6–9`, the module comment, now says the tracker takes the visits from the registry of the screens, the first map run from the store, and the entry and the editing from what the screens report.

### Checks (command → exit code), after both corrections

- `npm test -- tests/view/tutorial-paths.test.mjs` → 0 (10/10)
- `npm test -- tests/view/tutorial-tracker.test.mjs` → 0 (16/16)
- `npm test -- tests/view/tutorial-moments.test.mjs` → 0 (9/9)
- `npm test -- tests/view/screen-address.test.mjs` → 0 (68/68)
- `npm test -- tests/view/state-store.test.mjs` → 0 (12/12)
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `npm test -- tests/view/account-screen.test.mjs` → 0 (135/135)
- `npm test -- tests/view/screen-registry.test.mjs` → 0 (15/15)
- `python -B .the-way/elements/common/foundation_check.py` → 1, listing only `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` withdrawn).
- `npx eslint` on the four files → 0. `npx prettier --check` on them → 0.
- Not run: the full gate, as the handoff and the message say. No check ran longer than 15 minutes.

### Working copies

- `.runs/executor-22/`: the check outputs, and a copy of the new tracker kept while the committed one ran for the failing run. Removed.
- The tracker was restored from that copy before the commit.
