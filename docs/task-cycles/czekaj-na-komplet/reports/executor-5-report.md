# Report: executor of slice 5

**Status:** done with concerns

The concerns: one file changed outside *Change* (`src/browser/sim/camp-minutes.ts`), and foundation *Verification* texts that the new tests make out of date. Both are described below.

## Files and commits

Commit `b7d5a3fec` on `task/czekaj-na-komplet`:

| File | Added | Removed |
|---|---|---|
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `src/browser/sim/camp-minutes.ts` (outside *Change*) | 5 | 2 |
| `src/browser/sim/closed-outings.ts` | 11 | 5 |
| `src/browser/sim/gear.ts` | 17 | 6 |
| `src/browser/sim/loop-state.ts` | 3 | 10 |
| `src/browser/sim/loop.ts` | 84 | 75 |
| `src/browser/sim/types.ts` | 19 | 5 |
| `src/browser/sim/waiting-loop.ts` (new) | 20 | 0 |
| `tests/sim/waiting-loop.test.mjs` (new) | 328 | 0 |

`src/browser/sim/saved-game.ts` stands in *Change* and needed no edit: the strict load refuses a waiting loop as it is (see the own-work check).

## Checks

| Command | Exit code |
|---|---|
| `node --test tests/sim/waiting-loop.test.mjs` before the code | not read, as the output went through a filter; 10 of 13 failed, each on an `AssertionError`, the first test among them |
| `npm run build`, then `node --test --test-concurrency=2` over the ten files of *Checks* and `camp-minutes`, `camp-together`, `carried-outings`, `carried-save` | 0, 409 of 409 passed; under 4 minutes |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` through the queue | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` through the queue | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0, 0 errors |
| `npx eslint src/browser/sim tests/sim/waiting-loop.test.mjs` | 0 |
| `npx prettier --check` over `src/browser/sim/*.ts` and the new test | all files match |

- **Invariant `loop-practice-payment`**, the test „Odbierz” while the loop waits: it passed before the code, because the loop then had a map run. With the built `dist/browser/sim/loop.js` broken so that a waiting loop keeps its practice after „Odbierz”, `node --test tests/sim/waiting-loop.test.mjs` gave exit 1 and only that test failed. After the rebuild it passed in the run of 409.
- An earlier attempt at that mutation proved nothing: a later key in the same object overrode it, so the tests passed (exit 0). The mutation above replaced it.
- After the ESLint run I changed one comment in `src/browser/sim/types.ts` (at `changedSlots`), while the run of 409 was going. Only Prettier surely ran after it.
- Free memory was read once, 13.7 GB, before the first build, and not again before the later runs.
- Not run: the full gate and `npm test`, as the handoff orders; view and balance tests, which the slice's *Checks* do not name. The build passed with the view's code in it.
- One expected value of mine was wrong at first: the practice after the completion is 3, not 2. The map run was given 2, and the exploration that ends in its last minute adds 1. I corrected it by that reckoning.

## Own-work check

- **Requirement most likely missed:** after a completion the waiting character is at the camp from the next minute, with the satiety that map run ended with.
- **Check:** the test "from the minute after a completion the waiting character lives at the camp…", with 49.4 after the completion and 47 four minutes later (0.6 a minute).
- **Result:** it passes. With the condition added to `camp-minutes.ts` taken out of the built file it fails (exit 1), and only it.
- **Strict load:** a one-off probe loaded a game with a waiting loop: refused, `shape`. The same game with no loop loads. No permanent test, since Slice 9 changes this.

## Walk through the running product

No walk. The change alters nothing a user sees yet: the switch „Czekaj na komplet” comes to the screen in Slice 12. Points 4 and 5 of the task are left to the walk of Slice 17, as the *Goal* says.

## Adaptation

- **`src/browser/sim/camp-minutes.ts`, outside *Change*.** `campFrameOver` kept its old copy of a team member whenever the character object was unchanged. A completion that changes no gear leaves that object unchanged and changes only the camp's entry (satiety, nature energy). Until now no loop went from a completion to the camp, so the stale entry was never used. The member is now kept only where its entry is unchanged too.
  - Rejected: opening the whole frame anew in `loop.ts` when a wait starts. It stays inside *Change*, but it leaves the fault for the next caller and cuts every camp program again.
  - Slice 6 has this file in its *Change*.

## Choices

- **Shape.** `EarningLoop` is `LoopStage & { … }`, where `LoopStage` is `{ run: MapRun }` or `{ run: null; waiting: LoopWait }`. A loop with a run has no key `waiting`. Rejected: an optional `waiting` beside a nullable `run`, which admits a loop with neither. Cost if wrong: a change of the type before Slice 9 fixes the saved shape.
- **Place of the code.** `waiting-loop.ts` holds only `waitsForWholeSet`; the choice between a map run and a wait (`runOrWait`) stands in `loop.ts` beside `beginRun`. Rejected: moving `beginRun` out, which the size rule does not ask for. Cost if wrong: a later move.
- **`sinceMs` at a start** is the `realMs` given to `startLoop`, which still does not check that it is a safe integer. Rejected: a new check that throws at a start. Cost if wrong: a bad moment from a caller reaches the state.

## Reach beyond the dispatch

- `src/browser/sim/camp-minutes.ts`: how the camp keeps a member over an end.
- `src/browser/sim/game.ts` (`lacksWholeSet`), `reset-scope.ts` and `carried-closing.ts`, in part: who reads loops.
- D-447, found by identifier, for what the screens say of a waiting character.
- `.the-way/elements/decisions/template.md`, section "Verification": the form of the line `decision:`.
- The headings of the plan's slices and a few lines a search showed, to see which later slice takes the report and `camp-minutes.ts`.

## Working copies

`.runs/executor-5/` was never made. Contrary to the handoff, short-lived helper files stood directly in `.runs/` of the worktree (`edit.py`, `probe.mjs`, `keep.js`, `o.txt`, `f.txt`); all are removed.

## Other places that state what changed

Searched over the files git lists: "always goes on", "map run going on of the/its … earning", "every loop", "loop has its run", „czeka na komplet”. Also every use of `loops`, `loop.run` and `EarningLoop` in `src` and `balance`.

- Changed: the comments of `loop-state.ts`, `types.ts` (`EarningLoop`, `changedSlots`), `gear.ts`, `loop.ts` and `closed-outings.ts`; the table of files in `guidelines/coding-simulation-module.md`.
- Named only, outside *Change*:
  - `foundations/decisions.md`: the *Verification* of D-179, D-241, D-243, D-453, D-460, D-546 and D-1010 says that no test checks parts which `tests/sim/waiting-loop.test.mjs` now checks and quotes on lines `decision:`. Each needs its unchecked part and its examples cut to what is left.
  - `src/browser/view/character-status.ts:11` and `:30`, `src/browser/view/camp-picture.ts:59`: they take any character with a loop as away from the camp. Slice 16 covers how a waiting character looks.
  - `balance/loop.mjs:212`: reads `loop.run.character` with no case for a waiting loop. It breaks only on a program with „Czekaj na komplet”.
- Repeat, not merged: `lacksWholeSet` in `src/browser/sim/game.ts` and `waitsForWholeSet` in `src/browser/sim/waiting-loop.ts` both ask whether `tripMissing` gives anything at the backpack of a character. `game.ts` is outside *Change*. They differ in their arguments: `game.ts` takes the state and any holder of traits and gear.

## Left to later slices

- A waiting loop does not set off when its set is found (Slice 6), as the *Goal* says.
- `catchUpPart` still counts the minutes of waiting into the loop's line of the report, beside the camp's own line (Slice 7).
- A saved game with a waiting loop is refused by the strict load until Slice 9. What the reader of older saves makes of it I did not check (Slice 8).
- The „czeka na komplet” branches of `loopLine` and `stateOutsideCamp` stay untested: no file of this slice reaches the view.
- No test of a rank bought at a waiting character (D-200): the effect on the whole set shows only from Slice 6.

**Unread material:** `src/browser/sim/saved-game.ts` read in part: the ranges of the handoff, `savedGame` and the end of the reading of the game. Of `foundations/part_map.md:37-53` and the other named passages, all was read.

**Searches not found or unclear:** none
