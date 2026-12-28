FAIL 62283d20b98b98d83fc2965b172d697c44e52a8b

Review of the return step of praca-w-obozie, range c0d4f3ed..62283d20.

## Findings

### Critical

None.

### Important (blocking)

**1. D-1010 says of a carried game what the code does not do for a saved game state from before the camp.**

- **Place:** `foundations/decisions.md`, D-1010, first binding sentence: "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206), with the satiety and nature energy at the end of that run". Code: `carriedReturn` in `src/browser/sim/carried-save.ts`, its test `!isPlainObject(ownField(game, "camp"))`.
- **Reasoning:** the reader carries documents from version 24 up. One with no camp (every version before this change) gives its characters full satiety and nature energy, a completed run waiting for „Zakończ” included. The comment of `carriedReturn` says so, and point 14 of the task asks for it ("Każda postać zaczyna w obozie z pełną sytością i energią natury"). So the code is right and the new entry lacks the qualification; by WAY-263 a broader restatement in an entry the change writes is Important. It is the first case players meet: every saved game at the release of this change is such a document. An agent that compares the code with D-1010 would "correct" the reader against the task.
- **Evidence:** probe: `DOCUMENT_OF_35` with its run set to `completion: { minute: 212 }`, `death: null`, `body.satiety: 12`, `natureEnergy: 7`, given to `carriedSave`: result `carried`, character 1 at the camp with satiety 100 and energy 100. The entry requires 12 and 7. The decision line on the test in `tests/sim/saved-game-camp.test.mjs` holds only the case of a document with a camp.
- **Fix enough:** a qualification in D-1010, for example that a carried game from before the camp starts every character full, the quotations in the five `decision:` places brought along, and a check for that part (a case in `saved-game-camp.test.mjs`, or the part named unchecked in *Verification*). No change of code.

### Minor

**2. Eleven comments of the removed freeze helpers stay behind and stand over other code.** The helper went to `tests/sim/frozen.mjs`, its comment did not. In `tests/sim/`: `catch-up` (1028), `judging-record` (72), `judging` (52), `knowledge-seen` (10), `loop` (1282), `purity` (35), `saved-game` (454), `understanding-order` (77), `world` (337), each `.test.mjs`; in `tests/view/`: `judging-cache-record.test.mjs` (36), `judging-cache.test.mjs` (21). In `saved-game` it now reads as the documentation of `assertRefused`, and in `world` as that of a test. Delete the lines.

**3. Two comments of `src/browser/view/game-saver.ts` still give the save time as it was before the new paragraph of D-248.** The header ("each document holding the clock's moment as its save time") and the option `moment` ("The real moment of the clock's latest reading, the one `read` has just made (D-248)"). The store now passes `clock.saveTime()`, which during a catch-up is the save time the game came with. The return step is to correct each place that states what the change altered (WAY-420). The glossary entry *save time* (`foundations/glossary.md:250`, "the moment of the browser's clock at which a saved game state was saved") has the same gap for a document saved during a catch-up.

## The concern of the author's report: D-209 beside D-248

Judged: **no defect**, no grade. The author's worry is that a save sent in the middle of a catch-up carries the save time T of the loaded document, so the server's older state could read as the game's own.

- The server's save is compared only after a refusal for another revision. Where the server still holds the older state at the revision the game was built on, the next save is accepted and nothing is compared.
- Where the server holds another revision with the save time T, that document is this game's own save, or one another browser made from the same loaded state before its own catch-up ended. No act is taken during a catch-up, so it holds the loaded state; the one difference possible is what the building of the view counts as seen before the catch-up, such as the entry to Wiedza. Overwriting it loses no progress. D-209 already accepts another browser's save of the same save time being overwritten.
- Once the other browser has saved with a later save time, the game loses as D-209 gives.

Probe, two stores of one loaded state (revision 5, two days away) against a stand-in server, A's save in the middle answered by nothing:

| A's lost save | Other browser B | What followed |
|---|---|---|
| never arrived | none | A's next save on 5 accepted, no comparison |
| arrived | none | conflict, A finds its own save, goes on at 6 |
| never arrived | saves in its own middle, then after its catch-up | conflict, A finds B's later save time, A gives way |
| arrived | saves in its own middle | B gives way at once, A finds its own save |

In both cases with only a save made in the middle on the server, its document was equal to the loaded one.

The probe did not run the remaining interleaving: B's save made in the middle is the last one on the server when A compares. That case rests on the reading above.

## Checked and found in order

- The refactor of the minutes: only `chip`, `split`, `eat` and `craft` take minutes from their target, and `dataMinutes` reads the same rows as the removed branches; the actions with `null` minutes do not reach it from the cases `startActivity` gives it.
- D-1011 against `resetByScope` and its test: agrees, for each field. D-240: the store refuses results, acts, sends and loops until the end; the notice holds clicks and keys off. No precedence over D-409 is needed: an act during a catch-up is refused, not run without a reading.
- D-248, new paragraph: agrees with `saveTime` of the clock and its test.
- Parts whose words or pairs were taken out of *Verification* (WAY-419): I opened the tests for D-22, D-207, D-240, D-242, D-250, D-447, D-503, D-560, D-1002, D-1003, D-1004 (its landing part), D-1005, D-1007 to D-1011; they hold the parts. For „Zostaw co najmniej” absent on the screen Wiedza, part of the old pair of D-503, the test in `knowledge-kind-tab.test.mjs` that its sheet holds no input holds it, though the author's report does not name it. For D-166, D-446, D-991, D-992 the camp-pick and camp-minutes parts of D-1004 and D-1007, and the second sentence of D-1008, I read the `decision:` lines and case names, not every assertion.
- The shared test helpers keep what the copies did.
- No changed invariant test, no reserved choice, no code written for a test.
- Trust boundary, the document read from the server: the range changes no code of its reading.
- The author's judgment that no behaviour a user sees changed agrees with the diff, so no walk is due. Its own-work check names wrong `decision:` lines as the weakest point; finding 1 is a neighbour of it, a sentence wider than its test.

## Declined to judge

- The numbers of the decisions and the saved-game version: renumbered at the merge of main, as the handoff gives.

## Checks

- `node --test --test-concurrency=2` on camp-return, reset-scope, saved-game-camp, camp-pick, catch-up (`tests/sim`), catching-up, chest-leave, chest-discard (`tests/view`): 122 tests, 0 fail, on the existing `dist`, which no source file is newer than.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- The two probes above: ran, exit 0.
- Not run: a batch that also held the other camp tests and `pieces`; it waited in the heavy queue behind another run and I stopped it before any test started. In its place the eight files above ran directly, outside the queue, as a small batch with 13 GB free. Not run either: typecheck, lint, `check_instructions.py`, the remaining tests (the author reports them passed) and the full gate (handoff).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- The entry *save time* of the glossary, D-206, D-207, D-209, D-402, D-409, D-991 to D-1009 and the binding sentences and *Verification* of D-22, D-242, D-250, D-446, D-447, D-503, D-560: to compare the altered *Verification* and the new entries with what they rest on.
- `clock.ts`, `state-store.ts`, `game-saver.ts`, `reset-scope.ts`, `camp-state.ts`, parts of `carried-save.ts`, `loop.ts`, `page-swap-acts.ts`: the code the entries describe.
- `elements/decisions/template.md` of the-way (parts), "Comments" of `guidelines/coding.md`, the findings of the whole-change review, lines of `cycle.md` and the fix reports found by D-206 and D-1010.

**Working copies:** `.runs/review-return/` with the two probes and a log, removed.

**Unread material:** none of the task, the return step's method, its report or the diff. `guidelines/coding.md` read only in the rule on comments and `guidelines/testing.md` not read; the handoff names neither.

**Searches not found or unclear:** none.
