# Report: executor of Slice 13 — the saved game holds functions, version 44

**Status:** `done with concerns`

The concern, for you to accept or refuse: one sentence of the plan is not followed to the letter. The plan
takes the composed number of a rule inside a use "only where the copy holds that use and that rule" in five
places. I hold that in two: the counters and the kept marks. In the other three (the action under way, the turn of a fight, the
starts of rules) the reader checks the number's form only. Reason: the game itself writes such states. When
the player deletes the acting rule of a function, the action goes on and keeps its number, and a strict
reader would refuse that save, against D-386. See "Choices", 1.

## Commits

- `bea736b8c` test: keep the full document of version 43 of the saved game
- `d412e4412` feat: keep the player's functions in the saved game, version 44

## Files (added / removed, against 151967872)

| File | + | - |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 174 | 38 |
| `src/browser/sim/program-check.ts` | 34 | 3 |
| `tests/sim/saved-game-functions.test.mjs` (new) | 571 | 0 |
| `tests/sim/carried-document-43.mjs` (new) | 2059 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 145 | 8 |
| `tests/sim/saved-game.test.mjs` | 7 | 3 |
| `tests/sim/saved-game-dish.test.mjs` | 1 | 1 |
| `guidelines/coding-saved-game.md` | 34 | 2 |

## Checks run

`heavy` stands for `python .runs/heavy/heavy.py --`.

| Command | Exit | Result |
|---|---|---|
| `node --test tests/sim/saved-game-functions.test.mjs`, before the code | 1 | 0 pass, 17 fail. By assertions, but for one TypeError reading `state.functions` of a refused load, and one test that failed on its own precondition |
| the same, first run after the code | 1 | 16 pass, 1 fail: that same precondition of the ended-run test (its fault was not in sight). I corrected the test, not the code |
| the same, after that correction | 0 | 17 pass |
| `heavy npm run build`, on the committed code | 0 | |
| `heavy node --test --test-concurrency=2` with the nine saved-game files of the Checks, on the committed code | 0 | 193 pass, 0 fail |
| `heavy node --test --test-concurrency=2` with the nine files of the second Checks line, on the committed code | 0 | 106 pass, 0 fail |
| `heavy node --test` with, beside those, furnace-walk, saved-game-meal, enchanted-piece, camp-programs, carried-waiting-loop | 0 | 152 pass |
| `node --test --test-concurrency=2 tests/view/judging-cache-page.test.mjs tests/view/page-restore.test.mjs tests/view/refused-load-mark.test.mjs` | not read (piped) | 21 pass, 0 fail |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | not read (piped) | "Ran 2 tests … OK"; run without `heavy` |
| `python -B .the-way/elements/common/foundation_check.py` | not read (piped) | "0 errors" |
| `npx eslint` on the changed code and test files; `npx prettier --check` | 0 | |

No check ran longer than 15 minutes.

### Tests announced as failing until Slice 14, run singly

I have no result of these on the base; I did not measure one.

| File | Pass / fail | Failing, as read |
|---|---|---|
| `saved-game-pieces` | 30 / 1 | a document of version 13 is refused as version |
| `saved-game-spells` | 14 / 2 | the same for version 14; the turns of the three spells load into the same state |
| `carried-fields-versions` | 1 / 1 | each older version from 26 up has its own file of the test of the fields |
| `carried-versions` | 85 / 1 | the dish, the actions and the condition of those fed stay in the game carried from the current version |
| `carried-fields` | 1 / 1 | every field of a full document of the current version is carried or listed as skipped |
| `carried-save` | 48 / 6 | the program „Las nocą”, which uses a function, is lost in carrying, or the lost list names it |

For `carried-save` I read the assertions. For the others I read only the names of the failing tests; that
their cause is the version number or the missing carrying of functions is a guess from those names.

### Not run

- `tests/sim/carried-sweep-1.test.mjs` to `-4`: announced as failing until Slice 14; I left them out.
- `tests/browser/screen-layout.test.mjs`: announced as failing until Slice 15.
- The whole suite, `npm test`: the handoff forbids it. `check_instructions.py` was not run either.

## Own-work check

1. **Requirement: what the reader must refuse is held by a test.** I broke the built code in 13 places, one at
   a time, and ran `saved-game-functions.test.mjs` each time. First run: 11 caught, **2 survived** — two
   functions of one number, and functions in a copy of a game that never had any. I strengthened both tests;
   second run: 13 of 13 caught. The breaks were made in `dist/`, restored after each, and `dist/` was rebuilt
   before the final checks.
2. **Requirement (D-386): the load admits every state the game's own functions make.** A temporary script
   played 150 games for each of 4 seeds through random acts: sending, playing on, making, changing, renaming, deleting
   and unfolding functions, in the game and in a copy, saving, discarding, switching, resetting. Of 14 756
   states every one loaded and came back equal. In 94 of them the action under way named a rule of a function
   already gone, which is the case of the concern above. No fight with a gone inner rule arose, so for the turn of a fight
   and the starts of rules this gives no proof. The script's first runs reported refusals: the fault was the
   script's, which gave two rules one number, and I corrected it.

## The walk

Local start (`npm run local`), headless Playwright CLI, `https://127.0.0.1:59069`, 1280 x 720, 13.8 GB free. The
state was composed by the game's own functions and sent by the ordinary save request; every act with a function
was made by clicking.

| Case | Verdict |
|---|---|
| A function made from a group in a map run, one of its rules deleted, unsaved; reload | holds: run paused at the same minute, function with 2 rules, counts 0 and 1, „Niezapisane zmiany” still there; the save is version 44 with `functions: []` beside the copy's function |
| The rule whose action is under way deleted from the function; reload | holds: the action goes on, the save holds its number with no counter, no warning. This is the state a strict reader would refuse |
| Played on for 6 minutes; reload | holds |
| „Zapisz w programie”; reload | holds: the function is on the list, the unsaved mark is gone |
| The page `#/programy/funkcja/1`; reload | holds. The text first differed by „⠿”, the drag handle; two later reloads gave equal text |
| A saved function changed again in the run, unsaved; reload; „Porzuć zmiany” | holds: 2 rules and the unsaved mark after the reload, 3 rules after discarding |
| The use removed and the last function deleted; reload | holds: `functions: []`, counter 2, no warning |
| Console and warnings | no line `uncaught`, `saved-game-load` or `scene-not-drawn`; the one error is the ordinary 401 before signing in |

Nothing fell wrong in the product, so the walk led to no correction. Scripts of mine failed several times on
their own selectors (a hidden copy of a name, two buttons „Usuń”); I replayed those steps.

Evidence: `.runs/checks/slice-13-console.txt`, `slice-13-console-files.txt`, `slice-13-chronicle.txt`. The chronicle
file is taken after the last reload and says only that there is nothing yet. The console-files one also holds three
logs from starts at other addresses, which I did not make.

**What I did not check in the browser:** a camp function, a fight begun by a rule of a function, two uses of one
function, an earning loop with a function, the phone layout, and a save of version 43 opened by this code (its
carrying is Slice 14).

**Side observations, outside this slice, not examined further:**
- With no run going on, Programy showed „Wykonano 0×” at the empty group „Marsz” after its use was removed.
- The end-of-run window listed „Eksploruj” as a rule that never acted while „Eksploruj” took 8% of the time: the
  action had begun before the group became a function, whose rules count anew.

## Choices

1. **Composed numbers outside the counters: form only.** Each part is from 1 and below
   `COMPOSED_NUMBER_BOUND`; the number is refused in an earning loop and in a game with no functions. Rejected: the
   plan's comparison with the copy, which refuses saves the game writes. Plain numbers in these places were
   never compared with the copy either. Cost if wrong: a hand-made save may name a rule that never was. The
   test "an action goes on after the rule of the function that began it is gone…" holds it.
2. **Names are unique on the player's list, not in a copy.** After a rename on the list a copy may hold two
   functions of one name; a test shows it. Rejected: uniqueness in the copy too, which refuses such a save.
3. **Pairs of keys go together:** `functions` with `nextFunctionId`, and `functions` with `baseFunctions` in a copy.
   A copy with functions needs a game with functions, and holds only functions „na mapę”.
4. **A loop's program is read by its own `checkStoredLoopProgram`,** one joining deeper and with no use of a function.

No invariant test was changed.

## Reaches beyond the dispatch

Read, not changed: `function-acts.ts`, `function-copy.ts`, `programs.ts`, `reset-scope.ts`, `game.ts` and the modules
of fault marks and the kept copy, to learn which states the game makes; `tests/sim/saved-game-documents.mjs`; the
size rules of ESLint; `plan.md` and `task.md` searched for the composed numbers and D-386, and the Goal and Change
of Slice 14. Extra test files beyond the Checks stand in the tables above.

## Other places that state what changed

- Searched the tracked files for version 43 and for sentences that functions are not saved. Outside the saved-game
  and carried files I found none.
- `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`: outside my Change, Slice 14's.
- `src/browser/sim/function-acts.ts`, `edition`: outside my Change. It repeats the check of
  `COMPOSED_NUMBER_BOUND` that `checkFunctionContent` now makes; named only.
- `tests/sim/saved-game.test.mjs`, table `DOCUMENT_OF_VERSION`: ends at version 40, so 41 to 43 have no row. The
  gap for 41 and 42 was there before; 43 is among the refused versions of the loops.
- For Slice 14: the "completed" document of `tests/sim/saved-game-documents.mjs` keeps a changed function in its copy.

## Working copies

`.runs/executor-13/` held scripts, two copies of built
code and outputs; removed. My scripts, state and page files in `.playwright-cli/` of the worktree are removed; nine
files there with times 03:44 to 03:50 are not from my start and stay. My server is stopped, the browser closed.

**Unread material:** none

**Searches not found or unclear:** none

## Problems

None open beyond the concern at the top.
