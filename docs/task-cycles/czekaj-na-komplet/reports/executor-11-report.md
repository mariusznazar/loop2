# Report: executor of slice 11

- **Status:** done

## Files and commits

Commit `a44bf54b8` feat(simulation): :sparkles: tell what a waiting loop lacks and who sees to it

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/waited-things.ts` (new) | 179 | 0 |
| `tests/sim/waited-things.test.mjs` (new) | 242 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |

For Slice 17: `waitedThings(state, characterId): WaitedThing[]` with
`{ item, held, needed, makers: { characterId, stands }[], bringers: { characterId, waits }[], hintLeave }`.
The number in the hint is `needed`; "none in the chest" is `held === 0`. "robi sama" is a maker whose
`characterId` is the waiting one. An empty list for a waiting loop means the set is ready.

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/sim/waited-things.test.mjs`, test written first against a function returning `[]` | 1 (7 of 8 failed on assertions; the "nothing is waited for" test passed against the stub) |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/waited-things.test.mjs tests/sim/camp-pick.test.mjs tests/sim/camp-programs.test.mjs`, first run with the code | 1 (2 failed, see below) |
| the same, after correcting the two expectations | 0 (53 of 53) |
| `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx eslint` and `npx prettier --write` on the two new files | 0, unchanged |

- The two failures of the first run were wrong expectations in my own new tests: they expected no
  hint for berries while a character with no camp program (the waiting one among them) stood at the
  camp. Point 7 of the task and D-244 give the hint there, so the expectations changed, not the code.
- `tests/quality/test_guideline_tables.py` was run directly, not through the shared queue the handoff
  asks for `tests/quality` (2 tests, 0.013 s).
- Not run: the full gate and `npm test` (the handoff and method leave them to the cycle).

## Own-work check

- Requirement most likely unmet: the answer is right for a waiting loop that the game itself makes,
  not only for the hand-built states of the tests. Check: a one-off script ran `setProgram`,
  `createCharacter`, `startLoop` with a flint and 6 berries listed and 2 berries in the chest, then
  `waitedThings`. It showed `run: null`, flint `0/1` with nobody and no hint, berry `2/6` with
  `hintLeave: true` (the waiting character has no camp program). As wanted.
- Six mutations of the built module, each caught by the new test file (1 to 5 failing tests):
  dropping `programMayHold`, letting the waiting one be a bringer, asking sticks of a free lighting,
  `<` to `<=` at the hint, any item counted as food of a character with no program, the
  `stands` flag inverted. The build was restored.

## Walk

The slice alters no behaviour a user sees: nothing calls the new function yet. Points 7 and 10 of
the task are left to the walk of Slice 17.

## Other places that state what changed

Searched the files git tracks (without `.the-way`) for `waiting-loop.ts`, `waited-things`,
`unusable-rules.ts`: the only list of simulation files is the table of
`guidelines/coding-simulation-module.md`, which now has the new row.

Repeats, searched for `needsInBackpack` and `loops[...] === undefined` in `src/`; named only, both
outside my *Change*:

- The item a lighting takes, `backpackToolKind(...) ?? ACTIONS[...].needsInBackpack`:
  `src/browser/sim/camp-pick.ts:174-176` (`lightingRefusal`), `src/browser/sim/unusable-rules.ts:59-63`
  (`neededItem`, which also passes the target), and now `takenBy` in
  `src/browser/sim/waited-things.ts`. One exported function could serve all three.
- "The character is at the camp": `atCamp` in `src/browser/view/camp-picture.ts:58-60` and the new
  `atCamp` in `waited-things.ts`. They differ: the view's counts any character with a loop as away
  (also `src/browser/view/character-status.ts:11`), the new one counts a waiting loop as at the camp.
  The plan's Slice 16 changes the picture, and is the place to merge them.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| One boolean `hintLeave` (used by the camp and left below `needed`) | a separate `campUses` flag and the number | the view cannot show the use without the hint; one field to add |
| A rule counts as use or making only as `campProgramFor` cuts it and `programMayHold` allows, whatever its conditions | every rule of the saved program | a hint or a name more or less for a rule the character cannot carry out |
| Bringers are read from the program the loop holds | the program assigned now | a name that lags an edit until the loop is started anew |
| A loop with `run: null` is taken as waiting; the set is `tripKomplet`, not asked for the switch again | `tripMissing` with the set looked up for `needed` | none for loops the game makes |

## Reach beyond the dispatch

- `src/browser/sim/waiting-loop.ts`, `camp-minutes.ts`, `camp-landing.ts`, `camp-state.ts`,
  `unusable-rules.ts`, `tools.ts`, parts of `gear.ts`, `loop.ts`, `understanding.ts`, `program.ts`,
  `data/camp-programs.ts`, `data/items.ts`, `view/camp-picture.ts`, `tests/sim/waiting-loop.test.mjs`
  (its head), `tests/sim/understanding-fixture.mjs`: to learn how "at the camp" is decided, what a
  camp action takes and how to build a state.
- `foundations/decisions.md` D-179 (whole): the rows of the handoff name it.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, as the method asks.
- `.runs/task-cycles/czekaj-na-komplet/task.md` lines 1-120, more than the lines 39-50 the *Read*
  names, and lines of `plan.md` for other slices found by a search for `waited-things`,
  `camp-picture` and `Slice 12` to `17` (to see who takes the function and the picture over).

## Working copies

`.runs/executor-11/` held one-off scripts and a copy of a built file for the mutations; removed.

## Unread material

`src/browser/sim/types.ts:920-972` and `84-175` were read; of `foundations/part_map.md` lines 30-60
were read. Otherwise none.

## Searches not found or unclear

none
