# Report — executor of slice 20

**Status:** done with concerns. The concerns: D-1098 and D-477 now say something else than the instrument does (the cook's first lantern is given); `balance/stock.mjs` changed though the *Change* does not name it.

## Commits and files

`edb20cf11` — feat: :sparkles: measure the cook with a lantern and show the fed in the trace (base 7d4c31e8b)

| File | +/- |
|---|---|
| `balance/craftwork.mjs` | 43/17 |
| `balance/character.mjs` | 40/18 |
| `balance/counted-programs.mjs` | 7/2 |
| `balance/stock.mjs` (outside the *Change*) | 40/14 |
| `balance/trace.mjs` | 15/3 |
| `tests/balance/craftwork.test.mjs` | 153/27 |
| `tests/balance/trace.test.mjs` | 45/0 |

Not changed, though the *Change* names them: `tests/balance/craftsman-start.test.mjs` and `tests/balance/measured-archetype.test.mjs` (neither holds the set of measured archetypes; the cook's stock cases stand in `craftwork.test.mjs`), and `guidelines/coding-balance-instrument.md` (no new file of the kind, no new rule).

## What was made

- `existsOnMap`: the archetype a new account starts with is always met, so the lantern no longer throws.
- `givenTo`: a stone only to an archetype whose skills grow `flintCampfire`; any other gets its `firstTool`, so the cook gets one lantern and the mage nothing. The craftsman is unchanged.
- The given lantern is a piece (`withGiven`). A list asks the stock for no first lantern; a second one is opened into 6 sticks and 2 fiber and made from the stock.
- `charactersOf`: a map measured with the cook alone is no source for another archetype.
- Trace: `fed=S/S fedStreak=N` in each line of a map with those fed, and `FED <who> <item>` / `HUNGRY <who>` lines.

## Divergence from the decisions, for the return step

- **D-1098** says the instrument makes the cook's lantern from what the maps before gave, and its *violates* names „a lantern put into the stock with its ingredients missing”. As the handoff asks, the instrument now gives the first lantern as the game does (`first-tools.ts`, `firstTool: "lantern"`) and makes only further ones from the stock. The *Decision*, *Rationale* ("The player's mage makes the lantern for the cook") and *Verification* need the change.
- **D-477** *Rationale*: „The one stone for the flint that D-438 gives a craftsman ... is the only thing given so”. The cook's first lantern is now given too.
- Cost if the handoff's reading is wrong: the cook is measured one lantern (6 sticks, 2 fiber) richer than D-1098 says. The way back is the `firstTool` branch of `givenTo`.

## Checks (command -> exit code)

- Written first, `node --test --test-concurrency=2 tests/balance/craftwork.test.mjs tests/balance/craftsman-start.test.mjs tests/balance/measured-archetype.test.mjs` before the code -> failing, 6 of 55 on their assertions or on `no map of the data meets the archetype elementalMage`. The cases of the measured set and of the cook's practice passed already (slice 19 and `charactersOf`). The stock-run case was rewritten several times while the code was in place (its program could not complete a map run); that the lantern decides it was checked with a probe: the same run without the given lantern ends incomplete.
- `tests/balance/trace.test.mjs` with the new case before the code -> 1 of 6 failing (no `fed=` in the line).
- On the final code: `npm run build` -> 0; `craftwork`, `craftsman-start`, `measured-archetype`, `trace`, `agreement`, `engine`, `progression-archetype` -> 108/108.
- `python -B -m unittest` of `test_balance_instrument_repeatability` and `test_balance_instrument_file_writes` (`PYTHONPATH=tests/invariants`) -> 0, 5 tests.
- `tests.quality.test_function_and_file_size` (heavy queue) -> 0.
- Heavy queue, `cli`, `extraction-stock`, `fingerprint`, `lines`, `ore-mark`, `overlay`, `pieces`, `progression-character`, `progression-feed`, `progression`, `quick-progression`, `threads`, `dishes-unmeasured`, `map-watch` -> 227/227. It ran before a one-line header comment of `character.mjs` and the removal of one unused test import. **`extraction-stock.test.mjs`, announced as left failing until slice 25, passes.**
- `check_instructions.py` -> 0 errors. `eslint` and `prettier --check` on `balance` and `tests/balance` -> 0.
- `foundation_check.py` -> 1, two errors: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83` (D-466). Neither file nor `foundations/` is touched by this slice; slice 19 reported the same. Not run on a base copy.
- Not run: `tests/quality` as a whole, the full gate, the other balance, sim and view test files.

## Own-work check

Requirement most likely unmet: a map of the cook gives nothing to the mage or the craftsman, the practice included. Check: the case comparing `takenBefore` with and without `forestCrossroads` in the ladder, for every other map and both archetypes. Before the change it failed (`forestGlade` for the craftsman); now it passes.

## Walk

No behaviour a user sees in the running product changes: the diff is the balance instrument and its tests. The trace was read in its test.

## Choices

- Who gets a stone: read from the skills (`skillsGrowing("flintCampfire")`), rejected: a list of archetype names.
- Stock runs: the given lantern comes back from a run, so it leaves the chest at the run's end, and each run gets a fresh one, as each gets a fresh stone. Rejected: keeping it in the stock, which would add one per run. Cost if wrong: the cook's stock runs never wear a lantern out; where a real lantern is carried, the last one of the chest is removed.
- `counted-programs.mjs` names `"cook"` as a constant, as D-982 does. Rejected: a rule from the data, which has no mark for it.
- Tests removed, cause in the requirement: „no reference program of the craftsman asks the stock for a lantern” (its reason was that no map meets the mage; the mage is now always met). „the maps of the game are measured with the mage and the craftsman” is replaced by the case with the cook on `forestDeep` and `forestCrossroads`.

## Reach beyond the dispatch

`src/browser/sim/` (`first-tools.ts`, `fed.ts`, `fed-people.ts`, archetypes, `program.ts`, `game.ts` `end`, parts of `maps.ts`), `balance/stock.mjs`, `extraction-stock.mjs` and parts of `progression.mjs`: to see how a given thing flows through a run and what the game shows of those fed. Slice 19's report, its first lines: to see what the map already carries.

## Working copies

`.runs/executor-20/` (edit scripts and probes), removed.

## Other places that state what changed

Searched with `rg -U` for: one stone / stone for a flint, „not measure with”, „meets the mage/archetype”, „trace of one map run”, and their Polish forms.

- Changed: headers and comments of `craftwork.mjs`, `character.mjs`, `stock.mjs`, `counted-programs.mjs`, `trace.mjs`.
- Named only: `.claude/skills/loop2-balance/SKILL.md:252` and `:326` and the same lines of `.agents/skills/loop2-balance/SKILL.md` (true for the craftsman, silent on the cook's lantern; task item 15 asks the skill to speak of it); `balance/progression.mjs:36` and `:292` (stone only; the file is not to be touched); `foundations/decisions.md` D-1098 and D-477 (above).
- Named only, not a text: `balance/extraction-stock.mjs` (`extractionSourcesOf`) takes every archetype but the mage, the cook included. A map of the cook that lays ore would supply ore to a craftsman's measurement, against D-982. No map of the cook lays ore today.
- Repeats: none taken over.

## Defects beside the slice

None found beyond the `extraction-stock.mjs` point above.

## Unread material

`foundations/part_map.md`, `invariants.md` and `decisions.md`: the named ranges only. The skill `loop2-balance`, section „What a reference program names”: read from line 263 to about 470 as saved output. `docs/task-cycles/pierwsza-mapa-kucharza/task.md`: the passage in the handoff only. `balance/engine.mjs`: the parts on `archetypeOf`, pieces and `makeState`, not whole.

## Searches not found or unclear

The handoff line on the lantern („as the game now does”) and D-1098 and the plan's *Goal* („the mage makes it”) pull apart; read as: the first one given, further ones made.
