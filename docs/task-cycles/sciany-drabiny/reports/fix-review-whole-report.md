PASS 0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add

# Review of the fix of the Minor findings of the whole-change review — task cycle `sciany-drabiny`

The fix range is `dbefd3ef4d5c7e9e54b9855eb10b4e69100ef213..0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add`,
four commits: `f895b4bc`, `55851c9e`, `be4410e0` and `0ed0dc30`. In the reviewed worktree,
`git rev-parse HEAD` gave `0ed0dc3000e1cb6e549a7b9351c6fb2df07f2add`. The findings file holds only
Minor findings (m-1 to m-8). The fix diff adds no Critical or Important finding.

## Each finding

- **m-1 — fixed.** The fix adds `"trash-can.svg": "Delapouite"` and `"knapsack.svg": "Lorc"` to
  `AUTHORS` (`tests/invariants/test_icon_credits.py:122-123`). They match `src/browser/view/credits.ts`
  and the environment facts. The comment „Authors of the current icon files” is true again.
  `npm test -- tests/invariants/test_icon_credits.py` exits 0. The fix report shows the test failing
  under a wrong author.
- **m-2 — fixed.** `combatResult` (`src/browser/sim/saved-game.ts:1206-1211`) now reads the result's
  gear first. It bounds the result's backpack and pieces by
  `backpackCap({ traits, gear: held })`, with the traits of the map run's character
  (`lastCombat` gets `character.traits` at `:1584`). Two new tests hold this from both sides:
  - a crafted entry in which the result's „Plecy” is empty and it holds 20 pieces while the run
    wears the carrier, which is refused;
  - an edge in which the result wears the carrier while the run does not, which loads.

  My mutation, making the result's height count the carrier whatever its gear holds, fails the
  crafted test (exit 1, 1 of 68).
  `guidelines/coding-saved-game.md` (the sentence about line 128) now says the result's height comes
  from the run character's traits and the result's own gear, so the guideline still matches the
  code.
- **m-3 — fixed.** For each `NOT_A_GEAR` entry that names „Plecy”, a new loop
  (`tests/sim/saved-game.test.mjs`, after the `GEAR_PLACES_OF` loop) applies it to the map run's
  gear after `nothingOnBack`. Nothing is on „Plecy” there and the backpack is at 15, so the slot
  refusal of `gear()` is the only refusal. I read the setup; the fix report's mutation shows these
  cases are the ones that catch a skipped slot check.
- **m-4 — fixed.** `CRAFTED` gains entries for `hideCarrier` in the chest, in the map run's backpack
  and in a combat result's backpack, and for `drop` in `minutesByAction`: missing, below 0,
  fractional, text, none, beyond the safe integers, and summing to less. The test passes, 68 tests.
- **m-5 — fixed.** The new test „a map run whose character wears „nosidło ze skóry” with a backpack
  above 15 pieces loads back” checks two states:
  - a `send` with the carrier worn, which takes in 20 pieces;
  - a run whose program puts the carrier on in the run with „Załóż” and then gathers berries, saved
    and loaded every minute, with a precondition that the backpack went above 15 and that „Plecy”
    holds the carrier.

  The map run itself is made by the game's functions; only the team's starting gear and chest are
  set by hand. The fix report says so, and gives the reason: no game function sets gear outside a
  map run.
- **m-6 — fixed.** D-188's *Verification* (`foundations/decisions.md`, about lines 9515-9523) now
  counts among the tested parts the height read on the card and beside „Restart”. It leaves only
  the role of the line to an agent's comparison. Each of the three tests that hold the height
  (`tests/view/run-header.test.mjs`, `end-window.test.mjs`, `maps-screen.test.mjs`) now carries a
  `decision: D-188` line quoting a binding sentence of D-188. `foundation_check.py` exits 0. The
  binding sentences are unchanged.
- **m-7 — contested by the fix; I accept the contest, so it stays an open note, not a defect to
  fix.** As the finding itself said, To do 5 asks for a program „z opatrunkami i tłukiem”, and
  removing the bandages would depart from the task's text. It goes to the request's list for the
  human (Q-26).
- **m-8 — fixed.** The renames:
  - In `src/browser/sim/trip.ts`, the parameter `capacity` of `sendTake`, `takeTrip` and
    `tripEntryCut` is now `height`, and the doc of `sendTake` follows.
  - In `src/browser/view/trip-lines.ts`, `tripWarning` and `entersLine` follow, and so does the
    local of `CharacterRow` in `src/browser/view/maps-screen.tsx`.
  - `combatResult` and `lastCombat` now take `traits`, a name true of what they take after m-2.

  A search of the three renamed files finds no `capacity` left. The fix report names one more place,
  outside the finding: `pieceList(value, capacity)` (`src/browser/sim/saved-game.ts:771`), a generic
  bound whose two callers now pass a height. It is a Minor note, outside this review's bound, and it
  reopens nothing.

## The fix diff

The diff changes behaviour in one place, the load's bound on a combat result.

- It is stricter where the result's „Plecy” is empty and the run's is not.
- It is looser where the result wears the carrier and the run does not.

The game makes neither state, since no combat turn changes „Plecy”, so the change admits or refuses
only crafted documents, and the result is a record of the last fight. The test that loads states
the game made (m-5) and the test of the current version's document both pass. I found no code that
passes a test without meeting its requirement, and no test weakened. The renames are mechanical, and
the type check passes.

## Checks run

| Command | Where | Exit |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | 0 error, 0 warn, 120 info (exit code not captured; the pipe kept only the summary) |
| `npm test --` each of `tests/sim/saved-game.test.mjs` (68), `tests/sim/trip.test.mjs` (27), `tests/sim/judging.test.mjs` (21), `tests/view/trip.test.mjs` (8), `tests/view/run-header.test.mjs` (25), `tests/view/end-window.test.mjs` (15), `tests/view/maps-screen.test.mjs` (54) | worktree of `0ed0dc30` | 0 each |
| `npm test --` each of `tests/invariants/test_icon_credits.py`, `tests/invariants/test_simulation_type_check.py`, `tests/quality/test_function_and_file_size.py` | worktree of `0ed0dc30` | 0 each |
| Mutation: at `src/browser/sim/saved-game.ts:1207` the height computed as if the result wore the carrier, then `npm test -- tests/sim/saved-game.test.mjs`, then the file restored with `git checkout` | worktree of `0ed0dc30` | 1 (1 of 68 failed, as expected); restored |

Not run, by the handoff's limits: the full gate.

## Working copies

- `.runs/review-whole/head`: a worktree of `0ed0dc30`
  with `.the-way` populated and `npm ci` run. It was removed with `git worktree remove --force`,
  then `git worktree prune`.
- The directory `.runs/review-whole` (test logs) was
  removed whole by its full path. No remainder.
- The reviewed worktree is unchanged; `git status --short` is empty.

## Unread material

- `guidelines/coding-saved-game.md`: only its changed sentence, not the whole file.
- `tests/sim/saved-game.test.mjs`: only the fix's hunks and their helpers by name
  (`nothingOnBack`, `fought`, `NOT_A_GEAR`, `GEAR_PLACES_OF`), not the whole file.
- D-188: only its *Verification*; D-386 and D-64: only the quoted sentences.
- The fix report: read whole. The findings file: read whole. `fix.md`: read whole.

## Searches not found or unclear

- I did not repeat the fix report's m-3 mutation (a skipped slot check printing which cases load);
  its claim rests on that report and on my reading of the setup.
- The exit code of `check_instructions.py` was not captured. Its summary line shows 0 errors and 0
  warnings.
