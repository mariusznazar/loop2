# Slice 14 — In a fight the clothes follow the turn shown

- **Status:** done with concerns (two files outside *Change* besides the one the handoff foresaw; a read outside the handoff; the full gate not run)
- **Commits:** `431770cf` feat: :sparkles: dress the character in a fight by the turn the scene shows · `b5010396` test: :white_check_mark: name the decision the fight clothes test holds

## Files (added / removed, against ed1c3a9b)

| File | + | - |
|---|---|---|
| src/browser/view/scene-fight-frame.ts | 63 | 8 |
| src/browser/view/scene-fight-shown.ts | 12 | 6 |
| src/browser/view/scene-memory.ts | 4 | 1 |
| src/browser/view/scene-turn-looks.ts | 47 | 7 |
| src/browser/view/scene-thing.ts (outside *Change*) | 24 | 0 |
| src/browser/view/scene-timeline.ts (outside *Change*) | 1 | 18 |
| src/browser/view/scene-picture.ts (outside *Change*) | 3 | 0 |
| tests/view/scene-fight-clothes.test.mjs (new) | 189 | 0 |
| tests/view/scene-fight-frame.test.mjs | 40 | 0 |
| tests/view/scene-timeline-fight.test.mjs | 3 | 1 |
| tests/view/scene-turn-looks.test.mjs | 48 | 0 |

`tests/view/scene-fight-end.test.mjs` of *Change* needed no edit.

What was made: a look and each of its steps hold the worn items (`Worn`) where the gear of the turns is told; the frame of a fight answers what is worn at an instant (`wornAt`, `changedBy`); the scene dresses the character with it, on a sheet as well as in a described movement. Before the slice a planned fight drew no dress at all: standing and run-in used the finished sheet, and described movements the figure's own cells.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/scene-fight-clothes.test.mjs`, written first, before the code | 1 (9 of 9 failed: no layers on a standing figure, or nothing worn) |
| the same after the code, and after the last edit | 0 (9/9) |
| `npm test -- tests/view/<file>.test.mjs` for scene-turn-looks, scene-fight-frame, scene-fight-end, scene-fight-plan, scene-fight-plan-changes, scene-memory-fight, scene-host-fight | 0 each |
| `npm test -- tests/view/scene-timeline-fight.test.mjs` | first run 1 (7 of 13), after updating `posed` 0 (13/13) |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` through the shared queue | 0 (4080/4080) |
| `npm test -- "tests/view/*.test.mjs"` through the queue | 2: `scripts/test.py` takes one literal file; replaced by the row above |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/view tests/view`, `npx prettier --check tests/view src/browser` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 findings |
| `python -B .the-way/elements/common/foundation_check.py` | 1 error once (my quotation of D-540 did not begin a sentence), fixed in `b5010396`; then 0 errors |

Not run: the full gate (`npm test`), as the limits of this computer give.

The changed expectation in `scene-timeline-fight.test.mjs`: `posed` now passes `dressOf("elementalMage", null)`. Cause on the requirement's side: in a fight the figure is layers in its dress (D-540, task items 3 and 4), no longer the parts picture.

## Own-work check

Requirement judged most likely missed: a shield that breaks leaves at the end of the blow, not at the end of the step, also where the blow took no health. Check: the test "a shield that breaks is gone from the end of the blow", with reductions 2 and 100, sampled 1.5 ms on each side of the hand-derived times 2695.3 and 2585.2. It passed.

## Walk

Windows 11, headless Chromium of `playwright-cli` 0.1.22, computer layout, renderer `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 ..., D3D11)`, `.scene-still` absent, local start over HTTPS on 127.0.0.1, composed saves (wolf on „Las — głębiej”, minute 181, shield of 3 blows, fibre cap in the backpack, program „Załóż” then „Kopnij”), clock held. The canvas gives no state to query, so every verdict rests on still screenshots, read by me.

| Case | By what | Verdict |
|---|---|---|
| Just loaded and paused, and before the first turn: the run's gear (starting hat, shield) | screen of the map run | pass |
| „Załóż”: the hat stays through the putting on, the cap is on afterwards | same, at 750 and 1000 ms | pass |
| The shield is gone after the bite that breaks it, and stays gone | same, at 1400, 1800, 2600 ms | pass |
| After the outcome: the state's gear (cap, no shield) | same, at 6500 ms (dimmed by an overlay of the page, cap visible) | pass |
| Mage in fur kaftan, fibre leggings, hide carrier and shield: a planned fight shows them in standing, putting on, taking a bite, kick | same | pass for what the stills show |
| Craftsman with the same gear | same | pass for what the stills show |
| Reduced motion: the still picture of putting on shows the cap already; the shield gone from the step that breaks it | same with `emulateMedia` | pass |
| Change of the program mid-fight takes „Załóż” back | not walked | unchecked in the browser (held by test) |
| side observation | | In the upright pose of „Załóż” the shield is not to be seen: the far arm takes it behind the body. It is the pose, the same with and without this slice's timing; the human judges the look. |

What I did not check: a change of the program and a change of the pace in the browser, a return to the screen mid-fight, a turn passed over (all held by tests); the phone layout (no layout change); motion from a stream of frames; the leather and the fibre kaftan in a fight; movements of a fight other than those named (spells, strike, throw, dodge, balance lost, dying).

The fights Slice 11 left to this slice are walked by the rows above. No requirement of this slice is left to a later one.

Screenshot (cap put on and shield breaking, mage; frames at 150, 750, 1000, 2600 ms), pushed to branch `loop2/ubrania-na-postaci` of the screenshots repository:

![W walce mag zakłada czapkę z włókna, a tarcza po pęknięciu znika](https://github.com/mariusznazar/screenshots/blob/587d8a2bcb5d91ac9c043f9a49634695fea7d3c6/loop2/ubrania-na-postaci/walka-ubrania.png?raw=true)

## Reaches beyond the dispatch

- `src/browser/view/scene-thing.ts`, `scene-timeline.ts`, `scene-picture.ts`: where the shared helpers stand and where the drawing gets the archetype.
- `scripts/test.py`: how the one command takes files.
- `tests/sim/encounter-gear.test.mjs`, `tests/sim/encounter-turns.test.mjs`: how to make an attack with turns the game resolves.
- `guidelines/coding.md` (size rule), `tests/quality/eslint-size-rules.mjs`: `scene-memory.ts` passed 800 lines during the work.
- `src/browser/sim/data/movements*.ts`, `items.ts`, `worn-things.ts`, `combat.ts`: lengths of the movements and gear of the composed states.
- **Outside the handoff, against `common.md`:** I searched the reports of Slices 11 to 13 by `cat | grep` (and Slice 11's once more) for what was left to this slice. What I saw there: that a planned fight drew `mage-idle.png`, which my failing test shows by itself, why `onSheet` stood in the timeline, and notes of those slices on their walks and tests.

## Working copies

`.runs/executor-14/` (probe, compose and sheet scripts, composed states, test log) and `.runs/screenshots/` (clone of the screenshots repository) stood in the worktree; both removed. My scripts and screenshots under `.playwright-cli/` removed. The browser closed and the local start stopped.

## Other places that state what changed

Searched `git ls-files` without `.the-way` and `assets`, whitespace across lines, for: "clothes in a fight", "fight keeps the starting", "onSheet", "sheetThing", "character as its figure", "turnLooks(". Updated: the module headers of `scene-turn-looks.ts` and `scene-fight-frame.ts`, the comment of `characterOf` in `scene-fight-shown.ts`. Nothing else found that states the old behaviour; the foundation already holds D-540's new sentence.

Repeat of code, named and not merged (outside *Change*): the set-up of an attack in the new `tests/view/scene-fight-clothes.test.mjs` (`attacked`, `shield`) repeats `tests/sim/encounter-gear.test.mjs` (`attacked`, `shield`, from about line 30) and is close to `tests/sim/encounter-turns.test.mjs` (`attacked`). The difference: the view one always puts the cap in the backpack, buys no skills, attacks on `forestDeep` alone and clears the pause and the discovery. A shared fixture under `tests/sim/` would take all three.

## Choices

- `onSheet` moved from `scene-timeline.ts` to `scene-thing.ts`, with its own parameter type `SheetWearer`, so that the file does not import `SceneDrawing`. Rejected: the fight answering a sheet name for the timeline to draw. Cost if wrong: one move.
- The drawing of the scene carries `mage.archetype` (`scene-picture.ts`), outside *Change*. Rejected: looking the character up in the team again in `scene-fight-shown.ts`, a second copy of what `sceneDrawing` does. Cost if wrong: three lines.
- `turnLooks(result, start?, after?)`. Rejected: one object argument, which took `scene-memory.ts` over 800 lines. `scene-memory.ts` now stands at 796 of 800.
- A turn's gear is optional at run time: the hand-written turns of existing view tests tell none, and the figure then keeps the run's gear. The type of `encounterTurns` says it is always there.
- "The figure lacks that movement" is read as: the step's movement is not a described one; then the change comes at the end of the step.
- In run-in and the stand before the first turn the frame says nothing and the run's gear shows, which is what the first turn begins with.

## Unread material

- `guidelines/coding.md`: lines 1-150 and a search for the size rule. `guidelines/coding-browser-module.md`: the examples part and a search for size, not the file table whole. `guidelines/styleguide-browser-view.md`: its head only (no control or look of the page changed). `guidelines/testing.md`: the named ranges. `scene-fight-plan.ts`: whole. `src/browser/sim/run-readouts.ts:100-200`. `spec.md:203-207` within the range 110-210. loop2-play: lines 1-256 and 391-698.

## Searches not found or unclear

- none
