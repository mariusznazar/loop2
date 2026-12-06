FAIL 6c1e79cb69eccaee17b852782296b6521d09a4da

# Review — Slice 6 of the task cycle `sciany-drabiny`

Range `c4114aa5..6c1e79cb` (commits `0308d1ec`, `6c1e79cb`); `git rev-parse HEAD` in the task worktree
gave `6c1e79cb69eccaee17b852782296b6521d09a4da`, the head of the dispatch.

## Findings

### Critical

none

### Important

**I-1. The start of an earning loop's map run packing up to the raised height is held by no kept test.**
`src/browser/sim/loop.ts:83` (`backpackCap(character)` in `beginRun`).

What is wrong: the slice replaces the carrying capacity with the backpack's height at four starts —
`send`/„Restart” (`game.ts:355`, `startRun`), the earning loop's start (`loop.ts:83`), a judging
(`judging.ts:84`) and a completion (`trip.ts:122`). Slice 5's tests hold three of them with the item
worn (`tests/sim/trip.test.mjs:801` the send, `:819` the completion, `tests/sim/judging.test.mjs:326`
the judging); no kept test starts an earning loop for a character wearing the item on „Plecy”. No test
that wears `hideCarrier` calls `startLoop`: `tests/sim/loot.test.mjs:338` starts a loop with no item
worn, and the other files that name the item don't start a loop.

Why it matters: the invariant trip-transfer, as the cycle changes it (Foundation entries row 23), says
"At each map-run start equipment is removed from the chest in take-list order up to stock, the
backpack's height (D-64) and entry cap", **Method: test**, its check `tests/sim/trip.test.mjs`. The earning loop's map
run is one of those starts. Task, To do 1: "Wysokość plecaka podniesiona przez przedmiot na „Plecy”
działa wszędzie, gdzie dziś działa pojemność postaci — przy … pakowaniu wyprawy". Today the code is
right (the executor's probe and my reading agree). Nothing in the gate would catch a regression of
that line, and no later review can see it broken (WAY-419).

Evidence: a hand mutation in a worktree of the head. Line 83 of `src/browser/sim/loop.ts` was changed to
`character.traits.carryingCapacity,`. Then each of these passed, exit 0:
`npm test -- tests/sim/loop.test.mjs`, `npm test -- tests/sim/trip.test.mjs`,
`npm test -- tests/sim/traits.test.mjs`, `npm test -- tests/sim/judging.test.mjs`,
`npm test -- tests/sim/gear-state.test.mjs`. The mutation was reverted with `git checkout --` before
the worktree was removed.

Fix: one case beside `tests/sim/trip.test.mjs:801` that does the following:
- a character wears `hideCarrier`, and its take list asks for more than the height;
- it starts an earning loop on a solved map;
- the case asserts that the first map run's backpack holds the carrying capacity plus `ITEMS.hideCarrier.carries.pieces`.

The executor's probe `reports/executor-6-probe-load.mjs:125-133` already builds this state.

Contradiction: no

### Minor

**M-1. `tests/view/gear-editor.test.mjs:139` fails at this head and nothing names it.**
The case "the action „Załóż” takes the items whose row names a place, and no others" passed on the base.
It now fails only because the list of items lacks „Nosidło ze skóry”. The output shows `+ 'Nosidło ze skóry'`,
the same kind of list the executor fixed in `tests/view/gear-rule-panel.test.mjs`. The Goal gives the file to Slice 19c,
but its parenthesis names only the case at `:70` („Puste” lists six places). The risk is that Slice 19c's section,
copied from the plan, names only `:70`. Then `:139` stays red until the full gate.
Evidence: `npm test -- tests/view/gear-editor.test.mjs`, exit 1, 9 passed and 2 failed (`:70`, `:139`).
The executor's report says the same, so the orchestrator should pass `:139` on to Slice 19c.

**M-2. The load checks the combat result's backpack against the run's height, not the height of the result's own gear.**
`src/browser/sim/saved-game.ts:1580` passes `backpackCap(character)` for the run's current gear.
`combatResult` (`:1204-1205`) then checks the result's backpack against that.

The result carries its own `gear`, the gear at the fight. Because of that, the load now admits a document
no function of the game makes: a result holding 16 to 20 pieces with `result.gear.back` empty, beside a run
that wears the item. The base refused that document, with the cap at 15. The executor names this choice
(Choices, row 3).

It is harmless today: nothing reads the result's backpack back into the state. The readers are
`combat-spells.ts:118`, `game.ts:315`, `judging.ts:35` and `understanding.ts:448`, and they read the outcome,
the creature, the minutes and the health. `backpackCap({ traits: character.traits, gear: held })`, with
`held` read before the backpack, would make the check exact.

Evidence: the probe case "worn run, result backpack 20, result gear back empty" is accepted. See
`reports/review-6-probe-boundary.mjs` and `reports/review-6-probe-boundary-output.txt`.

## Declined to judge

- `src/browser/view/maps-screen.tsx:262` feeds the line „Wejdzie” (`:333`, via `entersLine`) and the warning (`:264`) from `character.traits.carryingCapacity`. So a wearer's card shows „Wejdzie: jagoda 15” while the send packs 20. The Goal gives "the views that pass the capacity to the warning of a cut trip plan" to Slice 21, and the file is outside this slice's *Change*. Both uses read the same variable `capacity`, so the orchestrator should make sure Slice 21's section covers „Wejdzie” too, not the warning alone. The same holds for `run-header.tsx:75` and `end-window.tsx:112`.
- `SAVED_GAME_VERSION` stays 18 (`saved-game.ts:127`), although `Gear` gains the slot `back` and `Backpack` gains the item `hideCarrier`. `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem", requires the raise. The plan gives `tests/sim/saved-game.test.mjs`, where the version and its document go together, to Slice 7. I did not read Slice 7's section. The review of the whole change has to confirm that the raise lands; without it, a version-18 save on the server would be refused as `shape` ("Zapis był uszkodzony…") rather than as `version`.
- The load's three height checks (`saved-game.ts:1494`, `:1580`, `:1630`) are held by no passing kept test at this head: `tests/sim/saved-game.test.mjs` fails, as announced. The executor leaves the cases of the raised height to Slice 7. My probe shows the checks act right; whether Slice 7 adds kept cases for them is for that slice's review.
- The load reads a run character's counted backpack (`saved-game.ts:1490`) with no check against the height. The base reads it the same way, and this slice does not touch it. The probe line "carrier in backpack, 16 counted in backpack" is accepted on that ground. It is outside the task.
- The tests that fail with a `TypeError` in `backpackCap` or `worn.js` from hand-built gears without `back` are announced for Slices 8, 9, 10, 19, 19b and 29. I confirmed the cause only for `tests/sim/gear-wear.test.mjs:249` (`Cannot read properties of undefined (reading 'carries')` at `backpackCap`). Which slice names which file is not in my dispatch.
- `tests/view/program-editor.test.mjs` fails 2 of 66 (`:859`, `:1159`). The executor reads these as failures of the base too. I did not run the base, so that claim is unverified.

## Checks run

All checks ran in a worktree of `6c1e79cb` at `.runs/review-6/head`, with `.the-way` initialized at
`0e88493bb5d2ccc316b49d25033cb8b2d460988d` (the pin) and `npm ci` (exit 0). They ran from 21:20:42 to 21:22:31.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/traits.test.mjs` | 0 |
| `npm test -- tests/sim/data.test.mjs` | 0 |
| `npm test -- tests/sim/gear-state.test.mjs` | 0 |
| `npm test -- tests/sim/trip.test.mjs` | 0 |
| `npm test -- tests/sim/loot.test.mjs` | 0 |
| `npm test -- tests/sim/judging.test.mjs` | 0 |
| `npm test -- tests/sim/gather.test.mjs` | 0 |
| `npm test -- tests/sim/loop.test.mjs` | 0 |
| `npm test -- tests/sim/gear-condition.test.mjs` | 0 |
| `npm test -- tests/view/gear-rule-panel.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/balance/engine.test.mjs` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/invariants/test_icon_credits.py` | 0 |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (changed by the slice) | 0 |
| `npm test -- tests/sim/gear-wear.test.mjs` (changed by the slice) | 1: 17 passed, 1 failed (`:249`, hand-built gear, announced) |
| `npm test -- tests/view/program-editor.test.mjs` (changed by the slice) | 1: 64 passed, 2 failed (`:859`, `:1159`, see Declined) |
| `npm test -- tests/sim/saved-game.test.mjs` | 1: 36 passed, 29 failed, announced for Slice 7 |
| `npm test -- tests/view/gear-editor.test.mjs` | 1: 9 passed, 2 failed (`:70` announced for Slice 19c; `:139`, M-1) |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 10 errors, the same 10 quotations the executor lists (`progression.test.mjs:577`, `:604`; `data.test.mjs:460`; `pieces-transfer.test.mjs:466`; `saved-game.test.mjs:5002`; `end-window.test.mjs:634`; `maps-screen.test.mjs:976`; `run-header.test.mjs:383`; `trip.test.mjs:157`, `:158`); none is in a file this slice changed |
| Hand mutation of `loop.ts:83` (I-1), then the five test files named there | 0 each, so the mutation survives |
| `node probe-boundary.mjs` (kept as `reports/review-6-probe-boundary.mjs`, output in `reports/review-6-probe-boundary-output.txt`) | 0; 18 verdicts as expected, 1 informational line (see below) |

The probe tests the trust boundary with crafted saved documents built from states the game makes: a
wolf fight resolved and its death settled with `settleDeath`, with the item worn and with nothing worn.
- Accepted: the states as made; a result backpack of 15 for a bare run; a result backpack of 20 for a wearer; a result of 20 with the result's own `back` empty beside a wearer (M-2); a run with the carrier in the backpack and 15 entered.
- Refused as `shape`, with no exception: a result of 16 for a bare run and of 21 for a wearer; a run gear with no key `back`; `back` set to `"__proto__"`, `"toString"`, `"leatherTunic"` or `5`; a club piece or a "piece" of the carrier in `gearPieces.back`; a team character's gear with no key `back`; a bandage on the team character's `back`; `enteredWith` of 16 with the carrier only in the backpack.
- The line marked `FAIL` in the output is no failed check. It records that 16 counted berries in a bare run character's backpack load; the base does the same (see Declined).

Not run:
- the full gate, which the dispatch excludes;
- StrykerJS (`guidelines/testing.md`, "Mutation testing"): its dry run needs the `tests/sim/*.test.mjs` it lists to pass, and several fail at this head as announced (`saved-game`, `gear-wear`, `hatchet-gathering`, `pieces-transfer`, `gear-combat-wear`, `saved-game-pieces`). The hand mutation of I-1 stands in for it, for the one line no test of Slice 5 reaches;
- a walk through the running product (see below);
- the base, which I did not build.

No command ran longer than 15 minutes.

## The executor's own-work check and walk

- Own-work check: the requirement it names, the load at the raised height and the starts no test of Slice 5 reaches, is where the slice is weakest. Its probe catches it as a one-off check, but it leaves no kept test, which is I-1.
- Walk: its verdicts agree with the change. Its cases follow from To do 1 and 2, D-121, D-439 and D-459, not from the code. The failing card case is placed outside the slice with a reason. Each unchecked case gives a reason. The range holds no screenshot file (`git diff --stat` shows no image). I did not open the two screenshots on the external repository.

## Against the foundation and the guidelines

- D-64, D-455, D-456, D-479, D-481, D-121 and D-187: the data row, the slot and `backpackCap` say what the entries say.
  - The raise is read only from `gear.back`, never from an item lying in the backpack.
  - The item is counted, so it carries no piece and no wear.
  - The name has no „plecak”.
  - Only the item fits `back`, and `fitsSlot` refuses others at the load.
  - Making it grows toolmaking.
  - It is revealed by a beaten wolf.
- D-439 and D-188: the judging packs by the height (`judging.ts:84`); the views are Slice 21's.
- D-386: no state the game makes is refused. A run's „Plecy” cannot empty once the item is on: it does not wear, „Wyrzuć” takes nothing from the gear, and „Załóż” can only swap it for a second carrier. So checking `enteredWith` against the run's current height never refuses a state the game made.
- D-425: `game.ts` gains no line; `test_function_and_file_size.py` passes.
- `assets/icons/**`: the slice adds no file. `knapsack.svg` came in `39f88cd3`. The row's `iconTitle` "Knapsack icon" agrees with the environment fact `game-icons-knapsack-title`.
- Guidelines `coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-saved-game.md`: nothing else departs from them beyond what is above. No reserved choice is taken.
- Test changes (`guidelines/testing.md`, "Changing an existing test"): each edit adds the new item to a list built from the data, or gives the hand-made character of `traits.test.mjs:120` a gear. Each has its cause on the side of the requirement (D-456, D-479, D-64), and no assertion is weakened. The added `decision:` quotations of D-456 and D-479 stand in their entries; `foundation_check` reports none of them.
- Changed invariant tests: none in the range.

## Reaches beyond the dispatch

- `guidelines/testing.md`, which `AGENTS.md` requires before reviewing tests: lines 1-177 and 250-439.
- `foundations/decisions.md` D-455, whole: it carries the name of the item (Settlements row 6).
- `foundations/part_map.md:34-66`, the trust boundary of `simulation`.
- `src/browser/sim/saved-game.ts:695-805`, `1170-1250`, `1457-1632`, and `run.ts:855-904` (to start a fight in the probe).
- `game.ts:300-389`, `loop.ts:55-114`, `judging.ts:55-114`, `maps-screen.tsx:255-338`: to check the reach of the change.
- `scripts/test.py`, to see that `npm test` takes one file.
- `src/browser/view/credits.ts` and `foundations/environment_facts.md` (grep `knapsack`), and `git log -- assets/icons/knapsack.svg`: the icon's origin.
- The Slice 5 tests at `traits.test.mjs:118-175`, `trip.test.mjs:764-830` (by their titles), `judging.test.mjs:326`, `loot.test.mjs:170-340` (by their titles), `gear-editor.test.mjs:139-175`: to judge which paths hold the height.
- The executor's probe `reports/executor-6-probe-load.mjs`.

## Working copies

- `.runs/review-6/head`: a worktree of `6c1e79cb`, with `.the-way` cloned at the pin and `npm ci`. Its built `dist/browser/sim/saved-game.js` was patched for a moment to trace a refusal, then restored. Its `src/browser/sim/loop.ts` was mutated for I-1, then restored. Removed with `git worktree remove --force` (exit 0), then `git worktree prune`.
- `.runs/review-6/`: the probe, a debug script, the test logs and a copy of a built file. Removed whole (`rm -rf` by full path, exit 0).
- Kept beside this report: `review-6-probe-boundary.mjs`, the probe's input and command (it imports from a head worktree at `.runs/review-6/head`, as its header says), and `review-6-probe-boundary-output.txt`.

No file went into the session's scratch directory or the system's temporary directory.

## Unread material

- `guidelines/testing.md:178-249`, the rest of the table of trust boundaries: I read its row for `saved-game.ts`, in lines 176 to 177.
- `.claude/skills/loop2-play/SKILL.md`: not read, since I did not walk the product.
- `.runs/task-cycles/sciany-drabiny/task.md` and `plan.md`: I read only the passages the dispatch carries, as the dispatch requires.
- The Slice 5 test files I named above: I read them in part, not whole.
- The rest of the dispatch's *Read* I read whole: the foundation entries D-64, D-187, D-456, D-458, D-469, D-459, D-179, D-480, D-188, D-439, D-206, D-386, D-425, D-121, D-455, D-479 and D-481, the invariants trip-transfer, save-version and function-and-file-size, the part map's simulation section, and the guideline files `coding.md`, `coding-simulation-module.md`, `coding-content-data.md` and `coding-saved-game.md`.

## Searches not found or unclear

- I found no kept test that starts an earning loop for a character wearing `hideCarrier` (I-1). I searched `tests/` for `hideCarrier`, `"back"`, `carries?.` and `carries.pieces`, and checked the `startLoop` callers among the files that matched.
- Which later slice raises `SAVED_GAME_VERSION`, and whether Slice 19c's section names `gear-editor.test.mjs:139`, is not in my dispatch.
- My first probe of a fight on `forestDeep` with an empty program got no fight: the character died of cold at minute 217. I started the fight by hand instead, as `run.ts:891-901` does, then settled the death with `settleDeath`. A first, unsettled death was refused at `deathSettlement`, because the state was not one the game makes. That was a fault of the probe, not of the change.
