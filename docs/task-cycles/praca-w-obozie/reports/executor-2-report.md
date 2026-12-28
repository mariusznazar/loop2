# Executor report: slice 2 (the game state holds the camp, saved game version 36)

- **Status:** done
- **Commits:** 1cfb5708 "feat: :sparkles: keep the state of the camp in version 36 of the saved game"; 95b5d16d "docs: :memo: say what the reader of saved games carries of the camp"
- **Trust boundary:** touched (`saved-game.ts`, `carried-save.ts`).

## Question 1, answered by the orchestrator (keep as committed, D-386 binds): upper limits of the camp's numbers in the strict load

The slice says the load refuses "a satiety or energy outside 0 to its cap" and "a `leaveAtLeast` of 0 or above the chest's capacity". The upper halves of both contradict the foundation:

- D-386: "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
- D-213 refuses only a badly formed document; `guidelines/coding-saved-game.md`, rule "Odmowa zamiast wyjątku", gives as *Bad* a load that refuses a well-formed document for a number above a limit of the data.
- The map run's satiety and nature energy and the chest load above their caps today.

What I committed: the load and the reader refuse below 0 (satiety, energy) and below 1 (`leaveAtLeast`), and take a value above the cap as it stands. The case "a satiety, an energy and a number to leave above the limits of the data load as they stand" in `tests/sim/saved-game-camp.test.mjs` holds that with `decision: D-386`.

**Recommended answer:** keep it as committed. The later slices then treat a satiety or energy above the cap as full, and a number to leave above the capacity as leaving all.

The other answer (refuse above the cap, as the slice says) needs D-386 narrowed by a decision first. It is then three comparisons in `campCharacter` and `camp` of `saved-game.ts`, the same in `carriedCamp`, and three rows of `REFUSED` in place of that case. A later lowering of a cap or of the capacity would make the load refuse saves the game wrote.

## D-206, changed outside my *Change* (sent back by the orchestrator)

- `foundations/decisions.md`, D-206, first sentence of "Carried are ...": it now also names, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character. No other field of the entry changed; *Rejected* already says that what was weighed for the parts carried is unknown. 1 line.
- `tests/sim/saved-game-camp.test.mjs`: the case "the reader carries of a refused camp..." has a `decision: D-206` line quoting that sentence (1 line added).
- Method: `elements/decisions/skill/SKILL.md` with `read.md`, `decide_entry.md`, `way_of_working.md` and the template (`rules.md` and `foundation_step.md` in part). No decision index and no `examples.md` read: the edit adds items to one list of an entry read whole.
- Checks after the edit: `foundation_check.py` 0 errors; `npm test -- tests/sim/saved-game-camp.test.mjs` exit 0; Prettier check of that file passes. Working copy `.runs/executor-2/` made again for the edit and removed.

## Files (added / removed)

- `src/browser/sim/camp-state.ts` 32/0 (new)
- `src/browser/sim/types.ts` 50/0
- `src/browser/sim/game.ts` 2/0
- `src/browser/sim/saved-game.ts` 141/2
- `src/browser/sim/carried-save.ts` 44/0
- `tests/sim/saved-game-camp.test.mjs` 291/0 (new)
- `tests/sim/saved-game-fixture.mjs` 59/3
- `tests/sim/carried-fields-fixture.mjs` 17/2
- `tests/sim/camp-programs.test.mjs` 1/1 (outside *Change*, below)

## Checks

- First run, types added and load not yet: `npm test -- tests/sim/saved-game-camp.test.mjs` exit 1 (9 of 10 failed). Same command after the code: exit 0 (10 of 10). This covers the cases marked `invariant: save-version` and `saved-game-reader`.
- `npm test -- tests/sim/<file>.test.mjs` exit 0 for: saved-game (89), carried-fields (2), carried-fields-35 (1), carried-fields-versions (1), carried-save (52), simulation-randomness (8), over-limit (8), reset-scope (9), camp-programs (after the change of one line).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npm run typecheck`: exit 0. ESLint and Prettier check on `src` and `tests/sim`: exit 0. `tests/quality/eslint-size-rules.mjs`: nothing over a threshold.
- One wider run of `tests/sim`, `tests/view` and `tests/balance` through the shared queue, 6 processes, about 6.5 min: 7775 tests, 7771 passed, 4 failed. The four:
  - `camp-programs.test.mjs` "the kind of a program and both assignments stand in the save..." (asserted version 35); fixed here, passes.
  - `saved-game-pieces.test.mjs` "a document of version 13 is refused..." (35 against 36): announced by the plan, left to slice 3.
  - `saved-game-spells.test.mjs` "a document of version 14 is refused..." and "a turn of „Iskra”..." (35 against 36): announced, left to slice 3.
  - `reset-scope.test.mjs` passes; the plan said it might fail.
- Not run: the full gate `npm test` (handoff), `tests/quality`, `tests/browser`, Stryker (the reviewer's).

## Own-work check

The requirement most likely to be missed: the strict load and the reader agree for every value a document can hold, so the reader never hands the load a camp it refuses. Check: the existing sweeps of hostile values over every place of `DOCUMENT` and `HEADQUARTERS`, which now hold a camp, in `saved-game.test.mjs` and `carried-save.test.mjs`: exit 0.

## Walk

The slice alters no behaviour a user sees in the running product: nothing changes or shows the camp yet. A save of version 35 now goes through the reader, as at every raise of the version (map runs and loops end); the task asks for that raise.

## Foundation entries, rows 8 and 9

- D-22 "Verification" says "No invariant and no test checks the generators of the work at the camp". The case "a character with no entry is fresh..." now holds part of the sentence on the camp seed: the generators of pieces and of the flint start from the character's camp seed, each on a stream of its own, and seeds differ between characters and games. It does not hold "moves no draw of a map run", nor any draw at the camp (there is no work yet). No entry changed.
- Row 9, `simulation-randomness`: its existing test passes.

## Choices

- Camp checks stand in `saved-game.ts` (excepted from the file limit by D-425). `finite` is now exported for the reader. Rejected: a new file of checks; cost if wrong: a move.
- The reader reads item keys of `leaveAtLeast` through the former names (D-549). A gone item is dropped silently, as the slice names no loss. Rejected: ids of today only; cost if wrong: a renamed item loses its number.
- The reader writes an entry only for a character the document had one for, under a number the team keeps; the seed comes from the moment of carrying. Rejected: an entry for every character.
- The reader does not look at the version for the camp: a damaged older document that holds a camp has its readable values carried.
- For a later slice: setting „Zostaw co najmniej” to 0 has to delete the entry, since the load refuses 0.
- Adaptation: `tests/sim/camp-programs.test.mjs:448` asserted version 35 and was not in the *Goal*'s list; I changed the literal to 36. Cause: the requirement raises the version.

## Other places that state what changed

Searched: `SAVED_GAME_VERSION`, "version 35", the lists of what the reader carries.

- Changed: the fixture's comment and both `version` values; `camp-programs.test.mjs:448` (outside *Change*).
- Named only, outside *Change*: `tests/sim/saved-game-pieces.test.mjs:283`, `tests/sim/saved-game-spells.test.mjs:233` and `:669` (slice 3).
- Changed, outside *Change*, sent back by the orchestrator: `foundations/decisions.md:4093` (D-206, "Carried are...").
- Named only: the file table of `guidelines/coding-simulation-module.md` has no row for `camp-state.ts` (it also has none for `numbered-group.ts` or `chest-discard.ts`).
- No repeated code taken over.

## Reach beyond the dispatch

- D-386, D-213 (whole or nearly), D-425, invariant over-limit-game-state: to judge the limits of question 1 and the file-size rule.
- D-1002 to D-1009, binding sentences only: to find sentences the new tests might hold.
- `camp-programs.ts` and its data, `character.ts`, parts of `program-check.ts`, `game.ts`, `carried-team.ts`, tests of the fields and their fixture: code the change uses.
- `change/slice.md`, `.the-way/elements/decisions/template.md` (part).

## Working copies

`.runs/executor-2/` (logs and two edit scripts) under the worktree: removed.

## Unread material

- `tests/sim/saved-game-fixture.mjs`: read the head, the ranges around the assignments, the report and the end of both documents, not the whole 2390 lines; changed by search.
- `src/browser/sim/game.ts`: read lines 1-330, changed at two places found by search.
- `.runs/task-cycles/praca-w-obozie/task.md`: only the range my *Read* names and its neighbours.

## Searches not found or unclear

- The slice's limits of satiety, energy and `leaveAtLeast` against D-386 (question 1).
