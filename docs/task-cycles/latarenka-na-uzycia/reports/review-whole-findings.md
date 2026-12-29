# Findings of the review of the whole change (range f3b324a5b..136db5b10), in the reviewer's words

Blocking: 1, 2, 3 (Important). Minor within the task, fixed in the same fix: 4, 5, 6. The probe of finding 1 is `reports/review-whole-probe-reset.test.mjs`.

## Important

### 1. The test of the reset of „Odkrycia” does not run that reset, and nothing else holds the behaviour

- **Place:** `tests/sim/first-tools.test.mjs:115-125` (call at line 118); the code it should hold: `src/browser/sim/reset-scope.ts:164-165`.
- **Slice:** none, no plan.
- **Reasoning:** The test calls `resetByScope(first, { discoveries: true }, T0)`. The other four fields of the scope are missing. `effectiveScope` adds `characters: true`, and `isWholeScope` asks whether every value present is true, so the scope counts as the whole game and the function returns `newGame(...)`. The line that clears `toolsLeftBy` is never reached. The test also stops before the second meeting, though its name says the archetype „is met anew and leaves a tool again”.
  Required by the task, *To do* 7 („Po resecie „Odkryć” postać spotyka się od nowa, więc znów zostawia narzędzie”) and 9 („a reset „Odkryć” ją kasuje”). The author's report says that tests cover it; they do not.
- **Evidence:**
  - Probe: with the test's scope the state after the reset has an empty chest and no solved maps, which is a new game. With the scope the window sends (all five fields given, only `discoveries` true) the chest keeps its lantern and the solved maps stay, `toolsLeftBy` is `[]`, and the next meeting leaves a second lantern. So the code is right today.
  - Broken on a copy: `toolsLeftBy: state.toolsLeftBy` in the built `reset-scope.js`. `first-tools.test.mjs` passes, and so do all 15 test files that name the reset (`tests/sim` and `tests/view`), exit 0.
  - What such a break does: after the next meeting `toolsLeftBy` is `["cook", "cook"]`, and the load reads that field with `uniqueOf`, which admits no value twice.
  - Stryker reports the line as covered by no test.
  - Input: `reports/review-whole-probe-reset.test.mjs`. Command: copy it to `tests/sim/` of a built checkout of the head and run `node --test tests/sim/review-whole-probe-reset.test.mjs`.
- **What would settle it:** the test passes a whole scope with only `discoveries` true, meets the archetype again and finds a second tool in the chest.

### 2. D-476 now says something untrue of the game

- **Place:** `foundations/decisions.md:15951-15953` (D-476); it is not in the change.
- **Slice:** none, no plan.
- **Reasoning:** D-476 binds: „The game gives a piece of a kind kept piece by piece by its making alone and has no way of winning one.” The change gives a flint or a lantern, both kept piece by piece (D-469), at a meeting, with no making and no maker, and the new sentence of D-541 calls it „a thing found”. Both sentences bind now and contradict each other. An agent that reads D-476 later would take the first tool for a violation, or build on „by its making alone”. The second sentence of D-476 (one mechanism of chance for made and won pieces) is kept: `first-tools.ts` calls `drawPiece(tool, null, …)`.
- **Evidence:** `git diff f3b324a5b..136db5b10 -- foundations` does not touch D-476. The author's section „Other places that state what changed” does not name it; its search words were about the lantern's minutes and the first flint, so they could not reach it. Its *Verification* also speaks of „no way of winning in the game”, and its *Rationale* of „a case the game does not have”.
- **What would settle it:** D-476 brought into line through `the-way-record-decision`: the first tool of a met archetype named as the one way besides making, and its *Verification* and *Rationale* with it.

### 3. No test sees the welcome window leave out or show the sentence about the tool

- **Place:** `src/browser/view/tutorial-layer.tsx:452-455`; binding sentence: the new last paragraph of D-1019; tests: `tests/sim/hints.test.mjs` and `tests/view/tutorial-archetype-window.test.mjs` (unchanged).
- **Slice:** none, no plan.
- **Reasoning:** D-1019 now binds: „A window says that the archetype left its first tool in the chest (D-541) only where the tool arrived there”. The only test that cites it calls the function `standingText` directly. The window's own use of that function, which is what the player reads, is held by nothing, and *Verification* of D-1019 does not name it as unchecked. That is the case WAY-419 grades as Important. The behaviour is right today: the author saw both states in the browser.
- **Evidence:** two breaks of the built `tutorial-layer.js` on a copy, each run with all `tests/view/tutorial-*.test.mjs` files:
  - the window takes `def.points` with no filter, so it always says the tool is in the chest: all pass, exit 0;
  - the window filters with an empty list, so it never says it: all pass, exit 0.
- **What would settle it:** one test of the window with the archetype in `toolsLeftBy` and one without it, reading the text of the window; or the part named as unchecked in *Verification*.

## Minor

### 4. Traces of cut sentences in the text of the decisions

`foundations/decisions.md`. In the task. A line of D-121 begins with a space (line 9246, „ The first finished „Skrzesaj””). Double spaces stand where words were taken out in D-71 (*Relations* and *Rejected*), D-121 (*Verification* and *Rationale*), D-344 (*Rationale* and *Rejected*) and D-1020 (*Rejected*), and D-71 has a trailing space (line 6404, the one place `git diff --check` reports). Double empty lines stand in D-71, D-1016 and around D-1110 and D-1111. The meaning is not affected.

### 5. Comments left badly wrapped by the edits

In the task. `src/browser/sim/run.ts:556` is one overlong line. `src/browser/sim/landing.ts:94-100` breaks after „where a bought rank”. `src/browser/sim/carried-team.ts:164-168` breaks in the middle of a phrase. The statements themselves are true.

### 6. `flintUsed` now takes the use of a lantern too

`src/browser/sim/landing.ts:101`. In the task. The function serves „Rozpal latarenką — ognisko” as well, so its name says less than it does; its new comment has to explain that. A name after the lighting's tool would do without the explanation.

