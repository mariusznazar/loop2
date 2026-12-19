# Executor 21 — report of slice 21 (the tracker of the hints)

**Status:** done with concerns

The concerns are three: the API that the screens and the layer will use is my own design, and Slices 23–38 have to fit it or change it; the "Foundation entries, rows …" the section names were not given to me; and the game view's own restore wiring has no test of its own. Each is under "Choices" and "Unread material" below.

## Commits

- `60544d1f` feat: :sparkles: the tracker of the hints keeps the one hint that stands, its moments read from the game state and the reports of the screens, and the store makes it and the game view brings the hints back through it
- `63cd8e86` test: :white_check_mark: the case of bringing the hints back in the page holds identifiers of the data

Base `99d72ed4`. Nothing pushed.

## Files changed (added / removed lines, `git diff --stat 99d72ed4..HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/view/tutorial-tracker.ts` (new) | 463 | 0 |
| `src/browser/view/tutorial-moments.ts` (new) | 94 | 0 |
| `src/browser/view/state-store.ts` | 25 | 4 |
| `src/browser/view/game-view.ts` | 5 | 4 |
| `tests/view/tutorial-tracker.test.mjs` (new) | 495 | 0 |
| `tests/view/tutorial-moments.test.mjs` (new) | 235 | 0 |
| `tests/view/account-screen.test.mjs` | 1 | 1 |

(Totals: 1319 added, 8 removed.)

## What the slice does

- `tutorial-moments.ts` (pure): `stateMomentLasts(moment, state)` says, for each moment the game state holds, whether it lasts: the band of a discovery, the band that names an item (the campfire), the chill (temperature below `BALANCE.body.chilledBelow`), the copy changed while its program is on the list, a program rule that cannot start (lasting while any bar is amber, D-527), and the copy holding two rules. It returns `false` on an ended map run or with none, and `null` for moments that are not the game state's: visit, first map run, skills tab, first bracket. `amberRules(state)` gives the amber rules from the top: rules whose judged bar is `blocked`, without the rule in `running` (D-527, D-308). `mapRunGoesOn` and `rulesInCopy` are exported too.
- `tutorial-tracker.ts`: `createTutorialTracker(game)` holds, in page memory only, which moments last and in what order they began, which hints stood without counting, the step each path stands at, and the one hint that stands now.
  - It reads moments from the state, and from the store: `sent()` and `runStopped()`.
  - It also reads them from `report({ visit, skillsEntry, bracketEditing, pickedAction, accountMenu, endedRunShown, elements })`, which the screens and the layer will call.
  - **Counting.**
    - A later step or window counts when its button closes it, or when its moment ends after it has stood (reported through `stood(id)`).
    - A path counts once the player goes past its last standing step (`standingSteps`) or skips it.
    - „Pomiń samouczek” in a window also counts the paths of the same moment.
    - A count goes through `markHintShown` inside `game.act`, so a save follows it (D-207).
  - **One hint at a time.** A hint that waits does not count. Waiting hints stand in the order their moments began (D-526).
  - **Hidden element.** A later step and the animation stand only while their element is reported on the screen (D-525).
  - **Path left halfway.** If a path's moment ends in the middle, the path comes back whole.
  - **Bringing the hints back (`restore()`).** It does the restore act itself. Entries that go on (visit, skills entry, first map run) are not a next occurrence. A lasting state moment stands at once, but only after the menu „Konto” closes (D-528).
  - **Second place of the campfire step.** It begins at a pick of one of the data's actions, only once the hints were brought back and while the band moment does not last.
  - **Ended map run.** No hint stands while `endedRunShown` is reported.
- `state-store.ts` makes the tracker (`store.hints`) and tells it about:
  - each result of a reading (`observe`);
  - each act, after that act's own save (`observe`);
  - a send that started a map run (`sent`);
  - a `mapRunEnded` event, before the screens draw (`runStopped`).

  `game-view.ts` `restoreHints()` calls `store.hints.restore()`.
- Nothing a player sees changes: no layer reports `stood`, so nothing comes to count without the player. The restore act and its save are unchanged; the account-screen test shows exactly one save carrying `{ shown: [], restored: true }`.

## Checks (command → exit code)

Tests written first. They were run against stub modules that keep the exports but return trivial values, so each test reached its assertions:
- `npm test -- tests/view/tutorial-moments.test.mjs` → 1 (9 tests, 8 fail; the one that passes is a negative case, "no moment … lasts on a map run that has ended").
- `npm test -- tests/view/tutorial-tracker.test.mjs` → 1 (15 tests, 15 fail).

With the real modules:
- `npm test -- tests/view/tutorial-moments.test.mjs` → 0 (9/9), again at HEAD → 0.
- `npm test -- tests/view/tutorial-tracker.test.mjs` → 0 (15/15). After adding the order case and a precondition → 0 (16/16). After the move for size → 0 (16/16).
- `npm test -- tests/view/state-store.test.mjs` → 0 (12/12), again at HEAD → 0.
- `npm test -- tests/view/account-screen.test.mjs` → 0 (135/135, 25 s), again at HEAD → 0. The case "„Pokaż podpowiedzi od nowa” in the page brings every hint of the standing game back …" passes now. The handoff says it fails on the base; I did not rerun it on the base, since no test failed after my change.
- `npm test -- tests/quality/test_function_and_file_size.py`:
  - on the base → 0;
  - after my first version → 1 (`createTutorialTracker` 214 lines, over 200);
  - after moving the count and the list of skipped paths out to module-level functions in the same file → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1, listing only `guidelines/styleguide-browser-view.md:1498` and `:1524` (`D-517` is withdrawn), the two lines the handoff expects. Every `decision:` line I wrote passes.
- `npx eslint` on the seven changed files → 0; `npx prettier --check` on them → 0.
- Mutation probes on `tests/view/tutorial-tracker.test.mjs`, each restored afterwards, all → 1 (caught):
  - waiting hints not sorted by begin (1 fail);
  - `restore()` not marking going-on entries as spent (1 fail);
  - the store not calling `runStopped` (1 fail);
  - `ended()` not counting a hint that stood (3 fail).
- Not run: the full gate (`npm test` with no file), as the handoff says; that is the cycle's run.

No check ran longer than 15 minutes.

## Own-work check

- **Requirement most likely unmet:** "Nothing a player sees changes". The store now tells a tracker of every result, and the game view restores through it. A stray count or an extra save would change saves and game behaviour.
- **Check:** every game-view test file that builds a game and watches its saves, at the final code. Each → 0:
  - `npm test -- tests/view/end-window-game.test.mjs` (27);
  - `run-screen-phone-acts` (9);
  - `chronicle-game` (4);
  - `screen-focus` (2);
  - `previous-save` (46);
  - `end-question` (17);
  - `descriptions-game` (4);
  - plus `account-screen` (135), which asserts the exact save list around the restore.
- **What it showed:** all pass; no extra save and no changed state.

## Walk through the running product

The change alters no behaviour a user sees: no layer draws a standing hint yet (Slice 23), and the tracker counts nothing a player did not press. So there is no walk.

Requirements left to later slices, as the section says: the walk of these rules goes to the screen slices 24–38, with the task's *To do* item 8 (later moments, one hint at a time, element on the screen, amber bar) and item 10 (counting shown hints, bringing them back, a lasting moment at the bringing back).

## Choices, with the way rejected and its cost if wrong

1. **The facts the screens report are mine.** The plan leaves the shape open.
   - The fields: `visit`, `skillsEntry`, `bracketEditing`, `pickedAction` (the action picked in an open editing, from the pick on), `accountMenu`, `endedRunShown`, and a per-element record `elements`.
   - Rejected: the tracker reading the registry's screen and the state itself (character at camp, tab „Umiejętności”). That would move screen rules into the tracker.
   - Cost if wrong: Slices 23–38 adapt the report.
2. **Counting a later step or a window waits until it closes** (button or end of its moment) after it has stood, not the instant it is drawn. D-04 keeps "hints that have stood without yet counting" in page memory, and its Verification keeps "a hint that stood standing again after the player leaves the screen of its place and returns".
   - Rejected: counting at the first `stood`.
   - Cost if wrong: a hint seen once and hidden comes back once more.
3. **A hint that stands and loses its element releases the slot**; another may stand. When the element returns it waits its turn.
   - Rejected: holding the slot while hidden, which would block every other hint for the time the element is hidden.
4. **`restore()` lives in the tracker and does the act itself**, so marking the entries that go on happens inside the same act as the restore. The plan says "the game view's `restoreHints` tells it", and the game view still calls it.
   - Rejected: the game view doing the act and then calling `restored()`. The store's `observe` inside the act would see the entries before the tracker knew of the restore.
   - Cost: the tracker imports `restoreHints` from the simulation.
5. **The account menu blocks only a new hint from beginning to stand**; a hint that already stands stays (D-528 is about hints waiting for the menu to close).
6. **Ties between moments that begin in one report or one result go by the order of the data.** So the steps of Postać come before the window of the skills (D-523) only where the screen reports `visit` and `skillsEntry` in one `report`. That is documented in the type.
7. **`runStopped` ends every moment of the map run** (state moments and the first map run), not only the first map run, so a hint that stood in the stopped run counts at „Restart”. A moment that still holds in the new run begins again as a new occurrence.
8. **The game view's restore wiring has no test of its own.** The game view does not expose the tracker, and nothing draws a standing hint yet, so the wiring is not observable from outside before Slice 23. `restore()` itself is tested through the real store.
9. **Performance (a guess, not measured).** `observe` runs `follow` at every reading that changes the state, and the amber-bar moment calls `ruleSigns` (judging the program) there. The screens already judge the program at each draw, so I took it as acceptable.

## Size move (WAY-365)

`createTutorialTracker` measured 214 lines (rule: 200). I moved two parts out to module-level functions in the same file, with no change of behaviour and the tests passing:
- `counter(game)`: the hints due and their count through an act;
- `pathsOf(moment)`: the paths a window's skip counts.

No re-export; the file is not near the 800-line limit. The move happened inside the slice, not as a commit before it, because the file is new in this slice.

## Reaches beyond the handoff

- `foundations/decisions.md`, each read whole, to cite and follow them:
  - D-207, for its sentence on saving after a hint counts;
  - D-168, for the copy whose program is gone;
  - D-288, to check that the sentence row 7 removes is no longer there; it is not;
  - D-482 and D-518–D-530.
- The deleted old modules at `3e66bcea^` (`hint-tracker.ts`, `hint-moments.ts`) and the store's old tests at `7c1f8e9e`, read as the model of the store wiring and the count.
- `tests/sim/rule-signs.test.mjs`, `tests/sim/pick-reading.test.mjs`, `tests/sim/tutorial.test.mjs`, `tests/view/state-store.test.mjs`, read for their fixtures (amber bars, running rule, deleted program, store harness).
- `src/browser/sim/game.ts` `ruleSigns`, `send`; `src/browser/view/clock.ts`; `src/browser/view/rule-row.tsx` (how the screen draws a `running` bar over `blocked`).
- `.the-way/task-cycle/change/walkthrough.md`, read as SKILL.md section 3 asks for a slice that leaves its walk to later slices.

## Working copies

All stood in `.runs/executor-21/`:
- probe scripts (`probe*.mjs`);
- backups of the real modules used for the stub run and the mutation probes;
- test and build outputs.

The directory is removed before return; no git worktree was made.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for `hint-tracker|hint-moments|hint-reading|tracker\s+of\s+the\s+hints|tutorial-tracker|tutorial-moments|tracker\s+(of|for)\s+(the\s+)?hints`, and separately for `restoreHints|markHintShown`.

- In my *Change*: the store's module comment and the `StateStore` type now state the tracker. The game view's `restoreHints` doc states the tracker hears of it.
- Outside my *Change*, named only:
  - `guidelines/coding-browser-module.md:53–55`: the table *Files of this kind* lists the deleted `hint-moments.ts`, `hint-reading.ts` and `hint-tracker.ts`, and not the new `tutorial-tracker.ts` and `tutorial-moments.ts`. The deletions came from an earlier slice.
  - `guidelines/styleguide-browser-view.md:1529`: "Hints of the tutorial" names the deleted `hint-moments.ts` (and `react-hint.tsx`) as its exemplar. The task's item 13 gives that to the styleguide slice.
  - `foundations/decisions.md:4844` (D-407 *Verification*): "the screen Mapy, the screen of a map run, the program panel and its editing of a rule drawing a change of the tracker of the hints, a memory of the page". No screen draws from the tracker after the earlier slices removed the old wiring; the screen slices restore it. Not changed.
  - `guidelines/coding-browser-module.md:316`: "strona przywraca podpowiedzi w grze przez `restoreHints` z `game-view.ts`" stays true.
- **Repeated code:** `listening()` in `tutorial-tracker.ts` (a set of listeners, `subscribe` returning the unsubscribe, a notify loop) comes over from the deleted `hint-tracker.ts`. The same idiom stands inline, each in its own shape, in:
  - `src/browser/view/descriptions-setting.ts:62`
  - `chronicle.ts:150`
  - `headquarters.tsx:130`
  - `page-layout.ts:38`
  - `program-panel.tsx:113`
  - `run-screen-state.ts:149`
  - `game-saver.ts:132`

  None of those files is in my *Change*, so I merged nothing; named for the orchestrator.

## Unread material

- **"Foundation entries, rows 1, 27, 29, 30, 31, 32, 33, 37, 46"** of the plan: the handoff does not copy them, and I am not to open the plan. I worked from:
  - the decisions D-482, D-518–D-530, D-207 and D-04, which the foundation step wrote for those rows;
  - the task's *Settlements to record* rows 3, 5, 6, 7, 8, 9, 13 and 23, which the handoff copies.
- **`.runs/task-cycles/samouczek/task-frozen.md`**: I read lines 1–226 (beyond the named 53–61 and 65); lines 227–390 unread.

## Searches not found or unclear

- The "Foundation entries" rows of the plan named in the slice's *Goal*, *Read* and *Depends on* are not in the handoff, so their exact wording was not available to me.

## Questions

none

## Return: diagnosis of "after a refused save the steps did not come back" (slice 24, Unexplained item 2)

**Verdict:** this is not a defect of the slice-21 wiring (`restore()` of the tracker, the store's `hints`, the game view's restore act). Nothing changed. **Commits: none.** No file was changed, inside or outside slice 21's list.

**Evidence: a reproduction on the real store, at HEAD `b4702131`.**
- **Script:** a one-off `node --test` script in `.runs/executor-21b/`, removed afterwards. It ran with `withPage`, mocked timers and `createStateStore`, whose client answers every save the way a route abort of `PUT /api/saved-game` does in the client: `exchange` catches the network error, and `saveGame` returns `{ kind: "failed", failure: { kind: "unreachable", … } }`.
- **Sequence:**
  1. `moved(Postać, entry)`: the steps of Postać stand.
  2. `stood` and `press(skip)`: `characterSteps` counts, and the save fails.
  3. `restore()`: the state holds `shown: []`.
  4. `moved(Siedziba, entry)`: the Siedziba steps stand and are skipped.
  5. `moved(Postać, entry)`: `characterSteps` stands again.
- **Control:** the same sequence with a client that answers `saved`.
- **Commands:**
  - `npm run build` → 0
  - `node --test .runs/executor-21b/refused.test.mjs` → 0 (2/2 pass: "restore after a saved save", "restore after a failed save")

**Why a refused save cannot cause it.**
- A refused or failed save never reaches the store's state. In `src/browser/view/game-saver.ts`, `answered` treats `failed` as a retry (`RETRY_MS` 5, 10, 20, 30 s) and the sentence `RETRYING`; only `conflict`, `outdated` and `signed-out` stop saving.
- D-208 keeps the game going after a failed save, and nothing in the tracker or the store reads the saver.
- D-280: "the button brings back every hint of the tutorial (D-482)". D-482 brings the steps of a screen back "at its next visit", with no exception for a failed save.
- So the behaviour the walk saw is not expected from a refused save alone.

**Probable cause (a guess, not verified in the browser).**
- The same walk logged `uncaught kind=Error … view/last-resort.installLastResort` from the update loop of its defect 1 (React #185, at 153 s of the session). `app.ts` `onUncaught` then calls the game view's `halt()`.
- D-323: "After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it, sending the last whole game state from before the error".
- With the store halted, the act of `restore()` is refused. The state keeps `characterSteps` as shown, so no step stands until a reload rebuilds the game from the server's save. That save never received the skipped steps, because every save failed, so after the reload the steps stand: exactly what the walk saw.
- The warning row that kept standing after the route abort was removed also fits. Under a halt the saver keeps sending the old state, and the row clears only at the next retry; D-323's own sentence would stand there too.
- **What would confirm it:** repeat the walk's sequence in a session where defect 1's error never fires, at 360 × 740, or at 360 × 480 after `b4702131`, which fixes the frame loop. Then check that the console holds no `uncaught` line before „Pokaż podpowiedzi od nowa”.

**Checks of the return:** none rerun beyond the reproduction above, since no code changed. The foundation check was not rerun, since no file changed.
