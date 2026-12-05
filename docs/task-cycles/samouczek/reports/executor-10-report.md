# Report: executor of slice 10, task samouczek

## Status

**questions** — the slice is made, walked and committed. One case of slice 9's tests, which my *Checks* hold, still fails: its setup cannot produce the state it asserts, whatever the product does. I changed neither the test nor its expected value.

## Question

**Q1. `tests/view/hints-run-screen.test.mjs:310`, "after the end of the map run no frame of the three hints stands, and while the end-of-run window stands no frame is reported as stood".** It fails at its precondition at line 323, "precondition: the run ended" (`expected true, got false`).

Requirement it stands for (task, To do 1 and 3): "Każda podpowiedź przejścia, także 3, 4, 6 i 7, kończy się najpóźniej wtedy, więc żadna nie stoi na odsłoniętym ekranie zakończonego przejścia"; "chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia".

Three faults of the setup:

1. `advanceMinutes(freshRun(), 243)` stops at the discovery of the first chill, minute 84 (`advanceMinutes` in `src/browser/sim/game.ts`: "A span that reaches the character's death, or the whole minute of a discovery, stops there"). A probe calling it again from each stop gave minute 84 (not ended), 104 (not ended), 243 (ended).
2. `screenState.openWindow()` is called before `show(ended)` puts the ended run into the game, so it does nothing.
3. The harness never calls `screenState.entered()`, and `windowShown()` of `run-screen-state.ts` is false for a screen not entered, so no end-of-run window can stand.

The probe of fault 1, run with `node <file>` from a directory two levels under the worktree after a build:

```js
import { advanceMinutes, createCharacter, mapRunEnded, newGame, send } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";
let state = send(createProgram(createCharacter(withEdgeSolved(newGame()), "Ala").state).state,
  { mapId: "forest", characterId: 1, programId: 1 }, 1760000000000).state;
while (!mapRunEnded(state.run)) {
  state = advanceMinutes(state, 243).state;
  console.log(state.run.minute, mapRunEnded(state.run), state.paused); // 84 false true, 104 false true, 243 true true
}
```

What I tried: a copy of the file under my working directory with only the setup changed as below passed 7 of 7 against my commits (`node scripts/test-node-file.mjs <copy>`, exit 0). With fault 1 alone corrected, and then with faults 1 and 2 corrected, it failed at "precondition: the end-of-run window stands" (exit 1 both).

**Recommended answer:** send me (or the author of slice 9's tests) back to change the setup only, no expectation:

```diff
-    const ended = advanceMinutes(freshRun(), 243).state;
+    let ended = freshRun();
+    while (!mapRunEnded(ended.run)) ended = advanceMinutes(ended, 243).state;
     assert.equal(mapRunEnded(ended.run), true, "precondition: the run ended");
     const mark = calls.length;
-    screenState.openWindow();
     await show(ended);
+    await inAct(() => screenState.entered());
```

In the same edit, the file's header comment (lines 8-9, "The cases of the three hints of the map run fail until the screen takes the tracker (Slice 10)") no longer holds.

## Files and commits

| Commit | What |
|---|---|
| `38388bb25f22483858e2945fd13fdc77ee49c6c7` | fix of the shared control, its new cases, the kitchen-sink focus sample |
| `34f18deac559ae26c20686ab2bf8a12ff8fe3c6b` | the screen of a map run draws hints 2, 3 and 6 |

| File | + | - |
|---|---|---|
| `src/browser/view/controls/react-hint.tsx` | 147 | 49 |
| `src/browser/view/run-screen.tsx` | 68 | 1 |
| `src/browser/view/world-area.tsx` | 12 | 2 |
| `src/browser/view/now-rows.tsx` | 6 | 2 |
| `src/browser/view/body-row-cells.tsx` | 7 | 2 |
| `src/browser/view/run-entry.ts` | 7 | 5 |
| `src/browser/run-screen.css` (outside *Change*) | 29 | 0 |
| `src/browser/styles.css` (outside *Change*) | 7 | 2 |
| `src/browser/kitchen-sink/hint-samples.tsx` | 7 | 3 |
| `src/browser/kitchen-sink/kitchen-sink.css` | 4 | 3 |
| `tests/view/hint-frame.test.mjs` (outside *Change*) | 150 | 5 |

`run-header.tsx`, in *Change*, is unchanged: the stack under the header is drawn by `run-screen.tsx`. `build` of `run-entry.ts` grew by one line.

## Checks

Before the change:
- `npm test -- tests/view/hints-run-screen.test.mjs` — exit 1, the cases of the hints failing (no frame drawn).
- `npm test -- tests/view/hint-frame.test.mjs` with the five new cases, before the fix — exit 1, 4 pass, 5 fail, each on its assertion (a control beside the frame inert; a hidden stack covering; the area not watched; a hint standing again not reported; focus not given).
- The same after the first form of the fix — exit 1, 8 pass, 1 fail (the focus case: `expected "under", got "elsewhere"`, a stack with no element before it); after the correction — exit 0, 9 pass.

Final run, on the committed files:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hints-run-screen.test.mjs` | 1 | 6 pass, 1 fail (Q1) |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 25 pass |
| `npm test -- tests/view/run-header.test.mjs` | 0 | 24 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/body-row-cells.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/body-row-explanation.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 76 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 OK |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | 3 OK |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 | 3 OK |
| `npm test -- tests/quality/test_quality_invariants.py` | 1 | 7 pass, 1 fail: Prettier on `tests/sim/hints.test.mjs` |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`, quotation in no binding sentence of D-337 |

On the base `fa3c1495`:
- the foundation check, run in a detached worktree of it, showed the same 2 errors;
- `git show fa3c1495:tests/sim/hints.test.mjs | npx prettier --check --stdin-filepath tests/sim/hints.test.mjs` — exit 1.

Neither is this slice's; my commits touch none of the three files nor the foundation.

Not run: the full gate and `npm test` with no file (the handoff forbids it).

## Own-work check

Requirement most likely unmet: "Podpowiedź liczy się jako pokazana ... tylko wtedy, gdy choć raz stała na ekranie" on a screen that is drawn while hidden or before it is in the page, and then shown with no new drawing. Check in the browser: with a paused run and the hints not shown (composed save), load the page at `#/siedziba`, return to the run, press „Restart”. Showed: at Siedziba nothing counted (`hints.shown` `[]`); on return three frames with the cells under them `inert`; after „Restart” `shown` held `streak`, `noRule`, `chill` and no frame stood. Holds. At the lowest level it is the new cases of `hint-frame.test.mjs`.

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22 (session `sam10`), local start `https://127.0.0.1:56546`; accounts made up at `example.test`. Kitchen-sink page built with `node scripts/kitchen-sink.mjs --build-only` and served from `dist/kitchen-sink/` at `http://127.0.0.1:54482` by a small express script of mine, so that the product's command did not open the human's browser. The user sees: on the screen of a map run, hint 2 under the header, hint 3 under „Teraz”, hint 6 under the body cells, each closable. Shared code touched: the hint control (kitchen sink; later slices), `.screen` of every screen (`isolation`).

| Case | By what | Verdict |
|---|---|---|
| New account, „Wejdź”, minute 0, 1280×720: hints 2 and 3 with the data's words | run screen | pass |
| Frames lie over, not behind; nothing moves | `elementFromPoint` on 45 points per frame; boxes with and without | pass: 45/45; areas top 88, scene 101, „Potem” 431, cells 453, backpack 506 in both; hint 2 spans 16–722, the world column |
| What lies under is out of reach, what lies beside is not | `inert` read on the page | pass: temperature, satiety and energy cells under hint 3; program column („+ reguła”) and header in reach |
| „✕” by keyboard, focus not on the page; no return after reload | Enter on „✕”, reload | pass: focus to hint 3's „✕”, then to the temperature cell |
| Hint 6 at the first chill (minute 84), right under the cells; reload before its end shows it again | 16×, reload | pass |
| Temperature explanation open: hint 6 right under it, nothing moved | boxes | pass: explanation 506–540, hint from 540, backpack 544 with and without |
| „✕” of hint 6, then reload while still chilled | reload | pass: none |
| Phone 360×740 with touch, new account, minute 0: hints 2 and 3 | measure | pass: **no overlap** — hint 2 356–473, „Teraz” 525–573, hint 3 573–654 |
| Phone: no sideways scroll, text inside frames, „✕” 48×48, nothing under 48 px | skill's `phone-measure` | pass: no sideways scroll, `controlsSmallerThan48` empty; `contentWiderThanItsBox` and `outsideTheWindow` hold only the world area and the scene's pictures, also with no frame standing |
| Phone: reload before ✕ shows both; a tap on a covered cell opens nothing; „✕” by tap; nothing moves; none after reload | tap | pass |
| Menu „Konto” and frames | `elementFromPoint` | pass: at these states the menu meets no frame in either layout; moved by script over a frame it stays on top, and with the new `isolation` of the screen switched off the frame covers it |
| Leave for Siedziba and return | menu bar | pass: no visible frame away, nothing inert outside, both back |
| Moments ending without „✕”: first rule ends hint 3, „Restart” ends hint 2; none returns | „+ reguła”, „Restart”, reload | pass |
| Run to death (minute 243): end-of-run window, then closed | 16×, Escape | pass: no visible frame, nothing inert |
| Hints 3 and 6 at once (composed: rule deleted at minute 84, `hints` of the save rewritten to `{shown: [], restored: true}` by the ordinary save request, run to the wait at minute 104), phone | boxes | pass: one stack at 3's place 573–734, hint 2 356–473, backpack 738 as with no frame |
| „✕” of 3 in that stack, then of 6 | tap | pass: 6 moves under the cells; focus on the temperature cell, then on the energy cell |
| Page loaded at Siedziba, return with no new drawing (own-work check) | above | pass |
| Kitchen-sink samples of the hint: rest, two in a stack, „✕” under the pointer and at focus | computed styles, screenshot | pass: only „✕” of the focus sample is outlined; frames as wide as their area |
| side observation | console, screens | console: only the 401 of the account request and the favicon 404 |

Fell wrong and corrected: I found these by reading the code and the layout rules before the walk, and corrected them before it; the walk then showed them holding.
- Reach was measured from top to bottom only and, for a stack outside an area, over the whole page: hint 2 would take the program column's controls and other screens' controls out of reach. Cases: "a control beside the frame ...", "a stack that is not on the screen ...".
- A stack drawn hidden, or not yet in the page, and then shown with no drawing was never read. Case: "a change of size of the area or of a frame ...".
- A hint that left a mounted stack and stood again (brought back) was never reported as stood, so it would never count. Case: "a hint that left the stack ...".
- Focus fell to the page as the last hint of a stack went. Case: "a stack that goes while its close button has the focus ...".
- The empty hint place took a gap of the screen's grid (24 px) and of the body row (4 px); the frames would lie behind positioned parts of the scene. CSS only; jsdom lays nothing out, so no test holds these (walk alone).

Not checked: Firefox, Edge, a real phone; focus on a „✕” at the moment the end-of-run window opens or „Zakończ” asks its question; hints brought back through the UI (no button yet).

Left to later slices: hints 1, 4, 5, 7, 8, the window of a rule over a stack and hint 7 in it, „Pokaż podpowiedzi od nowa”, the reason at the disabled „Dodaj regułę z tym” and the explanation of health (To do 1, 3 and 7 for those).

Errors outside the task's scope: none seen in the running game.

## Screenshots

- ![Screen of a map run at minute 0, computer layout: hint 2 under the header, hint 3 under „Teraz”](https://github.com/mariusznazar/screenshots/blob/27bd44e099b396c5677464808789a6856f5671d4/loop2/samouczek/slice10-computer-minute-0.png?raw=true)
- ![Computer layout at the first chill: hint 6 under the open explanation of temperature](https://github.com/mariusznazar/screenshots/blob/27bd44e099b396c5677464808789a6856f5671d4/loop2/samouczek/slice10-computer-chill-explanation.png?raw=true)
- ![Phone layout 360 px: hint 2 under the header, hints 3 and 6 in one stack under „Teraz”](https://github.com/mariusznazar/screenshots/blob/27bd44e099b396c5677464808789a6856f5671d4/loop2/samouczek/slice10-phone-three-hints.png?raw=true)

## Adaptations of the plan

- `src/browser/run-screen.css` and `src/browser/styles.css` are not in *Change*, but the *Goal*'s checks (the gap around the empty place, over and not behind) can only be met in a stylesheet: the screen's rules in the screen's sheet, the shared control's in `styles.css` (styleguide). Taken as a missing path, not a change of shape.
- `tests/view/hint-frame.test.mjs` is not in *Change*; the five cases of the corrections stand there.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The stack under the header is a sibling after the header; the areas take back the grid's gap by a negative `margin-top` | a wrapper around header and stack — changes the screen's structure and what the end-of-run window stands after | the rule depends on the sibling order |
| That stack is 706 px wide in the computer layout, the world's column | the screen's width — it would cover the program column, outside its area | a second place states the column's width |
| Reach also asks the boxes to meet horizontally; a control inside any stack is never taken (a later stack is painted over an earlier one) | an area element passed in by the screen | two stacks that did overlap would leave both „✕” in reach, the lower one under the upper frame |
| The area of a stack outside any `.screen-area` is its `.screen` | `document.body` — reaches other screens | a frame reaching outside its screen would leave that reachable |
| Focus, in the shared control: the first control after the stack's former place in its area, else the nearest before | the anchor before the stack — under the header that is „Zakończ”, which the next Enter would press; the screen doing it — each later screen would repeat it | after „✕” of 3 with 6 standing, focus goes to the temperature cell, not to 6's „✕” in its new place |
| The stack watches the size of its area, its frames and the window over it (`ResizeObserver`, read in the next frame) | a redraw asked by `run-entry.ts` on entering the screen — misses changes of layout under a standing frame | one watch renewed at each drawing |
| `.screen` gets `isolation: isolate`, `.hint` `z-index: 1` | a higher `z-index` of the menu „Konto” | layers inside a screen cannot rise over the page's chrome |
| `hints` is optional in `RunScreenControls` and narrowed to `standing`, `stood`, `closed` (C6) | the whole tracker | none |

No invariant test was changed.

## Other places that state what changed

Searched `src`, `tests`, `guidelines` for "gives the focus its place", "the screen that draws", "until the screen takes", "no hint before", "shows no hint", and for the samples of the hint and `sample-focus`.
- Changed, in my files: the header and function comments of `react-hint.tsx`, `run-screen.tsx`, `run-entry.ts`, `world-area.tsx`, `now-rows.tsx`, `body-row-cells.tsx`, `hint-samples.tsx`, `kitchen-sink.css`, the hint comment of `styles.css`; outside *Change*, the header of `tests/view/hint-frame.test.mjs`.
- Named only, outside *Change*: `tests/view/hints-run-screen.test.mjs:8-9` ("fail until the screen takes the tracker (Slice 10)").
- `guidelines/styleguide-browser-view.md`, rule "The kitchen-sink page", already asks for „✕” at focus; it is now true.

## Reaches beyond the dispatch

- `plan.md`, sections of slices 5, 6, 8, 9 and lines of Choices C6, C14, C18, C20, C21 — to read what the tests and the earlier slices assume.
- `guidelines/testing.md`, whole — `AGENTS.md` asks for it before writing tests.
- `hint-tracker.ts`, `hint-moments.ts`, `sim/data/hints.ts`, `state-store.ts`, `game-view.ts`, `screen-registry.ts`, `run-screen-state.ts`, `run-screen-reading.ts`, `rule-window.tsx`, `sample-parts.tsx`, passages of `sim/game.ts` — the joins of the change and the cause of Q1.
- `tests/view/hints-run-screen.test.mjs`, `hint-frame.test.mjs`, `page-document.mjs`, passages of `shared-controls.test.mjs`, `rule-window.test.mjs`, `run-screen.test.mjs`, `tests/invariants/test_browser_view_focus_outline.py`, the entry `browser-view-focus-outline`, `scripts/test.py`, `scripts/kitchen-sink.mjs`, the browser CLI settings.
- The author's rules for scripts and git, delivered by a hook of the computer.

## Working copies

- `.runs/executor-10/` (walk scripts, probes, logs, screenshot files, the clone `screenshots/`, the worktree of the base `base/`) — removed; the worktree with `git worktree remove --force` and `git worktree prune`.
- Check logs and edit scripts I had written directly as `.runs/executor-10-*`, beside my directory rather than in it — removed.
- `.playwright-cli/` and `dist/kitchen-sink/` — removed. Browser session closed, local start ended (`npm run local:stop`), my kitchen-sink server stopped.
- `.runs/local-start/` stays: the product's own database of a start.
- Screenshots: branch `loop2/samouczek` of `mariusznazar/screenshots`, commit `27bd44e099b396c5677464808789a6856f5671d4`.

## Unread material

- `.runs/task-cycles/samouczek/task.md` — I read only the passages the handoff copies.
- Of files I changed, `src/browser/styles.css` and `src/browser/run-screen.css` I read in the ranges around what I changed, not whole. Everything else the dispatch names I read whole.

## Searches not found or unclear

- The *Change* of slice 10 names no stylesheet of the screen, while its *Goal* asks for checks only a stylesheet can satisfy.
- The setup of the fourth case of slice 9's tests (Q1).
