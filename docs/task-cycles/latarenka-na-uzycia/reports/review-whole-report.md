FAIL 136db5b104eb204314727339dedac04561c70deb

# Review of the whole change: latarenka-na-uzycia

Range `f3b324a5b..136db5b10`. Three Important findings, three Minor, none Critical, none out of the task. No wrong behaviour of the game was found: the first and the third finding are requirements no test holds, the second is a decision the change made untrue.

## Critical

None.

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

## The author's question: the tree „Wytwarzanie narzędzi” at the meeting

The author asks whether the meeting of the craftsman may also bring the tree `toolCrafting` to a player who holds „Wytwórz”. I judge it right and no finding. D-195 brings a tree in the minute in which the player discovers the first action its skill grows, and D-548 does the same at a carrying. A known flint with a held „Wytwórz” is such an action, as it was before after the first gathered stone. D-1110 says what the meeting brings and does not say „only”.

## Requirements of the task

- *To do* 1 to 6 and 8: met, read in the code and held by the tests I ran.
- *To do* 7: met in behaviour; its reset is not tested (finding 1).
- *To do* 9: the texts match the task word for word; the window's own part is not tested (finding 3), nor is the clearing by the reset (finding 1).
- Acceptance criterion 1: held by the last test of `first-tools.test.mjs`, which takes the flint with „Zabierz” and lights a campfire. Passed.
- Acceptance criterion 2: `craftsman-first-maps.test.mjs` is not in the diff and passes.
- *Settlements to record*: all nine have a place. Settlement 8 stands in the new D-1110 instead of D-121; the author's reason, the 600-word limit of D-121, holds.
- Beyond the task: nothing found.

## Trust boundary: the readers of saved games

- `heldBefore` renews a piece only for its one own key, a readable whole number above 0. The test gives a string, 0, a negative number, a fraction, null, two keys, a foreign key, no key and no object; each loses the piece and names it.
- `carriedToolsLeftBy` reads the list without holes, only strings and only own keys of the archetypes, each once. The test gives `__proto__`, `constructor`, numbers, null, an unknown name, a string and an object like a list.
- The strict load admits only known archetypes, none twice.
- A list inside the list, such as `[ ["cook"] ]`, is dropped by the check of the type; no test gives one. Not worth a finding.

## Changed tests of invariants

- `saved-game-reader`: `carried-fields-41.test.mjs` is new. `carried-versions.test.mjs` now expects old lanterns as new ones, which *To do* 4 asks for, and has six new tests.
- `save-version`: the `saved-game*` tests and the fixture move to version 42 with the new field.
- No assertion was weakened. `lantern-burning.test.mjs` went with the behaviour it held.
- The author's own-work check (a lantern in the backpack of an earning loop) is real: the test exists and passes.

## Mutation run (D-94)

128 changed versions of the code, 107 found, 18 survived, 3 covered by none of the tests given.

| Place | Class |
|---|---|
| `reset-scope.ts:165` (not covered) | real gap: finding 1 |
| `carried-save.ts:441, 444` | equivalent: what gets through is dropped by the lookup and the own-key check |
| `carried-save.ts:442` | only a nested list would show it; not worth keeping |
| `carried-team.ts:157`, `hints.ts:27`, `first-tools.ts:27` | equivalent for today's data: no such key, no other window with such words, no met archetype without a tool |
| `carried-team.ts:171, 172` (4 survived or not covered) | code from before this change; its tests were not among those given |
| `camp-landing.ts:128, 137, 140`, `landing.ts:260`, `understanding.ts:850` | code from before this change inside the ranges; its tests were not among those given |

## Checks

| Check | Command | Result |
|---|---|---|
| Build of the head, in my copy | `heavy.py -- node scripts/build.mjs` | done, no error printed; the tests below ran on it |
| Focused tests: 27 files, the changed tests of the lantern, the first tool, the hints and the saves, `craftsman-first-maps`, `new-account-first-pass`, `import-cycles`, `content-identifiers`, four of `tests/view` | `heavy.py -- node --test --test-concurrency=2 --test-reporter=dot <files>` | exit 0, 3 minutes |
| Rule of size | `heavy.py -- python -B -m unittest discover -s tests/quality -p 'test_function_and_file_size.py'` | OK, 2 tests |
| Mutation run | `heavy.py -- node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate <changed ranges of 10 files> --testFiles <6 files>` | exit 0, 1 minute |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| Sizes of the changed files | `python -B .the-way/task-cycle/change_file_sizes.py f3b324a5b 136db5b10` | 51 files; no file of the product's code grew by more than 21 lines but the new one of 43 |
| Probes of findings 1 and 3 | given there | given there |

No command took more than 15 minutes.

**Not run:**
- `npm test`: the handoff leaves it to CI. So no complete run of the tests on the head exists yet: the author's own whole run came before the tests were updated.
- `carried-sweep-1` to `carried-sweep-4`, `catalog-wearables`, `extraction-tools`, `hatchet`, `first-exploration-discovery`: left to CI.
- The rest of `tests/quality`, with ESLint and Prettier: left to CI.
- A measurement of the balance: the change adds and changes no map, so none is due.

## Declined to judge

- Whether 20 uses are too many: the task fixes the number and says it is thought over later.
- Whether one file of decisions should be split into more entries than D-1110 and D-1111: a choice within the word limit.

**Parts neither checked nor named:**
- The card of the lantern on the screen Wiedza in a browser: the author did not reach it and names it. Its words are held by `tests/view/lantern-words.test.mjs`.
- A lighting at the camp and an interrupted lighting in a browser: named by the author, held by tests of the simulation.

**Checks the product gives this review:**
- The mutation run of a change of the rules (D-94): done.
- A look at the screens in both layouts: I opened no browser. I relied on the author's walk (computer width, and 360 px for the welcome window) and did not open the screenshots.
- The review of the readers of saved games: done.

## Reaches beyond dispatch

None. I read the author's report, the task and the handoff, and no other record of the cycle.

## Working copies

- `.runs/review-whole/head`, a detached worktree of the head with links to the installed packages and to the Python environment: the links were taken off first, then the worktree was removed and pruned.
- The other files of `.runs/review-whole/` (logs, the decision index, two backups of built files): removed.
- Kept: `reports/review-whole-probe-reset.test.mjs`.
- The reviewed worktree is clean and stands at the same commit.

**Unread material:** 0 decisions of the index read whole; the index gives 150 decisions in full and 403 by heading alone, I read all the headings, and of the 150 most of the text with long entries cut short. The decisions that bear on the change I read from `foundations/decisions.md`: D-22, D-50, D-118, D-121, D-122, D-189, D-195, D-363, D-402, D-469, D-470, D-472, D-474, D-476, D-541, D-542, D-548, D-1004, D-1016, D-1019, D-1110, D-1111 in their binding text and fields, not every *Rationale*; of D-71, D-206, D-340, D-344, D-451, D-467, D-471, D-560, D-1006, D-1017 and D-1020 the changed parts and the index's text. `guidelines/styleguide-browser-view.md` was not read whole: I read its roles, the rules on a fault of one screen, on what a general rule holds, on stylesheets, on the check in both layouts and on the hints of the tutorial. The change adds no style and no control.

**Searches not found or unclear:** none.
