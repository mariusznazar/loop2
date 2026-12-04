PASS a4624e039f87ac08e0f72b92f0320ca9b9cd7b60

# Review: the return step, task pierwsze-narzedzie

- **Range:** `5d87665b28be2cdff29c68d95dab3c401b1e5071..a4624e039f87ac08e0f72b92f0320ca9b9cd7b60` (3 commits: `b635b77f`, `7af62f8e`, `a4624e03`); `git rev-parse HEAD` in the worktree is the head given.
- **What changed:** *Verification* of D-23, D-121, D-145, D-374, D-379, D-380, D-387, D-456, D-457, D-458, D-469, D-471 in `foundations/decisions.md`; lines `decision:`, two test names and two comments in ten test files. No product code, no binding sentence, no expectation, input or assertion of a test.
- **Blocking findings:** 0. **Minor:** 3. **Out of scope:** 0.

## How the review was made

The step's one risk is a clause `tests:` that claims more than the tests hold, or a pair of examples dropped for a part no test then holds (WAY-419). For every part the step moved from a pair into a clause `tests:` I found the case that holds it and read its assertions:

| Entry | Part moved from the pair to `tests:` | Case that holds it |
|---|---|---|
| D-387 | 6 min with a hatchet of 4; the third pocket; editor time; „Obchód — Patyk” and another resource unchanged; lowest end of the interval ≥ 1 | `tests/sim/hatchet-gathering.test.mjs:98`, `:195`, `:156`, `:136`; `tests/view/hatchet-time.test.mjs:46`, `:65` |
| D-145 | a miss, a hit and an empty tile each taking a use; the third pocket; break at the last use, gone from the pocket; wear and break through completion, „Zakończ”, „Restart”, next run, loop merge | `hatchet-gathering.test.mjs:195`, `:236`, `:252`, `:262`, `:277`, `:392`, `:424`, `:460`, `:477` |
| D-374 | a hatchet whose minutes reach the gathering's lasting one minute, in game and editor | `hatchet-gathering.test.mjs:108`; `hatchet-time.test.mjs:57`; branches: `tests/sim/skills.test.mjs:295` |
| D-23 | the first pocket serving though a later one shortens more; the next pocket where the first holds none | `hatchet-gathering.test.mjs:164` (pocket1 2 min, pocket2 6 min → 8; pocket1 emptied → 4) |
| D-121 | the first gathered stone bringing the hatchet, data and minute | `tests/sim/data.test.mjs:1454`; `tests/sim/discovery.test.mjs:524` |
| D-456 | fits the pockets and no other slot; a target of „Załóż”, of no strike | `tests/sim/gear-state.test.mjs:80`; `data.test.mjs:1218`; `tests/sim/hatchet.test.mjs:94` |
| D-457 | the end of a gathering leaving the backpack's hatchet and the pockets as they were | `hatchet-gathering.test.mjs:302` |
| D-458 | „już założone: toporek” also with every pocket taken, rule passed over; „kieszenie pełne”; „brakuje 1 × toporek”; second hatchet on the screen Postać; bandages filling pockets one by one | `tests/sim/gear-wear.test.mjs:251`, `:391`, `:448`, `:170`; `tests/sim/gear-combat-wear.test.mjs:215`; `tests/sim/gear-acts.test.mjs:96` |
| D-380 | „Ucisk”: „zdrowie pełne” before „kieszenie pełne” and „brakuje 1 × opatrunek”; „Załóż — Toporek” reasons | `tests/sim/pressure.test.mjs:223`; `gear-wear.test.mjs:251`; `gear-combat-wear.test.mjs:215` |
| D-469 | the hatchet kept piece by piece; the numbers of a tool; the load refusing a hatchet with another kind's numbers | `tests/sim/pieces.test.mjs:63`; `hatchet.test.mjs:54`; `tests/sim/saved-game-pieces.test.mjs:852` |
| D-471 | a hatchet's numbers drawn from chance and maker level; one use more at the piece and break; load at the edges of a tool's numbers; uses carried into the next run and through the merge | `hatchet.test.mjs:119`, `:144`; `hatchet-gathering.test.mjs:262`, `:392`, `:460`; `saved-game-pieces.test.mjs` (cases named in `guidelines/testing.md`, row `saved-game.ts`) |

Each pair the step kept or wrote covers what no test holds: D-387 (chance and pieces with a hatchet), D-456 (strike and shield beside a hatchet), D-457 (minutes with a spare in the backpack), D-23 and D-471 (which of two hatchets of different wear a gathering takes and wears), D-379 („Sprawne ręce” on the hatchet; no case reads the hatchet's making time with the branch: grep of `tests/` for „Sprawne ręce”). Every part a removed pair example held is now held by a case above or by the remaining pair, with one exception noted as Minor 1.

Every one of the 20 added lines `decision:` quotes its decision word for word (script check, below). No foundation entry changed in a binding sentence, so the binding text and the code still agree as the earlier reviews left them.

## Findings

### Critical

none

### Important

none

### Minor

1. **`foundations/decisions.md:13536` (D-456 *Verification*) — the example „„Załóż — Toporek” putting a hatchet into a pocket” was dropped, and no test puts a hatchet in with the action.** The base pair of D-456 had it under complies. The new clause `tests:` holds the hatchet's place in the data and „Załóż” among its targets (`hatchet.test.mjs:97`), and D-458 holds the effect of the action for the bandage (`gear-wear.test.mjs:170`) and for clubs in the main hand. No case runs „Załóż — Toporek” to its end and reads the hatchet's piece in the pocket. The only cases that run it to its end are refusals (`gear-wear.test.mjs:448`); the screen Postać case (`gear-acts.test.mjs:96`) goes through `putOnPiece`, not through the action. The behaviour is correct today. My probe puts a hatchet of 5 min / 31 uses / wear 3 from the backpack into pocket 2 past a bandage in pocket 1. The piece and its wear move, and the backpack's count and pieces empty: `reports/review-return-probe-equip-hatchet.mjs`, output `.out`, exit 0. I grade this Minor, not Important under WAY-419: every part of the binding sentences still has a test. „Fits a pocket” is held by the data cases, and the piece-to-pocket move is a combination of D-458 parts each tested on another item. A later change that breaks the move of a piece-kept item into a pocket would still pass every test, though. A case beside `gear-wear.test.mjs:170` would close it.

2. **Lines `decision:` that quote a whole sentence on cases that hold only part of it.** `tests/sim/data.test.mjs:1221` and `tests/sim/gear-state.test.mjs:83` quote all of D-456's hatchet sentence, including „it leaves the strike, the weapon of the main hand and the shield of the second hand as they are without it”. Those cases check only which slots items fit, and D-456's *Verification* says no test holds the strike and the shield beside a hatchet. Likewise `hatchet-gathering.test.mjs:157` and `hatchet-time.test.mjs:66` quote the whole D-387 sentence, including „its chance, the pieces it brings and the effects of „Wprawne oko” and „Pełna garść” stay as they are”. Those cases check minutes only, and D-387's *Verification* leaves that part to a pair. A reader searching the tests by sentence would take the strike, shield and chance parts as covered. The *Verification* fields say the truth, so the risk is limited to that reading. Quoting the fragment each case holds would remove it, as `hatchet-gathering.test.mjs:99` already does.

3. **`foundations/decisions.md:7301` (D-145 *Verification*) — „„Zakończ” and „Restart” into the next map run” claims a little more than the case checks for „Restart”.** `hatchet-gathering.test.mjs:420` reads the wear on the team's character after `restart(after)` (`ala(restarted)`), not on the character of the map run that `restart` starts (`src/browser/sim/game.ts:603` starts a new run from the team). The next run's wear is checked only after „Zakończ” and a send (`:414`). Both paths call `startRun`, so the risk is small. Either the clause or one assertion on `restarted.run.character.gearPieces.pocket1.wear` would make them agree.

## Declined to judge

- The header of `tests/sim/hatchet-gathering.test.mjs:6` naming „D-387 (rows 1 and 16)”, rows of the task document, outside the foundation (`guidelines/testing.md`, "Where the expected value comes from": a test's comment points to no document outside the foundation). The header predates this range; it is no part of the return step.
- The unwrapped long lines of D-23's *Verification* (`foundations/decisions.md:8572`, `:8576`) and D-145's (`:7297`–`:7304`): formatting only; `foundation_check.py` passes.
- The return report's „Problems as observed” (a tool serving another verb would shorten and not wear; the load refusing a document at an unsettled death or an untaken loop end): product behaviour outside this range, which the step only reports.

## Checks

| Command (from the worktree's root) | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` | 0 | `a4624e039f87…`, the head given |
| `git diff 5d87665b..a4624e03` / `git log` (whole, and word diff of `foundations/`) | 0 | read in full |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| a one-off script: each added `// decision: D-n "…"` line of the range's diff checked for a word-for-word match in its entry at head | 0 | 20 checked, 0 not found |
| `npm test -- tests/sim/hatchet-gathering.test.mjs` | 0 | 15/15 |
| `npm test -- tests/sim/data.test.mjs` | 0 | 63/63 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the ten changed test files | 0 | all formatted |
| probe `review-return-probe-equip-hatchet.mjs` (on the built `dist/`; `src/` unchanged in the range) | 0 | hatchet piece moves from the backpack into pocket 2 with its numbers and wear (Minor 1) |
| manual: each clause `tests:` written by the step read against the assertions of the cases listed in the table above | — | each claim held, except the narrow overstatement in Minor 3 |

Not run: the whole suite (the cycle's own run; this computer is low on memory); the other eight changed test files (only comment lines, which the formatter check covered; the author ran each); the mutation tool (no file of `simulation` changed); `check_instructions.py` (no instruction file changed).

## Reaches beyond the dispatch

- D-469 (read whole, `foundations/decisions.md:13723`), D-470 and D-481 (read whole while reading the neighbours), D-377 and D-378 (read in passing beside D-374): the step changed D-469's *Verification*, and the handoff did not list D-469 among the entries to read whole, so I read it to check that change.
- The invariant `action-duration-minimum` in `foundations/invariants.md:968`: D-374's *Verification* names it.
- `tests/sim/pressure.test.mjs`, `gear-acts.test.mjs`, `gear-wear.test.mjs`, `gear-combat-wear.test.mjs`, `gear-state.test.mjs`, `pieces.test.mjs`, `catalog-loot-weapons.test.mjs`, `data.test.mjs`, `discovery.test.mjs`, `program-editor.test.mjs`, `tests/view/icons.test.mjs` in ranges, and `hatchet.test.mjs`, `hatchet-gathering.test.mjs`, `hatchet-time.test.mjs` whole: to check each clause `tests:` against its cases.
- `src/browser/sim/game.ts:603` (`restart`) and `src/browser/sim/types.ts` (the holders of pieces): for Minor 3 and for the probe.

## Working copies

- `.runs/review-return/` in the task's worktree: the probe, a quote-check script, test and check outputs. Removed with `rm -rf` on its full path; `.runs/` no longer lists it.
- Kept beside this report: `review-return-probe-equip-hatchet.mjs` and `review-return-probe-equip-hatchet.out`. The probe imports `../../dist/…` and `../../tests/sim/program-fixture.mjs`, so to run it, copy it to `.runs/<name>/` of the worktree and run `node` on it after a build.
- No worktree, clone, browser or screenshot.

## Unread material

- D-311 (`foundations/decisions.md:11428`) and D-340 (`:12230`): not read whole; the step changed neither, and the return report says both stand as slice 10 left them. I confirmed in the diff that neither is touched.
- D-145 and D-380: their binding sentences, their whole *Verification* and their *Rationale* read; their *Rejected* not read. Neither was changed by this step.
- D-387: binding sentences and *Verification* read; *Rationale* read in the diff context; *Rejected* not read.
- D-23 and D-121: binding sentences and *Verification* read; *Rationale* and *Rejected* not read. Neither binding sentence was changed by this step.
- Read whole: D-374, D-379, D-456, D-457, D-458, D-467, D-469, D-471, `guidelines/testing.md`, `guidelines/coding.md`, the return report.

## Searches not found or unclear

- A case that runs „Załóż — Toporek” to its end with a hatchet in the backpack and an empty pocket: searched `tests/` for `EQUIP_HATCHET`, `gearPieces.pocket` and `stoneHatchet`; none found (Minor 1).
- A case reading the hatchet's making time with „Sprawne ręce”: searched `tests/` for „Sprawne ręce”; none, which agrees with D-379's *Verification*.
