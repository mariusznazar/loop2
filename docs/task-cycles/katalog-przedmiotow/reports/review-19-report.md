FAIL 6c2f645a757bbe2ff3c386cc4d421c10b33839c6

# Review of slice 19 of the task katalog-przedmiotow

Range `d03e8cff..6c2f645a757bbe2ff3c386cc4d421c10b33839c6` (two commits: `899dad70`, the slice; `6c2f645a`, the *Verification* of D-471 corrected on the orchestrator's word). `git rev-parse HEAD` in the worktree is the head given.

Counts: blocking 1 (Important), Minor 5, out of scope 0 findings (5 lines under Declined to judge).

## Findings

### Important

**1. The draw gives the blows of „Mocne wiązanie” to a shield, which D-379 grants to a weapon alone, and a test pins it as a requirement.**

- Place: `src/browser/sim/pieces.ts:157-158` (`if (maker !== null && names.includes("blows")) numbers.blows += bindingBlowsOf(maker, kind);`) and `tests/sim/pieces.test.mjs:437-462`, the case „a maker's level moves each number of clothing and of a shield by its own bonus, and „Mocne wiązanie” adds blows to a bound shield and nothing to bound clothing”, which asserts `blows: targe.blows + 2 * 4 + 2 * 5` for a shield whose row carries `binding: true`.
- What is wrong: D-379 (`foundations/decisions.md:7874-7882`) gives the branch as „„Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands”. The slice adds those blows to every kind whose numbers hold `blows`, a shield included, and its test makes that a requirement of the product. No foundation entry says a shield gets the blows of the binding: neither D-379, nor D-473 (whose *Verification* holds the club alone, „the damage unchanged and nothing else raised”), nor D-469/D-471/D-472, nor the slice's *Goal*. The executor's report names it as its own choice („The blows of a binding go to any kind whose numbers hold `blows`, a shield marked `binding` included”, cost: „A shield marked `binding` would gain blows from „Mocne wiązanie” unwanted”).
- Why it matters: which items a branch of a skill raises is a rule of the game the human settles (D-379 is the human's table of effects). Today no row holds a shield, so nothing is seen; once slice 21 lays a shield and its data mark it for binding (the data test today only holds that the mark stands on a kind kept piece by piece, which a shield is), a character's ranks silently raise the shield's blows, against D-379 — and a later change that follows D-379 has to break this test to do so. `guidelines/testing.md`, *Where the expected value comes from*: „Wymaganie, którego test potrzebuje, a którego fundament jeszcze nie niesie, trafia najpierw do fundamentu, dopiero potem test z niego korzysta.”
- Evidence: the probe `.runs/task-cycles/katalog-przedmiotow/reports/review-19-probe-binding.sh` (run from the worktree root after a build): in a copy of the build, the condition of line 95 of `dist/browser/sim/pieces.js` changed to `ITEMS[item].weapon !== undefined` (the blows of the binding to weapons alone, as D-379 words it) makes `node --test` of a copy of `tests/sim/pieces.test.mjs` fail exactly that case (16 of 17 pass, exit 1).
- Fix, either: (a) give the blows of the binding to a kind whose row holds `weapon` alone, and let the case hold that a bound shield and bound clothing get no blows from the branch (or drop the shield from it); or (b) if the shield should gain them, have the decision recorded first (D-379's effect widened to a shield marked for binding, through `the-way-record-decision`, a human's choice) and keep the test with that decision line.
- Contradiction: yes — D-379 („„Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands”)

### Minor

**2. `SAVED_GAME_VERSION` stays 16 while the type a game state leads to changed.** `src/browser/sim/pieces.ts:24` (`PieceNumbers = Record<PieceNumberName, number>`, now over five names) and `src/browser/sim/data/items.ts:45-46`. `guidelines/coding-saved-game.md`, *Wersja podnoszona razem z kształtem*, says to raise the version „przy każdej zmianie kształtu: typu `GameState` albo typu, do którego prowadzi”. The letter is met only loosely: the type widened, but no document the game can make changes in this slice (no row holds `clothing` or `shield`), and every version-16 document loads as before (the executor's comparison of 400 edited documents, and `tests/sim/saved-game.test.mjs` 61 of 61). The purpose of the rule — an old document never refused for a shape it could not have — is not hurt. Slice 21, which adds rows and so changes the keys of `Backpack`, raises it anyway. Graded Minor: no consequence for a player or the code now.

**3. The type of a piece's numbers names all five numbers, so a reader of a number the piece lacks compiles.** `src/browser/sim/pieces.ts:19-24`. A piece of clothing typed as holding `damage` and `blows` lets `pieceWords` (`src/browser/view/gear-lines.ts:30`) read `undefined` for them without a type error; the comment of the type says so. The executor chose it so that the view compiles unchanged, which the *Goal* requires („No file of `src/browser/view/` changes and the view still compiles”). The consequence lands only once a row of clothing or a shield exists and a chest list shows it (slice 24 gives the words). Named so that the slice that gives the words narrows the type, or reads by `pieceNumberNames`.

**4. A row of a kind kept piece by piece whose `drawn` lacks one of its numbers fails with a bare TypeError, and an extra draw is ignored.** `src/browser/sim/pieces.ts:65-89` (`rowOfKind` checks that one of `weapon`, `clothing`, `shield` is given and that `drawn` exists, not that `drawn` names exactly the kind's numbers) and `:151` (`drawn[name]!`). A data mistake surfaces as „Cannot destructure property 'width' of undefined” at the first making, not as the named fault „pieces: … is not a kind of piece with its draws”; a draw of a number the kind does not carry is silently unused. `tests/sim/data.test.mjs:973-996` holds draws of `damage` and `blows` only, so the rows of slice 21 need that data test changed anyway; the check belongs there or in `rowOfKind`.

**5. The case „a strike aimed at a kind of piece that is no weapon deals no damage, with a piece of it or without” carries no decision line.** `tests/sim/pieces.test.mjs:502-510`. Every other new case names the decision its expected value comes from; this one asserts `null` with no entry named. The behaviour is right (a strike's target is a weapon); the source of the expectation is the decision on the targets of the strike, which the line should name (`guidelines/testing.md`, *Where the expected value comes from*: „skąd ta wartość?”).

**6. The sweep of hostile values covers the pieces of the club alone.** `tests/sim/saved-game-pieces.test.mjs:736-781` („no value a document can hold, at any place of its pieces, throws out of the load”) runs over `documentWithPieces`, which holds clubs only; no case runs it over a piece of clothing or a shield. The load's code is the same function for every kind, and my probe found no throw (below), so the gap is of coverage: a later change that reads a kind's number apart (for example a check of insulation against something) would go unswept. Broader coverage that would be nice.

## Declined to judge

- `guidelines/coding-saved-game.md:127` still says the load checks the numbers of a piece from their least value alone, the wear below „ciosów tego egzemplarza”, and speaks of „Broń trzymana egzemplarzami”; the code now bounds insulation at 100 and compares clothing's wear with its minutes — the orchestrator gave the guideline of the saved game to a later slice.
- The draw of insulation has no upper bound while the load refuses insulation above 100 (D-386: the load admits every state the game makes) — no row holds clothing in this slice, and the orchestrator gave the bound of insulation within 0 to 100 on the rows of clothing to a later slice; a bound on the rows is feasible, since the maker's level is capped by the count of thresholds (`src/browser/sim/skills.ts:43-68`).
- The words of a piece of clothing or a shield (`pieceWords`, `src/browser/view/gear-lines.ts:29-38`) — slice 24, by the slice's *Goal*.
- `tests/sim/combat.test.mjs` (2 cases) and `tests/sim/actions.test.mjs` (1 case) failing — a later slice owns them; I confirmed the combat failure comes from the weapons slice 17 laid in the data (`actual: [ 'stick', 'club', 'stoneKnife', 'spear', 'fangKnife', 'mace' ]`, `expected: [ 'stick', 'club', 'mace' ]` at `tests/sim/combat.test.mjs:524`), not from this slice's `combatDamage`.
- `tests/sim/data.test.mjs:973-996` asserting that every kind kept piece by piece draws exactly `damage` and `blows` — it holds today, and the rows of slice 21 change it.

## What I checked and found right

- The *Goal*'s numbers per kind and their order: `NUMBERED` (`src/browser/sim/pieces.ts:43-50`) gives weapon `damage, blows`, clothing `insulation, minutes`, shield `reduction, blows`; `numbersOf` asks them in that order, one generator step each; weapons draw as before (key order `damage, blows` kept, the binding added to blows only with a maker, as on the base). The *Goal*'s limits: `blows` for a weapon and a shield, `minutes` for clothing.
- The trust boundary, `src/browser/sim/saved-game.ts:717-755`, against the handoff's list: a missing number, an extra number and the numbers of another kind are refused by `fields(read.numbers, names)` (exact own keys); negative, non-integer, beyond the safe integers and text by `integer`; oversized insulation (101) by the new bound; wear at or above the limit by `wearLimit`; a piece in a place it does not fit by `fitsSlot` in `gearPieces` (`:780-781`), generic over kinds; a document of another version by the unchanged version check. Each of these has a case in `tests/sim/saved-game-pieces.test.mjs`, at each of the six places of the clothing and of the shield, except the place it does not fit, which is held generically for the club.
- The tests fail when the behaviour breaks: four mutants of the build, each killed (see Checks).
- The table of trust boundaries of `guidelines/testing.md:176` names the two new refusal cases and the edge case by their exact names, with the refusal list matching the cases' rows.
- The *Verification* of D-471 (commit `6c2f645a`) says what the tests now hold and leaves the counting of worn minutes and of the blows a shield takes as the unheld part, with its examples.
- The executor's walk: no user-visible change — agrees with the change (no row holds `clothing` or `shield`, no view file changed). Its own-work check 2 points at the weakest place (D-386 and the insulation bound).
- The *Goal*'s first case, the club with the numbers of clothing, passes on the base; the executor's report says so and shows it failing against a broken load — the plan's premise was wrong, not the work.
- No reserved choice is taken; no code branch or value is made for a test's input.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 18 of 18 |
| `npm test -- tests/sim/pieces.test.mjs` | 0 | 17 of 17 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 61 of 61 |
| `npm test -- tests/sim/piece-wear.test.mjs` | 0 | 8 of 8 |
| `npm test -- tests/sim/gear-pieces.test.mjs` | 0 | 14 of 14 |
| `npm test -- tests/sim/pieces-run.test.mjs` | 0 | 11 of 11 |
| `npm test -- tests/balance/pieces.test.mjs` | 0 | 10 of 10 |
| `npm run typecheck` | 0 | |
| `npm test -- tests/invariants/test_simulation_randomness.py` | 0 | 6 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm test -- tests/sim/data.test.mjs` | 0 | 61 of 61 |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 of 12 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npx prettier --check` on the seven changed TypeScript and JavaScript files | 0 | |
| `npm test -- tests/sim/combat.test.mjs` | 1 | 18 of 20; the two cases the handoff names, failing on the data of slice 17 (above) |
| Probe: a copy of `tests/sim/saved-game-pieces.test.mjs` with one added case sweeping `HOSTILE_VALUES` and the removal of each key over the 12 pieces of clothing and shields of `documentWithWorn` (72 places), run with `node --test --test-name-pattern PROBE` | 0 | no throw; 984 of 1008 hostile values refused, the 24 accepted being 0 at insulation, reduction and wear; every removal refused |
| Mutant A: the bound `number > most` of the load disabled, on a copy of the build | 1 | killed by „a piece of clothing or a shield with the numbers of another kind, a number outside its range or a wear at its limit is refused whole as shape, at each place” |
| Mutant B: the load's wear compared with `numbers.blows` (the base rule) | 1 | killed by the same case |
| Mutant C: the binding's blows given to weapons alone | 1 | fails „a maker's level moves each number …” — the evidence of finding 1 |
| Mutant D: `combatDamage` without the guard of a non-weapon kind | 1 | killed by „a strike aimed at a kind of piece that is no weapon deals no damage …” |

Not run:

- StrykerJS (`guidelines/testing.md`, *Mutation testing*): its dry run runs every file of `stryker.config.json`'s `tap.testFiles`, among them `tests/sim/combat.test.mjs` and `tests/sim/actions.test.mjs`, which fail at this head (and on the base), so the run cannot start; the computer is also short of memory. The four hand mutants above stand in for it on the slice's new branches; the survivors of the whole files stay unverified.
- The full gate `npm test` — forbidden by the handoff; the instruction-file check, which only the full gate runs, did not run.
- ESLint on the changed files — not run by me; the executor reports exit 0.
- `tests/sim/actions.test.mjs` — not run; the handoff names its known failure.

## Reaches beyond the dispatch

- `foundations/decisions.md:7874-7882`, D-379 (searched by its heading, read the sentences on „Mocne wiązanie”) — to judge whether the blows of the binding belong to a shield; it gives finding 1.
- `src/browser/sim/skills.ts:43-68` (`skillProgress`) and `:128-135` (`bindingBlowsOf`) — whether the maker's level is capped, for the insulation bound, and what the binding reads.
- `src/browser/sim/saved-game.ts:172-270` and `:695-830` — `fields`, `integer`, `count`, `oneOf`, `gear`, `gearPieces`, `agreeGearWithPieces`, to check crafted input at the boundary beyond the diff.
- `stryker.config.json` — whether the mutation tool could run.
- `tests/sim/saved-game-pieces.test.mjs:700-781` — the hostile sweep, for finding 6 and the probe.
- A search of `src/` and `balance/` for readers of `numbers.blows`, `numbers.damage` and `.numbers` — the readers a piece of another kind would reach.

## Working copies

- `.runs/review-19/` held the probe `probe-hostile-worn.test.mjs` and `mut/` (a copy of `dist/` and of five files of `tests/sim/`, for the four mutants); removed whole with `rm -rf` on the full path, and `.runs/` no longer lists it.
- The input and command of the probe that shows finding 1 stay in `.runs/task-cycles/katalog-przedmiotow/reports/review-19-probe-binding.sh`.
- The focused checks built `dist/` of the reviewed worktree, which git ignores; `git status --short` stays empty.

**Unread material:** none

**Searches not found or unclear:**

- No foundation entry settles whether „Mocne wiązanie” raises the blows of a shield marked for binding: D-379 words the branch for „a weapon the game's data mark for binding”, while the comment of the row property `binding` in `src/browser/sim/data/items.ts` speaks of „an item held together by binding”.
- The slice's *Goal* starts the work from a case that cannot fail on the slice's base: the base's load already refuses a club whose numbers are those of clothing.
